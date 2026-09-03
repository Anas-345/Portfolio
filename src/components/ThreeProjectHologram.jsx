import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { Sparkles, RefreshCw } from 'lucide-react'

// Geometry and color mapping by project type/id
const PROJECT_3D_CONFIG = {
  1: {
    type: 'torusKnot',
    colorHex: 0x06b6d4, // Cyan for Realtime Chat
    emissiveHex: 0x0284c7,
    name: 'Realtime WebSocket Mesh',
  },
  2: {
    type: 'dodecahedron',
    colorHex: 0x10b981, // Emerald for E-Commerce Vault
    emissiveHex: 0x059669,
    name: 'Transactional State Matrix',
  },
  3: {
    type: 'icosahedron',
    colorHex: 0xa855f7, // Violet for Task Orchestrator
    emissiveHex: 0x7c3aed,
    name: 'Workflow Pipeline Polyhedron',
  },
  4: {
    type: 'octahedron',
    colorHex: 0xf59e0b, // Amber for Developer CLI Engine
    emissiveHex: 0xd97706,
    name: 'CLI Runtime Core',
  },
}

export default function ThreeProjectHologram({ project }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let animationFrameId
    let isVisible = true

    const scene = new THREE.Scene()
    const width = container.clientWidth || 450
    const height = container.clientHeight || 350

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
    camera.position.z = 5.6

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.3
    container.appendChild(renderer.domElement)

    // Post-Processing Bloom Pipeline
    let composer
    try {
      composer = new EffectComposer(renderer)
      const renderPass = new RenderPass(scene, camera)
      composer.addPass(renderPass)

      const bloomPass = new UnrealBloomPass(
        new THREE.Vector2(width, height),
        1.2, // bloom strength
        0.55, // bloom radius
        0.18 // bloom threshold
      )
      composer.addPass(bloomPass)

      const outputPass = new OutputPass()
      composer.addPass(outputPass)
    } catch (e) {
      console.warn('Bloom initialization fallback:', e)
    }

    const mainGroup = new THREE.Group()
    scene.add(mainGroup)

    // Lighting
    const ambLight = new THREE.AmbientLight(0xffffff, 1.2)
    scene.add(ambLight)

    const pLight1 = new THREE.PointLight(0x06b6d4, 3.5, 15)
    pLight1.position.set(4, 4, 4)
    scene.add(pLight1)

    const pLight2 = new THREE.PointLight(0xa855f7, 3.5, 15)
    pLight2.position.set(-4, -4, 4)
    scene.add(pLight2)

    // Select configuration
    const config = PROJECT_3D_CONFIG[project?.id] || PROJECT_3D_CONFIG[1]

    // Create 3D Meshes
    let primaryGeo, wireGeo

    if (config.type === 'torusKnot') {
      primaryGeo = new THREE.TorusKnotGeometry(1.1, 0.35, 100, 24, 2, 3)
      wireGeo = new THREE.TorusKnotGeometry(1.14, 0.36, 64, 16, 2, 3)
    } else if (config.type === 'dodecahedron') {
      primaryGeo = new THREE.DodecahedronGeometry(1.35, 0)
      wireGeo = new THREE.DodecahedronGeometry(1.4, 0)
    } else if (config.type === 'octahedron') {
      primaryGeo = new THREE.OctahedronGeometry(1.5, 0)
      wireGeo = new THREE.OctahedronGeometry(1.56, 0)
    } else {
      primaryGeo = new THREE.IcosahedronGeometry(1.35, 1)
      wireGeo = new THREE.IcosahedronGeometry(1.4, 1)
    }

    // Inner Glass Core
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x051329,
      emissive: config.emissiveHex,
      emissiveIntensity: 0.7,
      roughness: 0.15,
      metalness: 0.85,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.85,
    })
    const innerMesh = new THREE.Mesh(primaryGeo, innerMat)
    mainGroup.add(innerMesh)

    // Outer Glowing Wireframe Hologram
    const wireMat = new THREE.MeshBasicMaterial({
      color: config.colorHex,
      wireframe: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    })
    const wireMesh = new THREE.Mesh(wireGeo, wireMat)
    mainGroup.add(wireMesh)

    // Orbital Laser Ring
    const ringGeo = new THREE.TorusGeometry(2.1, 0.015, 16, 100)
    const ringMat = new THREE.MeshBasicMaterial({
      color: config.colorHex,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.x = Math.PI / 3.5
    mainGroup.add(ring)

    // Orbiting Satellites
    const satellites = []
    for (let i = 0; i < 3; i++) {
      const satGeo = new THREE.OctahedronGeometry(0.12, 0)
      const satMat = new THREE.MeshBasicMaterial({
        color: config.colorHex,
        wireframe: true,
      })
      const satMesh = new THREE.Mesh(satGeo, satMat)
      mainGroup.add(satMesh)
      satellites.push({
        mesh: satMesh,
        speed: 0.8 + i * 0.3,
        radius: 2.1,
        offset: (i * Math.PI * 2) / 3,
      })
    }

    // Drag-to-rotate interaction
    let isDragging = false
    let prevMouse = { x: 0, y: 0 }
    let rotVel = { x: 0.003, y: 0.005 }

    const onPointerDown = (e) => {
      isDragging = true
      prevMouse = { x: e.clientX, y: e.clientY }
    }

    const onPointerMove = (e) => {
      if (isDragging) {
        const deltaX = e.clientX - prevMouse.x
        const deltaY = e.clientY - prevMouse.y
        mainGroup.rotation.y += deltaX * 0.008
        mainGroup.rotation.x += deltaY * 0.008
        prevMouse = { x: e.clientX, y: e.clientY }
      }
    }

    const onPointerUp = () => {
      isDragging = false
    }

    const dom = renderer.domElement
    dom.style.touchAction = 'none'
    dom.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerUp)

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth
      const h = container.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      if (composer) composer.setSize(w, h)
    }

    const resizeObserver = new ResizeObserver(onResize)
    resizeObserver.observe(container)

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
    })
    observer.observe(container)

    const timer = new THREE.Timer()
    timer.connect(document)

    const animate = (timestamp) => {
      animationFrameId = requestAnimationFrame(animate)
      if (!isVisible) return

      timer.update(timestamp)
      const time = timer.getElapsed()

      if (!isDragging) {
        mainGroup.rotation.y += rotVel.y
        mainGroup.rotation.x = Math.sin(time * 0.5) * 0.15
      }

      ring.rotation.z = time * 0.4

      satellites.forEach((sat) => {
        const angle = time * sat.speed + sat.offset
        sat.mesh.position.x = Math.cos(angle) * sat.radius
        sat.mesh.position.y = Math.sin(angle) * Math.sin(Math.PI / 4) * sat.radius
        sat.mesh.position.z = Math.sin(angle) * Math.cos(Math.PI / 4) * sat.radius
        sat.mesh.rotation.x += 0.03
      })

      if (composer) {
        composer.render()
      } else {
        renderer.render(scene, camera)
      }
    }

    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
      timer.dispose()
      dom.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      resizeObserver.disconnect()
      observer.disconnect()

      primaryGeo.dispose()
      wireGeo.dispose()
      innerMat.dispose()
      wireMat.dispose()
      ringGeo.dispose()
      ringMat.dispose()

      satellites.forEach((s) => {
        s.mesh.geometry.dispose()
        s.mesh.material.dispose()
      })

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      if (composer) composer.dispose()
      renderer.dispose()
    }
  }, [project])

  return (
    <div className="relative flex aspect-square w-full max-w-[380px] sm:max-w-[420px] items-center justify-center mx-auto">
      {/* 3D WebGL Canvas */}
      <div
        ref={containerRef}
        className="h-full w-full cursor-grab active:cursor-grabbing select-none"
        title="Drag in 3D to inspect architecture model"
      />

      {/* Hologram Badge */}
      <div className="pointer-events-none absolute top-3 right-3 flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-[#060c1c]/85 px-3 py-1 font-mono text-[11px] text-cyan-300 backdrop-blur-md">
        <Sparkles className="size-3 text-cyan-400" />
        <span>3D Bloom Hologram</span>
      </div>

      {/* Drag Hint */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full border border-white/10 bg-[#070e20]/80 px-3 py-1 font-mono text-[11px] text-slate-300 backdrop-blur-md">
        <RefreshCw className="size-3 text-cyan-400" />
        <span>Drag 3D Model</span>
      </div>
    </div>
  )
}
