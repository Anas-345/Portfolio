import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { Orbit, Sparkles, RefreshCw } from 'lucide-react'
import { techCategories } from '../data/techCategories'

// Flat list of all technologies with metadata
const ALL_TECHS = techCategories.flatMap((cat) =>
  cat.skills.map((s) => ({
    ...s,
    categoryId: cat.id,
    categoryLabel: cat.label,
  }))
)

const CATEGORY_COLORS = {
  frontend: { hex: 0x06b6d4, css: '#06b6d4', glow: 'rgba(6, 182, 212, 0.4)' },
  backend: { hex: 0x6366f1, css: '#6366f1', glow: 'rgba(99, 102, 241, 0.4)' },
  databases: { hex: 0xa855f7, css: '#a855f7', glow: 'rgba(168, 85, 247, 0.4)' },
  devops: { hex: 0x10b981, css: '#10b981', glow: 'rgba(16, 185, 129, 0.4)' },
  core: { hex: 0xf59e0b, css: '#f59e0b', glow: 'rgba(245, 158, 11, 0.4)' },
}

export default function ThreeTechSphere({ selectedCategory = 'all', onSelectTech, selectedTech }) {
  const containerRef = useRef(null)
  const [hoveredNode, setHoveredNode] = useState(null)
  const [isRotating, setIsRotating] = useState(true)
  const isRotatingRef = useRef(true)
  isRotatingRef.current = isRotating

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let animationFrameId
    let isVisible = true

    const scene = new THREE.Scene()
    const width = container.clientWidth || 700
    const height = container.clientHeight || 450

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000)
    camera.position.z = 7.2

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
        1.15, // bloom strength
        0.55, // bloom radius
        0.18 // bloom threshold
      )
      composer.addPass(bloomPass)

      const outputPass = new OutputPass()
      composer.addPass(outputPass)
    } catch (e) {
      console.warn('Bloom initialization fallback:', e)
    }

    const rootGroup = new THREE.Group()
    scene.add(rootGroup)

    const sphereGroup = new THREE.Group()
    rootGroup.add(sphereGroup)

    // Ambient and point lighting
    const ambLight = new THREE.AmbientLight(0xffffff, 1.2)
    scene.add(ambLight)

    const pLight1 = new THREE.PointLight(0x06b6d4, 4, 20)
    pLight1.position.set(5, 5, 5)
    scene.add(pLight1)

    const pLight2 = new THREE.PointLight(0xa855f7, 4, 20)
    pLight2.position.set(-5, -5, 5)
    scene.add(pLight2)

    // 1. Central Hologram Core
    const coreGeo = new THREE.IcosahedronGeometry(1.2, 1)
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x051329,
      emissive: 0x0369a1,
      emissiveIntensity: 0.8,
      roughness: 0.2,
      metalness: 0.9,
      wireframe: false,
    })
    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    sphereGroup.add(coreMesh)

    const coreWireGeo = new THREE.IcosahedronGeometry(1.25, 1)
    const coreWireMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    })
    const coreWireMesh = new THREE.Mesh(coreWireGeo, coreWireMat)
    sphereGroup.add(coreWireMesh)

    // 2. Orbital Rings
    const ringGeo1 = new THREE.TorusGeometry(3.2, 0.015, 16, 100)
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    })
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1)
    ring1.rotation.x = Math.PI / 3
    sphereGroup.add(ring1)

    const ringGeo2 = new THREE.TorusGeometry(3.5, 0.012, 16, 100)
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    })
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2)
    ring2.rotation.x = -Math.PI / 4
    ring2.rotation.y = Math.PI / 6
    sphereGroup.add(ring2)

    // Helper: Canvas Texture for Node Text Labels
    const createTextSprite = (text, colorHex, isHighlighted = false) => {
      const canvas = document.createElement('canvas')
      canvas.width = 256
      canvas.height = 64
      const ctx = canvas.getContext('2d')

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = isHighlighted ? 'rgba(6, 182, 212, 0.4)' : 'rgba(8, 16, 36, 0.85)'
      ctx.strokeStyle = isHighlighted ? '#22d3ee' : colorHex
      ctx.lineWidth = isHighlighted ? 3 : 1.5

      // Rounded pill background
      const r = 16
      ctx.beginPath()
      ctx.roundRect(10, 8, 236, 48, r)
      ctx.fill()
      ctx.stroke()

      ctx.font = 'bold 22px "Plus Jakarta Sans", sans-serif'
      ctx.fillStyle = isHighlighted ? '#ffffff' : '#e2e8f0'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(text, 128, 32)

      const texture = new THREE.CanvasTexture(canvas)
      texture.minFilter = THREE.LinearFilter
      const spriteMat = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        opacity: isHighlighted ? 1.0 : 0.85,
        depthTest: false,
      })
      const sprite = new THREE.Sprite(spriteMat)
      sprite.scale.set(1.4, 0.35, 1)
      return sprite
    }

    // 3. Fibonacci Sphere Distribution of Tech Nodes
    const nodeCount = ALL_TECHS.length
    const radius = 3.2
    const nodes = []
    const interactiveMeshes = []

    for (let i = 0; i < nodeCount; i++) {
      const tech = ALL_TECHS[i]
      const phi = Math.acos(-1 + (2 * i) / nodeCount)
      const theta = Math.sqrt(nodeCount * Math.PI) * phi

      const x = radius * Math.cos(theta) * Math.sin(phi)
      const y = radius * Math.sin(theta) * Math.sin(phi)
      const z = radius * Math.cos(phi)

      const catColor = CATEGORY_COLORS[tech.categoryId] || CATEGORY_COLORS.frontend

      // 3D Polyhedron Node Mesh
      const nodeGeo = new THREE.OctahedronGeometry(0.18, 0)
      const nodeMat = new THREE.MeshStandardMaterial({
        color: catColor.hex,
        emissive: catColor.hex,
        emissiveIntensity: 0.7,
        roughness: 0.3,
        metalness: 0.7,
      })
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat)
      nodeMesh.position.set(x, y, z)
      nodeMesh.userData = { tech, index: i }
      sphereGroup.add(nodeMesh)
      interactiveMeshes.push(nodeMesh)

      // Dynamic text label billboard attached above the node
      const sprite = createTextSprite(tech.name, catColor.css, false)
      sprite.position.set(x, y + 0.32, z)
      sphereGroup.add(sprite)

      // Laser filament connecting core to node
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(x, y, z),
      ])
      const lineMat = new THREE.LineBasicMaterial({
        color: catColor.hex,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
      })
      const lineMesh = new THREE.Line(lineGeo, lineMat)
      sphereGroup.add(lineMesh)

      nodes.push({
        tech,
        nodeMesh,
        sprite,
        lineMesh,
        catColor,
        basePos: new THREE.Vector3(x, y, z),
      })
    }

    // 4. Raycasting & User Interaction
    const raycaster = new THREE.Raycaster()
    const mouse = new THREE.Vector2(-999, -999)
    let isDragging = false
    let prevMouse = { x: 0, y: 0 }
    let rotSpeed = { x: 0.0015, y: 0.003 }

    const onPointerDown = (e) => {
      isDragging = true
      prevMouse = { x: e.clientX, y: e.clientY }
    }

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect()
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      mouse.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1)

      if (isDragging) {
        const deltaX = e.clientX - prevMouse.x
        const deltaY = e.clientY - prevMouse.y
        sphereGroup.rotation.y += deltaX * 0.006
        sphereGroup.rotation.x += deltaY * 0.006
        prevMouse = { x: e.clientX, y: e.clientY }
      }
    }

    const onPointerUp = () => {
      isDragging = false
    }

    const onClick = (e) => {
      const rect = container.getBoundingClientRect()
      const clickMouse = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -(((e.clientY - rect.top) / rect.height) * 2 - 1)
      )

      raycaster.setFromCamera(clickMouse, camera)
      const intersects = raycaster.intersectObjects(interactiveMeshes)

      if (intersects.length > 0) {
        const selected = intersects[0].object.userData.tech
        if (onSelectTech) onSelectTech(selected)
      }
    }

    const dom = renderer.domElement
    dom.style.touchAction = 'none'
    dom.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerUp)
    dom.addEventListener('click', onClick)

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

    // Animation Loop with THREE.Timer
    const timer = new THREE.Timer()
    timer.connect(document)

    const animate = (timestamp) => {
      animationFrameId = requestAnimationFrame(animate)
      if (!isVisible) return

      timer.update(timestamp)
      const time = timer.getElapsed()

      // Auto rotation when not dragging
      if (!isDragging && isRotatingRef.current) {
        sphereGroup.rotation.y += rotSpeed.y
        sphereGroup.rotation.x = Math.sin(time * 0.4) * 0.15
      }

      // Pulse Core
      const coreScale = 1 + Math.sin(time * 2.5) * 0.04
      coreMesh.scale.set(coreScale, coreScale, coreScale)
      coreWireMesh.rotation.y = time * 0.2
      coreWireMesh.rotation.x = time * 0.15

      // Orbital Rings Rotation
      ring1.rotation.z = time * 0.3
      ring2.rotation.z = -time * 0.25

      // Raycast Hover Check
      raycaster.setFromCamera(mouse, camera)
      const intersects = raycaster.intersectObjects(interactiveMeshes)

      let currentHover = null
      if (intersects.length > 0) {
        currentHover = intersects[0].object.userData.tech
      }
      setHoveredNode(currentHover)

      // Filter Visibility & Node Highlighting
      nodes.forEach((item) => {
        const isCatMatch =
          selectedCategory === 'all' || item.tech.categoryId === selectedCategory
        const isHovered = currentHover && currentHover.name === item.tech.name
        const isSelected = selectedTech && selectedTech.name === item.tech.name

        // Node Mesh scale & opacity
        if (!isCatMatch) {
          item.nodeMesh.scale.set(0.6, 0.6, 0.6)
          item.nodeMesh.material.opacity = 0.2
          item.nodeMesh.material.transparent = true
          item.sprite.material.opacity = 0.15
          item.lineMesh.material.opacity = 0.05
        } else if (isHovered || isSelected) {
          item.nodeMesh.scale.set(1.6, 1.6, 1.6)
          item.nodeMesh.material.opacity = 1.0
          item.sprite.material.opacity = 1.0
          item.lineMesh.material.opacity = 0.85
          item.lineMesh.material.color.setHex(0x22d3ee)
        } else {
          item.nodeMesh.scale.set(1.0, 1.0, 1.0)
          item.nodeMesh.material.opacity = 0.9
          item.sprite.material.opacity = 0.75
          item.lineMesh.material.opacity = 0.25
          item.lineMesh.material.color.setHex(item.catColor.hex)
        }

        // Spin individual node meshes
        item.nodeMesh.rotation.x += 0.02
        item.nodeMesh.rotation.y += 0.03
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
      dom.removeEventListener('click', onClick)
      resizeObserver.disconnect()
      observer.disconnect()

      coreGeo.dispose()
      coreMat.dispose()
      coreWireGeo.dispose()
      coreWireMat.dispose()
      ringGeo1.dispose()
      ringMat1.dispose()
      ringGeo2.dispose()
      ringMat2.dispose()

      nodes.forEach((n) => {
        n.nodeMesh.geometry.dispose()
        n.nodeMesh.material.dispose()
        n.sprite.material.map.dispose()
        n.sprite.material.dispose()
        n.lineMesh.geometry.dispose()
        n.lineMesh.material.dispose()
      })

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      if (composer) composer.dispose()
      renderer.dispose()
    }
  }, [selectedCategory, selectedTech])

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-cyan-400/30 bg-[#060c1c]/90 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_45px_rgba(6,182,212,0.2)] backdrop-blur-2xl">
      {/* HUD Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 bg-[#0a1428]/80 px-6 py-4 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <Orbit className="size-5 animate-spin" style={{ animationDuration: '12s' }} />
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-white flex items-center gap-2">
              3D Holographic Tech Cosmos
              <span className="rounded-full bg-cyan-400/15 border border-cyan-400/30 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                Bloom Shader FX
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Drag to spin in 3D • Click any node to open architecture telemetry
            </p>
          </div>
        </div>

        {/* Quick Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsRotating((prev) => !prev)}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
              isRotating
                ? 'border border-cyan-400/50 bg-cyan-500/20 text-cyan-200 shadow-[0_0_12px_rgba(6,182,212,0.3)]'
                : 'border border-white/10 bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="size-3 text-cyan-400" />
            <span>{isRotating ? 'Auto Orbit ON' : 'Orbit Paused'}</span>
          </button>
        </div>
      </div>

      {/* 3D WebGL Canvas */}
      <div
        ref={containerRef}
        className="relative h-[380px] sm:h-[460px] w-full cursor-grab active:cursor-grabbing select-none"
        title="Drag in 3D to explore the technology cosmos"
      >
        {/* Holographic Ring Glows */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.15)_0%,transparent_70%)]" />

        {/* Hover Pill Feedback Overlay */}
        {hoveredNode && (
          <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full border border-cyan-400/50 bg-[#061024]/90 px-4 py-1.5 text-xs font-semibold text-cyan-200 shadow-xl backdrop-blur-md transition-all">
            <span className="size-2 rounded-full bg-cyan-400 animate-ping" />
            <span>{hoveredNode.name}</span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-300 font-mono text-[11px]">{hoveredNode.level}</span>
          </div>
        )}

        {/* Drag Hint */}
        <div className="pointer-events-none absolute bottom-3 left-4 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[11px] font-mono text-slate-400 backdrop-blur-sm">
          <RefreshCw className="size-3 text-cyan-400" />
          <span>Click & Drag 3D Sphere</span>
        </div>
      </div>
    </div>
  )
}
