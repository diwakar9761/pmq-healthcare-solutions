import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="hero-bg relative overflow-hidden">
      <div className="container-shell grid items-center gap-12 py-16 md:py-24 lg:min-h-[660px] lg:grid-cols-[1.03fr_.97fr] lg:py-20">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="eyebrow text-teal-200">YOUR HEALTHCARE OPERATIONS PARTNER</p>
          <h1 className="mt-5 max-w-2xl font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl xl:text-[3.65rem]">
            Simplifying Healthcare Operations. <span className="text-teal-300">Strengthening Revenue Performance.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/70 md:text-lg">
            Reliable healthcare administrative and revenue cycle solutions for hospitals, clinics and medical practices.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#solutions" className="btn-teal">Explore Solutions <ArrowRight size={17} /></a>
            <Link to="/contact" className="btn-outline-light">Schedule a Consultation</Link>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/70">
            <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-teal-300" /> Experienced RCM team</span>
            <span className="flex items-center gap-2"><ShieldCheck size={17} className="text-teal-300" /> Process-focused support</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }} className="relative mx-auto w-full max-w-[590px]">
          <div className="absolute -left-6 -top-6 h-36 w-36 rounded-full border border-teal-300/25" />
          <div className="absolute -bottom-7 -right-5 h-40 w-40 rounded-full bg-teal/30 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-2 shadow-2xl backdrop-blur-sm">
            <img
              src="https://images.unsplash.com/photo-155 의료"
              onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85' }}
              alt="Healthcare professionals collaborating in a modern clinical environment"
              className="h-[360px] w-full rounded-[1.5rem] object-cover sm:h-[440px]"
            />
            <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/50 bg-white/95 p-4 shadow-xl backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-ice-blue text-teal"><ShieldCheck size={23} /></span>
                <div><p className="font-bold text-navy">Support behind better operations</p><p className="mt-1 text-xs text-slate/60">Thoughtful workflows. Dependable people.</p></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="absolute -right-32 top-20 h-80 w-80 rounded-full border border-white/5" />
    </section>
  )
}
