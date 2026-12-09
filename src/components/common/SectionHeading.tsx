import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function SectionHeading({ eyebrow, title, link, to }: { eyebrow: string; title: string; link?: string; to?: string }) {
  return <div className="section-head"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{link && to && <Link className="text-link" to={to}>{link} <ArrowRight size={15} /></Link>}</div>
}
