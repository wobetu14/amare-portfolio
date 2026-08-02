// ---------------------------------------------------------------------------
// Mock data for the Amare Consulting portfolio.
// This is a database-free React app — edit the values below to update content.
// ---------------------------------------------------------------------------

// Central contact details. CTA buttons use these to build tel:, mailto:, and
// WhatsApp (wa.me) links. Replace with the real numbers/emails when available.
export const contact = {
  name: 'Dr. Amare Tesfaw Hunegnaw',
  email: 'amare.hunegnaw@amareconsulting.com',
  // Digits only for tel:/wa.me links; `phoneDisplay` is what users see.
  phone: '+251900000000',
  phoneDisplay: '+251 900 000 000',
  whatsapp: '251900000000',
  linkedin: 'https://www.linkedin.com/in/amare-hunegnaw',
  location: 'Addis Ababa, Ethiopia',
  availability: 'Available for consultancy across Africa & beyond',
}

export const profile = {
  name: 'Dr. Amare Tesfaw Hunegnaw, PhD',
  shortName: 'Dr. Amare',
  title:
    'Senior International Consultant in Climate Change, Environment, Biodiversity Conservation, Agricultural Economics & MERL',
  tagline:
    'Delivering evidence-based solutions for sustainable development, environmental management, climate resilience, and agricultural transformation.',
  positioning:
    'Providing evidence-based consulting, research, training, and advisory services to governments, development partners, international organizations, research institutions, and the private sector across Africa and beyond.',
  // Compact stats for the hero band.
  stats: [
    { value: '15+', label: 'Years of experience' },
    { value: '40+', label: 'Projects delivered' },
    { value: '12+', label: 'Countries' },
    { value: '25+', label: 'Publications' },
  ],
}

export const about = {
  bio: [
    'Dr. Amare Tesfaw Hunegnaw is a senior international consultant with over fifteen years of experience bridging rigorous research and practical development outcomes across agriculture, nutrition, and the environment.',
    'His work spans climate-smart agriculture, food systems and nutrition, agricultural economics and agribusiness, biodiversity conservation, and monitoring, evaluation, research & learning (MERL). He partners with governments, development agencies, and the private sector to design, evaluate, and scale sustainable solutions.',
  ],
  qualifications: [
    'PhD in Environment and Development',
    'MSc in Agricultural Economics',
    'Assistant Professor',
    'Research Director',
  ],
  expertise: [
    'Agricultural Economics & Agribusiness',
    'Food Systems & Nutrition',
    'Climate-Smart Agriculture',
    'Environmental & Natural Resource Management',
    'Biodiversity Conservation',
    'Monitoring, Evaluation, Research & Learning',
    'Data Analytics, Econometrics & GIS',
    'Policy Advisory & Capacity Building',
  ],
  partners: ['USAID', 'Jhpiego', 'Save the Children', 'European Union', 'Universities'],
  memberships: [
    'International Association of Agricultural Economists',
    'Ethiopian Economics Association',
    'Society for Conservation Biology',
  ],
}

export const services = [
  {
    icon: '🌱',
    title: 'Agricultural Economics & Agribusiness',
    summary:
      'Feasibility, investment, and policy work that turns agricultural potential into bankable, sustainable enterprises.',
    items: ['Feasibility Studies', 'Investment Analysis', 'Agricultural Policy', 'Agribusiness Development'],
  },
  {
    icon: '🥗',
    title: 'Food Systems & Nutrition',
    summary:
      'Strengthening nutrition-sensitive value chains and food systems for healthier, more resilient communities.',
    items: ['Nutrition-Sensitive Agriculture', 'Value Chain Analysis', 'Food Security Assessments', 'Program Design'],
  },
  {
    icon: '🌍',
    title: 'Climate Change & Resilience',
    summary: 'Helping institutions anticipate, absorb, and adapt to a changing climate.',
    items: ['Vulnerability Assessments', 'Adaptation Planning', 'Climate Finance', 'Climate-Smart Agriculture'],
  },
  {
    icon: '🌳',
    title: 'Environment & Natural Resources',
    summary: 'Sustainable management of the ecosystems that underpin agriculture and livelihoods.',
    items: ['Environmental Planning', 'Ecosystem Services', 'Watershed Management', 'Environmental Economics'],
  },
  {
    icon: '🦋',
    title: 'Biodiversity Conservation & Restoration',
    summary: 'Science-based conservation and restoration that works with communities, not against them.',
    items: ['Biodiversity Assessments', 'Restoration Planning', 'Community Conservation'],
  },
  {
    icon: '🛡️',
    title: 'Environmental & Social Safeguards',
    summary: 'Rigorous impact and safeguard work that keeps projects compliant and communities protected.',
    items: ['ESIA', 'EIA', 'Social Impact Assessment', 'Livelihood Restoration Plans'],
  },
  {
    icon: '📊',
    title: 'Monitoring, Evaluation & Learning',
    summary: 'End-to-end MERL that generates credible evidence and drives adaptive decisions.',
    items: ['Baseline Studies', 'Midline & Endline Evaluations', 'Impact Assessments', 'M&E Systems'],
  },
  {
    icon: '🛰️',
    title: 'Data Analytics & Spatial Analysis',
    summary: 'Advanced analytics and geospatial insight that make complex data actionable.',
    items: ['Statistical Analysis', 'Econometrics', 'GIS & Remote Sensing', 'Machine Learning Applications'],
  },
]

