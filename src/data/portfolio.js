// ---------------------------------------------------------------------------
// Mock data for the Amare Consulting portfolio.
// This is a database-free React app — edit the values below to update content.
// ---------------------------------------------------------------------------

// Central contact details. CTA buttons use these to build tel:, mailto:, and
// WhatsApp (wa.me) links.
export const contact = {
  name: 'Dr. Amare Tesfaw Hunegnaw',
  email: 'amaretesfaw98@gmail.com',
  // Digits only for tel:/wa.me links; `phoneDisplay` is what users see.
  phone: '+251911863855',
  phoneDisplay: '+251 911 863 855',
  phoneAlt: '+251913233094',
  phoneAltDisplay: '+251 913 233 094',
  whatsapp: '251913233094',
  linkedin: 'https://www.linkedin.com/in/amare-hunegnaw',
  location: 'Debre Markos, Ethiopia',
  availability: 'Available for consultancy across Africa & beyond',
}

// Profile photo — imported so Vite resolves and fingerprints the URL, which
// renders reliably in dev and in the production build under any base path.
// A copy also lives in /public/assets.
import amarePhoto from '../assets/amare-tesfaw.jpg'
export const profilePhoto = amarePhoto

export const profile = {
  name: 'Amare Tesfaw Hunegnaw, PhD',
  shortName: 'Dr. Amare',
  // Formal short-form name shown in the navbar logo, hero chat heading, and About aside.
  displayName: 'Amare Tesfaw, PhD',
  title:
    'Assistant Professor & Senior International Consultant — Agriculture, Nutrition, Climate Change, Agribusiness, Agricultural Economics & Environment',
  tagline:
    'Over 15 years as a university lecturer, researcher, and international consultant — delivering evidence-based solutions for sustainable development, food and nutrition security, climate resilience, and agricultural transformation.',
  positioning:
    'Providing evidence-based consulting, research, training, and advisory services to governments, development partners, international organizations, research institutions, and the private sector across Africa and beyond.',
  // Compact stats for the hero band.
  stats: [
    { value: '15+', label: 'Years in academia & consulting' },
    { value: '40+', label: 'Projects delivered' },
    { value: '19+', label: 'Publications' },
    { value: '10+', label: 'Partner organizations' },
  ],
}

export const about = {
  bio: [
    'Amare Tesfaw Hunegnaw, PhD, is an assistant professor and senior international consultant with over fifteen years of experience as a university lecturer, researcher, and practitioner — bridging rigorous academic work with practical development outcomes across agriculture, nutrition, agricultural economics, climate change, and the environment.',
    'His work spans climate-smart agriculture, food systems and nutrition, agricultural economics and agribusiness, biodiversity conservation, and monitoring, evaluation, research & learning (MERL). As Director of the Choke Research & Development Center at Debre Markos University, he partners with governments, development agencies, research institutions, and the private sector to design, evaluate, and scale sustainable solutions.',
  ],
  qualifications: [
    'PhD, Environment & Development',
    'MSc, Agricultural Economics (Assistant Professor)',
    'MSc, Horticulture',
    'BSc, Dryland Agriculture',
    'Director, Choke Research & Development Center, Debre Markos University',
  ],
  expertise: [
    'Agricultural Economics & Agribusiness',
    'Food Systems & Nutrition',
    'Climate Change & Climate-Smart Agriculture',
    'Environmental & Natural Resource Management',
    'Biodiversity Conservation',
    'Environmental & Social Impact Assessment',
    'Environmental Auditing',
    'Feasibility Studies',
    'Baseline, Midline & Endline Studies',
    'Monitoring, Evaluation, Research & Learning',
    'Data Analytics, Econometrics & GIS',
    'Policy Advisory & Capacity Building',
  ],
  partners: ['USAID', 'Jhpiego', 'Save the Children', 'European Union', 'UNDP / GEF', 'Universities'],
  memberships: [
    'Ethiopian Economic Association',
    'Ethiopian Statistics Association',
    'Agricultural Economics Society of Ethiopia',
    'Red Cross Society of Ethiopia',
    'Family Guidance and Counseling',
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
    items: ['ESIA', 'EIA', 'Environmental Auditing', 'Social Impact Assessment', 'Livelihood Restoration Plans'],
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
    items: [
      'Statistical Analysis (STATA, R, SPSS, GAMS, and others)',
      'Econometrics',
      'GIS & Remote Sensing',
      'Machine Learning Applications',
    ],
  },
]

