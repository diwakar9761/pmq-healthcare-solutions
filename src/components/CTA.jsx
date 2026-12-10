import { ArrowRight, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CTA() {
  return (
    <section className="px-5 pb-20">
      <div className="container-shell relative overflow-hidden rounded-[2rem] bg-navy px-7 py-14 text-center sm:px-14 md:py-16">
        <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full border-[40px] border-white/5" />
        <div className="absolute -bottom-40 -left-20 h-72 w-72 rounded-full bg-teal/20 blur-3xl" />
        <div className="relative mx-auto max-w-3xl">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-teal-300"><MessageCircle size={26} /></span>
          <h2 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Let's talk about your healthcare operations.</h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-white/65">Tell us where your team needs support. We'll connect with you to understand your requirements and discuss the next steps.</p>
          <Link to="/contact" className="btn-teal mt-8">Request a Consultation <ArrowRight size={17} /></Link>
        </div>
      </div>
    </section>
  )
}
