import { ArrowUpRight, HeartHandshake, Target, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from './SectionHeading'

const values = [
  { Icon: Users, title: 'Experienced people', text: 'A team with practical experience across healthcare revenue cycle workflows.' },
  { Icon: Target, title: 'Process-minded delivery', text: 'Structured work queues, clear responsibilities and consistent follow-through.' },
  { Icon: HeartHandshake, title: 'Collaborative support', text: 'A service approach built around each provider’s operational requirements.' },
]

export default function AboutSection() {
  return (
    <section className="section-pad">
      <div className="container-shell grid items-center gap-14 lg:grid-cols-2">
        <div className="relative">
          <img src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1100&q=85" alt="Healthcare team discussing patient administration workflows" className="h-[430px] w-full rounded-[2rem] object-cover" />
          <div className="absolute -bottom-7 -right-4 max-w-[230px] rounded-2xl bg-teal p-5 text-white shadow-soft sm:-right-7">
            <p className="font-display text-2xl font-extrabold">People-first</p>
            <p className="mt-1 text-sm text-white/80">Healthcare operations support</p>
          </div>
        </div>
        <div className="pt-4 lg:pl-4">
          <SectionHeading eyebrow="ABOUT PMQ HEALTHCARE" title="Supporting the people behind better healthcare." description="PMQ Healthcare Solutions works alongside healthcare providers to support essential administrative and revenue cycle activities. Our goal is to help teams manage operational workloads with clarity, consistency and care." />
          <div className="mt-8 space-y-5">
            {values.map(({ Icon, title, text }) => <div key={title} className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ice-blue text-teal"><Icon size={21} /></span><div><h3 className="font-bold text-navy">{title}</h3><p className="mt-1 text-sm leading-6 text-slate/65">{text}</p></div></div>)}
          </div>
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 font-bold text-teal hover:gap-3">More About PMQ <ArrowUpRight size={17} /></Link>
        </div>
      </div>
    </section>
  )
}
