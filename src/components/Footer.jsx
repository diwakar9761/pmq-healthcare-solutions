import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone, Plus } from 'lucide-react'
import { services } from '../data/services'

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link to="/" className="mb-5 inline-flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-teal"><Plus size={29} strokeWidth={3} /></span>
            <span><strong className="block font-display text-xl">PMQ</strong><small className="text-[9px] font-bold tracking-[.16em] text-teal-300">HEALTHCARE SOLUTIONS</small></span>
          </Link>
          <p className="max-w-sm text-sm leading-7 text-white/65">Healthcare administrative and revenue cycle support designed to help providers build more organized, efficient operations.</p>
        </div>
        <div>
          <h3 className="footer-heading">Explore</h3>
          <div className="flex flex-col gap-3 text-sm text-white/65">
            <Link to="/" className="hover:text-teal-300">Home</Link>
            <Link to="/about" className="hover:text-teal-300">About Us</Link>
            <a href="/#solutions" className="hover:text-teal-300">Our Solutions</a>
            <Link to="/contact" className="hover:text-teal-300">Contact</Link>
          </div>
        </div>
        <div>
          <h3 className="footer-heading">Our Solutions</h3>
          <div className="flex flex-col gap-3 text-sm text-white/65">
            {services.map((service) => <a key={service.number} href="/#solutions" className="hover:text-teal-300">{service.title}</a>)}
          </div>
        </div>
        <div>
          <h3 className="footer-heading">Get in touch</h3>
          <div className="flex flex-col gap-4 text-sm text-white/65">
            <p className="flex items-start gap-3"><Mail size={17} className="mt-0.5 shrink-0 text-teal-300" /> Contact details to be added</p>
            <p className="flex items-start gap-3"><Phone size={17} className="mt-0.5 shrink-0 text-teal-300" /> Phone number to be added</p>
            <p className="flex items-start gap-3"><MapPin size={17} className="mt-0.5 shrink-0 text-teal-300" /> Business address to be added</p>
            <Link to="/contact" className="inline-flex items-center gap-2 font-semibold text-teal-300 hover:text-white">Request a consultation <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-shell flex flex-col justify-between gap-3 py-5 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} PMQ Healthcare Solutions. All rights reserved.</p>
          <p>Healthcare operations support with a people-first approach.</p>
        </div>
      </div>
    </footer>
  )
}
