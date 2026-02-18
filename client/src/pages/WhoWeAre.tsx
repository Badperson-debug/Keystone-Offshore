import { motion } from "framer-motion";
import { Link } from "wouter";
import { COMPANY, LEADERSHIP } from "@/lib/constants";
import {
  ArrowRight,
  Target,
  Eye,
  Heart,
  Shield,
  Lightbulb,
  Handshake,
  Award,
  Building2,
  Globe,
  Users,
  MapPin,
  Anchor,
  Ship,
  BarChart3,
  CheckCircle2,
  Scale,
  FileCheck,
  Clock,
  TrendingUp,
  Briefcase,
  Phone,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const MILESTONES = [
  { year: "1997", title: "Founded in Houston", description: "Keystone Offshore established as a specialized deepwater engineering consultancy with a team of 12 engineers." },
  { year: "2002", title: "First FPSO Contract", description: "Awarded first major FPSO engineering contract for a West Africa deepwater field, marking the company's entry into floating production." },
  { year: "2007", title: "Singapore Operations", description: "Opened fabrication and integration facility in Singapore, expanding construction capabilities to serve the Asia-Pacific market." },
  { year: "2012", title: "Fleet Milestone", description: "Surpassed 10 FPSO vessels in operation worldwide, establishing Keystone as a top-tier floating production operator." },
  { year: "2018", title: "Digital Transformation", description: "Launched proprietary AI-powered digital monitoring platform, revolutionizing predictive maintenance across the entire fleet." },
  { year: "2021", title: "Floating Wind Entry", description: "Entered the floating offshore wind sector with a 3.2GW development pipeline, leveraging decades of deepwater platform expertise." },
  { year: "2024", title: "Net-Zero Commitment", description: "Announced comprehensive net-zero strategy targeting zero operational emissions by 2040, backed by $200M R&D investment." },
];

const BOARD_MEMBERS = [
  { name: "Catherine Whitfield", title: "Chairperson of the Board", initials: "CW", bio: "Former CEO of Atlantic Energy Group with 30+ years of leadership in the global energy sector. Appointed Chair in 2019." },
  { name: "Dr. Raymond Liu", title: "Independent Director", initials: "RL", bio: "Distinguished academic and former Deputy Secretary of Energy. Brings deep expertise in energy policy and international regulation." },
  { name: "Isabelle Moreau", title: "Independent Director", initials: "IM", bio: "Senior Partner at Moreau Capital Partners. Extensive experience in corporate finance, M&A, and ESG-linked investment strategies." },
  { name: "Chief Adm. (Ret.) Thomas Kessler", title: "Independent Director", initials: "TK", bio: "Retired Chief Admiral with decades of maritime operations leadership. Advisor on safety, risk management, and maritime security." },
  { name: "Priya Agarwal", title: "Independent Director", initials: "PA", bio: "Global technology executive and board member at multiple Fortune 500 companies. Expert in digital transformation and AI strategy." },
];

const LEADER_BIOS: Record<string, string> = {
  JH: "James leads Keystone's global strategy and operations with over 25 years of experience in the offshore energy industry. Under his leadership, the company has expanded into floating wind and digital services while maintaining industry-leading safety performance.",
  SC: "Sarah oversees all financial operations, investor relations, and capital strategy. She brings 20 years of experience in energy sector finance, having previously served as CFO of Pacific Maritime Holdings.",
  MO: "Marcus is responsible for the company's worldwide operations across 12 countries. His expertise in operational excellence and logistics has driven record uptime and efficiency gains across the fleet.",
  ER: "Elena spearheads technology innovation, R&D, and digital transformation initiatives. She led the development of Keystone's proprietary AI monitoring platform and holds 12 patents in offshore engineering.",
  DN: "David leads Keystone's engineering teams across all business lines, overseeing design, construction, and commissioning of FPSO and floating wind assets. He is a recognized authority in deepwater structural engineering.",
  AB: "Anna drives the company's sustainability agenda, including the net-zero roadmap, environmental compliance, and ESG reporting. She previously led sustainability initiatives for a major Scandinavian energy company.",
};

const GLOBAL_OFFICES = [
  { city: "Houston", country: "United States", role: "Americas Headquarters & Engineering Hub", icon: Building2 },
  { city: "London", country: "United Kingdom", role: "Europe, Middle East & Africa Operations", icon: Globe },
  { city: "Singapore", country: "Singapore", role: "Asia-Pacific Hub & Fabrication Center", icon: Anchor },
  { city: "Lagos", country: "Nigeria", role: "West Africa Operations & Local Content", icon: MapPin },
  { city: "Rio de Janeiro", country: "Brazil", role: "South America Pre-Salt Operations", icon: Ship },
  { city: "Perth", country: "Australia", role: "Australasia Operations & LNG Support", icon: TrendingUp },
];

const GOVERNANCE_COMMITTEES = [
  { name: "Audit & Risk Committee", desc: "Oversees financial reporting integrity, internal controls, and enterprise risk management framework." },
  { name: "Compensation & Talent Committee", desc: "Reviews executive compensation, succession planning, and human capital development strategies." },
  { name: "Health, Safety & Environment Committee", desc: "Monitors HSE performance, incident investigations, and environmental compliance across operations." },
  { name: "Nomination & Governance Committee", desc: "Evaluates board composition, director nominations, and corporate governance best practices." },
  { name: "Technology & Innovation Committee", desc: "Guides strategic technology investments, R&D priorities, and digital transformation roadmap." },
];

function PageHero() {
  return (
    <section className="relative h-[60vh] min-h-[500px] overflow-hidden bg-[#040c18]">
      <div className="absolute inset-0">
        <img src="/images/hero-operations.png" alt="Offshore Operations" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#040c18]/90 via-[#040c18]/70 to-[#040c18]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040c18] via-transparent to-transparent" />
      </div>
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-4" data-testid="text-hero-label">About Us</div>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4" data-testid="text-hero-title">Who We Are</h1>
            <p className="text-lg lg:text-xl text-white/60 max-w-2xl leading-relaxed">
              Since {COMPANY.founded}, {COMPANY.name} has pioneered deepwater ocean infrastructure — building the vessels,
              technologies, and partnerships that power the global energy transition.
            </p>
            <div className="flex flex-wrap items-center gap-6 mt-8">
              <Link href="/careers">
                <span className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 px-5 py-2.5 rounded-md text-sm font-medium cursor-pointer hover:bg-cyan-500/20 transition-colors" data-testid="link-hero-careers">
                  Join Our Team <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              <Link href="/contact">
                <span className="inline-flex items-center gap-2 text-white/60 text-sm font-medium cursor-pointer hover:text-white transition-colors" data-testid="link-hero-contact">
                  Contact Us <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function WhoWeAre() {
  return (
    <div className="bg-[#040c18]">
      <PageHero />

      {/* Heritage Section */}
      <section id="heritage" className="py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div {...fadeUp}>
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Our Heritage</div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Decades of Deepwater Excellence</h2>
              <p className="text-white/60 leading-relaxed mb-6">
                Founded in {COMPANY.founded} by a group of visionary offshore engineers in Houston, Texas, {COMPANY.name} began as a small deepwater engineering consultancy with a bold ambition: to redefine what was possible in floating production systems. With just 12 employees and a single office, the founders set out to challenge the status quo of offshore operations.
              </p>
              <p className="text-white/60 leading-relaxed mb-6">
                Over nearly three decades, we have grown into one of the world's most respected names in deepwater ocean infrastructure. Our journey has been marked by industry firsts — from pioneering modular FPSO construction techniques that cut delivery timelines by 30%, to developing the first AI-powered fleet management system capable of processing over one million data points per day.
              </p>
              <p className="text-white/60 leading-relaxed mb-6">
                Today, {COMPANY.shortName} operates across {COMPANY.countries} countries with a workforce of {COMPANY.employees} dedicated professionals representing more than 60 nationalities. Our fleet of {COMPANY.vessels} state-of-the-art vessels serves some of the most technically challenging deepwater basins on Earth, from the pre-salt fields of Brazil to the turbulent waters of the North Sea.
              </p>
              <p className="text-white/60 leading-relaxed">
                As the energy landscape evolves, so do we. Our strategic expansion into floating offshore wind, digital services, and carbon capture technologies reflects our commitment to leading the industry toward a cleaner, more sustainable future — while never losing sight of the engineering excellence and safety culture that built our reputation.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className="relative rounded-md overflow-hidden mb-8">
                <img src="/images/construction.png" alt="Our Heritage" className="w-full h-[350px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040c18]/60 to-transparent" />
              </div>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center bg-[#0f1d33] border border-white/5 rounded-md p-4">
                  <div className="text-2xl font-bold text-cyan-400" data-testid="text-stat-founded">{COMPANY.founded}</div>
                  <div className="text-xs text-white/40 mt-1">Founded</div>
                </div>
                <div className="text-center bg-[#0f1d33] border border-white/5 rounded-md p-4">
                  <div className="text-2xl font-bold text-cyan-400" data-testid="text-stat-employees">{COMPANY.employees}</div>
                  <div className="text-xs text-white/40 mt-1">Employees</div>
                </div>
                <div className="text-center bg-[#0f1d33] border border-white/5 rounded-md p-4">
                  <div className="text-2xl font-bold text-cyan-400" data-testid="text-stat-countries">{COMPANY.countries}</div>
                  <div className="text-xs text-white/40 mt-1">Countries</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Timeline */}
          <div className="mt-24">
            <motion.div {...fadeUp} className="text-center mb-16">
              <h3 className="text-2xl font-bold text-white mb-3">Key Milestones</h3>
              <p className="text-white/50 max-w-xl mx-auto">A timeline of defining moments that shaped {COMPANY.shortName} into the global leader it is today.</p>
            </motion.div>
            <div className="relative">
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 hidden lg:block" />
              <div className="space-y-8 lg:space-y-12">
                {MILESTONES.map((m, i) => (
                  <motion.div
                    key={m.year}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.4 }}
                    className={`relative flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-8 ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}
                  >
                    <div className={`lg:w-[calc(50%-2rem)] ${i % 2 === 0 ? "lg:text-right" : "lg:text-left"}`}>
                      <div className="bg-[#0f1d33] border border-white/5 rounded-md p-6" data-testid={`card-milestone-${m.year}`}>
                        <div className="text-cyan-400 font-bold text-lg mb-1">{m.year}</div>
                        <h4 className="text-white font-semibold mb-2">{m.title}</h4>
                        <p className="text-sm text-white/50 leading-relaxed">{m.description}</p>
                      </div>
                    </div>
                    <div className="hidden lg:flex items-center justify-center w-4 h-4 rounded-full bg-cyan-400 border-4 border-[#040c18] z-10 flex-shrink-0" />
                    <div className="lg:w-[calc(50%-2rem)]" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section id="approach" className="py-24 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Our Approach</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Engineering Excellence, Delivered Safely</h2>
            <p className="text-white/60 max-w-3xl mx-auto leading-relaxed">
              At {COMPANY.shortName}, our approach is built on four interconnected pillars that guide every project, every decision,
              and every interaction — from initial concept through decades of operation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {[
              {
                icon: Shield,
                title: "Uncompromising Safety Culture",
                text: "Safety is not a priority — it is a value. Our Zero Harm philosophy is embedded in every aspect of our operations. With an industry-leading Total Recordable Incident Rate (TRIR) of 0.12, we demonstrate that world-class production and world-class safety go hand in hand. Every employee, contractor, and partner is empowered — and expected — to stop work if conditions are unsafe.",
              },
              {
                icon: Lightbulb,
                title: "Continuous Innovation",
                text: "We invest over $200M annually in research and development, driving breakthroughs in modular construction, digital monitoring, emissions reduction, and floating wind technology. Our 50+ patents span deepwater engineering, subsea systems, and AI-driven operations. Innovation at Keystone is not a department — it is a mindset that permeates every level of the organization.",
              },
              {
                icon: Handshake,
                title: "Client Partnership",
                text: "We don't simply execute contracts — we build enduring partnerships. By deeply understanding our clients' strategic objectives and operational challenges, we deliver tailored solutions that maximize asset value over the full lifecycle. Our average client relationship spans over 12 years, a testament to the trust and transparency we bring to every engagement.",
              },
              {
                icon: Award,
                title: "Engineering Excellence",
                text: "Technical rigor is in our DNA. Our engineering teams bring together world-class expertise in naval architecture, structural engineering, process design, and marine systems integration. Every design undergoes rigorous peer review, advanced simulation, and third-party verification to ensure it meets the highest standards of performance and reliability.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="bg-[#0f1d33] border border-white/5 rounded-md p-8"
              >
                <item.icon className="w-10 h-10 text-cyan-400/70 mb-5" />
                <h3 className="text-xl font-semibold text-white mb-4">{item.title}</h3>
                <p className="text-white/50 leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeUp}>
            <div className="bg-[#0f1d33]/50 border border-white/5 rounded-md p-8 lg:p-12">
              <p className="text-white/60 leading-relaxed mb-6">
                Our approach to project delivery is rooted in the principle of "design once, build right." We invest heavily in the front-end engineering and design (FEED) phase to eliminate rework, optimize constructability, and de-risk execution. This philosophy has enabled us to deliver projects on budget and ahead of schedule consistently — including our most recent FPSO, which was completed three months early.
              </p>
              <p className="text-white/60 leading-relaxed">
                We also recognize that the offshore industry must evolve to meet the challenges of the energy transition. That is why we are integrating sustainability considerations into every phase of the asset lifecycle — from low-emission vessel designs to decommissioning strategies that minimize environmental impact. Our approach ensures that the infrastructure we build today serves both current energy needs and the long-term health of our oceans.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section id="mission" className="py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Our Purpose</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Mission, Vision & Values</h2>
            <p className="text-white/60 max-w-2xl mx-auto">The guiding principles that define who we are and how we operate across every market and every project.</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <motion.div {...fadeUp} className="bg-[#0f1d33] border border-white/5 rounded-md p-8">
              <Target className="w-10 h-10 text-cyan-400/70 mb-5" />
              <h3 className="text-xl font-semibold text-white mb-4">Our Mission</h3>
              <p className="text-white/50 leading-relaxed mb-4">
                To deliver world-class offshore infrastructure solutions that enable the global energy transition while maintaining the highest standards of safety, environmental responsibility, and operational excellence.
              </p>
              <p className="text-white/50 leading-relaxed">
                We are committed to creating lasting value for our clients, our people, our shareholders, and the communities in which we operate — ensuring that energy production and environmental stewardship go hand in hand.
              </p>
            </motion.div>

            <motion.div {...fadeUp} className="bg-[#0f1d33] border border-white/5 rounded-md p-8">
              <Eye className="w-10 h-10 text-cyan-400/70 mb-5" />
              <h3 className="text-xl font-semibold text-white mb-4">Our Vision</h3>
              <p className="text-white/50 leading-relaxed mb-4">
                To be the most trusted and innovative partner in deepwater ocean infrastructure, leading the industry toward a sustainable, zero-emission future where offshore energy powers progress without compromising our planet.
              </p>
              <p className="text-white/50 leading-relaxed">
                We envision a world where advanced engineering and digital technology unlock the full potential of the ocean — from hydrocarbon production to renewable wind energy and beyond — safely, efficiently, and responsibly.
              </p>
            </motion.div>

            <motion.div {...fadeUp} className="bg-[#0f1d33] border border-white/5 rounded-md p-8">
              <Heart className="w-10 h-10 text-cyan-400/70 mb-5" />
              <h3 className="text-xl font-semibold text-white mb-4">Our Values</h3>
              <ul className="space-y-3">
                {[
                  { label: "Safety First", desc: "Zero Harm is non-negotiable in everything we do." },
                  { label: "Integrity", desc: "We act with honesty, transparency, and accountability." },
                  { label: "Excellence", desc: "We pursue the highest standards in engineering and operations." },
                  { label: "Innovation", desc: "We challenge convention to find better solutions." },
                  { label: "Sustainability", desc: "We protect the environments in which we operate." },
                  { label: "Respect", desc: "We value diverse perspectives and inclusive collaboration." },
                ].map((v) => (
                  <li key={v.label} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400/60 mt-1 flex-shrink-0" />
                    <div>
                      <span className="text-white font-medium text-sm">{v.label}</span>
                      <span className="text-white/40 text-sm"> — {v.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* By the Numbers */}
      <section className="py-24 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">By the Numbers</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Our Impact at a Glance</h2>
            <p className="text-white/60 max-w-2xl mx-auto">Key metrics that reflect the scale, performance, and commitment of {COMPANY.shortName} across global operations.</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { value: COMPANY.founded, label: "Year Founded", icon: Clock },
              { value: COMPANY.employees, label: "Global Employees", icon: Users },
              { value: COMPANY.vessels, label: "Active Vessels", icon: Ship },
              { value: COMPANY.countries, label: "Countries", icon: Globe },
              { value: "98.7%", label: "Fleet Uptime", icon: BarChart3 },
              { value: "50+", label: "Patents Held", icon: Lightbulb },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="bg-[#0f1d33] border border-white/5 rounded-md p-6 text-center"
                data-testid={`stat-card-${i}`}
              >
                <stat.icon className="w-6 h-6 text-cyan-400/50 mx-auto mb-3" />
                <div className="text-2xl lg:text-3xl font-bold text-cyan-400 mb-1">{stat.value}</div>
                <div className="text-xs text-white/40">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section id="global" className="py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Our Reach</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Our Global Presence</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              With strategic offices and operations spanning six continents, {COMPANY.shortName} delivers local expertise to the world's most demanding offshore basins.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {GLOBAL_OFFICES.map((office, i) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="bg-[#0f1d33] border border-white/5 rounded-md p-6"
                data-testid={`office-card-${office.city.toLowerCase().replace(/\s/g, "-")}`}
              >
                <office.icon className="w-8 h-8 text-cyan-400/60 mb-4" />
                <h4 className="text-white font-semibold text-lg mb-1">{office.city}</h4>
                <p className="text-cyan-400/70 text-sm mb-2">{office.country}</p>
                <p className="text-white/40 text-sm leading-relaxed">{office.role}</p>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeUp}>
            <div className="bg-[#0f1d33]/50 border border-white/5 rounded-md p-8 lg:p-12">
              <p className="text-white/60 leading-relaxed mb-6">
                Our global footprint is more than a collection of offices — it is an interconnected network of expertise, culture, and capability. Each regional hub is staffed with local professionals who understand the regulatory environment, supply chain dynamics, and community expectations of their markets. This local knowledge, combined with Keystone's global standards and resources, allows us to execute complex projects efficiently and responsibly.
              </p>
              <p className="text-white/60 leading-relaxed">
                Our corporate headquarters in {COMPANY.address} serves as the strategic center of the organization, housing our executive leadership, corporate functions, and global coordination teams. From here, we orchestrate operations across time zones and geographies, ensuring seamless project delivery and consistent quality worldwide.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="py-24 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="mb-14">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Leadership</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Executive Leadership Team</h2>
            <p className="text-white/60 max-w-3xl leading-relaxed">
              Our executive team brings together decades of combined experience in offshore engineering, operations, finance, technology, and sustainability — driving {COMPANY.shortName}'s strategic vision and day-to-day excellence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {LEADERSHIP.map((leader, i) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="bg-[#0f1d33] border border-white/5 rounded-md p-6"
                data-testid={`card-leader-${leader.initials}`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="w-16 h-16">
                    <AvatarFallback className="bg-gradient-to-br from-cyan-500/20 to-blue-600/20 text-cyan-400 text-lg font-semibold">
                      {leader.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="text-white font-semibold" data-testid={`text-leader-${leader.initials}`}>{leader.name}</h4>
                    <p className="text-sm text-cyan-400/70">{leader.title}</p>
                  </div>
                </div>
                <p className="text-sm text-white/50 leading-relaxed">{LEADER_BIOS[leader.initials]}</p>
              </motion.div>
            ))}
          </div>

          {/* Board of Directors */}
          <motion.div {...fadeUp} className="mb-14">
            <h3 className="text-2xl font-bold text-white mb-4">Board of Directors</h3>
            <p className="text-white/60 max-w-3xl leading-relaxed">
              Our Board provides independent oversight and strategic guidance, bringing diverse expertise from energy, finance, technology, government, and maritime sectors.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BOARD_MEMBERS.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="bg-[#0f1d33]/60 border border-white/5 rounded-md p-6"
                data-testid={`card-board-${member.initials}`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-gradient-to-br from-white/5 to-white/10 text-white/60 text-sm font-semibold">
                      {member.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="text-white font-semibold text-sm" data-testid={`text-board-${member.initials}`}>{member.name}</h4>
                    <p className="text-xs text-cyan-400/60">{member.title}</p>
                  </div>
                </div>
                <p className="text-xs text-white/40 leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Governance */}
      <section id="governance" className="py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div {...fadeUp}>
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Corporate Governance</div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Committed to Transparency & Accountability</h2>
              <p className="text-white/60 leading-relaxed mb-6">
                Strong corporate governance is the foundation upon which {COMPANY.shortName} builds long-term value for all stakeholders. We maintain the highest standards of transparency, accountability, and ethical conduct across every level of the organization and every geography in which we operate.
              </p>
              <p className="text-white/60 leading-relaxed mb-6">
                Our governance framework is designed to ensure responsible decision-making, effective risk management, and compliance with all applicable laws and regulations. The Board of Directors, through its specialized committees, provides rigorous oversight of management's strategic and operational decisions.
              </p>
              <p className="text-white/60 leading-relaxed mb-6">
                We are guided by comprehensive policies covering anti-bribery and corruption, conflicts of interest, insider trading, data privacy, human rights, and whistleblower protections. These policies are regularly reviewed, updated, and communicated to ensure they reflect evolving regulatory landscapes and industry best practices.
              </p>
              <p className="text-white/60 leading-relaxed mb-8">
                Our commitment to governance excellence extends to our supply chain, where we hold partners and contractors to the same ethical standards we set for ourselves. Through rigorous due diligence, monitoring, and engagement, we promote a culture of integrity throughout our value chain.
              </p>
              <Link href="/sustainability#ethics">
                <span className="inline-flex items-center gap-2 text-cyan-400 font-medium text-sm cursor-pointer hover:text-cyan-300 transition-colors" data-testid="link-ethics">
                  Ethics & Compliance Framework <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </motion.div>

            <div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                <div className="relative rounded-md overflow-hidden mb-8">
                  <img src="/images/sf-office.png" alt="Corporate Office" className="w-full h-[300px] object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040c18]/60 to-transparent" />
                </div>
              </motion.div>

              <motion.div {...fadeUp}>
                <h3 className="text-xl font-semibold text-white mb-6">Board Committees</h3>
                <div className="space-y-4">
                  {GOVERNANCE_COMMITTEES.map((c, i) => (
                    <motion.div
                      key={c.name}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06, duration: 0.4 }}
                      className="flex items-start gap-3"
                    >
                      <Scale className="w-4 h-4 text-cyan-400/50 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="text-white font-medium text-sm">{c.name}</h4>
                        <p className="text-white/40 text-xs leading-relaxed mt-1">{c.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div {...fadeUp} className="mt-8 bg-[#0f1d33]/50 border border-white/5 rounded-md p-6">
                <div className="flex items-start gap-3">
                  <FileCheck className="w-5 h-5 text-cyan-400/50 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-medium text-sm mb-2">Compliance Framework</h4>
                    <p className="text-white/40 text-xs leading-relaxed">
                      Our integrated compliance framework encompasses regulatory reporting, internal audits, third-party assessments, and continuous employee training. Every team member completes annual compliance certification covering anti-corruption, data privacy, workplace safety, and environmental regulations.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Ready to Shape the Future of Offshore Energy?</h2>
            <p className="text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
              Whether you're exploring partnership opportunities, considering a career with {COMPANY.shortName}, or seeking a trusted offshore infrastructure partner — we'd love to hear from you.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact">
                <span className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 px-6 py-3 rounded-md font-medium cursor-pointer hover:bg-cyan-500/20 transition-colors" data-testid="link-cta-contact">
                  <Phone className="w-4 h-4" /> Get in Touch
                </span>
              </Link>
              <Link href="/careers">
                <span className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-white px-6 py-3 rounded-md font-medium cursor-pointer hover:bg-white/10 transition-colors" data-testid="link-cta-careers">
                  <Briefcase className="w-4 h-4" /> Explore Careers
                </span>
              </Link>
              <Link href="/investors">
                <span className="inline-flex items-center gap-2 text-white/60 px-6 py-3 rounded-md font-medium cursor-pointer hover:text-white transition-colors" data-testid="link-cta-investors">
                  Investor Relations <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
