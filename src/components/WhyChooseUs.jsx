import { BadgeCheck, Clock3, Network, UsersRound } from 'lucide-react'
import SectionHeading from './SectionHeading'

const points = [
  { Icon: UsersRound, title: 'Experienced RCM team', text: 'People who understand the importance of accurate, timely healthcare administrative workflows.' },
  { Icon: Network, title: 'Flexible support model', text: 'Services can be aligned with your practice needs, processes and agreed scope.' },
  { Icon: BadgeCheck, title: 'Quality-focused approach', text: 'Defined procedures, careful documentation and consistent work review.' },
  { Icon: Clock3, title: 'Reliable follow-through', text: 'Organized task tracking and regular communication around work in progress.' },
]

export default function WhyChooseUs() {
  return (
    <section id="why-pmq" className="section-pad">
      <div className="container-shell">
        <SectionHeading centered eyebrow="THE PMQ DIFFERENCE" title="A dependable extension of your healthcare team" description="We focus on the operational details that help healthcare organizations keep work moving and teams informed." />
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {points.map(({ Icon, title, text }) => <div key={title} className="text-center"><span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-ice-blue text-teal"><Icon size={28} strokeWidth={1.7} /></span><h3 className="mt-5 font-display text-lg font-bold text-navy">{title}</h3><p className="mt-2 text-sm leading-7 text-slate/65">{text}</p></div>)}
        </div>
      </div>
    </section>
  )
}
