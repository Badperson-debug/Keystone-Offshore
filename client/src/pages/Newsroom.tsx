import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { NEWS_ITEMS, COMPANY } from "@/lib/constants";
import {
  ArrowRight,
  Mail,
  Phone,
  Download,
  FileText,
  Image,
  BookOpen,
  Newspaper,
  Send,
  Award,
  Building2,
  Handshake,
  Ship,
  Users,
  TrendingUp,
  Filter,
  ExternalLink,
  Calendar,
  Clock,
  Globe,
} from "lucide-react";

const CATEGORIES = ["All", "Press Release", "Partnership", "Innovation", "Sustainability", "Operations"];

const ADDITIONAL_NEWS = [
  {
    id: 6,
    title: "Keystone Offshore Receives Industry Safety Excellence Award for Fifth Consecutive Year",
    date: "December 18, 2025",
    category: "Press Release",
    excerpt: "The International Association of Drilling Contractors (IADC) has recognized Keystone Offshore with its prestigious Safety Excellence Award for achieving over 12 million man-hours without a lost-time incident across all global operations.",
    icon: Award,
  },
  {
    id: 7,
    title: "New Regional Office Opens in Abu Dhabi to Support Middle East Expansion",
    date: "December 5, 2025",
    category: "Operations",
    excerpt: "Keystone Offshore has officially opened a state-of-the-art regional headquarters in Abu Dhabi's Masdar City, positioning the company to better serve growing demand for FPSO and floating wind solutions across the Middle East and North Africa region.",
    icon: Building2,
  },
  {
    id: 8,
    title: "Strategic Technology Partnership with Siemens Energy for Next-Gen Power Systems",
    date: "November 22, 2025",
    category: "Partnership",
    excerpt: "A landmark collaboration with Siemens Energy will integrate advanced hybrid power generation systems into Keystone's next fleet of FPSO vessels, targeting a 45% reduction in operational carbon emissions by 2030.",
    icon: Handshake,
  },
  {
    id: 9,
    title: "Fleet Milestone: 500th Cargo Offloading Completed by FPSO Atlantic Pioneer",
    date: "November 10, 2025",
    category: "Operations",
    excerpt: "The FPSO Atlantic Pioneer has successfully completed its 500th crude oil cargo offloading operation, processing over 185 million barrels since entering service in 2019 without a single environmental incident.",
    icon: Ship,
  },
  {
    id: 10,
    title: "Employee Spotlight: Engineering Team Wins Global Innovation Challenge",
    date: "October 28, 2025",
    category: "Innovation",
    excerpt: "A team of Keystone Offshore engineers has won the prestigious Global Offshore Innovation Challenge for their breakthrough subsea inspection drone technology that reduces underwater inspection times by 70%.",
    icon: Users,
  },
  {
    id: 11,
    title: "Q3 2025 Results: Revenue Up 23% Year-over-Year with Record Backlog",
    date: "October 15, 2025",
    category: "Press Release",
    excerpt: "Keystone Offshore reports strong third-quarter results with revenue of $1.8 billion, up 23% from Q3 2024, driven by robust FPSO demand and expanding floating wind pipeline. Record order backlog of $12.4 billion.",
    icon: TrendingUp,
  },
];

const MEDIA_OUTLETS = [
  { name: "Reuters", description: "Coverage of $2.1B FPSO contract award and Gulf operations expansion" },
  { name: "Bloomberg", description: "Analysis of Keystone's floating wind energy strategy and market position" },
  { name: "Upstream Online", description: "Detailed profile on next-generation FPSO vessel capabilities" },
  { name: "Offshore Engineer", description: "Technical feature on AI-powered digital twin platform deployment" },
  { name: "Financial Times", description: "Quarterly earnings coverage and industry outlook commentary" },
  { name: "Energy Voice", description: "Interview with CEO James Hartwell on energy transition roadmap" },
];

