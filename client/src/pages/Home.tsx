import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { HERO_SLIDES, COMPANY, SERVICES, NEWS_ITEMS } from "@/lib/constants";
import { ArrowRight, ChevronLeft, ChevronRight, Anchor, Shield, Zap, Globe } from "lucide-react";
import HeroScene from "@/components/HeroScene";

function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[85vh] min-h-[600px] overflow-hidden bg-[#040c18]" data-testid="section-hero">
      <HeroScene />

      <div className="absolute inset-0 bg-gradient-to-b from-[#040c18]/40 via-transparent to-[#040c18]/90 z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#040c18]/70 via-transparent to-transparent z-10" />

      <AnimatePresence mode="wait">
        {HERO_SLIDES.map(
          (slide, i) =>
            i === current && (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.3 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 z-[5]"
                style={{
                  backgroundImage: `url(${slide.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            )
        )}
      </AnimatePresence>

      <div className="relative z-20 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-4">
                {COMPANY.name}
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                {HERO_SLIDES[current].title}
              </h1>
              <p className="text-lg text-white/70 leading-relaxed mb-8 max-w-lg">
                {HERO_SLIDES[current].subtitle}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/what-we-do">
                  <span className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-md hover:from-cyan-400 hover:to-blue-500 transition-all cursor-pointer" data-testid="button-hero-services">
                    Our Services
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
                <Link href="/who-we-are">
                  <span className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white font-medium rounded-md hover:bg-white/10 backdrop-blur-sm transition-all cursor-pointer" data-testid="button-hero-about">
                    Learn More
                  </span>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === current ? "bg-cyan-400 w-8" : "bg-white/30 hover:bg-white/50"
                }`}
                data-testid={`button-hero-slide-${i}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsBar() {
  const stats = [
    { icon: Anchor, value: COMPANY.vessels, label: "Active Vessels" },
    { icon: Globe, value: COMPANY.countries, label: "Countries" },
    { icon: Shield, value: "99.2%", label: "Safety Record" },
    { icon: Zap, value: COMPANY.employees, label: "Employees" },
  ];

  return (
    <section className="relative z-30 -mt-16">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="bg-[#0f1d33] border border-white/10 rounded-md overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`flex items-center gap-4 p-6 lg:p-8 ${
                  i < stats.length - 1 ? "border-b lg:border-b-0 lg:border-r border-white/10" : ""
                } ${i % 2 === 0 && i < stats.length - 1 ? "border-r lg:border-r border-white/10" : ""}`}
              >
                <stat.icon className="w-8 h-8 text-cyan-400/70 flex-shrink-0" />
                <div>
                  <div className="text-2xl lg:text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-white/50 uppercase tracking-wider">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CompanyIntro() {
  return (
    <section className="py-24 bg-[#040c18]" data-testid="section-intro">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight mb-6">
            <span className="text-cyan-400">{COMPANY.shortName}</span> is the world's deepwater
            ocean-infrastructure leader.
          </h2>
          <p className="text-lg text-white/60 leading-relaxed">
            We're advancing decarbonization and the energy transition while diversifying to support
            more industries with our marine capabilities. A decades-long track record and expert
            workforce has earned us the trust of clients, investors, partners, and communities
            worldwide.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function ServicesPreview() {
  return (
    <section className="py-24 bg-[#060e1a]" data-testid="section-services-preview">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">
            What We Do
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            Our Capabilities
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.slice(0, 3).map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={`/what-we-do#${service.id}`}>
                <div className="group cursor-pointer bg-[#0f1d33] border border-white/5 rounded-md overflow-hidden hover:border-cyan-400/30 transition-all">
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f1d33] to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="text-cyan-400/70 text-xs font-medium tracking-wider uppercase mb-2">
                      {service.subtitle}
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
                    <p className="text-sm text-white/50 leading-relaxed line-clamp-3">
                      {service.description}
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-cyan-400 text-sm font-medium">
                      Learn More
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/what-we-do">
            <span className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white font-medium rounded-md hover:bg-white/5 transition-all cursor-pointer" data-testid="button-view-all-services">
              View All Services
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function NewsSection() {
  return (
    <section className="py-24 bg-[#040c18]" data-testid="section-news">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-end justify-between gap-4 mb-14"
        >
          <div>
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">
              Newsroom
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">Latest News</h2>
          </div>
          <Link href="/newsroom">
            <span className="inline-flex items-center gap-2 text-cyan-400 font-medium text-sm cursor-pointer hover:text-cyan-300 transition-colors" data-testid="link-all-news">
              All News
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link href="/newsroom">
              <div className="group cursor-pointer bg-[#0f1d33] border border-white/5 rounded-md overflow-hidden hover:border-cyan-400/20 transition-all h-full">
                <div className="relative h-64 overflow-hidden">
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
                  <div className="text-white/40 text-xs mb-2">{NEWS_ITEMS[0].date}</div>
                  <h3 className="text-xl font-semibold text-white mb-3 line-clamp-2">
                    {NEWS_ITEMS[0].title}
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed line-clamp-3">
                    {NEWS_ITEMS[0].excerpt}
                  </p>
                </div>
              </div>
            </Link>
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
                <Link href="/newsroom">
                  <div className="group flex gap-4 cursor-pointer bg-[#0f1d33] border border-white/5 rounded-md overflow-hidden hover:border-cyan-400/20 transition-all p-4">
                    <div className="w-24 h-24 flex-shrink-0 rounded-md overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-cyan-400/70 text-xs font-medium">{item.category}</span>
                        <span className="text-white/30 text-xs">{item.date}</span>
                      </div>
                      <h4 className="text-sm font-semibold text-white line-clamp-2 mb-1">
                        {item.title}
                      </h4>
                      <p className="text-xs text-white/40 line-clamp-2">{item.excerpt}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function InvestorBanner() {
  return (
    <section className="py-20 bg-gradient-to-r from-[#0a2540] to-[#0f1d33]" data-testid="section-investor">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">
              Investors
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">
              Building Long-Term Value
            </h2>
            <p className="text-white/60 leading-relaxed">
              A decades-long track record and expert workforce has earned us the trust of clients,
              investors, partners, and communities the world over. Using our unique capabilities in
              complex ocean infrastructure development, we're driving innovation for a sustainable future.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center lg:items-end gap-4"
          >
            <div className="bg-[#0f1d33] border border-white/10 rounded-md p-6 min-w-[280px]">
              <div className="text-white/40 text-xs uppercase tracking-wider mb-1">Share Price</div>
              <div className="text-white font-mono text-sm mb-1">KYOF</div>
              <div className="text-3xl font-bold text-white">$47.82</div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-emerald-400 text-sm font-medium">+1.24 (+2.66%)</span>
              </div>
              <div className="text-white/30 text-xs mt-2">
                {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} | 20min delay
              </div>
            </div>
            <Link href="/investors">
              <span className="inline-flex items-center gap-2 text-cyan-400 font-medium text-sm cursor-pointer hover:text-cyan-300" data-testid="link-investor-relations">
                Investor Relations
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden" data-testid="section-cta">
      <div className="absolute inset-0">
        <img src="/images/hero-operations.png" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#040c18]/80" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Pioneer the Future of Offshore?
          </h2>
          <p className="text-lg text-white/60 mb-8 max-w-xl mx-auto">
            Join us in shaping the blue economy through responsible engagement and sustainable impact.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <span className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-md hover:from-cyan-400 hover:to-blue-500 transition-all cursor-pointer" data-testid="button-cta-contact">
                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link href="/careers">
              <span className="inline-flex items-center gap-2 px-8 py-3 border border-white/20 text-white font-medium rounded-md hover:bg-white/10 backdrop-blur-sm transition-all cursor-pointer" data-testid="button-cta-careers">
                Explore Careers
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="bg-[#040c18]">
      <HeroSection />
      <StatsBar />
      <CompanyIntro />
      <ServicesPreview />
      <InvestorBanner />
      <NewsSection />
      <CTASection />
    </div>
  );
}
