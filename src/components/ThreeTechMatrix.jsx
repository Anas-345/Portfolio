import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Sparkles, Eye, Orbit } from 'lucide-react'

const CORE_TECHS = [
  'React 19',
  'Node.js',
  'TypeScript',
  'PostgreSQL',
  'MongoDB',
  'Tailwind CSS',
  'Express.js',
  'Three.js',
  'System Design',
  'REST APIs',
  'Git',
  'Vite',
]

export default function ThreeTechMatrix() {
  const containerRef = useRef(null)
  const [hoveredTech, setHoveredTech] = useState(null)
  const [isRotating, setIsRotating] = useState(true)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let animationFrameId
    let isVisible = true

    const scene = new THREE.Scene()
    const width = container.clientWidth || 600
    const height = container.clientHeight || 320

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000)
    camera.position.z = 5.5

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    const mainGroup = new THREE.Group()
    scene.add(mainGroup)

    // Lighting
    const ambLight = new THREE.AmbientLight(0xffffff, 1.2)
    scene.add(ambLight)

    const pLight1 = new THREE.PointLight(0x06b6d4, 3.5, 15)
    pLight1.position.set(4, 3, 3)
    scene.add(pLight1)

    const pLight2 = new THREE.PointLight(0xa855f7, 3.5, 15)
    pLight2.position.set(-4, -3, 2)
    scene.add(pLight2)

    // Central Wireframe Sphere
    const sphereGeo = new THREE.IcosahedronGeometry(1.6, 2)
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    })
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat)
    mainGroup.add(sphereMesh)

    // Inner Glowing Core
    const coreGeo = new THREE.IcosahedronGeometry(0.85, 1)
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0c1e3d,
      emissive: 0x0284c7,
      emissiveIntensity: 0.8,
      roughness: 0.2,
      metalness: 0.8,
    })
    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    mainGroup.add(coreMesh)

    // Tech Node Mesh Spheres on the surface
    const nodeObjects = []
    const nodeCount = CORE_TECHS.length
    const radius = 2.4

    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(-1 + (2 * i) / nodeCount)
      const theta = Math.sqrt(nodeCount * Math.PI) * phi

      const x = radius * Math.cos(theta) * Math.sin(phi)
      const y = radius * Math.sin(theta) * Math.sin(phi)
      const z = radius * Math.cos(phi)

      const nodeGeo = new THREE.OctahedronGeometry(0.18, 0)
      const nodeMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x22d3ee : 0xc084fc,
        wireframe: true,
      })
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat)
      nodeMesh.position.set(x, y, z)
      nodeMesh.userData = { name: CORE_TECHS[i], index: i }
      mainGroup.add(nodeMesh)

      // Connection line from center to node
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(x, y, z),
      ])
      const lineMat = new THREE.LineBasicMaterial({
        color: i % 2 === 0 ? 0x06b6d4 : 0x818cf8,
        transparent: true,
        opacity: 0.25,
      })
      const lineMesh = new THREE.Line(lineGeo, lineMat)
      mainGroup.add(lineMesh)

      nodeObjects.push({ mesh: nodeMesh, line: lineMesh, name: CORE_TECHS[i] })
    }

    // Interactive Dragging & Mouse Movement
    let isDragging = false
    let prevMouse = { x: 0, y: 0 }
    let rotVel = { x: 0.002, y: 0.004 }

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
    }

    const resizeObserver = new ResizeObserver(onResize)
    resizeObserver.observe(container)

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
    })
    observer.observe(container)

    // Main 3D Animation Loop using modern THREE.Timer
    const timer = new THREE.Timer()
    timer.connect(document)

    const animate = (timestamp) => {
      animationFrameId = requestAnimationFrame(animate)
      if (!isVisible) return

      timer.update(timestamp)
      const time = timer.getElapsed()

      if (!isDragging && isRotating) {
        mainGroup.rotation.y += rotVel.y
        mainGroup.rotation.x += Math.sin(time * 0.5) * 0.002
      }

      // Pulse the central wireframe
      const scale = 1 + Math.sin(time * 2) * 0.04
      sphereMesh.scale.set(scale, scale, scale)
      coreMesh.rotation.y = time * 0.5
      coreMesh.rotation.z = time * 0.3

      // Rotate individual nodes
      nodeObjects.forEach((item, idx) => {
        item.mesh.rotation.x += 0.02
        item.mesh.rotation.y += 0.03
      })

      renderer.render(scene, camera)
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

      sphereGeo.dispose()
      sphereMat.dispose()
      coreGeo.dispose()
      coreMat.dispose()
      nodeObjects.forEach((item) => {
        item.mesh.geometry.dispose()
        item.mesh.material.dispose()
        item.line.geometry.dispose()
        item.line.material.dispose()
      })

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [isRotating])

  return (
    <div className="relative mx-auto mt-10 w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-[#070e1e]/85 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.7),0_0_30px_rgba(6,182,212,0.1)] backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 pb-4">
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-400/30">
            <Orbit className="size-4" />
          </div>
          <div>
            <h4 className="font-display text-sm font-bold text-white flex items-center gap-2">
              Interactive 3D Tech Orbit
              <span className="rounded-full bg-cyan-400/15 px-2 py-0.5 text-[10px] font-mono font-medium text-cyan-300 border border-cyan-400/30">
                Three.js
              </span>
            </h4>
            <p className="text-xs text-slate-400">Click & Drag to rotate the holographic technology nodes in 3D</p>
          </div>
        </div>

        <button
          onClick={() => setIsRotating((prev) => !prev)}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
            isRotating
              ? 'border border-cyan-400/40 bg-cyan-500/20 text-cyan-200'
              : 'border border-white/10 bg-white/5 text-slate-400'
          }`}
        >
          <Sparkles className="size-3 text-cyan-400" />
          <span>{isRotating ? 'Auto-Rotate ON' : 'Paused'}</span>
        </button>
      </div>

      {/* Three.js Interactive Canvas Container */}
      <div
        ref={containerRef}
        className="relative h-64 sm:h-80 w-full cursor-grab active:cursor-grabbing select-none"
        title="Drag in 3D to explore tech network"
      />

      {/* Tech Tags Ribbon */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-2 border-t border-white/8 pt-4">
        {CORE_TECHS.map((tech, i) => (
          <span
            key={tech}
            className="rounded-full border border-white/8 bg-[#0b1426] px-3 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  )
}
