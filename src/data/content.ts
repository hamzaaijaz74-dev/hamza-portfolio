// ALL personal content lives here. Edit this file to change anything on the site.

export const owner = {
  name: 'Mohammad Hamza Mangrio',
  shortName: 'Hamza',
  title: 'GoHighLevel & AI Automation Strategist',
  role: 'Senior Account Manager at BRAINBOYS AI',
  tagline: 'I turn complex manual processes into streamlined, automated engines that drive growth.',
  location: 'Karachi, Sindh, Pakistan',
  email: 'm.hamzamangrio1997@gmail.com',
  whatsappNumber: '923368016634',
  whatsappDisplay: '+92 336 8016634',
  linkedin: 'https://www.linkedin.com/in/mohammad-hamza-mangrio-38290144a/',
  company: 'https://www.brainboys.ai',
}

export const whatsappLink = `https://wa.me/${owner.whatsappNumber}?text=${encodeURIComponent(
  'Hi Hamza, I saw your portfolio and would like to talk.'
)}`

// Web3Forms access key. Safe to be public: it can only send mail to the email it was created for.
// To override on Vercel, add env var VITE_WEB3FORMS_KEY.
export const WEB3FORMS_KEY: string =
  (import.meta as any).env?.VITE_WEB3FORMS_KEY || 'ac84f60b-ae8d-4ee6-8218-25f4fe784c58'

export const about = {
  heading: 'Systems that run your business while you focus on growth.',
  body: [
    "I'm a dedicated GoHighLevel (GHL) expert focused on building high-converting systems for businesses. I specialize in CRM architecture and lead management, turning manual processes into automated engines.",
    'My goal is simple: build smart, results-driven systems so you can focus on your business while the technology handles the rest.',
  ],
  points: [
    { title: 'GHL Mastery', text: 'Full CRM setup, funnel building, websites and CMS management.' },
    { title: 'Advanced Automations', text: 'Seamless workflows with n8n, Make.com and Zapier connecting your tools.' },
    { title: 'Sales Optimization', text: 'Automated bookings and lead nurturing so no opportunity slips away.' },
  ],
}

export const stats = [
  { value: 50, suffix: '+', label: 'GHL projects delivered' },
  { value: 18, suffix: '', label: 'Websites built' },
  { value: 14, suffix: '', label: 'Sales funnels' },
  { value: 11, suffix: '', label: 'White-label setups' },
]

export const skills = [
  'GoHighLevel', 'CRM Architecture', 'Funnels & Websites', 'White-Labelling', 'SaaS Setup',
  'n8n', 'Make.com', 'Zapier', 'ClickFunnels', 'Webhooks & APIs',
  'Voice AI (Vapi, Retell)', 'Conversation AI', 'OpenAI', 'ManyChat',
  'SendGrid', 'A2P 10DLC', 'Stripe', 'WhatsApp', 'DisputeFox', 'Lead Scoring',
  'Whimsical Flowcharts', 'SOP Documentation',
]

export const tools = [
  'GoHighLevel', 'n8n', 'Make.com', 'Zapier', 'Vapi', 'Retell AI', 'OpenAI',
  'Stripe', 'SendGrid', 'ManyChat', 'ClickFunnels', 'Whimsical',
]

export const experience = [
  {
    role: 'Senior Account Manager',
    company: 'BRAINBOYS AI',
    period: 'Sep 2026 - Present',
    place: 'Karachi, Pakistan',
    points: [
      'Lead end-to-end client account management, retention and technical automation delivery for agency and enterprise clients.',
      'Bridge clients and engineering teams, turning business goals into scalable GHL CRM architectures and AI workflows.',
      'Oversee n8n, Make.com and Zapier integrations and Voice/Chat AI agents (Vapi, Retell AI, OpenAI) for lead qualification and appointment setting.',
      'Run technical onboarding, system audits, A2P 10DLC compliance reviews and performance reporting.',
    ],
  },
  {
    role: 'GHL Expert',
    company: 'Syncjourney',
    period: 'May 2025 - Sep 2026',
    place: 'On-site',
    points: [
      'Architected full-scale GHL ecosystems, sub-accounts and white-label SaaS setups for international agencies.',
      'Built multi-stage lead intake, dynamic lead scoring and nurture sequences across real estate, construction, insurance and credit repair.',
      'Built AI chat and voice agents with time-based inbound IVR routing and automated appointment setting.',
      'Integrated DisputeFox, Stripe, WhatsApp and SendGrid via Zapier, Make.com, n8n and custom webhooks.',
      'Audited SendGrid configs, managed A2P 10DLC registrations and wrote SOPs and architecture flowcharts.',
    ],
  },
]

