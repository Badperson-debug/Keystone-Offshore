import { motion } from "framer-motion";
import { Leaf, Shield, Heart, Users, Scale, TreePine, Recycle, Droplets, HardHat, HeartHandshake } from "lucide-react";

const SECTIONS = [
  {
    id: "environmental",
    label: "Environmental Stewardship",
    icon: Leaf,
    title: "Protecting Our Oceans",
    description: "We are committed to minimizing our environmental footprint across every stage of our operations. From lifecycle assessment of all projects to responsible waste management and emission reduction programs, environmental stewardship is embedded in everything we do.",
    highlights: [
      { icon: TreePine, title: "Climate Action", desc: "35% reduction in operational emissions since 2018, with a roadmap to net-zero by 2040." },
      { icon: Recycle, title: "Responsible Waste Management", desc: "Zero waste-to-landfill target across all onshore facilities, with 92% waste diversion achieved." },
      { icon: Droplets, title: "Lifecycle Approach", desc: "Comprehensive environmental impact assessments from design through decommissioning." },
    ],
    image: "/images/sustainability.png",
  },
  {
    id: "safety",
    label: "Health, Safety & Security",
    icon: Shield,
    title: "Target Zero Incidents",
    description: "Safety is our highest priority. Our Target Excellence program drives continuous improvement in health, safety, and security performance across all operations. Every team member is empowered to stop work if conditions are unsafe.",
    highlights: [
      { icon: HardHat, title: "Safety Culture", desc: "Industry-leading TRIR of 0.12, reflecting our deep commitment to workplace safety." },
      { icon: Shield, title: "Life Day", desc: "Annual company-wide safety reflection day, reinforcing our commitment to zero incidents." },
      { icon: Heart, title: "Wellbeing Programs", desc: "Comprehensive mental health and wellbeing support for all employees and contractors." },
    ],
    image: "/images/construction.png",
  },
  {
    id: "inclusion",
    label: "Inclusion & Diversity",
    icon: Users,
    title: "Strength Through Diversity",
    description: "We believe diverse teams drive better outcomes. Our inclusion, diversity, and equity initiatives create an environment where every person can contribute their best work and grow their career.",
    highlights: [
      { icon: Users, title: "60+ Nationalities", desc: "Our global workforce represents diverse backgrounds, perspectives, and experiences." },
      { icon: HeartHandshake, title: "Equity Programs", desc: "Pay equity audits, mentorship programs, and inclusive leadership development." },
      { icon: Heart, title: "35% Women in Leadership", desc: "Steadily increasing representation at all levels of the organization." },
    ],
    image: "/images/about-team.png",
  },
  {
    id: "social",
    label: "Social Impact",
    icon: Heart,
    title: "Empowering Communities",
    description: "We create lasting positive impact in the communities where we operate. Through education programs, local workforce development, and community investment, we build stronger societies alongside our infrastructure.",
    highlights: [
      { icon: Users, title: "Community Programs", desc: "$15M annual investment in education, healthcare, and community development initiatives." },
      { icon: Scale, title: "Human Rights", desc: "Rigorous human rights due diligence across our value chain and supply partners." },
      { icon: HeartHandshake, title: "Supply Chain Charter", desc: "Ethical sourcing standards applied to all suppliers, with regular audits and capacity building." },
    ],
    image: "/images/sf-office.png",
  },
  {
    id: "ethics",
    label: "Ethics & Compliance",
    icon: Scale,
    title: "Integrity in Everything",
    description: "Our Code of Conduct establishes clear expectations for ethical behavior across the organization. We maintain robust compliance programs and encourage a speak-up culture where concerns can be raised without fear of retaliation.",
    highlights: [
      { icon: Scale, title: "Code of Conduct", desc: "Comprehensive ethical framework guiding all business decisions and interactions." },
      { icon: Shield, title: "Speak Up Program", desc: "Confidential reporting channels available 24/7 in multiple languages." },
      { icon: Heart, title: "Data Privacy", desc: "GDPR-compliant data protection practices across all operations and systems." },
    ],
    image: "/images/digital-services.png",
  },
];

export default function Sustainability() {
  return (
    <div className="bg-[#040c18]">
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/sustainability.png" alt="Sustainability" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040c18]/90 via-[#040c18]/60 to-[#040c18]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040c18] via-transparent to-transparent" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 w-full">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-4">Responsibility</div>
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Sustainability</h1>
              <p className="text-lg text-white/60 max-w-xl">
                Creating sustainable impact and expanding new horizons for a better blue tomorrow.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex flex-wrap gap-3 justify-center">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="flex items-center gap-2 px-4 py-2 bg-[#0f1d33] border border-white/5 rounded-md text-sm text-white/70 hover:text-white hover:border-cyan-400/30 transition-all"
                data-testid={`nav-sustainability-${s.id}`}
              >
                <s.icon className="w-4 h-4 text-cyan-400/70" />
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {SECTIONS.map((section, idx) => (
        <section
          key={section.id}
          id={section.id}
          className={`py-24 ${idx % 2 === 0 ? "bg-[#040c18]" : "bg-[#060e1a]"}`}
        >
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center`}>
              <motion.div
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={idx % 2 === 1 ? "lg:order-2" : ""}
              >
                <div className="flex items-center gap-3 mb-4">
                  <section.icon className="w-6 h-6 text-cyan-400" />
                  <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase">{section.label}</div>
                </div>
                <h2 className="text-3xl font-bold text-white mb-6">{section.title}</h2>
                <p className="text-white/60 leading-relaxed mb-8">{section.description}</p>

                <div className="space-y-4">
                  {section.highlights.map((h) => (
                    <div key={h.title} className="flex gap-4 bg-[#0f1d33] border border-white/5 rounded-md p-4">
                      <h.icon className="w-6 h-6 text-cyan-400/70 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-white font-medium text-sm mb-1">{h.title}</h4>
                        <p className="text-xs text-white/50 leading-relaxed">{h.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: idx % 2 === 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={idx % 2 === 1 ? "lg:order-1" : ""}
              >
                <div className="relative rounded-md overflow-hidden">
                  <img src={section.image} alt={section.title} className="w-full h-[400px] object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040c18]/40 to-transparent" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
