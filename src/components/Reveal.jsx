import { useEffect, useRef, useState } from 'react'

export default function Reveal({
  children,
  delay = 0,
  duration = 750,
  direction = 'up', // 'up' | 'down' | 'left' | 'right' | 'scale'
  className = '',
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const getInitialTransform = () => {
    switch (direction) {
      case 'up':
        return 'translate3d(0, 36px, 0) scale(0.97)'
      case 'down':
        return 'translate3d(0, -36px, 0) scale(0.97)'
      case 'left':
        return 'translate3d(40px, 0, 0)'
      case 'right':
        return 'translate3d(-40px, 0, 0)'
      case 'scale':
        return 'scale(0.9) translate3d(0, 20px, 0)'
      default:
        return 'translate3d(0, 30px, 0)'
    }
  }

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)', // Smooth Apple-style spring curve
        transform: visible ? 'translate3d(0, 0, 0) scale(1)' : getInitialTransform(),
        opacity: visible ? 1 : 0,
        filter: visible ? 'blur(0px)' : 'blur(4px)',
      }}
      className={`transition-all ${className}`}
    >
      {children}
    </div>
  )
}
