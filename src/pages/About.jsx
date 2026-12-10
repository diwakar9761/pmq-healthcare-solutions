import { motion } from 'framer-motion'
import { HeartHandshake, ShieldCheck, Target } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import CTA from '../components/CTA'

export default function About() {
  return <>
    <section className="hero-bg py-20 text-white md:py-28">
      <div className="container-shell">
        <p className="eyebrow text-teal-200">ABOUT PMQ HEALTHCARE SOLUTIONS</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight md:text-5xl">Supporting healthcare teams with thoughtful operational support.</h1>
        <p className="mt-6 max-w-2xl leading-8 text-white/70">We partner with healthcare organizations to support administrative and revenue cycle workflows with a people-first, process-focused approach.</p>
      </div>
    </section>
    <section className="section-pad">
      <div className="container-shell grid gap-12 lg:grid-cols-2 lg:items-center">
        <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85" alt="Healthcare professionals collaborating" className="h-[400px] w-full rounded-3xl object-cover" />
        <div><SectionHeading eyebrow="WHO WE ARE" title="A partner focused on the work behind care" description="PMQ Healthcare Solutions is being built around a simple idea: healthcare providers should have dependable operational support so their teams can stay focused on delivering care. We work to understand each organization's workflows and provide support aligned with its needs." /></div>
      </div>
    </section>
    <section className="section-pad bg-[#F7FAFB]">
      <div className="container-shell"><SectionHeading centered eyebrow="OUR APPROACH" title="The principles behind our work" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[{ Icon: HeartHandshake, title: 'Partnership', text: 'Listen first, communicate clearly and work collaboratively.' }, { Icon: ShieldCheck, title: 'Responsibility', text: 'Respectful handling of workflows, documentation and agreed procedures.' }, { Icon: Target, title: 'Consistency', text: 'Focus on organized execution, follow-through and continuous review.' }].map(({ Icon, title, text }) => <motion.div key={title} whileHover={{ y: -5 }} className="rounded-2xl bg-white p-7 shadow-soft"><Icon className="text-teal" size={30} /><h3 className="mt-5 font-display text-xl font-bold text-navy">{title}</h3><p className="mt-2 text-sm leading-7 text-slate/65">{text}</p></motion.div>)}
        </div>
      </div>
    </section>
    <CTA />
  </>
}
