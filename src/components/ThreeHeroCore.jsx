import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Sparkles, RefreshCw, Layers } from 'lucide-react'

const SHAPES = [
  { id: 'icosahedron', label: 'Cyber Core' },
  { id: 'torusKnot', label: 'Torus Knot' },
  { id: 'dodecahedron', label: 'Quantum Matrix' },
  { id: 'octahedron', label: 'Hyper Prism' },
]

export default function ThreeHeroCore() {
  const containerRef = useRef(null)
  const [activeShape, setActiveShape] = useState('icosahedron')
  const [isInteracting, setIsInteracting] = useState(false)
  const meshGroupRef = useRef(null)
  const sceneRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let animationFrameId
    let isVisible = true

    // Scene setup
    const scene = new THREE.Scene()
    sceneRef.current = scene

    const width = container.clientWidth || 400
    const height = container.clientHeight || 400

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
    camera.position.z = 6.2

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    container.appendChild(renderer.domElement)

    // Root Object Group for Parallax & User Interaction
    const rootGroup = new THREE.Group()
    scene.add(rootGroup)

    const meshGroup = new THREE.Group()
    rootGroup.add(meshGroup)
    meshGroupRef.current = meshGroup

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x0a192f, 2.5)
    scene.add(ambientLight)

    const cyanPointLight = new THREE.PointLight(0x06b6d4, 4, 15)
    cyanPointLight.position.set(3, 3, 3)
    scene.add(cyanPointLight)

    const purplePointLight = new THREE.PointLight(0xa855f7, 4.5, 15)
    purplePointLight.position.set(-3, -2, 2)
    scene.add(purplePointLight)

    const whiteDirectional = new THREE.DirectionalLight(0xffffff, 1.5)
    whiteDirectional.position.set(0, 5, 4)
    scene.add(whiteDirectional)

    // Helper to generate geometries
    const createGeometriesForShape = (type) => {
      // Clear existing mesh group children
      while (meshGroup.children.length > 0) {
        const obj = meshGroup.children[0]
        if (obj.geometry) obj.geometry.dispose()
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
          else obj.material.dispose()
        }
        meshGroup.remove(obj)
      }

      let primaryGeo, wireGeo

      if (type === 'torusKnot') {
        primaryGeo = new THREE.TorusKnotGeometry(1.2, 0.38, 128, 32, 2, 3)
        wireGeo = new THREE.TorusKnotGeometry(1.23, 0.39, 64, 16, 2, 3)
      } else if (type === 'dodecahedron') {
        primaryGeo = new THREE.DodecahedronGeometry(1.5, 0)
        wireGeo = new THREE.DodecahedronGeometry(1.55, 0)
      } else if (type === 'octahedron') {
        primaryGeo = new THREE.OctahedronGeometry(1.6, 0)
        wireGeo = new THREE.OctahedronGeometry(1.66, 0)
      } else {
        // Default: Icosahedron
        primaryGeo = new THREE.IcosahedronGeometry(1.5, 1)
        wireGeo = new THREE.IcosahedronGeometry(1.56, 1)
      }

      // Inner Glossy Glass Material
      const innerMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x07152b,
        emissive: 0x063254,
        emissiveIntensity: 0.4,
        roughness: 0.15,
        metalness: 0.85,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        transparent: true,
        opacity: 0.9,
        wireframe: false,
      })

      const innerMesh = new THREE.Mesh(primaryGeo, innerMaterial)
      meshGroup.add(innerMesh)

      // Outer Glowing Cyber Hologram Wireframe
      const wireMaterial = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        wireframe: true,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
      })
      const wireMesh = new THREE.Mesh(wireGeo, wireMaterial)
      meshGroup.add(wireMesh)

      // Core Glowing Vertex Points
      const pointsMat = new THREE.PointsMaterial({
        color: 0x38bdf8,
        size: 0.08,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
      })
      const vertexPoints = new THREE.Points(wireGeo, pointsMat)
      meshGroup.add(vertexPoints)
    }

    createGeometriesForShape(activeShape)

    // Orbital Rings
    const ringGroup = new THREE.Group()
    rootGroup.add(ringGroup)

    const ring1Geo = new THREE.TorusGeometry(2.3, 0.015, 16, 100)
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    })
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat)
    ring1.rotation.x = Math.PI / 3
    ringGroup.add(ring1)

    const ring2Geo = new THREE.TorusGeometry(2.55, 0.012, 16, 100)
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
    })
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat)
    ring2.rotation.x = -Math.PI / 4
    ring2.rotation.y = Math.PI / 6
    ringGroup.add(ring2)

    // Floating Satellite Nodes
    const satellites = []
    const satCount = 4
    for (let i = 0; i < satCount; i++) {
      const satGeo = new THREE.OctahedronGeometry(0.12, 0)
      const satMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x22d3ee : 0xc084fc,
        wireframe: true,
      })
      const satMesh = new THREE.Mesh(satGeo, satMat)
      ringGroup.add(satMesh)
      satellites.push({
        mesh: satMesh,
        speed: 0.6 + i * 0.25,
        radius: 2.3 + (i % 2) * 0.25,
        offset: (i * Math.PI * 2) / satCount,
        inclination: (i * Math.PI) / 3,
      })
    }

    // Floating Particle Halo
    const haloParticleCount = 180
    const haloPositions = new Float32Array(haloParticleCount * 3)
    const haloColors = new Float32Array(haloParticleCount * 3)
    const colorCyan = new THREE.Color(0x06b6d4)
    const colorViolet = new THREE.Color(0xa855f7)

    for (let i = 0; i < haloParticleCount; i++) {
      const r = 2.0 + Math.random() * 1.5
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      haloPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      haloPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      haloPositions[i * 3 + 2] = r * Math.cos(phi)

      const mixedColor = colorCyan.clone().lerp(colorViolet, Math.random())
      haloColors[i * 3] = mixedColor.r
      haloColors[i * 3 + 1] = mixedColor.g
      haloColors[i * 3 + 2] = mixedColor.b
    }

    const haloGeo = new THREE.BufferGeometry()
    haloGeo.setAttribute('position', new THREE.BufferAttribute(haloPositions, 3))
    haloGeo.setAttribute('color', new THREE.BufferAttribute(haloColors, 3))

    const haloMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    })
    const haloPoints = new THREE.Points(haloGeo, haloMat)
    rootGroup.add(haloPoints)

    // Interactive Dragging & Mouse Parallax Variables
    let isDragging = false
    let previousMousePosition = { x: 0, y: 0 }
    let targetRotation = { x: 0, y: 0 }
    let mouseParallax = { x: 0, y: 0 }
    let targetMouseParallax = { x: 0, y: 0 }

    const onPointerDown = (e) => {
      isDragging = true
      setIsInteracting(true)
      previousMousePosition = {
        x: e.clientX,
        y: e.clientY,
      }
    }

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect()
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const normY = -(((e.clientY - rect.top) / rect.height) * 2 - 1)

      targetMouseParallax.x = normX * 0.4
      targetMouseParallax.y = normY * 0.4

      if (isDragging) {
        const deltaX = e.clientX - previousMousePosition.x
        const deltaY = e.clientY - previousMousePosition.y

        targetRotation.y += deltaX * 0.008
        targetRotation.x += deltaY * 0.008

        previousMousePosition = {
          x: e.clientX,
          y: e.clientY,
        }
      }
    }

    const onPointerUp = () => {
      isDragging = false
      setTimeout(() => setIsInteracting(false), 800)
    }

    const domElement = renderer.domElement
    domElement.style.touchAction = 'none'
    domElement.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerUp)

    // Resize Handler
    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth
      const h = container.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    // Intersection Observer to pause rendering when offscreen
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
      const elapsedTime = timer.getElapsed()

      // Smooth Parallax Interpolation
      mouseParallax.x += (targetMouseParallax.x - mouseParallax.x) * 0.06
      mouseParallax.y += (targetMouseParallax.y - mouseParallax.y) * 0.06

      // Mesh Group Rotations
      meshGroup.rotation.y += (targetRotation.y - meshGroup.rotation.y) * 0.1 + 0.005
      meshGroup.rotation.x += (targetRotation.x - meshGroup.rotation.x) * 0.1 + 0.003
      meshGroup.rotation.z = Math.sin(elapsedTime * 0.5) * 0.15

      // Parallax Tilt on Root Group
      rootGroup.rotation.y = mouseParallax.x
      rootGroup.rotation.x = -mouseParallax.y
      rootGroup.position.y = Math.sin(elapsedTime * 1.2) * 0.12

      // Orbital Rings Rotation
      ring1.rotation.z = elapsedTime * 0.4
      ring1.rotation.y = elapsedTime * 0.2
      ring2.rotation.z = -elapsedTime * 0.35
      ring2.rotation.x = -elapsedTime * 0.25

      // Orbiting Satellites
      satellites.forEach((sat) => {
        const angle = elapsedTime * sat.speed + sat.offset
        sat.mesh.position.x = Math.cos(angle) * sat.radius
        sat.mesh.position.y = Math.sin(angle) * Math.sin(sat.inclination) * sat.radius
        sat.mesh.position.z = Math.sin(angle) * Math.cos(sat.inclination) * sat.radius
        sat.mesh.rotation.x += 0.03
        sat.mesh.rotation.y += 0.04
      })

      // Halo Particle Cloud Rotation
      haloPoints.rotation.y = -elapsedTime * 0.08
      haloPoints.rotation.x = Math.sin(elapsedTime * 0.2) * 0.1

      // Dynamic light orbit
      cyanPointLight.position.x = Math.sin(elapsedTime * 1.5) * 3.5
      cyanPointLight.position.z = Math.cos(elapsedTime * 1.5) * 3.5
      purplePointLight.position.x = -Math.sin(elapsedTime * 1.2) * 3.5
      purplePointLight.position.y = Math.cos(elapsedTime * 1.2) * 2.5

      renderer.render(scene, camera)
    }

    animate()

    // Cleanup
    // return () => {
    //   cancelAnimationFrame(animationFrameId)
    //   timer.dispose()
    //   domElement.removeEventListener('pointerdown', onPointerDown)
    //   window.removeEventListener('pointermove', onPointerMove)
    //   window.removeEventListener('pointerup', onPointerUp)
    //   resizeObserver.disconnect()
    //   observer.disconnect()

    //   // Clean up geometries and materials
    //   [ring1Geo, ring2Geo, haloGeo].forEach((g) => g.dispose())
    //   ;[ring1Mat, ring2Mat, haloMat].forEach((m) => m.dispose())
    //   satellites.forEach((s) => {
    //     s.mesh.geometry.dispose()
    //     s.mesh.material.dispose()
    //   })

    //   if (container.contains(renderer.domElement)) {
    //     container.removeChild(renderer.domElement)
    //   }
    //   renderer.dispose()
    // }
  }, [activeShape])

  return (
    <div className="relative mx-auto flex w-full max-w-md flex-col items-center justify-center">
      {/* 3D Canvas Viewport */}
      <div
        ref={containerRef}
        className="relative aspect-square w-full max-w-[360px] sm:max-w-[420px] cursor-grab active:cursor-grabbing select-none"
        title="Click & Drag to rotate in 3D"
      >
        {/* Interactive Hologram Backdrop Glow */}
        <div className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="pointer-events-none absolute inset-10 -z-10 rounded-full bg-indigo-600/15 blur-2xl" />

        {/* Floating 3D Interaction Badge */}
        <div className="pointer-events-none absolute top-2 right-2 flex items-center gap-1.5 rounded-full border border-white/10 bg-[#060c1c]/80 px-2.5 py-1 text-[10px] font-mono text-cyan-300 shadow-lg backdrop-blur-md">
          <Sparkles className="size-3 text-cyan-400 animate-pulse" />
          <span>3D Three.js</span>
        </div>

        {/* Drag Hint Indicator */}
        <div
          className={`pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full border border-cyan-400/20 bg-[#081026]/85 px-3 py-1 text-[11px] font-medium text-slate-300 backdrop-blur-md transition-opacity duration-300 ${
            isInteracting ? 'opacity-0' : 'opacity-85'
          }`}
        >
          <RefreshCw className="size-3 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
          <span>Drag to rotate 3D core</span>
        </div>
      </div>

      {/* 3D Geometry Mode Selector Pills */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-white/10 bg-[#081126]/90 p-1.5 shadow-xl backdrop-blur-xl">
        <div className="flex items-center gap-1 px-2 text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-400">
          <Layers className="size-3 text-cyan-400" />
          <span className="hidden sm:inline">Geometry:</span>
        </div>
        {SHAPES.map((shape) => {
          const isActive = activeShape === shape.id
          return (
            <button
              key={shape.id}
              onClick={() => setActiveShape(shape.id)}
              className={`rounded-xl px-3 py-1 text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? 'border border-cyan-400/50 bg-gradient-to-r from-cyan-500/30 to-indigo-500/30 text-cyan-200 shadow-[0_0_12px_rgba(6,182,212,0.35)]'
                  : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
              }`}
            >
              {shape.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
