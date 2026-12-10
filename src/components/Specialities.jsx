
import {
  HeartPulse,
  Activity,
  Pill,
  Baby,
  Stethoscope,
  Moon,
  Hospital,
  Footprints,
  Bone,
  ArrowUpRight,
} from 'lucide-react';

const specialties = [
  {
    title: 'Cardiology',
    description:
      'Administrative and revenue cycle support for cardiology practices, helping streamline billing and claims workflows.',
    icon: HeartPulse,
  },
  {
    title: 'Urgent Care',
    description:
      'Front desk, eligibility verification, and billing support to help urgent care facilities manage patient workflows.',
    icon: Activity,
  },
  {
    title: 'Specialty Pharmacy',
    description:
      'Operational and administrative assistance for specialty pharmacy providers and complex reimbursement workflows.',
    icon: Pill,
  },
  {
    title: 'Fertility Clinics',
    description:
      'Patient coordination, benefits verification, and authorization support for fertility care providers.',
    icon: Baby,
  },
  {
    title: 'OB-GYN',
    description:
      'Revenue cycle and administrative support designed for obstetrics and gynecology practices.',
    icon: Stethoscope,
  },
  {
    title: 'Sleep Labs',
    description:
      'Billing and administrative assistance for sleep centers, diagnostic testing, and related services.',
    icon: Moon,
  },
  {
    title: 'Multispecialty Practices',
    description:
      'Flexible support for practices managing multiple specialties, providers, and billing requirements.',
    icon: Hospital,
  },
  {
    title: 'Podiatry',
    description:
      'Claims processing and revenue cycle support for podiatry clinics and foot care specialists.',
    icon: Footprints,
  },
  {
    title: 'Chiropractic',
    description:
      'Administrative and billing assistance to help chiropractic practices manage claims and collections.',
    icon: Bone,
  },
];

export default function Specialties() {
  return (
    <section
      id="specialties"
      className="bg-[#111111] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Industries We Support
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Healthcare Specialties
            <span className="text-[#C6A15B]"> We Serve</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-400 sm:text-lg">
            Every healthcare specialty has unique operational and
            revenue cycle requirements. PMQ Healthcare Solutions
            provides flexible support tailored to your practice.
          </p>
        </div>

        {/* Specialty Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specialties.map((specialty) => {
            const Icon = specialty.icon;

            return (
              <div
                key={specialty.title}
                className="group rounded-2xl border border-white/10 bg-[#191919] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A15B]/60 hover:bg-[#201D17]"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#C6A15B]/10 text-[#C6A15B] transition-colors duration-300 group-hover:bg-[#C6A15B] group-hover:text-black">
                  <Icon size={28} strokeWidth={1.7} />
                </div>

                <h3 className="mb-3 text-xl font-semibold text-white">
                  {specialty.title}
                </h3>

                <p className="text-sm leading-7 text-gray-400">
                  {specialty.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#C6A15B]">
                  <span>Explore Support</span>
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <p className="mb-5 text-gray-400">
            Don't see your specialty listed?
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#C6A15B] px-7 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-[#D7B875]"
          >
            Discuss Your Requirements
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
