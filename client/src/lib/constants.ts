export const COMPANY = {
  name: "Keystone Offshore Inc",
  shortName: "Keystone Offshore",
  tagline: "Deepwater Ocean Infrastructure",
  address: "San Francisco, CA",
  fullAddress: "San Francisco, CA 94111",
  phone: "(415) 725-8510",
  phoneRaw: "4157258510",
  email: "support@keystoneoffshoreinc.com",
  ceoEmail: "ceo_anderson@offshorekeystone.com",
  founded: "1997",
  employees: "7,500+",
  vessels: "15",
  countries: "12",
};

export const NAV_ITEMS = [
  {
    label: "Who We Are",
    href: "/who-we-are",
    children: [
      { label: "Our Heritage", href: "/who-we-are#heritage" },
      { label: "Our Approach", href: "/who-we-are#approach" },
      { label: "Leadership", href: "/who-we-are#leadership" },
      { label: "Corporate Governance", href: "/who-we-are#governance" },
    ],
  },
  {
    label: "What We Do",
    href: "/what-we-do",
    children: [
      { label: "FPSO & Operations", href: "/what-we-do#fpso" },
      { label: "Floating Offshore Wind", href: "/what-we-do#wind" },
      { label: "Digital Services", href: "/what-we-do#digital" },
      { label: "Marine Technologies", href: "/what-we-do#marine" },
      { label: "Fluid Transfer Solutions", href: "/what-we-do#fluid" },
    ],
  },
  {
    label: "Sustainability",
    href: "/sustainability",
    children: [
      { label: "Environmental Stewardship", href: "/sustainability#environmental" },
      { label: "Health, Safety & Security", href: "/sustainability#safety" },
      { label: "Inclusion & Diversity", href: "/sustainability#inclusion" },
      { label: "Social Impact", href: "/sustainability#social" },
      { label: "Ethics & Compliance", href: "/sustainability#ethics" },
    ],
  },
  {
    label: "Investors",
    href: "/investors",
    children: [
      { label: "Press Releases", href: "/investors#press" },
      { label: "Results & Presentations", href: "/investors#results" },
      { label: "Financial Calendar", href: "/investors#calendar" },
      { label: "Share Information", href: "/investors#shares" },
      { label: "Contact IR Team", href: "/investors#contact" },
    ],
  },
  {
    label: "Newsroom",
    href: "/newsroom",
    children: [
      { label: "Latest News", href: "/newsroom#latest" },
      { label: "Media Relations", href: "/newsroom#media" },
    ],
  },
  {
    label: "Careers",
    href: "/careers",
  },
];

export const SERVICES = [
  {
    id: "fpso",
    title: "FPSO & Operations",
    subtitle: "Floating Production Solutions",
    description: "We design, build, install, and operate Floating Production Storage and Offloading vessels for the world's most demanding deepwater environments. Our proprietary modular approach reduces delivery timelines while maintaining the highest safety standards.",
    image: "/images/hero-fpso.png",
    stats: [
      { value: "15+", label: "FPSOs Delivered" },
      { value: "98.7%", label: "Uptime Record" },
      { value: "2.5M", label: "Barrels/Day Capacity" },
    ],
  },
  {
    id: "wind",
    title: "Floating Offshore Wind",
    subtitle: "Clean Energy at Scale",
    description: "Leveraging decades of offshore expertise to develop next-generation floating wind solutions. Our innovative platform designs enable wind energy harvesting in deep water locations previously inaccessible to the industry.",
    image: "/images/offshore-wind.png",
    stats: [
      { value: "3.2GW", label: "Pipeline Capacity" },
      { value: "200m+", label: "Water Depth Capable" },
      { value: "30yr", label: "Design Life" },
    ],
  },
  {
    id: "digital",
    title: "Digital Services",
    subtitle: "Intelligent Operations",
    description: "Our AI-powered digital platform provides real-time monitoring, predictive maintenance, and operational optimization across our entire fleet. Advanced analytics transform operational data into actionable insights.",
    image: "/images/digital-services.png",
    stats: [
      { value: "24/7", label: "Remote Monitoring" },
      { value: "40%", label: "Efficiency Gains" },
      { value: "1M+", label: "Data Points/Day" },
    ],
  },
  {
    id: "marine",
    title: "Marine Technologies",
    subtitle: "Subsea Innovation",
    description: "Pioneering emission-reducing technologies and advanced subsea solutions that minimize environmental impact while maximizing production efficiency. Our R&D teams continuously push the boundaries of what's possible offshore.",
    image: "/images/subsea-tech.png",
    stats: [
      { value: "35%", label: "Emission Reduction" },
      { value: "50+", label: "Patents Held" },
      { value: "$200M", label: "R&D Investment" },
    ],
  },
  {
    id: "fluid",
    title: "Fluid Transfer Solutions",
    subtitle: "Safe & Efficient Transfer",
    description: "Our CALM Buoy mooring systems and Tower Loading Unit solutions provide safe, reliable jettyless fluid transfer operations in the harshest marine environments. Industry-leading safety record with zero major incidents.",
    image: "/images/fluid-transfer.png",
    stats: [
      { value: "100+", label: "Systems Deployed" },
      { value: "Zero", label: "Major Incidents" },
      { value: "60yr", label: "Track Record" },
    ],
  },
];

