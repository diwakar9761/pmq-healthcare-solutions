import { Mail, MessageSquareText } from 'lucide-react'
import ContactForm from '../components/ContactForm'
import SectionHeading from '../components/SectionHeading'

export default function Contact() {
  return <>
    <section className="hero-bg py-16 text-white md:py-20">
      <div className="container-shell">
        <p className="eyebrow text-teal-200">LET'S CONNECT</p>
        <h1 className="mt-4 font-display text-4xl font-extrabold md:text-5xl">Start a conversation with PMQ.</h1>
        <p className="mt-5 max-w-2xl leading-8 text-white/70">Share your operational needs and the services you're interested in. Our team can discuss possible next steps.</p>
      </div>
    </section>
    <section className="section-pad bg-[#F7FAFB]">
      <div className="container-shell grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
        <div>
          <SectionHeading eyebrow="CONTACT PMQ" title="How can we support your team?" description="Use the consultation form to tell us about your organization and requirements." />
          <div className="mt-8 space-y-4">
            <div className="flex gap-3 rounded-2xl bg-white p-5"><Mail className="text-teal" /><div><p className="font-bold text-navy">Email</p><p className="mt-1 text-sm text-slate/60">Contact details to be configured</p></div></div>
            <div className="flex gap-3 rounded-2xl bg-white p-5"><MessageSquareText className="text-teal" /><div><p className="font-bold text-navy">Consultation</p><p className="mt-1 text-sm text-slate/60">Tell us which workflows need support.</p></div></div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  </>
}
