import { useEffect, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

export function FloatingBookButton() {
  const [visible, setVisible] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setVisible(false)
    if (pathname !== '/') return
    const hero = document.querySelector('.hero')
    if (!hero) return
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), { threshold: 0 })
    observer.observe(hero)
    return () => observer.disconnect()
  }, [pathname])

  return <Link aria-hidden={!visible} tabIndex={visible ? 0 : -1} className={`mobile-book${visible ? ' is-visible' : ''}`} to="/booking"><Sparkles size={15} /> Book an appointment</Link>
}