export const projects = [
  {
    title: 'Final Evaluation — Strengthening Decentralized Disaster Risk Reduction',
    client: 'European Union',
    country: 'Ethiopia (Amhara)',
    duration: 'December 2026',
    role: 'Lead Evaluator',
    achievements: [
      'Won and carried out the final evaluation of a 5-year EU disaster risk reduction project in the Amhara Regional State',
      'Applied the OECD-DAC evaluation criteria to assess relevance, effectiveness, efficiency, impact, and sustainability',
    ],
  },
  {
    title: 'Mega Project Grant Writing Training',
    client: 'Debre Markos University',
    country: 'Ethiopia',
    duration: 'October 2025',
    role: 'Lead Trainer',
    achievements: [
      'Delivered mega project grant-writing training to female instructors of Debre Markos University',
      'Facilitated at Queen Sheba Hall, Debre Markos (15–17 October 2025)',
    ],
  },
  {
    title: 'Grant Proposal Writing Training — Health Sciences',
    client: 'Debre Markos University',
    country: 'Ethiopia',
    duration: 'May 2023',
    role: 'Lead Trainer',
    achievements: [
      'Provided grant proposal writing training for instructors of the College of Health Science and Medicine, Debre Markos University',
    ],
  },
  {
    title: 'Grant Proposal Writing Training — Female Instructors',
    client: 'Debre Markos University',
    country: 'Ethiopia',
    duration: 'April 2023',
    role: 'Lead Trainer',
    achievements: [
      'Provided grant proposal writing training for female instructors of Debre Markos University',
    ],
  },
  {
    title: 'Machine Learning in GIS & Remote Sensing',
    client: 'Fronieri',
    country: 'Ethiopia',
    duration: 'April 2023',
    role: 'Continuing Professional Development',
    achievements: [
      'Completed advanced training in Machine Learning applied to GIS and Remote Sensing, Addis Ababa',
    ],
  },
  {
    title: 'Growth through Nutrition (GtN) Endline Survey',
    client: 'USAID Growth through Nutrition',
    country: 'Ethiopia (Amhara)',
    duration: 'Apr – May 2021',
    role: 'Survey Lead',
    achievements: [
      'Carried out the endline survey of the Growth through Nutrition project covering agriculture and WASH interventions in the Amhara Region',
    ],
  },
  {
    title: 'Pre-Service Higher Education Evaluation — Data Tools',
    client: 'Higher Education Evaluation, Ethiopia',
    country: 'Ethiopia',
    duration: 'March 2020',
    role: 'Data & Tools Specialist',
    achievements: [
      'Prepared electronic data collection tools (ODK and Kobo Toolbox) for the evaluation of pre-service higher education in Ethiopia',
    ],
  },
  {
    title: 'LLRP Training Manual Development',
    client: 'Lowlands Livelihood Resilience Project (LLRP)',
    country: 'Ethiopia',
    duration: 'February 2020',
    role: 'Technical Contributor',
    achievements: [
      'Contributed to the preparation of the training manual for the Lowlands Livelihood Resilience Project (LLRP)',
    ],
  },
  {
    title: 'Save the Children UK Endline Evaluation — Proposal',
    client: 'Save the Children UK',
    country: 'Ethiopia (Amhara)',
    duration: '2019',
    role: 'Training and Research Advisor',
    achievements: [
      'Prepared the financial and technical proposal for the endline evaluation of Save the Children UK intervention areas in the Amhara Region',
    ],
  },
  {
    title: 'GEF–UNDP Choke Mountains Baseline Survey',
    client: 'GEF / UNDP',
    country: 'Ethiopia (Choke Mountains)',
    duration: '2017',
    role: 'Baseline Survey Lead',
    achievements: [
      'Carried out the baseline survey for community-based organizations in the Choke Mountains',
      'Authored the scientific report submitted to the Global Environment Facility (GEF-UNDP) project',
    ],
  },
  {
    title: 'Socio-Economic Research Team Leadership',
    client: 'Debre Markos University',
    country: 'Ethiopia',
    duration: '2014 – 2017',
    role: 'Research Team Lead (Seconded)',
    achievements: [
      'Led the Socio-Economic Research Team of the College of Agriculture and Natural Resources, Debre Markos University',
      'Delivered concurrently with the consultancy engagements running through 2014–2017',
    ],
  },
  {
    title: 'Jhpiego–Debre Markos University Nutrition Partnership',
    client: 'Jhpiego / USAID',
    country: 'Ethiopia',
    duration: '2014',
    role: 'Institutional Lead',
    achievements: [
      'Established a sustained institutional collaboration between Jhpiego Ethiopia/USAID and Debre Markos University College of Agriculture and Natural Resources, with a total support grant of $150,000 for education quality',
      'Developed a training-need project to embed human nutrition in the curricula of agricultural colleges',
    ],
  },
]

