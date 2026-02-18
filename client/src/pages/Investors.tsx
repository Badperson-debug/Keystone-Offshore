import { motion } from "framer-motion";
import { Link } from "wouter";
import { COMPANY, NEWS_ITEMS } from "@/lib/constants";
import { ArrowRight, TrendingUp, Calendar, FileText, BarChart3, Phone, Mail, Building2 } from "lucide-react";

const FINANCIAL_EVENTS = [
  { date: "March 5, 2026", title: "Q4 2025 Earnings Conference Call", type: "Earnings" },
  { date: "April 15, 2026", title: "Annual General Meeting 2026", type: "AGM" },
  { date: "May 20, 2026", title: "Q1 2026 Trading Update", type: "Update" },
  { date: "August 12, 2026", title: "Half Year 2026 Results", type: "Results" },
];

export default function Investors() {
  return (
    <div className="bg-[#040c18]">
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/hero-operations.png" alt="Investors" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040c18]/90 via-[#040c18]/60 to-[#040c18]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040c18] via-transparent to-transparent" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 w-full">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-4">Investor Relations</div>
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Investors</h1>
              <p className="text-lg text-white/60 max-w-xl">
                Building long-term value through operational excellence, innovation, and responsible growth.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#0f1d33] border border-white/5 rounded-md p-6"
            >
              <div className="text-white/40 text-xs uppercase tracking-wider mb-1">Share Price</div>
              <div className="text-white font-mono text-sm mb-1">KYOF</div>
              <div className="text-4xl font-bold text-white">$47.82</div>
              <div className="flex items-center gap-2 mt-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400 text-sm font-medium">+1.24 (+2.66%)</span>
              </div>
              <div className="text-white/30 text-xs mt-3">
                {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} | 20min delay
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-[#0f1d33] border border-white/5 rounded-md p-6"
            >
              <div className="text-white/40 text-xs uppercase tracking-wider mb-1">Market Cap</div>
              <div className="text-4xl font-bold text-white mt-4">$8.2B</div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <div className="text-white/30 text-xs">Volume</div>
                  <div className="text-white text-sm font-medium">245,180</div>
                </div>
                <div>
                  <div className="text-white/30 text-xs">52W Range</div>
                  <div className="text-white text-sm font-medium">$31.40 - $52.18</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-[#0f1d33] border border-white/5 rounded-md p-6"
            >
              <div className="text-white/40 text-xs uppercase tracking-wider mb-1">Dividend</div>
              <div className="text-4xl font-bold text-white mt-4">$1.85</div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <div className="text-white/30 text-xs">Yield</div>
                  <div className="text-white text-sm font-medium">3.87%</div>
                </div>
                <div>
                  <div className="text-white/30 text-xs">Ex-Dividend</div>
                  <div className="text-white text-sm font-medium">May 15, 2026</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="press" className="py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Latest</div>
            <h2 className="text-3xl font-bold text-white">Press Releases</h2>
          </motion.div>

          <div className="space-y-4">
            {NEWS_ITEMS.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-6 bg-[#0f1d33] border border-white/5 rounded-md p-5 hover:border-cyan-400/20 transition-all"
              >
                <div className="hidden sm:block w-28 flex-shrink-0">
                  <div className="text-xs text-white/40">{item.date}</div>
                  <div className="mt-1">
                    <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-400 text-[10px] font-medium rounded">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-white font-medium mb-2 line-clamp-1" data-testid={`text-press-${item.id}`}>{item.title}</h4>
                  <p className="text-sm text-white/50 line-clamp-2">{item.excerpt}</p>
                </div>
                <FileText className="w-5 h-5 text-white/20 flex-shrink-0" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="calendar" className="py-24 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Schedule</div>
            <h2 className="text-3xl font-bold text-white">Financial Calendar</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FINANCIAL_EVENTS.map((event, i) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-4 bg-[#0f1d33] border border-white/5 rounded-md p-5"
              >
                <Calendar className="w-8 h-8 text-cyan-400/50 flex-shrink-0" />
                <div>
                  <div className="text-white font-medium text-sm">{event.title}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-white/40 text-xs">{event.date}</span>
                    <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-400 text-[10px] font-medium rounded">
                      {event.type}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="results" className="py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Performance</div>
            <h2 className="text-3xl font-bold text-white">Key Financial Highlights</h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Revenue", value: "$4.8B", change: "+12%" },
              { label: "EBITDA", value: "$1.6B", change: "+18%" },
              { label: "Backlog", value: "$32.4B", change: "+8%" },
              { label: "Net Income", value: "$890M", change: "+22%" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-[#0f1d33] border border-white/5 rounded-md p-6 text-center"
              >
                <div className="text-white/40 text-xs uppercase tracking-wider mb-2">{item.label}</div>
                <div className="text-2xl lg:text-3xl font-bold text-white">{item.value}</div>
                <div className="text-emerald-400 text-sm font-medium mt-1">{item.change}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="shares" className="py-24 bg-[#060e1a]" />

      <section id="contact" className="py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Get in Touch</div>
              <h2 className="text-3xl font-bold text-white mb-6">Contact IR Team</h2>
              <p className="text-white/60 leading-relaxed mb-8">
                Our Investor Relations team is available to answer your questions and provide additional information about Keystone Offshore Inc.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-cyan-400/70" />
                  <a href={`mailto:${COMPANY.email}`} className="text-white/70 hover:text-white transition-colors" data-testid="link-ir-email">
                    {COMPANY.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-cyan-400/70" />
                  <a href={`tel:${COMPANY.phoneRaw}`} className="text-white/70 hover:text-white transition-colors" data-testid="link-ir-phone">
                    {COMPANY.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Building2 className="w-5 h-5 text-cyan-400/70" />
                  <span className="text-white/70">{COMPANY.fullAddress}</span>
                </div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="bg-[#0f1d33] border border-white/5 rounded-md p-8">
                <h3 className="text-white font-semibold mb-4">Subscribe to IR Updates</h3>
                <p className="text-sm text-white/50 mb-6">
                  Receive press releases, financial reports, and investor communications directly to your inbox.
                </p>
                <Link href="/contact">
                  <span className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-md hover:from-cyan-400 hover:to-blue-500 transition-all cursor-pointer w-full justify-center" data-testid="button-ir-subscribe">
                    Contact Us
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
