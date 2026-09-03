import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return
    }

    document.body.classList.add('custom-cursor-active')

    const dot = dotRef.current
    const ring = ringRef.current
    const container = containerRef.current

    if (!dot || !ring || !container) return

    // Position & state held in memory to prevent React re-renders entirely
    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let isHovering = false
    let isClicking = false
    let isVisible = false
    let animationFrameId

    const updateRingStyle = () => {
      if (isHovering) {
        ring.className =
          'fixed top-0 left-0 pointer-events-none rounded-full border-2 border-cyan-400 bg-cyan-400/15 shadow-[0_0_22px_rgba(6,182,212,0.6)] backdrop-blur-[1px] size-12 -ml-6 -mt-6 will-change-transform'
      } else {
        ring.className =
          'fixed top-0 left-0 pointer-events-none rounded-full border border-cyan-300/40 bg-indigo-500/10 shadow-[0_0_12px_rgba(99,102,241,0.3)] size-8 -ml-4 -mt-4 will-change-transform'
      }
    }

    const onMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY

      if (!isVisible) {
        isVisible = true
        container.style.opacity = '1'
      }

      // 1:1 Instant hardware-accelerated positioning for the center dot (Zero latency)
      const dotScale = isClicking ? 0.6 : 1
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(${dotScale})`

      // Fast hover check on interactive targets
      const target = e.target
      const interactive =
        target &&
        target.closest(
          'a, button, input, textarea, select, [role="button"], .interactive, article, label'
        )
      const nextHover = !!interactive
      if (nextHover !== isHovering) {
        isHovering = nextHover
        updateRingStyle()
      }
    }

    const onMouseDown = () => {
      isClicking = true
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(0.6)`
    }

    const onMouseUp = () => {
      isClicking = false
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(1)`
    }

    const onMouseLeave = () => {
      isVisible = false
      container.style.opacity = '0'
    }

    const onMouseEnter = () => {
      isVisible = true
      container.style.opacity = '1'
    }

    // High performance RAF loop using linear interpolation (LERP)
    // Lerp factor 0.25 guarantees instantaneous response with silky trailing aesthetics
    const render = () => {
      ringX += (mouseX - ringX) * 0.25
      ringY += (mouseY - ringY) * 0.25

      const ringScale = isHovering ? 1.25 : isClicking ? 0.75 : 1
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${ringScale})`

      animationFrameId = requestAnimationFrame(render)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mousedown', onMouseDown, { passive: true })
    window.addEventListener('mouseup', onMouseUp, { passive: true })
    document.documentElement.addEventListener('mouseleave', onMouseLeave)
    document.documentElement.addEventListener('mouseenter', onMouseEnter)

    animationFrameId = requestAnimationFrame(render)

    return () => {
      document.body.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      document.documentElement.removeEventListener('mouseleave', onMouseLeave)
      document.documentElement.removeEventListener('mouseenter', onMouseEnter)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-9999 opacity-0 transition-opacity duration-200"
      aria-hidden="true"
    >
      {/* Precision Core Dot (Zero latency, exact 1:1 cursor sync) */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none size-2 -ml-1 -mt-1 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] will-change-transform"
      />

      {/* Trailing Fluid Glow Ring (GPU interpolated) */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none size-8 -ml-4 -mt-4 rounded-full border border-cyan-300/40 bg-indigo-500/10 shadow-[0_0_12px_rgba(99,102,241,0.3)] will-change-transform"
      />
    </div>
  )
}