// Peer-reviewed articles, working papers, and forthcoming work.
// `year` and `url` are optional — the UI hides them when absent.
export const publications = [
  {
    type: 'Journal Article',
    title: 'Biomass Production and Volatile Oil Accumulation of Ocimum Species Subjected to Drought Stress',
    outlet: 'Horticulturae (MDPI), 11(10), 1266',
    year: 2025,
    url: 'https://www.mdpi.com/2311-7524/11/10/1266',
  },
  {
    type: 'Journal Article',
    title:
      'Comparison of Google Earth Engine Machine Learning Algorithms for Mapping Smallholder Irrigated Areas in a Mountainous Watershed, Upper Blue Nile Basin, Ethiopia',
    outlet: 'Journal of the Indian Society of Remote Sensing, 52, 569–582',
    year: 2024,
    url: 'https://doi.org/10.1007/s12524-024-01846-w',
  },
  {
    type: 'Journal Article',
    title:
      'The Spatial Distribution and Expansion of Eucalyptus in its Hotspots: Implications on Agricultural Landscapes',
    outlet: 'Heliyon (Elsevier), 9(3)',
    year: 2023,
    url: 'https://doi.org/10.1016/j.heliyon.2023.e14393',
  },
  {
    type: 'Journal Article',
    title:
      'Eucalyptus Succession on Croplands in the Highlands of Northwestern Ethiopia: Economic Impact Analysis using a Farm Household Model',
    outlet: 'Resources, 11(8), 71',
    year: 2022,
    url: 'https://doi.org/10.3390/resources11080071',
  },
  {
    type: 'Journal Article',
    title:
      'Estimating the Economic Values of Restricted Monoculture Eucalyptus Plantations: A Choice Modeling Approach',
    outlet: 'International Journal of Environmental Research and Public Health, 19(15), 9073',
    year: 2022,
    url: 'https://doi.org/10.3390/ijerph19159073',
  },
  {
    type: 'Journal Article',
    title: 'Value Chain Analysis of Eucalyptus Wood Products in the Blue Nile Highlands of Northwestern Ethiopia',
    outlet: 'Sustainability, 13(22), 12819',
    year: 2021,
    url: 'https://doi.org/10.3390/su132212819',
  },
  {
    type: 'Journal Article',
    title:
      'Sustainability of Climate-Resilient Soil and Water Conservation Strategies at the Upper Blue Nile Basin of Northwestern Ethiopia: Economic Welfare Implications to the Farming Communities',
    outlet: 'Journal of Earth Science and Climatic Change',
    year: null,
    url: null,
  },
  {
    type: 'Journal Article',
    title:
      'Performance of Capsicum annuum Varieties as Influenced by Nitrogen and Phosphorus Fertilizers at Bure, Upper Watershed of the Blue Nile, Ethiopia',
    outlet: 'International Journal of Agricultural Sciences',
    year: null,
    url: 'https://www.internationalscholarsjournals.org',
  },
  {
    type: 'Journal Article',
    title: 'Benefit Cost Analysis of Growing Pepper',
    outlet: 'International Journal of Agriculture and Crop Sciences',
    year: null,
    url: 'https://www.ijagcs.com',
  },
  {
    type: 'Journal Article',
    title: 'Determinants of Agricultural Commodity Market Supply',
    outlet: 'Journal of Agribusiness and Rural Development',
    year: null,
    url: 'https://www.jard.edu.pl',
  },
  {
    type: 'Journal Article',
    title:
      'Marketing Channel and Margin Analysis: A Case Study of Red Pepper Marketing at Jabitehinan Woreda, Northwestern Ethiopia',
    outlet: 'International Journal of Agricultural Economics and Extension',
    year: null,
    url: 'https://www.internationalscholarsjournals.org',
  },
  {
    type: 'Conference Proceeding',
    title: 'Value Chain Analysis of Hot Pepper',
    outlet: 'Proceedings of Haramaya University',
    year: null,
    url: null,
  },
  {
    type: 'Journal Article',
    title:
      'Dynamics of Formal Seed Utilization and Use Intensity: Evidence from Wheat Growers in East Gojjam Province, Northwestern Ethiopia',
    outlet: 'International Journal of Economics and Management Sciences',
    year: null,
    url: 'http://www.omicsonline.com/',
  },
  {
    type: 'Journal Article',
    title:
      'Dietary Diversity and Nutrition Insecurity as Impulses to Income Inequality among Rural Households: A Gini-Coefficient Analysis',
    outlet: '',
    year: null,
    url: null,
  },
  {
    type: 'Research Article',
    title:
      'Higher Education Quality Improvement as Measured by the Standard-Based Management and Recognition (SBM-R) Tool: Challenges, Opportunities and Future Actions',
    outlet: '',
    year: null,
    url: null,
  },
  {
    type: 'Working Paper',
    title:
      'Competency Assessment of Graduating Class Agriculture Students in Ethiopian Higher Education Institutions',
    outlet: 'Working Paper — Jhpiego Ethiopia',
    year: null,
    url: null,
  },
  {
    type: 'In Press',
    title:
      'Unraveling the Climate-Agriculture-Nutrition Nexus: Interlinkages among Climate Change, Agricultural Productivity, and Nutritional Outcomes',
    outlet: 'Forthcoming',
    year: null,
    url: null,
  },
  {
    type: 'In Press',
    title:
      'Building Climate-Resilient Agriculture for Sustainable Food Security in the Midland Belt of the Choke Mountain, Northwestern Ethiopia',
    outlet: 'Forthcoming',
    year: null,
    url: null,
  },
  {
    type: 'In Press',
    title: 'An Integrated Climate-Agriculture-Nutrition Framework for Evidence-Informed Policy and Decision-Making',
    outlet: 'Forthcoming',
    year: null,
    url: null,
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
  { name: 'Urban Environmental Management', icon: '🏙️' },
  { name: 'Solid Waste Management & Recycling', icon: '♻️' },
  { name: 'Environmental Pollution Control', icon: '🏭' },
  { name: 'Biodiversity Conservation & Ecosystem Management', icon: '🦋' },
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
  'UNDP / GEF',
  'Debre Markos University',
  'Amhara DPFSC',
  'EFWPDA — Amhara',
  'Raxio Group',
  'Steely RMI',
  'Wingu Africa',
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
