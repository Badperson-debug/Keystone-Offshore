import { motion } from "framer-motion";
import { Link } from "wouter";
import { COMPANY } from "@/lib/constants";
import {
  ArrowRight,
  Briefcase,
  GraduationCap,
  Heart,
  Globe,
  Lightbulb,
  Users,
  DollarSign,
  Clock,
  Rocket,
  Shield,
  Target,
  Zap,
  MapPin,
  Building2,
  CheckCircle2,
  FileText,
  MessageSquare,
  UserCheck,
  Star,
  Quote,
} from "lucide-react";

const OPEN_POSITIONS = [
  { title: "Senior FPSO Engineer", location: "Houston, TX", type: "Full-time", department: "Engineering" },
  { title: "Naval Architect", location: "Singapore", type: "Full-time", department: "Engineering" },
  { title: "HSE Manager", location: "Houston, TX", type: "Full-time", department: "Safety" },
  { title: "Digital Transformation Lead", location: "San Francisco, CA", type: "Full-time", department: "Digital" },
  { title: "Structural Engineer", location: "Singapore", type: "Full-time", department: "Engineering" },
  { title: "Project Manager, Offshore Wind", location: "San Francisco, CA", type: "Full-time", department: "Projects" },
  { title: "Marine Operations Superintendent", location: "Rio de Janeiro, Brazil", type: "Full-time", department: "Operations" },
  { title: "Data Scientist, Predictive Maintenance", location: "Houston, TX", type: "Full-time", department: "Digital" },
  { title: "Environmental Compliance Specialist", location: "San Francisco, CA", type: "Full-time", department: "Sustainability" },
  { title: "Procurement Manager", location: "Singapore", type: "Full-time", department: "Procurement" },
];

const BENEFITS = [
  {
    icon: DollarSign,
    title: "Competitive Compensation",
    desc: "Market-leading salaries benchmarked globally, performance-based bonuses, equity participation programs, and comprehensive retirement plans with employer matching. We invest in our people because they drive our success.",
  },
  {
    icon: Heart,
    title: "Health & Wellness",
    desc: "Full medical, dental, and vision coverage for you and your family. On-site fitness centers, mental health support programs, wellness stipends, and access to preventive health screenings at all major office locations.",
  },
  {
    icon: GraduationCap,
    title: "Professional Development",
    desc: "Annual learning budgets, tuition reimbursement for advanced degrees, industry conference sponsorship, and internal leadership academies. We support certifications in PMP, PE, and specialized offshore disciplines.",
  },
  {
    icon: Globe,
    title: "Global Mobility",
    desc: "International assignment opportunities across our {countries} operating countries with full relocation support, language training, cultural integration programs, and housing assistance for expatriate assignments.",
  },
  {
    icon: Clock,
    title: "Work-Life Balance",
    desc: "Flexible work arrangements including hybrid and remote options, generous paid time off, parental leave for all caregivers, sabbatical programs for long-tenured employees, and compressed work week options.",
  },
  {
    icon: Lightbulb,
    title: "Innovation Culture",
    desc: "Dedicated innovation time for personal projects, access to cutting-edge technology labs, internal hackathons, patent incentive programs, and a $200M annual R&D budget that fuels breakthrough offshore solutions.",
  },
];

const VALUES = [
  { icon: Shield, title: "Safety First", desc: "Every decision we make prioritizes the safety of our people, communities, and the environment. Zero harm is not a target — it is our standard." },
  { icon: Target, title: "Excellence", desc: "We pursue the highest standards in engineering, operations, and service delivery. Mediocrity has no place in deepwater operations." },
  { icon: Users, title: "Collaboration", desc: "Our greatest achievements come from diverse teams working together across disciplines, cultures, and geographies toward shared goals." },
  { icon: Rocket, title: "Innovation", desc: "We challenge conventional thinking and embrace emerging technologies to solve the industry's most complex problems." },
  { icon: Zap, title: "Integrity", desc: "We operate with transparency, honesty, and accountability in every interaction — with clients, partners, regulators, and each other." },
];