export const education = [
  { school: 'SM Boys College', degree: 'Intermediate, Computer Science', period: '2014 - 2016' },
  { school: 'Ibrahim Ali Bhai Boys Secondary School', degree: 'Matric, Computer Science', period: '2013 - 2014' },
]

const img = (f: string) => `https://www.brainboys.ai/portfolio/projects/${f}`

export const projects = [
  { title: 'Blueprint Barbers', type: 'GHL Website', url: 'https://blueprintbarbersorlando.com/', image: img('blueprint-barbers.webp') },
  { title: 'Voila Skin', type: 'GHL Website', url: 'https://voilaskin.co/', image: img('voila-skin.webp') },
  { title: 'Woodstock Podcast Studio', type: 'GHL Website', url: 'https://woodstockpodcaststudio.com/', image: img('woodstock-podcast-studio.webp') },
  { title: 'Sod City', type: 'GHL Website', url: 'https://sodcitycf.com/', image: img('sod-city.webp') },
  { title: 'Nexus 360 AI', type: 'GHL Website', url: 'https://nexus360ai.com/', image: img('nexus360ai.webp') },
  { title: 'Wealthy Wisdom Solutions', type: 'GHL Website', url: '', image: img('wealthy-wisdom-solutions.webp') },
  { title: 'Pale Horse Barbell', type: 'Squarespace', url: 'https://www.palehorsebarbell.com/', image: img('pale-horse-barbell.webp') },
  { title: 'Real Street Capital', type: 'Webflow', url: 'https://realstreetcapital.com/', image: img('real-street-capital.webp') },
]

export const caseStudies = [
  {
    title: 'Appointment Automation System',
    text: 'One GHL workflow handling three scenarios: new booking, cancel/reschedule and no-show, with confirmations, email and SMS reminders, notifications and follow-ups.',
  },
  {
    title: 'Anti-Loop Shield for AI Agents',
    text: 'Fixed a trigger-keyword loop that kept restarting automations. It checks contact history, bypasses the trigger and hands off to the AI agent smoothly.',
  },
  {
    title: 'End-to-end CRM Architecture',
    text: 'Lead capture, follow-up, pipeline management and reporting connected into one reliable system.',
  },
  {
    title: 'Automation Mind Maps',
    text: 'Whimsical flowcharts and system architecture diagrams used for clean client handoffs.',
  },
]

export const services = [
  { title: 'GHL CRM Setup', text: 'Full setup and customization of GoHighLevel for how you actually operate.' },
  { title: 'Funnels & Websites', text: 'High-converting funnel pages and websites built inside GoHighLevel.' },
  { title: 'Workflow Automation', text: 'Lead nurturing and follow-ups that run on time, every time.' },
  { title: 'APIs & Webhooks', text: 'n8n, Make.com and Zapier integrations that connect your whole stack.' },
  { title: 'AI Voice & Chat Agents', text: 'Lead qualification and appointment setting with Vapi, Retell AI and OpenAI.' },
  { title: 'White-Label & SaaS', text: 'Branded CRM and SaaS agency setups ready to deploy.' },
  { title: 'Pipelines & Reporting', text: 'Sales pipeline design, lead tracking and clear reporting.' },
  { title: 'Compliance & Deliverability', text: 'A2P 10DLC registration and SendGrid audits that fix SMS and email delivery.' },
]

export const clients = [
  'autoflow-ai', 'revibe', 'blind-blaming', 'entreagents-ai', 'c3pi', 'nexus360ai', 'sod-city', 'blueprint-barbers',
].map((f) => ({ name: f, src: `https://www.brainboys.ai/portfolio/clients/${f}.png` }))

export const testimonials = [
  {
    quote: 'Professional, efficient, and exactly what I needed. The automation system works perfectly, and the workflow execution was smooth and highly reliable.',
    who: 'Membership data automation',
  },
  {
    quote: 'Fast delivery, clean branding, and everything matched exactly with my visual guidelines. The CRM looks completely transformed and professionally white-labeled.',
    who: 'CRM white-labelling',
  },
  {
    quote: 'Solid execution, organized workflow, and a clear understanding of the entire SaaS structure. Everything was delivered exactly as required and ready to deploy.',
    who: 'SaaS agency setup',
  },
]