export const LEADERSHIP = [
  { name: "James Hartwell", title: "Chief Executive Officer", initials: "JH" },
  { name: "Sarah Chen", title: "Chief Financial Officer", initials: "SC" },
  { name: "Marcus Okonkwo", title: "Chief Operating Officer", initials: "MO" },
  { name: "Elena Rodriguez", title: "Chief Technology Officer", initials: "ER" },
  { name: "David Nakamura", title: "VP of Engineering", initials: "DN" },
  { name: "Anna Bergström", title: "VP of Sustainability", initials: "AB" },
];

export const NEWS_ITEMS = [
  {
    id: 1,
    title: "Keystone Offshore Secures $2.1B FPSO Contract for Deepwater Gulf Operations",
    date: "February 15, 2026",
    category: "Press Release",
    excerpt: "Keystone Offshore has been awarded a major contract for the design, construction, and operation of a next-generation FPSO vessel for deepwater Gulf of Mexico operations.",
    image: "/images/hero-fpso.png",
  },
  {
    id: 2,
    title: "Advancing Floating Wind: Keystone Offshore Partners with Leading Renewable Energy Developer",
    date: "February 10, 2026",
    category: "Partnership",
    excerpt: "Strategic partnership announced to develop a 1.2GW floating offshore wind project off the California coast, leveraging Keystone's proven deepwater platform technology.",
    image: "/images/offshore-wind.png",
  },
  {
    id: 3,
    title: "AI-Powered Digital Platform Achieves Record Efficiency Across Fleet Operations",
    date: "January 28, 2026",
    category: "Innovation",
    excerpt: "Keystone's proprietary digital monitoring platform has delivered a 40% improvement in operational efficiency across the company's global FPSO fleet.",
    image: "/images/digital-services.png",
  },
  {
    id: 4,
    title: "Keystone Offshore Launches Zero-Emission Marine Technology Initiative",
    date: "January 15, 2026",
    category: "Sustainability",
    excerpt: "New $200M investment program aimed at developing breakthrough emission-reducing technologies for offshore production facilities.",
    image: "/images/subsea-tech.png",
  },
  {
    id: 5,
    title: "Construction Milestone: FPSO Pacific Horizon Hull Integration Complete",
    date: "January 5, 2026",
    category: "Operations",
    excerpt: "The massive hull integration for the FPSO Pacific Horizon has been completed at our San Francisco yard, marking a major milestone in the vessel's construction timeline.",
    image: "/images/construction.png",
  },
];

export const HERO_SLIDES = [
  {
    image: "/images/hero-fpso.png",
    title: "Deepwater Excellence",
    subtitle: "Pioneering offshore solutions that power the world's energy transition while delivering sustainable value for stakeholders.",
  },
  {
    image: "/images/hero-operations.png",
    title: "Operational Mastery",
    subtitle: "Operating the world's most advanced floating production facilities with an industry-leading safety and uptime record.",
  },
  {
    image: "/images/offshore-wind.png",
    title: "Clean Energy Future",
    subtitle: "Harnessing decades of offshore expertise to unlock floating wind energy at unprecedented scale and depth.",
  },
  {
    image: "/images/construction.png",
    title: "Engineering Innovation",
    subtitle: "Pushing the boundaries of marine engineering with modular construction and cutting-edge technology integration.",
  },
];