const EMPLOYEE_STORIES = [
  {
    name: "Anika Patel",
    role: "Senior Structural Engineer",
    location: "Houston, TX",
    years: 6,
    quote: "When I joined Keystone, I was a junior engineer fresh out of grad school. Six years later, I've led the structural design for two FPSOs and spent a year on assignment in Singapore. The mentorship culture here is unlike anything I've experienced — senior engineers genuinely invest in your growth. Every day, I get to solve problems that push the boundaries of what's possible in deepwater engineering.",
  },
  {
    name: "Carlos Mendes",
    role: "Marine Operations Superintendent",
    location: "Rio de Janeiro, Brazil",
    years: 9,
    quote: "What keeps me at Keystone is the trust the company places in its people. I've been given the autonomy to lead critical offshore operations and the resources to do it safely and effectively. The global mobility program allowed me to work in three countries, and every assignment broadened my perspective. This is a company that genuinely walks the talk on safety and professional development.",
  },
  {
    name: "Dr. Mei Lin Tan",
    role: "Data Scientist, Digital Services",
    location: "San Francisco, CA",
    years: 3,
    quote: "I came from a pure tech background and was initially uncertain about the energy sector. But Keystone's digital transformation work is genuinely cutting-edge — we're deploying machine learning models that predict equipment failures weeks in advance. The innovation culture here rivals anything in Silicon Valley, and the impact of our work is tangible: fewer unplanned shutdowns, safer operations, and reduced emissions.",
  },
];