export default function Newsroom() {
  const [activeCategory, setActiveCategory] = useState("All");

  const allNewsWithImages = NEWS_ITEMS.map((item) => ({ ...item, hasImage: true }));

  return (
    <div className="bg-[#040c18]">
      <section className="relative h-[50vh] min-h-[420px] overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/hero-fpso.png" alt="Newsroom" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040c18]/95 via-[#040c18]/70 to-[#040c18]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040c18] via-[#040c18]/30 to-transparent" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 w-full">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <div className="text-cyan-400 text-sm font-medium tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
                <Newspaper className="w-4 h-4" />
                Media Center
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-5 leading-tight">
                Newsroom
              </h1>
              <p className="text-lg lg:text-xl text-white/60 max-w-2xl leading-relaxed mb-8">
                The latest news, insights, and press releases from {COMPANY.shortName}. Stay informed about our projects, partnerships, and industry leadership.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/newsroom#latest">
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-cyan-500/20 text-cyan-400 text-sm font-medium rounded-md backdrop-blur-sm border border-cyan-500/30 cursor-pointer hover:bg-cyan-500/30 transition-colors" data-testid="link-hero-latest">
                    Latest News
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
                <Link href="/newsroom#media">
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/5 text-white/70 text-sm font-medium rounded-md backdrop-blur-sm border border-white/10 cursor-pointer hover:bg-white/10 transition-colors" data-testid="link-hero-media">
                    Media Relations
                    <Mail className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#060e1a] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-6 flex items-center gap-2">
              <Award className="w-4 h-4" />
              Featured Story
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="group relative bg-[#0f1d33] border border-white/5 rounded-md overflow-hidden hover:border-cyan-400/20 transition-all">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-72 lg:h-[420px] overflow-hidden">
                  <img
                    src={NEWS_ITEMS[0].image}
                    alt={NEWS_ITEMS[0].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0f1d33]/50 hidden lg:block" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1d33] to-transparent lg:hidden" />
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-xs font-medium rounded-md backdrop-blur-sm" data-testid="badge-featured-category">
                      {NEWS_ITEMS[0].category}
                    </span>
                    <span className="flex items-center gap-1 text-white/40 text-xs">
                      <Calendar className="w-3 h-3" />
                      {NEWS_ITEMS[0].date}
                    </span>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-white mb-5 leading-tight" data-testid="text-featured-title">
                    {NEWS_ITEMS[0].title}
                  </h2>
                  <p className="text-white/50 leading-relaxed mb-6 text-base">
                    {NEWS_ITEMS[0].excerpt}
                  </p>
                  <p className="text-white/40 leading-relaxed text-sm mb-8">
                    The contract, valued at approximately $2.1 billion, encompasses the full lifecycle from front-end engineering design through to operations and maintenance. The vessel is expected to begin production in Q4 2028 with a capacity of 180,000 barrels per day.
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-2 text-cyan-400 font-medium text-sm cursor-pointer hover:text-cyan-300 transition-colors" data-testid="link-featured-read-more">
                      Read Full Story
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="latest" className="py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Latest</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-2">Recent News</h2>
            <p className="text-white/50 max-w-2xl">Browse the latest updates from across our global operations, partnerships, and innovation initiatives.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2 mb-12"
          >
            <div className="flex items-center gap-1 text-white/40 text-sm mr-2">
              <Filter className="w-4 h-4" />
              Filter:
            </div>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                  activeCategory === cat
                    ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                    : "bg-white/5 text-white/50 border border-white/10 hover:bg-white/10 hover:text-white/70"
                }`}
                data-testid={`button-filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="group bg-[#0f1d33] border border-white/5 rounded-md overflow-hidden hover:border-cyan-400/20 transition-all h-full">
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={NEWS_ITEMS[0].image}
                    alt={NEWS_ITEMS[0].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1d33] to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-xs font-medium rounded-md backdrop-blur-sm">
                      {NEWS_ITEMS[0].category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-white/40 text-xs mb-3">
                    <Calendar className="w-3 h-3" />
                    {NEWS_ITEMS[0].date}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3" data-testid="text-news-featured">
                    {NEWS_ITEMS[0].title}
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed">{NEWS_ITEMS[0].excerpt}</p>
                </div>
              </div>
            </motion.div>

            <div className="space-y-4">
              {NEWS_ITEMS.slice(1, 4).map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="group flex gap-4 bg-[#0f1d33] border border-white/5 rounded-md overflow-hidden hover:border-cyan-400/20 transition-all p-4">
                    <div className="w-28 h-28 flex-shrink-0 rounded-md overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="text-cyan-400/70 text-xs font-medium">{item.category}</span>
                        <span className="text-white/30 text-xs flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {item.date}
                        </span>
                      </div>
                      <h4 className="text-sm font-semibold text-white line-clamp-2 mb-2" data-testid={`text-news-${item.id}`}>
                        {item.title}
                      </h4>
                      <p className="text-xs text-white/40 line-clamp-2">{item.excerpt}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {NEWS_ITEMS.slice(3).map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="group bg-[#0f1d33] border border-white/5 rounded-md overflow-hidden hover:border-cyan-400/20 transition-all">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f1d33] to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-xs font-medium rounded-md backdrop-blur-sm">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-white/40 text-xs mb-2">
                      <Calendar className="w-3 h-3" />
                      {item.date}
                    </div>
                    <h4 className="text-base font-semibold text-white mb-2 line-clamp-2">{item.title}</h4>
                    <p className="text-sm text-white/50 line-clamp-3">{item.excerpt}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Archive</div>
            <h3 className="text-2xl font-bold text-white mb-2">More Headlines</h3>
            <p className="text-white/40 text-sm">Earlier coverage and company updates</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ADDITIONAL_NEWS.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                >
                  <div className="group bg-[#0f1d33] border border-white/5 rounded-md p-6 hover:border-cyan-400/20 transition-all h-full flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-md bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-cyan-400/70" />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-cyan-400/70 text-xs font-medium">{item.category}</span>
                        <span className="text-white/30 text-xs flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {item.date}
                        </span>
                      </div>
                    </div>
                    <h4 className="text-sm font-semibold text-white mb-3 leading-snug" data-testid={`text-news-${item.id}`}>
                      {item.title}
                    </h4>
                    <p className="text-xs text-white/40 leading-relaxed flex-1">{item.excerpt}</p>
                    <div className="mt-4 pt-3 border-t border-white/5">
                      <span className="inline-flex items-center gap-1.5 text-cyan-400/60 text-xs font-medium cursor-pointer hover:text-cyan-400 transition-colors" data-testid={`link-read-more-${item.id}`}>
                        Read More
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#060e1a] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3 flex items-center justify-center gap-2">
              <Globe className="w-4 h-4" />
              In The Press
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Media Coverage</h2>
            <p className="text-white/50 max-w-2xl mx-auto">
              {COMPANY.shortName} has been featured in leading energy, financial, and engineering publications worldwide.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MEDIA_OUTLETS.map((outlet, i) => (
              <motion.div
                key={outlet.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <div className="bg-[#0f1d33] border border-white/5 rounded-md p-6 hover:border-cyan-400/20 transition-all h-full">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h4 className="text-lg font-semibold text-white" data-testid={`text-outlet-${outlet.name.toLowerCase().replace(/\s+/g, "-")}`}>
                      {outlet.name}
                    </h4>
                    <ExternalLink className="w-4 h-4 text-white/20 flex-shrink-0 mt-1" />
                  </div>
                  <p className="text-sm text-white/40 leading-relaxed">{outlet.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#040c18]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative bg-gradient-to-br from-[#0f1d33] to-[#091728] border border-white/5 rounded-md overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
              <div className="relative p-8 lg:p-14">
                <div className="max-w-2xl mx-auto text-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs font-medium rounded-md mb-5">
                    <Send className="w-3 h-3" />
                    Stay Connected
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                    Subscribe to Our Newsletter
                  </h2>
                  <p className="text-white/50 mb-8 leading-relaxed">
                    Get the latest {COMPANY.shortName} news, project updates, and industry insights delivered directly to your inbox. Join over 15,000 subscribers.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                    <input
                      type="email"
                      placeholder="Your email address"
                      className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-md text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-cyan-500/50 transition-colors"
                      data-testid="input-newsletter-email"
                    />
                    <button
                      className="px-6 py-2.5 bg-cyan-500/20 text-cyan-400 text-sm font-medium rounded-md border border-cyan-500/30 hover:bg-cyan-500/30 transition-colors whitespace-nowrap flex items-center justify-center gap-2"
                      data-testid="button-newsletter-subscribe"
                    >
                      Subscribe
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-white/25 text-xs mt-4">
                    By subscribing, you agree to receive communications from {COMPANY.shortName}. You can unsubscribe at any time.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="media" className="py-24 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Media Relations</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Press & Media</h2>
            <p className="text-white/50 max-w-2xl mx-auto">
              Resources for journalists, analysts, and media professionals covering {COMPANY.shortName}.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="bg-[#0f1d33] border border-white/5 rounded-md p-8">
                <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                  <Mail className="w-5 h-5 text-cyan-400/70" />
                  Press Contact
                </h3>
                <p className="text-white/50 leading-relaxed mb-6">
                  For media inquiries, interview requests, and press materials, please contact our communications team. We aim to respond within 24 hours during business days.
                </p>
                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-md bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4 text-cyan-400/70" />
                    </div>
                    <div>
                      <div className="text-white/40 text-xs mb-0.5">Email</div>
                      <a href={`mailto:${COMPANY.email}`} className="text-white/70 text-sm hover:text-white transition-colors" data-testid="link-press-email">
                        {COMPANY.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-md bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4 text-cyan-400/70" />
                    </div>
                    <div>
                      <div className="text-white/40 text-xs mb-0.5">Phone</div>
                      <span className="text-white/70 text-sm" data-testid="text-press-phone">{COMPANY.phone}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-md bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-4 h-4 text-cyan-400/70" />
                    </div>
                    <div>
                      <div className="text-white/40 text-xs mb-0.5">Address</div>
                      <span className="text-white/70 text-sm" data-testid="text-press-address">{COMPANY.fullAddress}</span>
                    </div>
                  </div>
                </div>
                <Link href="/contact">
                  <span className="inline-flex items-center gap-2 text-cyan-400 font-medium text-sm cursor-pointer hover:text-cyan-300 transition-colors" data-testid="link-media-contact">
                    Contact Form
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="bg-[#0f1d33] border border-white/5 rounded-md p-8">
                <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                  <Download className="w-5 h-5 text-cyan-400/70" />
                  Press Resources
                </h3>
                <p className="text-white/50 leading-relaxed mb-6">
                  Access our comprehensive media kit, brand guidelines, high-resolution images, executive bios, and fact sheets for editorial use.
                </p>
                <div className="space-y-3">
                  {[
                    { label: "Media Kit Download", description: "Complete press kit with logos, bios, and company overview", icon: Download },
                    { label: "Brand Guidelines", description: "Logo usage, color palette, and typography standards", icon: BookOpen },
                    { label: "Image Library", description: "High-resolution photography of vessels, facilities, and operations", icon: Image },
                    { label: "Executive Biographies", description: "Detailed profiles of leadership team members", icon: Users },
                    { label: "Company Fact Sheet", description: "Key statistics, milestones, and operational data", icon: FileText },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-center gap-4 bg-[#091728] border border-white/5 rounded-md p-4 hover:border-cyan-400/20 transition-all cursor-pointer group" data-testid={`link-resource-${item.label.toLowerCase().replace(/\s+/g, "-")}`}>
                        <div className="w-9 h-9 rounded-md bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-4 h-4 text-cyan-400/70" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-white text-sm font-medium block">{item.label}</span>
                          <span className="text-white/30 text-xs">{item.description}</span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-cyan-400/50 transition-colors flex-shrink-0" />
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
