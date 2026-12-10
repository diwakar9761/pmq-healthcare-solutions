import { ArrowRight, ClipboardList, MessagesSquare, Settings2, TrendingUp } from 'lucide-react'
import SectionHeading from './SectionHeading'

const steps = [
  { Icon: MessagesSquare, title: 'Understand', text: 'Learn about your organization, workflows and service requirements.' },
  { Icon: ClipboardList, title: 'Plan', text: 'Agree on scope, responsibilities, communication and operating procedures.' },
  { Icon: Settings2, title: 'Onboard', text: 'Prepare the team and establish the agreed workflow.' },
  { Icon: TrendingUp, title: 'Support & review', text: 'Deliver assigned work and review progress together.' },
]

export default function Process() {
  return (
    <section className="section-pad bg-ice-blue/55">
      <div className="container-shell">
        <SectionHeading centered eyebrow="HOW WE WORK" title="A clear path from onboarding to ongoing support" description="A collaborative process helps align our team with your operational priorities." />
        <div className="mt-14 grid gap-8 md:grid-cols-4">
          {steps.map(({ Icon, title, text }, index) => <div key={title} className="relative text-center">
            <div className="relative mx-auto grid h-[76px] w-[76px] place-items-center rounded-3xl bg-white text-teal shadow-soft"><Icon size={30} /><span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-navy text-xs font-bold text-white">{index + 1}</span></div>
            <h3 className="mt-5 font-display text-lg font-bold text-navy">{title}</h3><p className="mx-auto mt-2 max-w-[240px] text-sm leading-7 text-slate/65">{text}</p>
            {index < 3 && <ArrowRight className="absolute -right-5 top-7 hidden text-teal/40 md:block" size={22} />}
          </div>)}
        </div>
      </div>
    </section>
  )
}
