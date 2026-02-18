import { motion } from "framer-motion";
import { Link } from "wouter";
import { COMPANY } from "@/lib/constants";
import {
  ArrowRight,
  TrendingUp,
  Calendar,
  FileText,
  BarChart3,
  Phone,
  Mail,
  Building2,
  Download,
  ExternalLink,
  Users,
  DollarSign,
  PieChart,
  Briefcase,
  Globe,
  Clock,
  ChevronRight,
  Activity,
  Target,
  Award,
} from "lucide-react";

const PRESS_RELEASES = [
  {
    id: 1,
    title: "Keystone Offshore Secures $2.1B FPSO Contract for Deepwater Gulf Operations",
    date: "February 15, 2026",
    category: "Contract Award",
    excerpt: "Keystone Offshore has been awarded a major contract for the design, construction, and operation of a next-generation FPSO vessel for deepwater Gulf of Mexico operations, reinforcing its market leadership.",
  },
  {
    id: 2,
    title: "Keystone Offshore Reports Record Q4 2025 Results, Revenue Up 14% Year-over-Year",
    date: "February 8, 2026",
    category: "Financial Results",
    excerpt: "Fourth quarter revenue reached $1.18B, driven by strong operational performance across the FPSO fleet and increased demand for floating wind solutions.",
  },
  {
    id: 3,
    title: "Strategic Partnership with Equinor to Develop 1.5GW Floating Wind Farm",
    date: "January 28, 2026",
    category: "Partnership",
    excerpt: "Keystone Offshore and Equinor ASA have entered into a strategic collaboration agreement to jointly develop a major floating offshore wind project in the North Sea.",
  },
  {
    id: 4,
    title: "Keystone Offshore Achieves Carbon Neutral Operations Milestone Ahead of Schedule",
    date: "January 18, 2026",
    category: "Sustainability",
    excerpt: "The company has achieved its 2027 carbon neutrality target two years ahead of schedule through fleet optimization, renewable energy integration, and certified carbon offset programs.",
  },
  {
    id: 5,
    title: "FPSO Pacific Horizon Successfully Completes Sea Trials in Record Time",
    date: "January 5, 2026",
    category: "Operations",
    excerpt: "The FPSO Pacific Horizon has completed comprehensive sea trials 45 days ahead of schedule, demonstrating Keystone's advanced modular construction methodology.",
  },
  {
    id: 6,
    title: "Keystone Offshore Declares Special Dividend of $0.50 Per Share",
    date: "December 20, 2025",
    category: "Dividend",
    excerpt: "The Board of Directors has approved a special dividend of $0.50 per share in addition to the regular quarterly dividend, reflecting strong free cash flow generation.",
  },
  {
    id: 7,
    title: "New $350M Digital Transformation Program to Enhance Fleet Operations",
    date: "December 10, 2025",
    category: "Innovation",
    excerpt: "Keystone Offshore announces a comprehensive digital transformation initiative leveraging AI, machine learning, and IoT technologies to optimize fleet-wide operations and predictive maintenance.",
  },
  {
    id: 8,
    title: "Keystone Offshore Awarded Top ESG Rating by MSCI and Sustainalytics",
    date: "November 28, 2025",
    category: "ESG",
    excerpt: "Keystone Offshore has received an upgraded ESG rating of AAA from MSCI and a Low Risk designation from Sustainalytics, recognizing industry-leading environmental and governance practices.",
  },
  {
    id: 9,
    title: "Acquisition of Nordic Marine Technologies Strengthens Subsea Portfolio",
    date: "November 15, 2025",
    category: "M&A",
    excerpt: "Keystone Offshore completes the acquisition of Nordic Marine Technologies for $480M, adding advanced subsea robotics and inspection capabilities to its service offering.",
  },
  {
    id: 10,
    title: "Keystone Offshore Signs MOU with Petrobras for Three FPSO Newbuilds",
    date: "November 2, 2025",
    category: "Contract Award",
    excerpt: "A memorandum of understanding has been signed with Petrobras for the construction and charter of three next-generation FPSOs for pre-salt operations offshore Brazil.",
  },
];

