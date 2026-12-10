import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ServiceCard({ service, index }) {
  const { Icon, number, title, description, details } = service
  return (
    <motion.article initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.45, delay: index * 0.07 }} className="service-card group">
      <div className="flex items-start justify-between">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ice-blue text-teal transition group-hover:bg-teal group-hover:text-white"><Icon size={26} strokeWidth={1.8} /></span>
        <span className="font-display text-sm font-bold tracking-widest text-slate/25">{number}</span>
      </div>
      <h3 className="mt-7 font-display text-xl font-bold leading-snug text-navy">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate/65">{description}</p>
      <ul className="mt-5 space-y-2 border-t border-slate/10 pt-5">
        {details.slice(0, 3).map((detail) => <li key={detail} className="flex gap-2 text-xs leading-5 text-slate/65"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />{detail}</li>)}
      </ul>
      <a href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-teal transition group-hover:gap-3">Discuss this service <ArrowUpRight size={16} /></a>
    </motion.article>
  )
}
