import { services } from '../data/services'
import SectionHeading from './SectionHeading'
import ServiceCard from './ServiceCard'

export default function Services() {
  return (
    <section id="solutions" className="section-pad bg-[#F7FAFB]">
      <div className="container-shell">
        <SectionHeading centered eyebrow="WHAT WE DO" title="Healthcare solutions built around your workflow" description="Practical administrative and revenue cycle support to help your team stay focused on patients and day-to-day operations." />
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => <ServiceCard key={service.number} service={service} index={index} />)}
        </div>
      </div>
    </section>
  )
}