const FINANCIAL_EVENTS = [
  { date: "March 5, 2026", title: "Q4 2025 Earnings Conference Call", type: "Earnings", time: "10:00 AM ET" },
  { date: "April 15, 2026", title: "Annual General Meeting 2026", type: "AGM", time: "2:00 PM ET" },
  { date: "May 20, 2026", title: "Q1 2026 Trading Update", type: "Update", time: "8:00 AM ET" },
  { date: "June 10, 2026", title: "Capital Markets & Investor Day 2026", type: "Investor Day", time: "9:00 AM ET" },
  { date: "August 12, 2026", title: "Half Year 2026 Results Announcement", type: "Results", time: "7:00 AM ET" },
  { date: "September 22, 2026", title: "ESG & Sustainability Investor Briefing", type: "ESG", time: "11:00 AM ET" },
  { date: "November 10, 2026", title: "Q3 2026 Earnings Conference Call", type: "Earnings", time: "10:00 AM ET" },
];

const RESULTS_DATA = [
  { period: "FY 2025", title: "Full Year 2025 Annual Report & Results", date: "February 8, 2026", type: "Annual" },
  { period: "Q3 2025", title: "Third Quarter 2025 Interim Results", date: "November 6, 2025", type: "Quarterly" },
  { period: "Q2 2025", title: "Second Quarter & Half Year 2025 Results", date: "August 8, 2025", type: "Quarterly" },
  { period: "Q1 2025", title: "First Quarter 2025 Trading Update", date: "May 14, 2025", type: "Quarterly" },
  { period: "FY 2024", title: "Full Year 2024 Annual Report & Results", date: "February 12, 2025", type: "Annual" },
  { period: "Q3 2024", title: "Third Quarter 2024 Interim Results", date: "November 8, 2024", type: "Quarterly" },
];

const ANALYST_COVERAGE = [
  { bank: "Goldman Sachs", analyst: "Michael Torres", rating: "Buy", target: "$56.00" },
  { bank: "Morgan Stanley", analyst: "Jessica Liu", rating: "Overweight", target: "$54.00" },
  { bank: "JP Morgan", analyst: "Robert Andersson", rating: "Buy", target: "$55.50" },
  { bank: "Barclays", analyst: "Sophie Dubois", rating: "Overweight", target: "$53.00" },
  { bank: "Citi", analyst: "David Nakamura", rating: "Buy", target: "$52.00" },
  { bank: "UBS", analyst: "Henrik Larsen", rating: "Neutral", target: "$49.00" },
  { bank: "Deutsche Bank", analyst: "Maria Gonzalez", rating: "Buy", target: "$55.00" },
  { bank: "HSBC", analyst: "James Whitfield", rating: "Buy", target: "$54.50" },
];

const SHAREHOLDER_STRUCTURE = [
  { label: "Institutional Investors", percentage: 68, color: "bg-cyan-500" },
  { label: "Retail Investors", percentage: 22, color: "bg-blue-500" },
  { label: "Management & Insiders", percentage: 10, color: "bg-emerald-500" },
];

const KEY_METRICS = [
  { label: "Revenue", value: "$4.2B", icon: DollarSign, change: "+14%" },
  { label: "EBITDA", value: "$1.8B", icon: BarChart3, change: "+18%" },
  { label: "Net Income", value: "$890M", icon: TrendingUp, change: "+22%" },
  { label: "Order Backlog", value: "$18.5B", icon: Target, change: "+8%" },
  { label: "Free Cash Flow", value: "$1.1B", icon: Activity, change: "+15%" },
  { label: "Dividend Yield", value: "3.2%", icon: Award, change: "Stable" },
];

