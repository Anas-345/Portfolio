import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function onScroll(){ setVisible(window.scrollY > 500)}
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <a
      href="#home"
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 hidden sm:flex size-11 items-center justify-center rounded-full border border-rose-400/40 bg-[#19070c]/90 text-rose-200 shadow-[0_0_25px_rgba(225,29,72,0.4)] backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-rose-500 hover:text-white hover:shadow-[0_0_35px_rgba(225,29,72,0.7)]"
    >
      <ArrowUp className="size-4.5 text-amber-300" />
    </a>
  )
}

