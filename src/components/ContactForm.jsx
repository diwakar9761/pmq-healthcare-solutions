import { useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import { services } from '../data/services'

const initial = { name: '', email: '', organization: '', phone: '', interested: [], message: '' }

export default function ContactForm() {
  const [form, setForm] = useState(initial)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value })
  const toggleService = (title) => setForm((current) => ({
    ...current,
    interested: current.interested.includes(title)
      ? current.interested.filter((item) => item !== title)
      : [...current.interested, title],
  }))

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    if (!form.name.trim() || !form.email.trim() || !form.organization.trim()) {
      setError('Please complete your name, work email and organization.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.')
      return
    }
    // Demo-only: connect this handler to a secure backend or CRM before launch.
    setSubmitted(true)
  }

  if (submitted) return <div className="rounded-2xl border border-teal/20 bg-ice-blue p-8 text-center"><CheckCircle2 className="mx-auto text-teal" size={42} /><h3 className="mt-4 font-display text-2xl font-bold text-navy">Thank you for reaching out.</h3><p className="mt-2 text-sm leading-6 text-slate/70">Your form passed the local validation demo. The website still needs a backend or CRM connection before enquiries can be delivered to PMQ.</p><button onClick={() => { setForm(initial); setSubmitted(false) }} className="mt-5 font-bold text-teal">Submit another enquiry</button></div>

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-slate/10 bg-white p-6 shadow-soft sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" value={form.name} onChange={update} placeholder="Your full name" required />
        <Field label="Work email" name="email" type="email" value={form.email} onChange={update} placeholder="you@organization.com" required />
        <Field label="Organization" name="organization" value={form.organization} onChange={update} placeholder="Hospital, clinic or practice" required />
        <Field label="Phone" name="phone" type="tel" value={form.phone} onChange={update} placeholder="+1 (___) ___-____" />
      </div>
      <fieldset className="mt-6">
        <legend className="mb-3 text-sm font-bold text-navy">Services Interested In</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {services.map(({ title }) => <label key={title} className="flex cursor-pointer items-start gap-2 text-sm text-slate/75"><input type="checkbox" checked={form.interested.includes(title)} onChange={() => toggleService(title)} className="mt-0.5 accent-teal" />{title}</label>)}
        </div>
      </fieldset>
      <label className="mt-6 block text-sm font-bold text-navy">Message<textarea name="message" value={form.message} onChange={update} rows="4" placeholder="Tell us a little about your requirements..." className="form-input mt-2 resize-y" /></label>
      {error && <p role="alert" className="mt-4 text-sm font-semibold text-red-600">{error}</p>}
      <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">Submit Consultation Request <Send size={16} /></button>
      <p className="mt-4 text-xs leading-5 text-slate/50">Please do not include patient names, medical records or other protected health information in this form.</p>
    </form>
  )
}

function Field({ label, name, value, onChange, placeholder, type = 'text', required = false }) {
  return <label className="block text-sm font-bold text-navy">{label}{required && <span className="text-teal"> *</span>}<input className="form-input mt-2" name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} required={required} /></label>
}