const HIRING_STEPS = [
  { step: 1, icon: FileText, title: "Application Review", desc: "Submit your application online. Our talent team reviews every submission and responds within 5 business days." },
  { step: 2, icon: MessageSquare, title: "Initial Conversation", desc: "A 30-minute phone or video call with a recruiter to discuss your background, interests, and answer your questions about the role." },
  { step: 3, icon: Users, title: "Technical Interview", desc: "A deep-dive session with the hiring manager and team members, including technical assessments relevant to the position." },
  { step: 4, icon: UserCheck, title: "Leadership Meeting", desc: "A final conversation with senior leadership to discuss cultural fit, career aspirations, and long-term growth opportunities." },
  { step: 5, icon: CheckCircle2, title: "Offer & Onboarding", desc: "Receive a competitive offer with full benefits details. Our structured onboarding program ensures you hit the ground running from day one." },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const fadeUpSmall = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function Careers() {
  return (
    <div className="bg-[#040c18]">
      <section className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/about-team.png" alt="Keystone Offshore team" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040c18]/95 via-[#040c18]/70 to-[#040c18]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040c18] via-transparent to-transparent" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 w-full">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-4" data-testid="text-hero-label">Join Our Team</div>
              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6" data-testid="text-hero-title">Build the Future of Offshore Energy</h1>
              <p className="text-lg lg:text-xl text-white/60 max-w-2xl mb-8" data-testid="text-hero-subtitle">
                Join {COMPANY.employees} professionals across {COMPANY.countries} countries who are pioneering deepwater solutions, advancing clean energy, and shaping the next generation of ocean infrastructure.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a href="#open-positions" className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-md transition-all cursor-pointer" data-testid="button-view-positions">
                  View Open Positions
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a href="#life-at-keystone" className="inline-flex items-center gap-2 px-8 py-3 border border-white/20 text-white font-medium rounded-md transition-all cursor-pointer backdrop-blur-sm bg-white/5" data-testid="button-life-at-keystone">
                  Life at Keystone
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="life-at-keystone" className="py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="max-w-4xl mx-auto">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3" data-testid="text-life-label">Life at Keystone</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-8" data-testid="text-life-title">Where Ambition Meets Purpose</h2>
            <div className="space-y-6 text-white/60 leading-relaxed text-lg">
              <p>
                At {COMPANY.shortName}, we believe that the most transformative work happens when talented people are empowered to think boldly and act decisively. Our culture is built on a foundation of mutual respect, intellectual curiosity, and an unwavering commitment to safety and sustainability. From the drilling floors of our FPSOs to the algorithm labs in San Francisco, every team member plays a critical role in delivering energy solutions the world depends on.
              </p>
              <p>
                Our work environment blends the rigor of heavy engineering with the agility of a technology company. We invest heavily in state-of-the-art facilities, collaborative workspaces, and digital tools that enable our teams to operate at the highest level. Whether you're modeling wave loads on a floating wind platform, developing predictive maintenance algorithms, or managing complex procurement across three continents, you'll have the resources and support to do your best work.
              </p>
              <p>
                Professional development is not an afterthought at Keystone — it is central to our strategy. We run internal leadership academies, sponsor advanced degrees and industry certifications, and offer structured rotation programs that give engineers and managers cross-functional exposure. Our people frequently move between offices in San Francisco, Houston, Singapore, and London, building global networks and deepening their expertise along the way.
              </p>
              <p>
                Innovation is in our DNA. With a $200M annual R&D budget, we encourage teams to experiment, prototype, and challenge conventional thinking. Our patent incentive program rewards breakthrough ideas, and our biannual hackathons bring together engineers, data scientists, and operations professionals to solve real-world problems. Several of our most impactful technologies — including our AI-powered predictive maintenance platform — originated from these grassroots innovation initiatives.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="max-w-3xl mx-auto text-center mb-16">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Benefits & Perks</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6" data-testid="text-benefits-title">Why Join Us</h2>
            <p className="text-white/60 leading-relaxed text-lg">
              We offer a comprehensive benefits package designed to support your health, wealth, growth, and well-being — because great work starts with people who feel valued and empowered.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                {...fadeUpSmall}
                transition={{ delay: i * 0.08 }}
                className="bg-[#0f1d33] border border-white/5 rounded-md p-6"
                data-testid={`card-benefit-${i}`}
              >
                <div className="w-12 h-12 rounded-md bg-cyan-500/10 flex items-center justify-center mb-5">
                  <benefit.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{benefit.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{benefit.desc.replace("{countries}", COMPANY.countries)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="max-w-3xl mx-auto text-center mb-16">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Our Principles</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6" data-testid="text-values-title">Our Values</h2>
            <p className="text-white/60 leading-relaxed text-lg">
              Our values are not aspirational slogans — they are the operational principles that guide every project, every decision, and every interaction across our global organization.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map((value, i) => (
              <motion.div
                key={value.title}
                {...fadeUpSmall}
                transition={{ delay: i * 0.08 }}
                className="bg-[#0f1d33]/50 border border-white/5 rounded-md p-6 text-center"
                data-testid={`card-value-${i}`}
              >
                <div className="w-14 h-14 rounded-full bg-cyan-500/10 flex items-center justify-center mx-auto mb-5">
                  <value.icon className="w-7 h-7 text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{value.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="open-positions" className="py-24 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="mb-14">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Opportunities</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4" data-testid="text-positions-title">Open Positions</h2>
            <p className="text-white/60 max-w-2xl">
              We're hiring across engineering, operations, digital, and corporate functions. Explore our current openings and find where you can make the greatest impact.
            </p>
          </motion.div>

          <div className="space-y-3">
            {OPEN_POSITIONS.map((pos, i) => (
              <motion.div
                key={pos.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                <div className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0f1d33] border border-white/5 rounded-md p-5 hover:border-cyan-400/20 transition-all">
                  <div className="flex-1">
                    <h4 className="text-white font-medium text-base" data-testid={`text-position-${i}`}>{pos.title}</h4>
                    <div className="flex flex-wrap items-center gap-3 mt-2">
                      <span className="inline-flex items-center gap-1 text-xs text-white/40">
                        <MapPin className="w-3 h-3" />
                        {pos.location}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-white/40">
                        <Building2 className="w-3 h-3" />
                        {pos.department}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-white/40">
                        <Briefcase className="w-3 h-3" />
                        {pos.type}
                      </span>
                    </div>
                  </div>
                  <Link href="/contact">
                    <span className="inline-flex items-center gap-2 px-5 py-2 bg-cyan-500/10 text-cyan-400 text-sm font-medium rounded-md hover:bg-cyan-500/20 transition-colors cursor-pointer flex-shrink-0" data-testid={`button-apply-${i}`}>
                      Apply Now
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeUpSmall} className="mt-10 text-center">
            <p className="text-white/40 text-sm">
              Don't see the right fit? Send us your resume at{" "}
              <a href={`mailto:careers@keystoneoffshoreinc.online`} className="text-cyan-400 hover:underline" data-testid="link-careers-email">careers@keystoneoffshoreinc.online</a>
              {" "}and we'll keep you in mind for future openings.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="max-w-3xl mx-auto text-center mb-16">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Our People</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6" data-testid="text-stories-title">Employee Stories</h2>
            <p className="text-white/60 leading-relaxed text-lg">
              Hear directly from the people building the future of offshore energy. Their journeys reflect what it means to grow, innovate, and lead at {COMPANY.shortName}.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {EMPLOYEE_STORIES.map((story, i) => (
              <motion.div
                key={story.name}
                {...fadeUpSmall}
                transition={{ delay: i * 0.1 }}
                className="bg-[#0f1d33] border border-white/5 rounded-md p-6 flex flex-col"
                data-testid={`card-story-${i}`}
              >
                <Quote className="w-8 h-8 text-cyan-400/30 mb-4 flex-shrink-0" />
                <p className="text-white/50 text-sm leading-relaxed flex-1 mb-6">"{story.quote}"</p>
                <div className="border-t border-white/5 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-cyan-400 text-xs font-semibold">
                        {story.name.split(" ").map((n) => n[0]).join("")}
                      </span>
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm">{story.name}</p>
                      <p className="text-white/40 text-xs">{story.role} · {story.location} · {story.years} years</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div {...fadeUp}>
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Early Careers</div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6" data-testid="text-programs-title">Graduate & Internship Programs</h2>
              <div className="space-y-5 text-white/60 leading-relaxed">
                <p>
                  Our Graduate Development Program is a two-year rotational experience designed for recent university graduates in engineering, data science, geosciences, and business disciplines. Participants rotate through three distinct business units, gaining hands-on exposure to FPSO operations, floating wind development, and digital services while receiving structured mentorship from senior leaders.
                </p>
                <p>
                  Summer internships run 10-12 weeks and are available at our offices in San Francisco, Houston, Singapore, and London. Interns work on meaningful projects alongside experienced professionals, attend executive speaker series, and present their work to leadership at the end of the program. Over 60% of our interns receive full-time return offers.
                </p>
                <p>
                  We also partner with leading universities worldwide to sponsor research projects, capstone design challenges, and scholarship programs that build the next generation of offshore engineering talent.
                </p>
              </div>
              <div className="mt-8">
                <Link href="/contact">
                  <span className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-md transition-all cursor-pointer" data-testid="button-apply-graduate">
                    Apply for Early Careers
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            </motion.div>

            <motion.div {...fadeUp} transition={{ delay: 0.15 }}>
              <div className="bg-[#0f1d33] border border-white/5 rounded-md p-8">
                <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
                  <Star className="w-5 h-5 text-cyan-400" />
                  Program Highlights
                </h3>
                <div className="space-y-4">
                  {[
                    "Two-year rotational program across three business units",
                    "Dedicated mentor and executive sponsor assigned from day one",
                    "International rotation opportunity in year two",
                    "Structured technical and leadership training curriculum",
                    "Competitive salary with full benefits from start date",
                    "Annual cohort events and networking across global offices",
                    "Clear pathway to full-time roles upon program completion",
                    "Access to innovation labs and hackathon participation",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span className="text-white/50 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="max-w-3xl mx-auto text-center mb-16">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">What to Expect</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6" data-testid="text-process-title">Our Hiring Process</h2>
            <p className="text-white/60 leading-relaxed text-lg">
              We've designed a transparent, respectful hiring process that values your time and gives you a genuine understanding of what it's like to work at {COMPANY.shortName}.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-px bg-white/10 hidden md:block" />
              <div className="space-y-8">
                {HIRING_STEPS.map((step, i) => (
                  <motion.div
                    key={step.step}
                    {...fadeUpSmall}
                    transition={{ delay: i * 0.1 }}
                    className="relative flex gap-6 items-start"
                    data-testid={`step-hiring-${i}`}
                  >
                    <div className="relative z-10 w-12 h-12 rounded-full bg-[#0f1d33] border border-cyan-400/30 flex items-center justify-center flex-shrink-0">
                      <step.icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div className="flex-1 bg-[#0f1d33]/50 border border-white/5 rounded-md p-5">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <span className="text-cyan-400 text-xs font-semibold tracking-wider uppercase">Step {step.step}</span>
                        <h3 className="text-white font-semibold">{step.title}</h3>
                      </div>
                      <p className="text-sm text-white/50 leading-relaxed">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/construction.png" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#040c18]/90" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6" data-testid="text-cta-title">Ready to Make an Impact?</h2>
            <p className="text-lg text-white/60 mb-4 max-w-2xl mx-auto">
              Join our global team of {COMPANY.employees} professionals and help shape the future of offshore energy and ocean infrastructure. Whether you're an experienced engineer or just starting your career, there's a place for you at {COMPANY.shortName}.
            </p>
            <p className="text-white/40 mb-10 max-w-xl mx-auto">
              We are an equal opportunity employer committed to diversity and inclusion. All qualified applicants will receive consideration without regard to race, gender, disability, or veteran status.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact">
                <span className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-md transition-all cursor-pointer" data-testid="button-apply-cta">
                  Apply Now
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              <a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-2 px-8 py-3 border border-white/20 text-white font-medium rounded-md transition-all cursor-pointer backdrop-blur-sm bg-white/5" data-testid="button-contact-recruiting">
                Contact Recruiting
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
