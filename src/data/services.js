import { Headset, ShieldCheck, ClipboardCheck, FileSearch, TrendingUp } from 'lucide-react'

export const services = [
  {
    number: '01',
    title: 'Virtual Assistant & Front Desk Support',
    description: 'Create a smoother patient experience with dependable administrative support, appointment coordination and front-desk assistance.',
    details: ['Appointment scheduling and reminders', 'Inbound and outbound patient calls', 'Patient registration support', 'Administrative coordination and follow-ups'],
    Icon: Headset,
  },
  {
    number: '02',
    title: 'Eligibility & Benefits Verification',
    description: 'Help reduce avoidable coverage surprises with timely insurance eligibility and benefits checks before appointments.',
    details: ['Insurance eligibility checks', 'Coverage and plan verification', 'Copay, deductible and coinsurance review', 'Documentation of verification outcomes'],
    Icon: ShieldCheck,
  },
  {
    number: '03',
    title: 'Prior Authorization',
    description: 'Support authorization workflows with organized documentation, submission tracking and consistent payer follow-up.',
    details: ['Authorization requirement checks', 'Clinical documentation coordination', 'Request submission and status tracking', 'Payer follow-ups and communication'],
    Icon: ClipboardCheck,
  },
  {
    number: '04',
    title: 'Denial Management',
    description: 'Bring structure to denied claims through denial review, issue identification, correction coordination and appeal support.',
    details: ['Denial reason and trend review', 'Claim correction coordination', 'Appeal preparation support', 'Resubmission tracking and reporting'],
    Icon: FileSearch,
  },
  {
    number: '05',
    title: 'Accounts Receivable Management',
    description: 'Support healthier revenue workflows with focused aging review, payer follow-ups and outstanding claim tracking.',
    details: ['AR aging review and prioritization', 'Insurance claim status follow-ups', 'Outstanding balance tracking', 'Workqueue updates and reporting'],
    Icon: TrendingUp,
  },
]