export const projects = [
  {
    title: 'USAID Growth through Nutrition Project',
    client: 'USAID',
    country: 'Ethiopia',
    duration: '2019 – 2022',
    role: 'Senior Agricultural Economist & MERL Lead',
    achievements: [
      'Designed nutrition-sensitive agriculture interventions reaching 200,000+ households',
      'Built the M&E framework used for annual performance reporting',
    ],
  },
  {
    title: 'Research & Training Program',
    client: 'Save the Children',
    country: 'East Africa',
    duration: '2018 – 2020',
    role: 'Research Director',
    achievements: [
      'Led baseline and endline studies across four regions',
      'Trained 120+ field staff in research methodology and data quality',
    ],
  },
  {
    title: 'Project Evaluations Portfolio',
    client: 'European Union',
    country: 'Multiple (Africa)',
    duration: '2020 – 2023',
    role: 'Lead Evaluator',
    achievements: [
      'Delivered independent midline and endline evaluations for rural development programs',
      'Provided evidence-based recommendations adopted in follow-on funding',
    ],
  },
  {
    title: 'Livelihood Restoration Planning',
    client: 'Private Sector & Government',
    country: 'Ethiopia',
    duration: '2021 – 2022',
    role: 'Safeguards & Livelihoods Specialist',
    achievements: [
      'Prepared livelihood restoration plans compliant with international safeguards',
      'Facilitated community consultations and grievance mechanisms',
    ],
  },
  {
    title: 'Agricultural Value Chain Studies',
    client: 'Development Partners',
    country: 'Ethiopia & Kenya',
    duration: '2017 – 2019',
    role: 'Value Chain & Agribusiness Analyst',
    achievements: [
      'Mapped high-potential value chains and identified investment opportunities',
      'Produced agribusiness feasibility studies for smallholder cooperatives',
    ],
  },
  {
    title: 'Climate-Smart Agriculture Scale-Up',
    client: 'International NGO',
    country: 'Ethiopia',
    duration: '2022 – 2024',
    role: 'Climate & Agriculture Advisor',
    achievements: [
      'Developed adaptation planning tools for drought-prone regions',
      'Integrated climate finance mechanisms into program design',
    ],
  },
]

export const publications = [
  {
    type: 'Journal Article',
    title: 'Nutrition-sensitive agriculture and household dietary diversity in rural Ethiopia',
    outlet: 'Food Policy',
    year: 2023,
    abstract:
      'Examines how nutrition-sensitive agricultural interventions influence dietary diversity and food security among smallholder households.',
    doi: 'https://doi.org/10.0000/example.2023.001',
  },
  {
    type: 'Working Paper',
    title: 'Climate-smart agriculture adoption: evidence from drought-prone highlands',
    outlet: 'Development Economics Working Papers',
    year: 2022,
    abstract:
      'Analyzes the drivers and constraints of climate-smart practice adoption using panel data and econometric modeling.',
    doi: 'https://doi.org/10.0000/example.2022.014',
  },
  {
    type: 'Policy Brief',
    title: 'Financing adaptation: pathways for smallholder climate resilience',
    outlet: 'Policy Insights Series',
    year: 2023,
    abstract:
      'Synthesizes evidence on climate finance instruments and offers actionable recommendations for policymakers.',
    doi: 'https://doi.org/10.0000/example.2023.022',
  },
  {
    type: 'Technical Report',
    title: 'Impact evaluation of a rural development program in East Africa',
    outlet: 'Commissioned Report',
    year: 2021,
    abstract:
      'A mixed-methods impact evaluation measuring changes in income, productivity, and resilience outcomes.',
    doi: 'https://doi.org/10.0000/example.2021.007',
  },
]

export const training = [
  { name: 'Research Methodology', icon: '🔬' },
  { name: 'Proposal Writing', icon: '✍️' },
  { name: 'Monitoring & Evaluation', icon: '📈' },
  { name: 'STATA', icon: '📐' },
  { name: 'SPSS', icon: '🧮' },
  { name: 'R Programming', icon: '📊' },
  { name: 'GIS & Remote Sensing', icon: '🛰️' },
  { name: 'Climate Change Adaptation', icon: '🌦️' },
  { name: 'Environmental Impact Assessment', icon: '🌿' },
  { name: 'Econometrics', icon: '📉' },
]

export const testimonials = [
  {
    quote:
      'Dr. Amare brought analytical rigor and deep field understanding to our program. His evaluation shaped how we designed the next phase.',
    author: 'Program Director',
    org: 'International Development Partner',
  },
  {
    quote:
      'A rare combination of academic depth and practical delivery. The value chain study gave us a clear, fundable roadmap.',
    author: 'Country Lead',
    org: 'Agribusiness Investment Fund',
  },
  {
    quote:
      'His training transformed how our team approaches data and evidence. Professional, patient, and genuinely expert.',
    author: 'Research Manager',
    org: 'Regional Research Institute',
  },
]

export const clients = [
  'USAID',
  'Jhpiego',
  'Save the Children',
  'European Union',
  'Ministry of Agriculture',
  'Universities',
]

export const practiceAreas = [
  'Climate Change & Resilience',
  'Environment & Natural Resource Management',
  'Biodiversity Conservation',
  'Environmental & Social Safeguards',
  'Agricultural Economics & Agribusiness',
  'Monitoring, Evaluation, Research & Learning',
  'Data Analytics & GIS',
  'Sustainable Development & Policy Advisory',
]

// Section anchors used by the navbar for smooth scrolling.
export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'publications', label: 'Publications' },
  { id: 'training', label: 'Training' },
  { id: 'contact', label: 'Contact' },
]
