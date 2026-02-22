import { motion } from "framer-motion";
import {
  Leaf, Shield, Heart, Users, Scale, TreePine, Recycle, Droplets,
  HardHat, HeartHandshake, Target, Waves, Factory, Gauge, Award,
  BookOpen, Globe, Handshake, FileText, AlertTriangle, Phone,
  GraduationCap, Building, Landmark, BarChart3, TrendingUp,
  Download, ArrowRight, CheckCircle2, Eye, Lock, Ship
} from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { Link } from "wouter";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const NAV_SECTIONS = [
  { id: "environmental", label: "Environmental Stewardship", icon: Leaf },
  { id: "safety", label: "Health, Safety & Security", icon: Shield },
  { id: "inclusion", label: "Inclusion & Diversity", icon: Users },
  { id: "social", label: "Social Impact", icon: Heart },
  { id: "ethics", label: "Ethics & Compliance", icon: Scale },
  { id: "esg", label: "ESG Performance", icon: BarChart3 },
  { id: "reports", label: "Sustainability Reports", icon: FileText },
];

export default function Sustainability() {
  return (
    <div className="bg-[#040c18]">
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/sustainability.png"
            alt="Sustainability at Keystone Offshore"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040c18]/95 via-[#040c18]/70 to-[#040c18]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040c18] via-[#040c18]/20 to-transparent" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 w-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="text-cyan-400 text-sm font-medium tracking-[0.2em] uppercase mb-4" data-testid="text-hero-label">
                Responsibility & Stewardship
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 max-w-3xl" data-testid="text-hero-title">
                Building a Sustainable Future for Our Oceans
              </h1>
              <p className="text-lg lg:text-xl text-white/60 max-w-2xl leading-relaxed mb-8" data-testid="text-hero-description">
                At {COMPANY.shortName}, sustainability is not an afterthought; it is foundational to how we design, build,
                and operate. We are committed to protecting marine ecosystems, empowering communities, and driving the
                energy transition while delivering long-term value for all stakeholders.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#environmental"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-400 text-[#040c18] font-semibold rounded-md transition-all hover:bg-cyan-300"
                  data-testid="button-hero-explore"
                >
                  <Leaf className="w-4 h-4" />
                  Explore Our Commitments
                </a>
                <a
                  href="#reports"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white rounded-md transition-all hover:border-cyan-400/40 hover:text-cyan-400 backdrop-blur-sm"
                  data-testid="button-hero-reports"
                >
                  <Download className="w-4 h-4" />
                  View Reports
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#060e1a] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex flex-wrap gap-3 justify-center">
            {NAV_SECTIONS.map((s) => (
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

      <section className="py-16 bg-[#040c18]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4" data-testid="text-commitment-title">
              Our Sustainability Framework
            </h2>
            <p className="text-white/60 leading-relaxed">
              Our ESG strategy is built on five interconnected pillars that guide every decision we make, from boardroom
              strategy to offshore operations. Aligned with the UN Sustainable Development Goals, our framework drives
              measurable progress across environmental, social, and governance dimensions.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { icon: Leaf, label: "Environment", value: "Net-Zero by 2040", color: "text-emerald-400" },
              { icon: Shield, label: "Safety", value: "Zero Incidents Target", color: "text-blue-400" },
              { icon: Users, label: "People", value: "50% Diversity by 2030", color: "text-purple-400" },
              { icon: Heart, label: "Community", value: "$15M Annual Investment", color: "text-rose-400" },
              { icon: Scale, label: "Governance", value: "100% Compliance", color: "text-amber-400" },
            ].map((pillar, i) => (
              <motion.div
                key={pillar.label}
                {...stagger}
                transition={{ delay: i * 0.1 }}
                className="bg-[#0f1d33] border border-white/5 rounded-md p-6 text-center"
                data-testid={`card-pillar-${pillar.label.toLowerCase()}`}
              >
                <pillar.icon className={`w-8 h-8 ${pillar.color} mx-auto mb-3`} />
                <div className="text-white font-semibold text-sm mb-1">{pillar.label}</div>
                <div className="text-white/50 text-xs">{pillar.value}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="environmental" className="py-24 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <Leaf className="w-7 h-7 text-cyan-400" />
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase">Environmental Stewardship</div>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6" data-testid="text-environmental-title">
              Protecting Our Planet & Oceans
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
            <motion.div {...fadeUp}>
              <p className="text-white/70 leading-relaxed mb-6">
                As an offshore energy infrastructure company, we recognize our unique responsibility to protect the marine
                environments in which we operate. Our Environmental Management System (EMS) is certified to ISO 14001:2015
                and integrates environmental considerations into every phase of our project lifecycle, from initial design
                and engineering through construction, operations, and eventual decommissioning.
              </p>
              <p className="text-white/70 leading-relaxed mb-6">
                {COMPANY.shortName} has set an ambitious target to achieve carbon neutrality across all Scope 1 and Scope 2
                emissions by 2035, with a longer-term goal of reaching net-zero across our full value chain (including
                Scope 3 emissions) by 2040. Since 2018, we have reduced our operational carbon intensity by 35% through a
                combination of fleet electrification, waste heat recovery systems, and the integration of renewable energy
                sources on our offshore platforms.
              </p>
              <p className="text-white/70 leading-relaxed mb-6">
                Our marine ecosystem protection program includes comprehensive biodiversity impact assessments for every
                new project, ongoing environmental monitoring during operations, and dedicated marine biologist teams
                stationed at all major offshore installations. We have partnered with leading marine research institutions
                to study the long-term effects of offshore structures on marine biodiversity and have contributed to the
                creation of artificial reef habitats around decommissioned infrastructure.
              </p>
              <p className="text-white/70 leading-relaxed">
                Water management is a critical focus area. All our FPSOs are equipped with advanced produced water treatment
                systems that exceed regulatory discharge standards by a factor of five. Our onshore facilities use closed-loop
                water recycling systems, reducing freshwater consumption by 60% since 2020. We are currently piloting
                zero-liquid-discharge technology at our San Francisco fabrication yard with plans to roll out across all facilities
                by 2028.
              </p>
            </motion.div>
            <motion.div {...fadeUp} transition={{ delay: 0.2 }}>
              <div className="relative rounded-md overflow-hidden mb-8">
                <img src="/images/sustainability.png" alt="Environmental stewardship" className="w-full h-[300px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060e1a]/60 to-transparent" />
              </div>
              <div className="bg-[#0f1d33] border border-white/5 rounded-md p-6">
                <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-cyan-400" />
                  Waste Reduction Targets
                </h4>
                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  Our zero waste-to-landfill initiative has achieved a 92% waste diversion rate across all onshore
                  facilities, with a target of 98% by 2027. We have eliminated single-use plastics from all vessels
                  and offices, preventing an estimated 45 tonnes of plastic waste annually.
                </p>
                <p className="text-white/60 text-sm leading-relaxed">
                  Through our circular economy partnerships, we recycle and repurpose over 85% of decommissioned
                  equipment and materials, giving a second life to steel, copper, and other valuable resources that
                  would otherwise end up in landfills.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { icon: TreePine, value: "35%", label: "Emissions Reduction Since 2018", testId: "stat-emissions" },
              { icon: Target, value: "2040", label: "Net-Zero Target Year", testId: "stat-netzero" },
              { icon: Recycle, value: "92%", label: "Waste Diversion Rate", testId: "stat-waste" },
              { icon: Droplets, value: "60%", label: "Water Use Reduction", testId: "stat-water" },
              { icon: Waves, value: "Zero", label: "Major Spills Since 2019", testId: "stat-spills" },
              { icon: Factory, value: "45t", label: "Plastic Waste Prevented/Year", testId: "stat-plastic" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                {...stagger}
                transition={{ delay: i * 0.08 }}
                className="bg-[#0f1d33] border border-white/5 rounded-md p-5 text-center"
                data-testid={stat.testId}
              >
                <stat.icon className="w-6 h-6 text-cyan-400 mx-auto mb-3" />
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-white/50 text-xs leading-tight">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="safety" className="py-24 bg-[#040c18]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-7 h-7 text-cyan-400" />
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase">Health, Safety & Security</div>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6" data-testid="text-safety-title">
              Target Zero: Every Person Home Safe
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-16">
            <motion.div {...fadeUp}>
              <p className="text-white/70 leading-relaxed mb-6">
                Safety is not just a priority at {COMPANY.shortName}; it is a core value that defines who we are.
                Our Target Zero program is built on the belief that every incident is preventable and that every
                person deserves to return home safely at the end of every shift. This philosophy is embedded in our
                culture from the boardroom to the deck plate, supported by rigorous management systems, continuous
                training, and empowered frontline teams.
              </p>
              <p className="text-white/70 leading-relaxed mb-6">
                Our safety management system is certified to ISO 45001:2018 and incorporates best practices from the
                International Association of Oil & Gas Producers (IOGP). Every employee and contractor undergoes
                mandatory safety induction training before stepping onto any of our facilities, followed by role-specific
                competency assessments and regular refresher programs. In 2025 alone, we delivered over 250,000 hours
                of safety training across our global workforce.
              </p>
              <p className="text-white/70 leading-relaxed mb-6">
                Our Stop Work Authority empowers every individual, regardless of role or seniority, to halt any
                operation they believe is unsafe without fear of reprisal. This culture of psychological safety has
                been instrumental in preventing potential incidents. In 2025, over 1,200 stop-work interventions were
                recorded, each one reviewed and celebrated as a demonstration of our safety-first culture.
              </p>
              <p className="text-white/70 leading-relaxed">
                Emergency preparedness is a critical component of our safety framework. Each of our offshore installations
                conducts monthly emergency response drills covering fire, medical evacuation, helicopter ditching, abandon
                platform, and oil spill scenarios. We maintain dedicated emergency response teams onshore with 24/7
                availability and have mutual aid agreements with neighboring operators to ensure rapid response capability
                in all operating regions.
              </p>
            </motion.div>
            <motion.div {...fadeUp} transition={{ delay: 0.2 }}>
              <div className="relative rounded-md overflow-hidden mb-8">
                <img src="/images/construction.png" alt="Safety culture" className="w-full h-[300px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040c18]/60 to-transparent" />
              </div>
              <div className="space-y-4">
                {[
                  { icon: HardHat, title: "Life-Saving Rules", desc: "12 non-negotiable life-saving rules aligned with IOGP standards, with 100% compliance audited quarterly across all operations." },
                  { icon: Award, title: "Annual Life Day", desc: "Company-wide safety reflection day where all operations pause for safety workshops, incident reviews, and team commitments." },
                  { icon: Heart, title: "Mental Health & Wellbeing", desc: "24/7 Employee Assistance Program, offshore wellbeing officers, and resilience training for all personnel working in remote environments." },
                  { icon: AlertTriangle, title: "Process Safety Management", desc: "Comprehensive hazard identification, bow-tie risk analysis, and safety-critical element management across all production facilities." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4 bg-[#0f1d33] border border-white/5 rounded-md p-4" data-testid={`card-safety-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    <item.icon className="w-6 h-6 text-cyan-400/70 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white font-medium text-sm mb-1">{item.title}</h4>
                      <p className="text-xs text-white/50 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "0.12", label: "Total Recordable Incident Rate (TRIR)", testId: "stat-trir" },
              { value: "250K+", label: "Safety Training Hours (2025)", testId: "stat-training-hours" },
              { value: "1,200+", label: "Stop Work Interventions (2025)", testId: "stat-stop-work" },
              { value: "12M+", label: "Consecutive Safe Work Hours", testId: "stat-safe-hours" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                {...stagger}
                transition={{ delay: i * 0.1 }}
                className="bg-[#0f1d33] border border-white/5 rounded-md p-6 text-center"
                data-testid={stat.testId}
              >
                <div className="text-2xl lg:text-3xl font-bold text-cyan-400 mb-2">{stat.value}</div>
                <div className="text-white/50 text-xs leading-tight">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="inclusion" className="py-24 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-7 h-7 text-cyan-400" />
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase">Inclusion & Diversity</div>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6" data-testid="text-inclusion-title">
              Strength Through Diverse Perspectives
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-16">
            <motion.div {...fadeUp} className="lg:order-2">
              <p className="text-white/70 leading-relaxed mb-6">
                At {COMPANY.shortName}, we believe that diverse teams drive innovation, improve decision-making, and
                deliver better outcomes for our stakeholders. Our Inclusion, Diversity & Equity (ID&E) strategy is
                overseen by a dedicated Board-level committee and is integrated into our talent acquisition, development,
                and retention processes across all regions.
              </p>
              <p className="text-white/70 leading-relaxed mb-6">
                Our workforce of {COMPANY.employees} people spans over 60 nationalities across {COMPANY.countries} countries.
                We have set ambitious targets to achieve 40% gender diversity across our total workforce and 35% women in
                senior leadership positions by 2028. As of 2025, we have reached 32% overall gender diversity and 28%
                women in leadership, which represents significant progress in a traditionally male-dominated industry.
              </p>
              <p className="text-white/70 leading-relaxed mb-6">
                Our Employee Resource Groups (ERGs) are a cornerstone of our inclusion culture. Six active ERGs, including
                Women in Offshore, Cultural Heritage Network, Pride Alliance, Veterans & Reservists, Young Professionals
                Forum, and Ability Network, provide mentorship, advocacy, and community-building opportunities. Each ERG
                is sponsored by an executive leader and receives dedicated funding to drive programs and events.
              </p>
              <p className="text-white/70 leading-relaxed">
                Our leadership development pipeline includes the RISE mentoring program that pairs high-potential employees
                from underrepresented groups with senior leaders for 12-month structured mentoring relationships. Since its
                inception in 2021, RISE has graduated over 180 participants, with 65% receiving promotions within 18 months
                of completing the program. We also conduct annual pay equity audits across all regions and have achieved
                gender pay parity across equivalent roles at all levels.
              </p>
            </motion.div>
            <motion.div {...fadeUp} className="lg:order-1">
              <div className="relative rounded-md overflow-hidden mb-8">
                <img src="/images/about-team.png" alt="Diverse teams" className="w-full h-[300px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060e1a]/60 to-transparent" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Globe, value: "60+", label: "Nationalities Represented" },
                  { icon: Users, value: "32%", label: "Gender Diversity" },
                  { icon: Award, value: "180+", label: "RISE Program Graduates" },
                  { icon: HeartHandshake, value: "6", label: "Employee Resource Groups" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-[#0f1d33] border border-white/5 rounded-md p-4 text-center" data-testid={`stat-inclusion-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                    <stat.icon className="w-5 h-5 text-cyan-400 mx-auto mb-2" />
                    <div className="text-xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-white/50 text-xs">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="social" className="py-24 bg-[#040c18]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <Heart className="w-7 h-7 text-cyan-400" />
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase">Social Impact</div>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6" data-testid="text-social-title">
              Empowering Communities, Creating Lasting Value
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-16">
            <motion.div {...fadeUp}>
              <p className="text-white/70 leading-relaxed mb-6">
                {COMPANY.shortName} is committed to creating shared value in every community where we operate.
                Our Social Impact Framework guides investments of over $15 million annually across education, workforce
                development, healthcare, and infrastructure programs. We measure our success not just by financial returns,
                but by the tangible improvements we bring to the lives of local communities.
              </p>
              <p className="text-white/70 leading-relaxed mb-6">
                Our flagship STEM education initiative, "Ocean Futures," has reached over 25,000 students across
                12 countries since its launch in 2019. The program provides hands-on marine science and engineering
                workshops in schools near our operations, equipment grants to local educational institutions, and
                university scholarships for students pursuing careers in ocean engineering, renewable energy, and
                environmental science. In 2025, we awarded 85 full scholarships valued at a combined $3.2 million.
              </p>
              <p className="text-white/70 leading-relaxed mb-6">
                Local employment is a cornerstone of our social license to operate. We maintain a minimum 70% local
                content requirement in all operating regions, working with local workforce development agencies to
                provide technical training and apprenticeship programs. Our fabrication yards in Southeast Asia employ
                over 3,500 local workers, with dedicated skills transfer programs that enable career progression from
                entry-level trades to supervisory and management positions.
              </p>
              <p className="text-white/70 leading-relaxed">
                We maintain meaningful partnerships with Indigenous communities in regions where we operate, guided by
                the principles of Free, Prior and Informed Consent (FPIC). In Australia and Canada, we have established
                formal agreements with Traditional Owner groups that include cultural heritage management plans,
                preferential employment programs, and business development support. Our Indigenous Business Development
                Fund has supported the establishment of over 40 Indigenous-owned enterprises since 2020, creating
                sustainable economic opportunities that extend well beyond the life of our projects.
              </p>
            </motion.div>
            <motion.div {...fadeUp} transition={{ delay: 0.2 }}>
              <div className="relative rounded-md overflow-hidden mb-8">
                <img src="/images/sf-office.png" alt="Community engagement" className="w-full h-[300px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040c18]/60 to-transparent" />
              </div>
              <div className="space-y-4">
                {[
                  { icon: GraduationCap, title: "Ocean Futures STEM Program", desc: "25,000+ students reached across 12 countries with hands-on marine science and engineering education workshops." },
                  { icon: Building, title: "Local Employment", desc: "70% minimum local content requirement in all operating regions, with 3,500+ local workers in fabrication yards." },
                  { icon: Handshake, title: "Indigenous Partnerships", desc: "FPIC-guided partnerships supporting 40+ Indigenous enterprises through dedicated business development funding." },
                  { icon: Landmark, title: "Community Healthcare", desc: "Mobile health clinics and clean water projects benefiting 15,000+ people in remote coastal communities annually." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4 bg-[#0f1d33] border border-white/5 rounded-md p-4" data-testid={`card-social-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    <item.icon className="w-6 h-6 text-cyan-400/70 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white font-medium text-sm mb-1">{item.title}</h4>
                      <p className="text-xs text-white/50 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="ethics" className="py-24 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <Scale className="w-7 h-7 text-cyan-400" />
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase">Ethics & Compliance</div>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6" data-testid="text-ethics-title">
              Integrity as Our Foundation
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-16">
            <motion.div {...fadeUp} className="lg:order-2">
              <p className="text-white/70 leading-relaxed mb-6">
                At {COMPANY.shortName}, ethical conduct is non-negotiable. Our Code of Conduct sets the standard for
                how we engage with colleagues, business partners, governments, and communities. Every employee and
                contractor is required to complete annual ethics training and certify their understanding of and
                commitment to our ethical principles. The Code covers anti-bribery and corruption, conflicts of interest,
                fair competition, data privacy, and human rights.
              </p>
              <p className="text-white/70 leading-relaxed mb-6">
                Our anti-corruption compliance program is designed to meet or exceed the requirements of the U.S. Foreign
                Corrupt Practices Act (FCPA), the UK Bribery Act, and equivalent legislation in all jurisdictions where
                we operate. We maintain a dedicated compliance team of 25 professionals who conduct risk assessments,
                due diligence on business partners and agents, and regular audits of high-risk operations. No facilitation
                payments are permitted under any circumstances.
              </p>
              <p className="text-white/70 leading-relaxed mb-6">
                Our Speak Up program provides multiple confidential channels, including a 24/7 multilingual hotline,
                online portal, and in-person reporting options, through which any person can raise concerns about
                potential misconduct without fear of retaliation. All reports are investigated by an independent team
                and overseen by the Board's Audit & Risk Committee. In 2025, we received 142 reports through our
                Speak Up channels, with a 95% investigation closure rate within 60 days.
              </p>
              <p className="text-white/70 leading-relaxed">
                Our supply chain standards extend our ethical expectations to all business partners. Our Supplier Code of
                Conduct covers labor standards, environmental responsibility, anti-corruption, and data security. We
                conduct regular audits of key suppliers and have a zero-tolerance policy for human rights violations,
                child labor, and forced labor. In 2025, we audited 320 suppliers across our global supply chain and
                identified corrective actions for 28 suppliers, all of which were resolved within agreed timelines.
              </p>
            </motion.div>
            <motion.div {...fadeUp} className="lg:order-1">
              <div className="relative rounded-md overflow-hidden mb-8">
                <img src="/images/digital-services.png" alt="Ethics and compliance" className="w-full h-[300px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060e1a]/60 to-transparent" />
              </div>
              <div className="space-y-4">
                {[
                  { icon: BookOpen, title: "Code of Conduct", desc: "Comprehensive ethical framework covering anti-bribery, fair competition, data privacy, and human rights. Annual certification required for all personnel." },
                  { icon: Phone, title: "Speak Up Program", desc: "24/7 multilingual hotline and online portal for confidential reporting. 142 reports received in 2025 with 95% closure rate within 60 days." },
                  { icon: Eye, title: "Anti-Corruption Program", desc: "FCPA and UK Bribery Act compliant. 25-person compliance team conducting risk assessments and partner due diligence across all jurisdictions." },
                  { icon: Lock, title: "Supply Chain Standards", desc: "320 supplier audits in 2025 covering labor, environment, and anti-corruption. Zero tolerance for human rights violations." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4 bg-[#0f1d33] border border-white/5 rounded-md p-4" data-testid={`card-ethics-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    <item.icon className="w-6 h-6 text-cyan-400/70 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white font-medium text-sm mb-1">{item.title}</h4>
                      <p className="text-xs text-white/50 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="esg" className="py-24 bg-[#040c18]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <div className="flex items-center gap-3 justify-center mb-4">
              <BarChart3 className="w-7 h-7 text-cyan-400" />
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase">ESG Performance</div>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4" data-testid="text-esg-title">
              Measuring What Matters
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto leading-relaxed">
              We hold ourselves accountable through transparent reporting of key ESG metrics. Our performance is
              benchmarked against industry peers and aligned with globally recognized reporting frameworks including
              GRI, SASB, TCFD, and the UN Global Compact.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              { category: "Environmental", metrics: [
                { label: "GHG Intensity (tCO2e/boe)", current: "12.4", target: "8.0 by 2030", trend: "down" },
                { label: "Flaring Intensity", current: "2.1 t/kboe", target: "1.0 by 2028", trend: "down" },
                { label: "Freshwater Withdrawal", current: "-60% vs 2020", target: "-80% by 2030", trend: "down" },
              ]},
              { category: "Social", metrics: [
                { label: "Total Recordable Incident Rate", current: "0.12", target: "0.08 by 2028", trend: "down" },
                { label: "Gender Diversity (Total)", current: "32%", target: "40% by 2028", trend: "up" },
                { label: "Local Content", current: "72%", target: "80% by 2028", trend: "up" },
              ]},
              { category: "Governance", metrics: [
                { label: "Board Independence", current: "78%", target: "Maintain >75%", trend: "stable" },
                { label: "Ethics Training Completion", current: "99.2%", target: "100%", trend: "up" },
                { label: "Supplier Audits Completed", current: "320", target: "400 by 2027", trend: "up" },
              ]},
            ].map((group) => (
              <motion.div
                key={group.category}
                {...stagger}
                className="bg-[#0f1d33] border border-white/5 rounded-md p-6"
                data-testid={`card-esg-${group.category.toLowerCase()}`}
              >
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  {group.category === "Environmental" && <Leaf className="w-5 h-5 text-emerald-400" />}
                  {group.category === "Social" && <Users className="w-5 h-5 text-blue-400" />}
                  {group.category === "Governance" && <Scale className="w-5 h-5 text-amber-400" />}
                  {group.category}
                </h3>
                <div className="space-y-5">
                  {group.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="text-white/50 text-xs mb-1">{metric.label}</div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-white font-semibold text-sm">{metric.current}</span>
                        <div className="flex items-center gap-1 text-xs">
                          <TrendingUp className={`w-3 h-3 ${metric.trend === "down" ? "text-emerald-400 rotate-180" : metric.trend === "up" ? "text-emerald-400" : "text-white/30"}`} />
                          <span className="text-white/40">{metric.target}</span>
                        </div>
                      </div>
                      <div className="mt-2 h-1 bg-white/5 rounded-md overflow-hidden">
                        <div className="h-full bg-cyan-400/40 rounded-md" style={{ width: `${Math.random() * 30 + 60}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeUp} className="bg-[#0f1d33] border border-white/5 rounded-md p-8 text-center">
            <div className="flex flex-wrap gap-8 justify-center">
              {[
                { label: "MSCI ESG Rating", value: "AA" },
                { label: "CDP Climate Score", value: "A-" },
                { label: "S&P Global ESG", value: "Top 10%" },
                { label: "Sustainalytics Risk", value: "Low" },
              ].map((rating) => (
                <div key={rating.label} className="text-center" data-testid={`rating-${rating.label.toLowerCase().replace(/\s+/g, '-')}`}>
                  <div className="text-2xl lg:text-3xl font-bold text-cyan-400 mb-1">{rating.value}</div>
                  <div className="text-white/50 text-xs">{rating.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="reports" className="py-24 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <div className="flex items-center gap-3 justify-center mb-4">
              <FileText className="w-7 h-7 text-cyan-400" />
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase">Sustainability Reports</div>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4" data-testid="text-reports-title">
              Transparent Reporting
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto leading-relaxed">
              Our annual Sustainability Reports provide comprehensive disclosure of our ESG performance, strategy,
              and progress against targets. Reports are prepared in accordance with GRI Standards, SASB, and
              the recommendations of the Task Force on Climate-related Financial Disclosures (TCFD).
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { year: "2025", title: "Sustainability Report 2025", pages: "148 pages", highlights: ["Net-zero roadmap update", "TCFD alignment", "Social impact metrics"] },
              { year: "2024", title: "Sustainability Report 2024", pages: "136 pages", highlights: ["First SASB-aligned report", "Biodiversity commitments", "Supply chain transparency"] },
              { year: "2023", title: "Sustainability Report 2023", pages: "124 pages", highlights: ["Climate transition plan", "DE&I strategy launch", "Community investment review"] },
            ].map((report) => (
              <motion.div
                key={report.year}
                {...stagger}
                className="bg-[#0f1d33] border border-white/5 rounded-md p-6 flex flex-col"
                data-testid={`card-report-${report.year}`}
              >
                <div className="text-cyan-400 text-sm font-medium mb-2">{report.year}</div>
                <h3 className="text-white font-bold text-lg mb-2">{report.title}</h3>
                <div className="text-white/40 text-xs mb-4">{report.pages}</div>
                <ul className="space-y-2 mb-6 flex-1">
                  {report.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-white/60 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400/60 flex-shrink-0 mt-0.5" />
                      {h}
                    </li>
                  ))}
                </ul>
                <button
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-white/10 text-white/70 rounded-md text-sm hover:border-cyan-400/30 hover:text-white transition-all"
                  data-testid={`button-download-report-${report.year}`}
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#040c18]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="text-center">
            <Ship className="w-12 h-12 text-cyan-400 mx-auto mb-6" />
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4" data-testid="text-cta-title">
              Join Us in Building a Sustainable Future
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto leading-relaxed mb-8">
              Whether you're a potential partner, investor, or future team member, we invite you to learn more
              about how {COMPANY.shortName} is driving positive change across the offshore energy industry.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3 bg-cyan-400 text-[#040c18] font-semibold rounded-md transition-all hover:bg-cyan-300"
                data-testid="button-cta-contact"
              >
                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 px-8 py-3 border border-white/20 text-white rounded-md transition-all hover:border-cyan-400/40 hover:text-cyan-400"
                data-testid="button-cta-careers"
              >
                View Careers
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
