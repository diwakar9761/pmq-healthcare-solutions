import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ChevronDown, Plus } from 'lucide-react'
import { services } from '../data/services'
import { specialties } from '../data/specialties'

const navClass = ({ isActive }) =>
  `text-sm font-semibold transition hover:text-teal ${isActive ? 'text-teal' : 'text-navy'}`

export default function Header() {
  const [open, setOpen] = useState(false)
  const [solutionsOpen, setSolutionsOpen] = useState(false)

  const closeMenu = () => {
    setOpen(false)
    setSolutionsOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate/5 bg-white/95 backdrop-blur-xl">
      <div className="container-shell flex h-[78px] items-center justify-between">
        <Link to="/" onClick={closeMenu} className="flex items-center gap-3" aria-label="PMQ Healthcare Solutions home">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy text-white shadow-soft">
            <Plus size={29} strokeWidth={3.2} className="text-teal-300" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl font-extrabold tracking-tight text-navy">PMQ</span>
            <span className="block text-[9px] font-bold tracking-[0.18em] text-teal">HEALTHCARE SOLUTIONS</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          <NavLink to="/" className={navClass}>Home</NavLink>
          <NavLink to="/about" className={navClass}>About Us</NavLink>
          <div className="group relative">
            <button className="flex items-center gap-1 text-sm font-semibold text-navy transition hover:text-teal" onClick={() => setSolutionsOpen(!solutionsOpen)}>
              Solutions <ChevronDown size={15} />
            </button>
            <div className="invisible absolute left-0 top-full mt-4 w-80 translate-y-2 rounded-2xl border border-slate/10 bg-white p-2 opacity-0 shadow-soft transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              {services.map((service) => (
                <a key={service.number} href="/#solutions" className="block rounded-xl px-4 py-3 text-sm font-medium text-slate hover:bg-ice-blue hover:text-teal">
                  {service.title}
                </a>
              ))}
            </div>
          </div>
          <a href="/#why-pmq" className="text-sm font-semibold text-navy transition hover:text-teal">Why Choose Us</a>
          <NavLink to="/contact" className={navClass}>Contact</NavLink>
        </nav>

        <Link to="/contact" className="btn-primary hidden lg:inline-flex">Request a Consultation <span aria-hidden="true">→</span></Link>
        <button className="rounded-lg p-2 text-navy lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-slate/10 bg-white px-6 py-5 lg:hidden" aria-label="Mobile navigation">
          <div className="container-shell flex flex-col gap-5">
            <Link to="/" onClick={closeMenu} className="font-semibold text-navy">Home</Link>
            <Link to="/about" onClick={closeMenu} className="font-semibold text-navy">About Us</Link>
            <button onClick={() => setSolutionsOpen(!solutionsOpen)} className="flex items-center justify-between text-left font-semibold text-navy">
              Solutions <ChevronDown size={16} />
            </button>
            {solutionsOpen && <div className="flex flex-col gap-3 border-l-2 border-teal pl-4">{services.map((service) => <a key={service.number} href="/#solutions" onClick={closeMenu} className="text-sm text-slate/80">{service.title}</a>)}</div>}
            <a href="/#why-pmq" onClick={closeMenu} className="font-semibold text-navy">Why Choose Us</a>
            <Link to="/contact" onClick={closeMenu} className="font-semibold text-navy">Contact</Link>
            <Link to="/contact" onClick={closeMenu} className="btn-primary w-full">Request a Consultation →</Link>
          </div>
        </nav>
      )}
    </header>
  )
}
