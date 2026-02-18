import { motion } from "framer-motion";
import { Link } from "wouter";
import { COMPANY, LEADERSHIP } from "@/lib/constants";
import { ArrowRight, Target, Eye, Users, Award, Building2, Globe } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

function PageHero() {
  return (
    <section className="relative h-[50vh] min-h-[400px] overflow-hidden bg-[#040c18]">
      <div className="absolute inset-0">
        <img src="/images/about-team.png" alt="Our Team" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#040c18]/90 via-[#040c18]/60 to-[#040c18]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040c18] via-transparent to-transparent" />
      </div>
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-4">About Us</div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Who We Are</h1>
            <p className="text-lg text-white/60 max-w-xl">
              Pioneering through capabilities. Shaping the blue economy through responsible engagement.
            </p>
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

      <section id="heritage" className="py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Our Heritage</div>
              <h2 className="text-3xl font-bold text-white mb-6">Decades of Deepwater Excellence</h2>
              <p className="text-white/60 leading-relaxed mb-6">
                Founded in {COMPANY.founded}, Keystone Offshore Inc has grown from a specialized engineering firm to a global leader in deepwater ocean infrastructure. Our journey is defined by innovation, resilience, and an unwavering commitment to safety and environmental stewardship.
              </p>
              <p className="text-white/60 leading-relaxed mb-6">
                Over nearly three decades, we've pioneered some of the industry's most significant technological advances, from modular FPSO construction to AI-powered fleet management systems. Today, we operate across {COMPANY.countries} countries with a team of {COMPANY.employees} dedicated professionals.
              </p>
              <div className="grid grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-cyan-400">{COMPANY.founded}</div>
                  <div className="text-xs text-white/40 mt-1">Founded</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-cyan-400">{COMPANY.employees}</div>
                  <div className="text-xs text-white/40 mt-1">Employees</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-cyan-400">{COMPANY.countries}</div>
                  <div className="text-xs text-white/40 mt-1">Countries</div>
                </div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="relative rounded-md overflow-hidden">
                <img src="/images/construction.png" alt="Our Heritage" className="w-full h-[400px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040c18]/60 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="approach" className="py-24 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Our Approach</div>
            <h2 className="text-3xl font-bold text-white mb-4">Vision & Strategy</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              We combine deep industry expertise with forward-thinking innovation to create sustainable value across the offshore energy landscape.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Target, title: "Mission", desc: "To deliver world-class offshore infrastructure solutions that enable the global energy transition while maintaining the highest standards of safety and environmental responsibility." },
              { icon: Eye, title: "Vision", desc: "To be the most trusted and innovative partner in deepwater ocean infrastructure, leading the industry toward a sustainable, zero-emission future." },
              { icon: Award, title: "Values", desc: "Excellence, integrity, safety, innovation, and sustainability guide every decision we make — from engineering design to daily operations." },
              { icon: Globe, title: "Global Reach", desc: "Operating across 12 countries with strategic hubs in San Francisco, Houston, Singapore, and Rotterdam, we bring local expertise to global challenges." },
              { icon: Users, title: "Our People", desc: "Our diverse workforce of 7,500+ professionals represents 60+ nationalities, bringing unique perspectives that drive our competitive advantage." },
              { icon: Building2, title: "Growth Strategy", desc: "We're strategically expanding into floating offshore wind, digital services, and carbon capture while strengthening our core FPSO business." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-[#0f1d33] border border-white/5 rounded-md p-6"
              >
                <item.icon className="w-8 h-8 text-cyan-400/70 mb-4" />
                <h3 className="text-lg font-semibold text-white mb-3">{item.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="leadership" className="py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Leadership</div>
            <h2 className="text-3xl font-bold text-white">Executive Leadership Team</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LEADERSHIP.map((leader, i) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-[#0f1d33] border border-white/5 rounded-md p-6 flex items-center gap-4"
              >
                <Avatar className="w-16 h-16">
                  <AvatarFallback className="bg-gradient-to-br from-cyan-500/20 to-blue-600/20 text-cyan-400 text-lg font-semibold">
                    {leader.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="text-white font-semibold" data-testid={`text-leader-${leader.initials}`}>{leader.name}</h4>
                  <p className="text-sm text-white/50">{leader.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="governance" className="py-24 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Corporate Governance</div>
              <h2 className="text-3xl font-bold text-white mb-6">Committed to Transparency</h2>
              <p className="text-white/60 leading-relaxed mb-6">
                Strong corporate governance is the foundation of our business. We maintain the highest standards of transparency, accountability, and ethical conduct across all operations.
              </p>
              <p className="text-white/60 leading-relaxed mb-8">
                Our governance framework ensures responsible decision-making, effective risk management, and long-term value creation for all stakeholders. We regularly review and update our policies to reflect evolving best practices and regulatory requirements.
              </p>
              <Link href="/sustainability#ethics">
                <span className="inline-flex items-center gap-2 text-cyan-400 font-medium text-sm cursor-pointer hover:text-cyan-300" data-testid="link-ethics">
                  Ethics & Compliance
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="relative rounded-md overflow-hidden">
                <img src="/images/sf-office.png" alt="Corporate Office" className="w-full h-[400px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060e1a]/60 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
