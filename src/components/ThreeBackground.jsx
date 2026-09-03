import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ThreeBackground() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let animationFrameId
    let isVisible = true

    // Scene & Camera
    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x030712, 0.0016)

    let width = window.innerWidth
    let height = window.innerHeight

    const camera = new THREE.PerspectiveCamera(60, width / height, 1, 1200)
    camera.position.z = 450

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    container.appendChild(renderer.domElement)

    // 1. Dynamic 3D Particle Constellation Galaxy
    const particleCount = Math.min(Math.floor(window.innerWidth * 0.55), 520)
    const particleGeo = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const originalPositions = new Float32Array(particleCount * 3)
    const velocities = []
    const colors = new Float32Array(particleCount * 3)

    const colorCyan = new THREE.Color(0x06b6d4)
    const colorIndigo = new THREE.Color(0x6366f1)
    const colorViolet = new THREE.Color(0xa855f7)
    const colorTeal = new THREE.Color(0x2dd4bf)

    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * 1400
      const y = (Math.random() - 0.5) * 1400
      const z = (Math.random() - 0.5) * 900

      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z

      originalPositions[i * 3] = x
      originalPositions[i * 3 + 1] = y
      originalPositions[i * 3 + 2] = z

      velocities.push({
        x: (Math.random() - 0.5) * 0.4,
        y: (Math.random() - 0.5) * 0.4,
        z: (Math.random() - 0.5) * 0.3,
        baseVx: (Math.random() - 0.5) * 0.3,
        baseVy: (Math.random() - 0.5) * 0.3,
      })

      const rand = Math.random()
      const pColor =
        rand < 0.35
          ? colorCyan
          : rand < 0.65
          ? colorIndigo
          : rand < 0.85
          ? colorViolet
          : colorTeal
      colors[i * 3] = pColor.r
      colors[i * 3 + 1] = pColor.g
      colors[i * 3 + 2] = pColor.b
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const pMaterial = new THREE.PointsMaterial({
      size: 3.8,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    })

    const pointCloud = new THREE.Points(particleGeo, pMaterial)
    scene.add(pointCloud)

    // 2. Inter-Particle & Cursor Constellation Line Web
    const maxLines = 450
    const linePositions = new Float32Array(maxLines * 6)
    const lineColors = new Float32Array(maxLines * 6)

    const lineGeometry = new THREE.BufferGeometry()
    lineGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage)
    )
    lineGeometry.setAttribute(
      'color',
      new THREE.BufferAttribute(lineColors, 3).setUsage(THREE.DynamicDrawUsage)
    )

    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    })

    const lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial)
    scene.add(lineSegments)

    // 3. Floating 3D Geometric Crystal Polyhedrons in Depth
    const floatingMeshes = []
    const polyCount = 9
    const polyGeos = [
      new THREE.IcosahedronGeometry(18, 0),
      new THREE.OctahedronGeometry(20, 0),
      new THREE.TetrahedronGeometry(22, 0),
      new THREE.DodecahedronGeometry(19, 0),
    ]

    for (let i = 0; i < polyCount; i++) {
      const geo = polyGeos[i % polyGeos.length]
      const mat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0x06b6d4 : i % 3 === 1 ? 0x818cf8 : 0xc084fc,
        wireframe: true,
        transparent: true,
        opacity: 0.25,
      })
      const mesh = new THREE.Mesh(geo, mat)

      mesh.position.set(
        (Math.random() - 0.5) * 1100,
        (Math.random() - 0.5) * 1100,
        (Math.random() - 0.5) * 600 - 150
      )
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      )

      scene.add(mesh)
      floatingMeshes.push({
        mesh,
        rotSpeedX: (Math.random() - 0.5) * 0.007,
        rotSpeedY: (Math.random() - 0.5) * 0.009,
        floatSpeed: 0.4 + Math.random() * 0.7,
        initialY: mesh.position.y,
        initialX: mesh.position.x,
      })
    }

    // 3D Cursor Projection Mapping
    const mouse2D = new THREE.Vector2(-9999, -9999)
    const mouse3D = new THREE.Vector3(-9999, -9999, 0)
    let isCursorInView = false

    let mouseCamX = 0
    let mouseCamY = 0
    let targetCameraX = 0
    let targetCameraY = 0
    let scrollY = window.scrollY

    const planeZ = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
    const raycaster = new THREE.Raycaster()

    const onMouseMove = (e) => {
      isCursorInView = true
      mouse2D.x = (e.clientX / width) * 2 - 1
      mouse2D.y = -(e.clientY / height) * 2 + 1

      mouseCamX = (e.clientX - width / 2) * 0.3
      mouseCamY = (e.clientY - height / 2) * 0.3

      // Unproject 2D screen coordinates into 3D world space at z = 0 plane
      raycaster.setFromCamera(mouse2D, camera)
      raycaster.ray.intersectPlane(planeZ, mouse3D)
    }

    const onMouseLeave = () => {
      isCursorInView = false
      mouse3D.set(-9999, -9999, 0)
    }

    const onScroll = () => {
      scrollY = window.scrollY
    }

    const onResize = () => {
      width = window.innerWidth
      height = window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onMouseLeave)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    // Visibility observer to pause RAF if tab/page is hidden
    const onVisibilityChange = () => {
      isVisible = !document.hidden
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    // Main 3D Animation Loop using modern THREE.Timer
    const timer = new THREE.Timer()
    timer.connect(document)

    const animate = (timestamp) => {
      animationFrameId = requestAnimationFrame(animate)
      if (!isVisible) return

      timer.update(timestamp)
      const delta = timer.getDelta()
      const time = timer.getElapsed()

      // Smooth Camera Parallax
      targetCameraX = mouseCamX
      targetCameraY = -mouseCamY + scrollY * 0.12

      camera.position.x += (targetCameraX - camera.position.x) * 0.04
      camera.position.y += (targetCameraY - camera.position.y) * 0.04
      camera.lookAt(0, 0, 0)

      // Animate Particles with Cursor Physics Attraction/Repulsion
      const posArray = particleGeo.attributes.position.array
      const cursorRadius = 180
      const connectCursorRadius = 190

      let lineIndex = 0

      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3
        const v = velocities[i]

        // Drift
        posArray[idx] += v.x
        posArray[idx + 1] += v.y
        posArray[idx + 2] += v.z

        // Boundary wrap
        if (posArray[idx] < -700) posArray[idx] = 700
        if (posArray[idx] > 700) posArray[idx] = -700
        if (posArray[idx + 1] < -700) posArray[idx + 1] = 700
        if (posArray[idx + 1] > 700) posArray[idx + 1] = -700
        if (posArray[idx + 2] < -450) posArray[idx + 2] = 450
        if (posArray[idx + 2] > 450) posArray[idx + 2] = -450

        // Cursor Physics: calculate distance in 3D
        if (isCursorInView && mouse3D.x > -5000) {
          const cdx = mouse3D.x - posArray[idx]
          const cdy = mouse3D.y - posArray[idx + 1]
          const cdz = mouse3D.z - posArray[idx + 2]
          const cdist = Math.sqrt(cdx * cdx + cdy * cdy + cdz * cdz)

          if (cdist < cursorRadius) {
            // Gentle gravitational swirling attraction
            const force = (cursorRadius - cdist) / cursorRadius
            posArray[idx] += cdx * force * 0.05 - cdy * force * 0.03
            posArray[idx + 1] += cdy * force * 0.05 + cdx * force * 0.03
          }

          // Generate vibrant connecting constellation beam between Cursor and Particle!
          if (cdist < connectCursorRadius && lineIndex < maxLines) {
            const pIdx = lineIndex * 6
            linePositions[pIdx] = mouse3D.x
            linePositions[pIdx + 1] = mouse3D.y
            linePositions[pIdx + 2] = mouse3D.z

            linePositions[pIdx + 3] = posArray[idx]
            linePositions[pIdx + 4] = posArray[idx + 1]
            linePositions[pIdx + 5] = posArray[idx + 2]

            const alpha = (1 - cdist / connectCursorRadius) * 0.85
            lineColors[pIdx] = 0.02 * alpha
            lineColors[pIdx + 1] = 0.95 * alpha
            lineColors[pIdx + 2] = 1.0 * alpha

            lineColors[pIdx + 3] = 0.4 * alpha
            lineColors[pIdx + 4] = 0.2 * alpha
            lineColors[pIdx + 5] = 0.95 * alpha

            lineIndex++
          }
        }
      }
      particleGeo.attributes.position.needsUpdate = true

      // Dynamic Inter-Particle Constellation Connections
      const connectDist = 120
      const maxInterParticleChecks = Math.min(particleCount, 110)

      for (let i = 0; i < maxInterParticleChecks; i++) {
        for (let j = i + 1; j < maxInterParticleChecks; j++) {
          if (lineIndex >= maxLines) break

          const dx = posArray[i * 3] - posArray[j * 3]
          const dy = posArray[i * 3 + 1] - posArray[j * 3 + 1]
          const dz = posArray[i * 3 + 2] - posArray[j * 3 + 2]
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)

          if (dist < connectDist) {
            const pIdx = lineIndex * 6
            linePositions[pIdx] = posArray[i * 3]
            linePositions[pIdx + 1] = posArray[i * 3 + 1]
            linePositions[pIdx + 2] = posArray[i * 3 + 2]

            linePositions[pIdx + 3] = posArray[j * 3]
            linePositions[pIdx + 4] = posArray[j * 3 + 1]
            linePositions[pIdx + 5] = posArray[j * 3 + 2]

            const alpha = (1 - dist / connectDist) * 0.35
            lineColors[pIdx] = 0.03 * alpha
            lineColors[pIdx + 1] = 0.75 * alpha
            lineColors[pIdx + 2] = 0.95 * alpha
            lineColors[pIdx + 3] = 0.4 * alpha
            lineColors[pIdx + 4] = 0.3 * alpha
            lineColors[pIdx + 5] = 0.9 * alpha

            lineIndex++
          }
        }
      }

      // Zero out remaining line buffer
      for (let k = lineIndex * 6; k < maxLines * 6; k++) {
        linePositions[k] = 0
        lineColors[k] = 0
      }

      lineGeometry.attributes.position.needsUpdate = true
      lineGeometry.attributes.color.needsUpdate = true

      // Floating Polyhedron Animation
      floatingMeshes.forEach((item, index) => {
        item.mesh.rotation.x += item.rotSpeedX
        item.mesh.rotation.y += item.rotSpeedY
        item.mesh.position.y = item.initialY + Math.sin(time * item.floatSpeed + index) * 35
        item.mesh.position.x = item.initialX + Math.cos(time * item.floatSpeed * 0.8 + index) * 20
      })

      // Galaxy Universe Slow Drift
      pointCloud.rotation.y = time * 0.012
      pointCloud.rotation.z = Math.sin(time * 0.008) * 0.04

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('mousemove', onMouseMove)
      document.documentElement.removeEventListener('mouseleave', onMouseLeave)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibilityChange)

      timer.dispose()
      particleGeo.dispose()
      pMaterial.dispose()
      lineGeometry.dispose()
      lineMaterial.dispose()

      polyGeos.forEach((g) => g.dispose())
      floatingMeshes.forEach((item) => {
        item.mesh.material.dispose()
      })

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
      aria-hidden="true"
    />
  )
}
