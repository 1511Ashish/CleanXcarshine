import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Button({ children, to, onClick, outline = false, type = 'button' }: { children: ReactNode; to?: string; onClick?: () => void; outline?: boolean; type?: 'button' | 'submit' }) {
  const className = `button ${outline ? 'button-outline' : ''}`
  return to ? <Link className={className} to={to}>{children}<ArrowRight size={16} /></Link> : <button type={type} onClick={onClick} className={className}>{children}<ArrowRight size={16} /></button>
}