export default function Investors() {
  return (
    <div className="bg-[#040c18]">
      <section className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/hero-operations.png" alt="Investor Relations" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040c18]/95 via-[#040c18]/70 to-[#040c18]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040c18] via-transparent to-transparent" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 w-full">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-4">Investor Relations</div>
              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">Delivering Sustainable Value</h1>
              <p className="text-lg lg:text-xl text-white/60 max-w-2xl mb-8">
                Building long-term shareholder value through operational excellence, strategic growth, and responsible stewardship of the world's offshore energy infrastructure.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#shares" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-md transition-all" data-testid="button-hero-share-price">
                  <TrendingUp className="w-4 h-4" />
                  Share Price
                </a>
                <a href="#results" className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white font-medium rounded-md hover:border-cyan-400/40 transition-all backdrop-blur-sm" data-testid="button-hero-results">
                  <FileText className="w-4 h-4" />
                  Latest Results
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="shares" className="py-20 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Stock Overview</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">Share Information</h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 bg-[#0f1d33] border border-white/5 rounded-md p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-white font-mono text-lg font-bold" data-testid="text-ticker">KYOF</span>
                    <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-400 text-xs font-medium rounded">NYSE</span>
                  </div>
                  <div className="text-5xl font-bold text-white" data-testid="text-share-price">$47.82</div>
                </div>
                <div className="flex items-center gap-2 bg-emerald-500/10 px-4 py-2 rounded-md">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                  <span className="text-emerald-400 text-lg font-bold" data-testid="text-price-change">+1.24 (+2.66%)</span>
                </div>
              </div>
              <div className="text-white/30 text-xs mb-6">
                {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} | Market data delayed by 20 minutes
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <div className="text-white/40 text-xs uppercase tracking-wider mb-1">52-Week Range</div>
                  <div className="text-white text-sm font-medium" data-testid="text-52w-range">$38.50 - $52.10</div>
                  <div className="mt-2 h-1.5 bg-white/10 rounded-full relative">
                    <div className="absolute h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" style={{ width: "68%", left: "0" }} />
                    <div className="absolute w-2 h-2 bg-white rounded-full top-1/2 -translate-y-1/2" style={{ left: "68%" }} />
                  </div>
                </div>
                <div>
                  <div className="text-white/40 text-xs uppercase tracking-wider mb-1">Market Cap</div>
                  <div className="text-white text-sm font-medium" data-testid="text-market-cap">$12.4B</div>
                </div>
                <div>
                  <div className="text-white/40 text-xs uppercase tracking-wider mb-1">Daily Volume</div>
                  <div className="text-white text-sm font-medium" data-testid="text-volume">1,245,830</div>
                </div>
                <div>
                  <div className="text-white/40 text-xs uppercase tracking-wider mb-1">P/E Ratio</div>
                  <div className="text-white text-sm font-medium" data-testid="text-pe-ratio">18.3</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-6"
            >
              <div className="bg-[#0f1d33] border border-white/5 rounded-md p-6">
                <div className="text-white/40 text-xs uppercase tracking-wider mb-3">Dividend Information</div>
                <div className="text-3xl font-bold text-white mb-1">$1.53</div>
                <div className="text-white/50 text-sm mb-4">Annual Dividend Per Share</div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-white/30 text-xs">Yield</div>
                    <div className="text-white text-sm font-medium" data-testid="text-dividend-yield">3.2%</div>
                  </div>
                  <div>
                    <div className="text-white/30 text-xs">Ex-Dividend Date</div>
                    <div className="text-white text-sm font-medium">May 15, 2026</div>
                  </div>
                  <div>
                    <div className="text-white/30 text-xs">Payout Ratio</div>
                    <div className="text-white text-sm font-medium">44.6%</div>
                  </div>
                  <div>
                    <div className="text-white/30 text-xs">Payment Date</div>
                    <div className="text-white text-sm font-medium">June 1, 2026</div>
                  </div>
                </div>
              </div>

              <div className="bg-[#0f1d33] border border-white/5 rounded-md p-6">
                <div className="text-white/40 text-xs uppercase tracking-wider mb-3">Trading Information</div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-white/50 text-sm">Exchange</span>
                    <span className="text-white text-sm font-medium">NYSE</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/50 text-sm">Shares Outstanding</span>
                    <span className="text-white text-sm font-medium">259.4M</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/50 text-sm">Float</span>
                    <span className="text-white text-sm font-medium">233.5M</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/50 text-sm">Beta</span>
                    <span className="text-white text-sm font-medium">1.12</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#040c18]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Performance</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">Key Financial Metrics</h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {KEY_METRICS.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="bg-[#0f1d33] border border-white/5 rounded-md p-6"
                  data-testid={`metric-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-md bg-cyan-500/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div className="text-white/40 text-xs uppercase tracking-wider">{item.label}</div>
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">{item.value}</div>
                  <div className="text-emerald-400 text-sm font-medium">{item.change}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="press" className="py-20 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Latest</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">Press Releases</h2>
          </motion.div>

          <div className="space-y-4">
            {PRESS_RELEASES.map((item, i) => (
              <motion.a
                key={item.id}
                href="#"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="flex gap-6 bg-[#0f1d33] border border-white/5 rounded-md p-5 hover:border-cyan-400/20 transition-all block"
                data-testid={`link-press-${item.id}`}
              >
                <div className="hidden sm:block w-32 flex-shrink-0">
                  <div className="text-xs text-white/40">{item.date}</div>
                  <div className="mt-2">
                    <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-400 text-[10px] font-medium rounded">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-white font-medium mb-2 line-clamp-1" data-testid={`text-press-title-${item.id}`}>{item.title}</h4>
                  <p className="text-sm text-white/50 line-clamp-2">{item.excerpt}</p>
                  <div className="sm:hidden mt-2">
                    <span className="text-xs text-white/40">{item.date}</span>
                    <span className="mx-2 text-white/20">|</span>
                    <span className="text-cyan-400 text-xs">{item.category}</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-white/20 flex-shrink-0 mt-1" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <section id="results" className="py-20 bg-[#040c18]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Reports</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">Results & Presentations</h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-white font-semibold text-lg mb-6">Financial Reports</h3>
              <div className="space-y-3">
                {RESULTS_DATA.map((item, i) => (
                  <motion.div
                    key={item.period}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center gap-4 bg-[#0f1d33] border border-white/5 rounded-md p-4 hover:border-cyan-400/20 transition-all"
                  >
                    <div className="w-10 h-10 rounded-md bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-white font-medium text-sm">{item.period}</span>
                        <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-400 text-[10px] font-medium rounded">
                          {item.type}
                        </span>
                      </div>
                      <div className="text-white/40 text-xs mt-1">{item.title}</div>
                      <div className="text-white/30 text-xs mt-0.5">{item.date}</div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <a href="#" className="p-2 hover:bg-white/5 rounded-md transition-colors" data-testid={`button-download-report-${item.period.replace(/\s+/g, "-").toLowerCase()}`}>
                        <Download className="w-4 h-4 text-white/40 hover:text-cyan-400" />
                      </a>
                      <a href="#" className="p-2 hover:bg-white/5 rounded-md transition-colors" data-testid={`button-view-report-${item.period.replace(/\s+/g, "-").toLowerCase()}`}>
                        <ExternalLink className="w-4 h-4 text-white/40 hover:text-cyan-400" />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-white font-semibold text-lg mb-6">Key Financial Highlights (FY 2025)</h3>
              <motion.div
                initial={{ opacity: 0, x: 15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-[#0f1d33] border border-white/5 rounded-md p-6"
              >
                <div className="space-y-4">
                  {[
                    { label: "Total Revenue", value: "$4.2B", yoy: "+14% YoY" },
                    { label: "Adjusted EBITDA", value: "$1.8B", yoy: "+18% YoY" },
                    { label: "EBITDA Margin", value: "42.9%", yoy: "+1.5pp" },
                    { label: "Net Income", value: "$890M", yoy: "+22% YoY" },
                    { label: "Earnings Per Share", value: "$3.43", yoy: "+20% YoY" },
                    { label: "Free Cash Flow", value: "$1.1B", yoy: "+15% YoY" },
                    { label: "Return on Equity", value: "18.7%", yoy: "+2.1pp" },
                    { label: "Net Debt / EBITDA", value: "1.4x", yoy: "Improved" },
                  ].map((item, i) => (
                    <div key={item.label} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                      <span className="text-white/60 text-sm">{item.label}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-white font-semibold text-sm" data-testid={`text-highlight-${item.label.toLowerCase().replace(/\s+/g, "-")}`}>{item.value}</span>
                        <span className="text-emerald-400 text-xs font-medium">{item.yoy}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <h3 className="text-white font-semibold text-lg mt-8 mb-4">Investor Presentations</h3>
              <div className="space-y-3">
                {[
                  { title: "Capital Markets Day 2025 Presentation", date: "June 2025" },
                  { title: "Q4 2025 Earnings Presentation", date: "February 2026" },
                  { title: "ESG & Sustainability Report 2025", date: "March 2026" },
                ].map((item, i) => (
                  <motion.a
                    key={item.title}
                    href="#"
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-3 bg-[#0f1d33] border border-white/5 rounded-md p-4 hover:border-cyan-400/20 transition-all block"
                    data-testid={`link-presentation-${i}`}
                  >
                    <Download className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-white text-sm font-medium">{item.title}</div>
                      <div className="text-white/40 text-xs">{item.date}</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-white/20" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="calendar" className="py-20 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Schedule</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">Financial Calendar</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FINANCIAL_EVENTS.map((event, i) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-4 bg-[#0f1d33] border border-white/5 rounded-md p-5 hover:border-cyan-400/20 transition-all"
                data-testid={`event-${i}`}
              >
                <div className="w-14 h-14 rounded-md bg-cyan-500/10 flex flex-col items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-cyan-400 mb-0.5" />
                  <span className="text-cyan-400 text-[9px] font-medium">{event.type}</span>
                </div>
                <div className="flex-1">
                  <div className="text-white font-medium text-sm">{event.title}</div>
                  <div className="flex items-center gap-3 mt-1 flex-wrap">
                    <span className="text-white/40 text-xs">{event.date}</span>
                    <span className="flex items-center gap-1 text-white/30 text-xs">
                      <Clock className="w-3 h-3" />
                      {event.time}
                    </span>
                  </div>
                </div>
                <a href="#" className="text-cyan-400 text-xs font-medium hover:text-cyan-300 transition-colors flex-shrink-0" data-testid={`link-event-reminder-${i}`}>
                  Set Reminder
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#040c18]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Ownership</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">Shareholder Structure</h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-[#0f1d33] border border-white/5 rounded-md p-8"
            >
              <div className="flex items-center justify-center mb-8">
                <div className="relative w-48 h-48">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#1e293b" strokeWidth="18" />
                    <circle
                      cx="50" cy="50" r="40"
                      fill="none" stroke="#06b6d4" strokeWidth="18"
                      strokeDasharray={`${68 * 2.51} ${100 * 2.51}`}
                      strokeDashoffset="0"
                      data-testid="chart-institutional"
                    />
                    <circle
                      cx="50" cy="50" r="40"
                      fill="none" stroke="#3b82f6" strokeWidth="18"
                      strokeDasharray={`${22 * 2.51} ${100 * 2.51}`}
                      strokeDashoffset={`${-68 * 2.51}`}
                      data-testid="chart-retail"
                    />
                    <circle
                      cx="50" cy="50" r="40"
                      fill="none" stroke="#10b981" strokeWidth="18"
                      strokeDasharray={`${10 * 2.51} ${100 * 2.51}`}
                      strokeDashoffset={`${-90 * 2.51}`}
                      data-testid="chart-management"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-white text-2xl font-bold">259.4M</div>
                      <div className="text-white/40 text-xs">Total Shares</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {SHAREHOLDER_STRUCTURE.map((item) => (
                  <div key={item.label} className="flex items-center gap-3" data-testid={`shareholder-${item.label.toLowerCase().replace(/\s+/g, "-")}`}>
                    <div className={`w-3 h-3 rounded-full ${item.color} flex-shrink-0`} />
                    <span className="text-white/70 text-sm flex-1">{item.label}</span>
                    <span className="text-white font-semibold text-sm">{item.percentage}%</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-white font-semibold text-lg mb-6">Top Institutional Holders</h3>
              <div className="space-y-3">
                {[
                  { name: "Vanguard Group", shares: "28.4M", pct: "10.9%" },
                  { name: "BlackRock Inc.", shares: "24.1M", pct: "9.3%" },
                  { name: "State Street Corporation", shares: "15.8M", pct: "6.1%" },
                  { name: "Capital Group", shares: "12.3M", pct: "4.7%" },
                  { name: "Fidelity Investments", shares: "10.7M", pct: "4.1%" },
                  { name: "T. Rowe Price", shares: "8.9M", pct: "3.4%" },
                ].map((holder, i) => (
                  <motion.div
                    key={holder.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-4 bg-[#0f1d33] border border-white/5 rounded-md p-4"
                  >
                    <div className="w-8 h-8 rounded-md bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div className="flex-1">
                      <div className="text-white text-sm font-medium">{holder.name}</div>
                      <div className="text-white/40 text-xs">{holder.shares} shares</div>
                    </div>
                    <span className="text-white/60 text-sm font-medium">{holder.pct}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Research</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">Analyst Coverage</h2>
            <p className="text-white/50 mt-3 max-w-2xl">
              Keystone Offshore is covered by the following sell-side analysts. Please note that any opinions, estimates, or forecasts are those of the analysts and do not represent those of {COMPANY.name}.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {ANALYST_COVERAGE.map((analyst, i) => (
              <motion.div
                key={analyst.bank}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-[#0f1d33] border border-white/5 rounded-md p-5"
                data-testid={`analyst-${analyst.bank.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Briefcase className="w-4 h-4 text-cyan-400" />
                  <span className="text-white font-medium text-sm">{analyst.bank}</span>
                </div>
                <div className="text-white/50 text-xs mb-3">{analyst.analyst}</div>
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    analyst.rating === "Buy" ? "bg-emerald-500/10 text-emerald-400" :
                    analyst.rating === "Overweight" ? "bg-blue-500/10 text-blue-400" :
                    "bg-white/10 text-white/60"
                  }`}>
                    {analyst.rating}
                  </span>
                  <span className="text-white text-sm font-semibold">PT {analyst.target}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 bg-[#0f1d33] border border-white/5 rounded-md p-6 flex flex-wrap items-center justify-between gap-4"
          >
            <div>
              <div className="text-white font-medium">Consensus Price Target</div>
              <div className="text-white/50 text-sm">Based on {ANALYST_COVERAGE.length} analysts</div>
            </div>
            <div className="flex items-center gap-6 flex-wrap">
              <div className="text-center">
                <div className="text-white/40 text-xs uppercase">Low</div>
                <div className="text-white font-semibold">$49.00</div>
              </div>
              <div className="text-center">
                <div className="text-cyan-400 text-xs uppercase font-medium">Average</div>
                <div className="text-cyan-400 text-2xl font-bold" data-testid="text-consensus-target">$53.63</div>
              </div>
              <div className="text-center">
                <div className="text-white/40 text-xs uppercase">High</div>
                <div className="text-white font-semibold">$56.00</div>
              </div>
              <div className="text-center">
                <div className="text-white/40 text-xs uppercase">Upside</div>
                <div className="text-emerald-400 font-semibold">+12.1%</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-[#040c18]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Get in Touch</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">Contact IR Team</h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="bg-[#0f1d33] border border-white/5 rounded-md p-6 h-full">
                <div className="w-12 h-12 rounded-md bg-cyan-500/10 flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-white font-semibold mb-4">Investor Relations Team</h3>
                <div className="space-y-4">
                  <div>
                    <div className="text-white text-sm font-medium">Sarah Chen</div>
                    <div className="text-white/50 text-xs">Chief Financial Officer</div>
                  </div>
                  <div>
                    <div className="text-white text-sm font-medium">Thomas Park</div>
                    <div className="text-white/50 text-xs">Vice President, Investor Relations</div>
                  </div>
                  <div>
                    <div className="text-white text-sm font-medium">Rachel Morrison</div>
                    <div className="text-white/50 text-xs">Director, Investor Relations</div>
                  </div>
                </div>
                <div className="border-t border-white/5 mt-6 pt-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-cyan-400/70" />
                    <a href={`mailto:${COMPANY.email}`} className="text-white/70 text-sm hover:text-white transition-colors" data-testid="link-ir-email">
                      {COMPANY.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-cyan-400/70" />
                    <a href={`tel:${COMPANY.phoneRaw}`} className="text-white/70 text-sm hover:text-white transition-colors" data-testid="link-ir-phone">
                      {COMPANY.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Building2 className="w-4 h-4 text-cyan-400/70" />
                    <span className="text-white/70 text-sm">{COMPANY.fullAddress}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <div className="bg-[#0f1d33] border border-white/5 rounded-md p-6 h-full">
                <div className="w-12 h-12 rounded-md bg-cyan-500/10 flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                <div className="space-y-3">
                  {[
                    { label: "Annual Report 2025", href: "#" },
                    { label: "Corporate Governance", href: "/who-we-are#governance" },
                    { label: "Sustainability Report", href: "/sustainability" },
                    { label: "SEC Filings (EDGAR)", href: "#" },
                    { label: "Board of Directors", href: "/who-we-are#leadership" },
                    { label: "Articles of Association", href: "#" },
                    { label: "Dividend History", href: "#" },
                    { label: "Stock Information", href: "#shares" },
                  ].map((link, i) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="flex items-center gap-2 text-white/60 text-sm hover:text-cyan-400 transition-colors"
                      data-testid={`link-quick-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <ChevronRight className="w-3 h-3" />
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <div className="bg-[#0f1d33] border border-white/5 rounded-md p-6 h-full flex flex-col">
                <div className="w-12 h-12 rounded-md bg-cyan-500/10 flex items-center justify-center mb-4">
                  <Mail className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">Subscribe to IR Updates</h3>
                <p className="text-sm text-white/50 mb-6">
                  Receive press releases, financial reports, and investor communications directly to your inbox.
                </p>
                <div className="space-y-3 mt-auto">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="w-full px-4 py-3 bg-[#040c18] border border-white/10 rounded-md text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-cyan-400/50 transition-colors"
                    data-testid="input-ir-email-subscribe"
                  />
                  <input
                    type="text"
                    placeholder="Company / Organization"
                    className="w-full px-4 py-3 bg-[#040c18] border border-white/10 rounded-md text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-cyan-400/50 transition-colors"
                    data-testid="input-ir-company"
                  />
                  <Link href="/contact">
                    <span className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-md transition-all cursor-pointer w-full justify-center" data-testid="button-ir-subscribe">
                      Subscribe to Mailing List
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                  <p className="text-white/30 text-xs">
                    By subscribing, you agree to receive investor relations communications from {COMPANY.shortName}.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
