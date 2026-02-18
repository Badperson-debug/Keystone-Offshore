import { motion } from "framer-motion";
import { Link } from "wouter";
import { COMPANY } from "@/lib/constants";
import { ArrowRight, Briefcase, GraduationCap, Heart, Globe, Lightbulb, Users } from "lucide-react";

const OPEN_POSITIONS = [
  { title: "Senior Structural Engineer - FPSO", location: "San Francisco, CA", type: "Full-time", department: "Engineering" },
  { title: "Offshore Operations Manager", location: "Houston, TX", type: "Full-time", department: "Operations" },
  { title: "Data Scientist - Digital Services", location: "San Francisco, CA", type: "Full-time", department: "Digital" },
  { title: "Marine Surveyor", location: "Singapore", type: "Full-time", department: "Operations" },
  { title: "Project Controls Lead", location: "Rotterdam, Netherlands", type: "Full-time", department: "Projects" },
  { title: "HSE Advisor - Offshore", location: "Houston, TX", type: "Full-time", department: "Safety" },
  { title: "Mechanical Design Engineer", location: "San Francisco, CA", type: "Full-time", department: "Engineering" },
  { title: "Supply Chain Manager", location: "Singapore", type: "Full-time", department: "Procurement" },
];

const BENEFITS = [
  { icon: Heart, title: "Health & Wellness", desc: "Comprehensive medical, dental, and vision coverage plus wellness programs and gym memberships." },
  { icon: GraduationCap, title: "Learning & Development", desc: "Continuous learning opportunities including tuition reimbursement, conferences, and certification programs." },
  { icon: Globe, title: "Global Mobility", desc: "International assignment opportunities across our 12 operating countries with full relocation support." },
  { icon: Users, title: "Inclusive Culture", desc: "Employee resource groups, mentorship programs, and a commitment to diversity at every level." },
  { icon: Lightbulb, title: "Innovation Time", desc: "Dedicated time for personal projects and innovation initiatives with access to cutting-edge technology." },
  { icon: Briefcase, title: "Competitive Compensation", desc: "Market-leading salaries, performance bonuses, stock options, and comprehensive retirement plans." },
];

export default function Careers() {
  return (
    <div className="bg-[#040c18]">
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/about-team.png" alt="Careers" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040c18]/90 via-[#040c18]/60 to-[#040c18]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040c18] via-transparent to-transparent" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 w-full">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-4">Join Our Team</div>
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Careers</h1>
              <p className="text-lg text-white/60 max-w-xl">
                Shape the future of offshore energy. Join a team of {COMPANY.employees} innovators making a real impact.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-20"
          >
            <h2 className="text-3xl font-bold text-white mb-6">Why Keystone Offshore?</h2>
            <p className="text-white/60 leading-relaxed">
              At Keystone Offshore, you'll work on some of the world's most complex and exciting engineering challenges. Our people are at the heart of everything we do, and we're committed to creating an environment where everyone can thrive and grow.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-[#0f1d33] border border-white/5 rounded-md p-6"
              >
                <benefit.icon className="w-8 h-8 text-cyan-400/70 mb-4" />
                <h3 className="text-lg font-semibold text-white mb-3">{benefit.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Opportunities</div>
            <h2 className="text-3xl font-bold text-white">Open Positions</h2>
          </motion.div>

          <div className="space-y-3">
            {OPEN_POSITIONS.map((pos, i) => (
              <motion.div
                key={pos.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link href="/contact">
                  <div className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0f1d33] border border-white/5 rounded-md p-5 hover:border-cyan-400/20 transition-all cursor-pointer">
                    <div>
                      <h4 className="text-white font-medium" data-testid={`text-position-${i}`}>{pos.title}</h4>
                      <div className="flex flex-wrap items-center gap-3 mt-1.5">
                        <span className="text-xs text-white/40">{pos.location}</span>
                        <span className="text-xs text-white/40">{pos.type}</span>
                        <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-400 text-[10px] font-medium rounded">
                          {pos.department}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-cyan-400 transition-colors flex-shrink-0" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/construction.png" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#040c18]/85" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-white mb-6">Ready to Make an Impact?</h2>
            <p className="text-lg text-white/60 mb-8 max-w-xl mx-auto">
              Join our team and help shape the future of offshore energy and ocean infrastructure.
            </p>
            <Link href="/contact">
              <span className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-md hover:from-cyan-400 hover:to-blue-500 transition-all cursor-pointer" data-testid="button-apply-cta">
                Apply Now
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
