import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { HERO_SLIDES, COMPANY, SERVICES, NEWS_ITEMS } from "@/lib/constants";
import { ArrowRight, ChevronLeft, ChevronRight, Anchor, Shield, Zap, Globe, Lightbulb, Leaf, Users, Target, Award, MapPin, TrendingUp, DollarSign, BarChart3, Calendar, Building2, Wrench, CheckCircle2 } from "lucide-react";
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

function VideoBanner() {
  return (
    <section className="relative h-[50vh] min-h-[400px] overflow-hidden" data-testid="section-video-banner">
      <video autoPlay muted loop playsInline className="w-full h-full object-cover">
        <source src="/images/video-offshore-operations.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-[#040c18] via-[#040c18]/50 to-[#040c18]/30" />
      <div className="absolute inset-0 bg-[#040c18]/40" />
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl px-4"
        >
          <div className="text-cyan-400 text-sm font-medium tracking-[0.25em] uppercase mb-5">
            Offshore Operations
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
            Delivering Excellence in Deepwater Operations
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            From concept to commissioning, our integrated approach ensures safe, efficient,
            and environmentally responsible operations across the world's most challenging marine environments.
          </p>
          <div className="mt-8">
            <Link href="/what-we-do">
              <span className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-md hover:from-cyan-400 hover:to-blue-500 transition-all cursor-pointer" data-testid="button-video-explore">
                Explore Our Operations
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </motion.div>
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
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight mb-6">
            <span className="text-cyan-400">{COMPANY.shortName}</span> is the world's deepwater
            ocean-infrastructure leader.
          </h2>
          <p className="text-lg text-white/60 leading-relaxed mb-6">
            We're advancing decarbonization and the energy transition while diversifying to support
            more industries with our marine capabilities. A decades-long track record and expert
            workforce has earned us the trust of clients, investors, partners, and communities
            worldwide.
          </p>
          <p className="text-lg text-white/60 leading-relaxed mb-6">
            Founded in {COMPANY.founded}, Keystone Offshore has grown from a regional offshore services
            provider into a global powerhouse in deepwater infrastructure. Our commitment to safety,
            innovation, and operational excellence drives everything we do, from designing
            next-generation FPSO vessels to pioneering floating offshore wind technology that will
            power communities for decades to come.
          </p>
          <p className="text-lg text-white/60 leading-relaxed">
            With operations spanning {COMPANY.countries} countries and a workforce of {COMPANY.employees} dedicated
            professionals, we bring unmatched expertise to every project. Our integrated approach, combining
            engineering, procurement, construction, installation, and operations, delivers measurable
            value at every stage of the asset lifecycle, reducing risk and maximizing returns for our
            clients and stakeholders.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0 }}
            className="text-center"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-cyan-500/10 flex items-center justify-center">
              <Award className="w-8 h-8 text-cyan-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Industry Leadership</h3>
            <p className="text-sm text-white/50 leading-relaxed">
              Recognized as a top-tier operator with multiple industry awards for safety, innovation,
              and environmental stewardship across our global portfolio.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-cyan-500/10 flex items-center justify-center">
              <Target className="w-8 h-8 text-cyan-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Mission-Driven</h3>
            <p className="text-sm text-white/50 leading-relaxed">
              Guided by our mission to deliver reliable energy infrastructure while protecting the
              marine environments where we operate, setting the standard for responsible offshore development.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-cyan-500/10 flex items-center justify-center">
              <TrendingUp className="w-8 h-8 text-cyan-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Sustainable Growth</h3>
            <p className="text-sm text-white/50 leading-relaxed">
              Building long-term value through disciplined capital allocation, diversified revenue streams,
              and strategic investments in clean energy technologies.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProductsSolutions() {
  const products = [
    {
      title: "Offshore Products",
      image: "/images/offshore-products.jpg",
      description:
        "Comprehensive range of offshore rubber products engineered for platform launching, flexible hose systems, buoyancy modules, and pipeline protection. Our products are designed to withstand the most extreme marine conditions, ensuring reliability and longevity across deepwater installations worldwide.",
    },
    {
      title: "Marine & Mooring Solutions",
      image: "/images/offshore-mooring.jpg",
      description:
        "Industry-leading CALM buoy mooring systems, turret mooring solutions, and single point mooring configurations for safe and efficient offshore fluid transfer. Our mooring technology enables jettyless loading and offloading operations in the harshest ocean environments.",
    },
    {
      title: "Construction & Yard Services",
      image: "/images/singapore-yards.jpg",
      description:
        "Full-service shipyard fabrication, FPSO hull construction, topside integration, and marine conversion services from our world-class facilities in San Francisco and beyond. We deliver complex construction projects on schedule and to the highest quality standards.",
    },
  ];

  return (
    <section className="py-24 bg-[#060e1a]" data-testid="section-products-solutions">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">
            Products & Solutions
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            Integrated Offshore Capabilities
          </h2>
          <p className="text-white/50 mt-4 max-w-2xl">
            From engineered rubber products to full-scale construction services, we provide
            end-to-end solutions for the global offshore energy industry.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="group bg-[#0f1d33] border border-white/5 rounded-md overflow-hidden hover:border-cyan-400/30 transition-all h-full flex flex-col" data-testid={`card-product-${i}`}>
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1d33] via-transparent to-transparent" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold text-white mb-3">{product.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed flex-1">
                    {product.description}
                  </p>
                  <div className="mt-5">
                    <Link href="/what-we-do">
                      <span className="inline-flex items-center gap-1 text-cyan-400 text-sm font-semibold tracking-wide cursor-pointer hover:text-cyan-300 transition-colors" data-testid={`link-product-readmore-${i}`}>
                        READ MORE
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyKeystoneOffshore() {
  const features = [
    {
      icon: Globe,
      title: "Global Expertise",
      description:
        "Operations across 12 countries with local knowledge and global standards. Our international presence ensures we deliver world-class solutions wherever our clients need us.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "Over 50 patents and $200M invested in R&D. We continuously push the boundaries of offshore technology, from AI-powered monitoring to next-generation floating platforms.",
    },
    {
      icon: Shield,
      title: "Safety First",
      description:
        "99.2% safety record and zero major incidents across our fleet. Our comprehensive safety management system sets the benchmark for the offshore industry worldwide.",
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description:
        "Committed to net-zero by 2040 with 35% emission reductions already achieved. We lead the industry in environmental stewardship and responsible marine operations.",
    },
    {
      icon: Target,
      title: "Client Focus",
      description:
        "Long-term partnerships built on trust, transparency, and measurable results. Our collaborative approach ensures every project exceeds expectations and delivers lasting value.",
    },
    {
      icon: Users,
      title: "Expert Workforce",
      description:
        "7,500+ skilled professionals with deep offshore expertise. Our people are our greatest asset, driving innovation and operational excellence across every project.",
    },
  ];

  return (
    <section className="py-24 bg-[#040c18]" data-testid="section-why-keystone">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">
            Our Difference
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Why Keystone Offshore
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Six pillars of excellence that define our approach to deepwater ocean infrastructure
            and set us apart in the global offshore market.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#0f1d33] border border-white/5 rounded-md p-6 hover:border-cyan-400/20 transition-all"
              data-testid={`card-feature-${i}`}
            >
              <div className="w-12 h-12 rounded-md bg-cyan-500/10 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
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

function GlobalOperations() {
  const regions = [
    {
      name: "Gulf of Mexico",
      description: "Major deepwater production hub with multiple FPSO operations and a strong pipeline of development projects.",
      projects: "5 Active Projects",
    },
    {
      name: "Brazil",
      description: "Pre-salt basin operations delivering some of the world's most productive offshore fields with our advanced FPSO technology.",
      projects: "3 Active Projects",
    },
    {
      name: "West Africa",
      description: "Long-standing operations across Nigeria, Angola, and Ghana, supporting critical energy infrastructure development.",
      projects: "4 Active Projects",
    },
    {
      name: "Southeast Asia",
      description: "Regional hub in San Francisco with world-class engineering facilities supporting Pacific Rim operations and offshore wind development.",
      projects: "6 Active Projects",
    },
    {
      name: "North Sea",
      description: "Harsh-environment expertise supporting legacy oil & gas operations and emerging floating wind developments in UK and Norwegian waters.",
      projects: "3 Active Projects",
    },
    {
      name: "Australia & Oceania",
      description: "Expanding presence supporting LNG and deepwater developments in the Browse and Carnarvon basins.",
      projects: "2 Active Projects",
    },
  ];

  return (
    <section className="py-24 bg-[#060e1a]" data-testid="section-global-operations">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">
            Worldwide Presence
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Global Operations
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Operating across six major regions with {COMPANY.vessels} active vessels and a presence
            in {COMPANY.countries} countries, Keystone Offshore delivers deepwater solutions wherever
            our clients need them.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regions.map((region, i) => (
            <motion.div
              key={region.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-[#0f1d33] border border-white/5 rounded-md p-6 hover:border-cyan-400/20 transition-all"
              data-testid={`card-region-${i}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <MapPin className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <h3 className="text-lg font-semibold text-white">{region.name}</h3>
              </div>
              <p className="text-sm text-white/50 leading-relaxed mb-3">{region.description}</p>
              <div className="text-xs text-cyan-400/70 font-medium tracking-wider uppercase">
                {region.projects}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-[#0f1d33] border border-white/5 rounded-md p-8 text-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold text-white mb-1">23+</div>
              <div className="text-xs text-white/50 uppercase tracking-wider">Active Projects</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">6</div>
              <div className="text-xs text-white/50 uppercase tracking-wider">Major Regions</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">{COMPANY.countries}</div>
              <div className="text-xs text-white/50 uppercase tracking-wider">Countries</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">24/7</div>
              <div className="text-xs text-white/50 uppercase tracking-wider">Operations Center</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function InvestorBanner() {
  const financials = [
    { icon: DollarSign, label: "Revenue (TTM)", value: "$4.8B" },
    { icon: TrendingUp, label: "EBITDA Margin", value: "32.4%" },
    { icon: BarChart3, label: "Order Backlog", value: "$12.6B" },
    { icon: Calendar, label: "Dividend Yield", value: "3.2%" },
  ];

  return (
    <section className="py-24 bg-gradient-to-r from-[#0a2540] to-[#0f1d33]" data-testid="section-investor">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-xl flex-1"
          >
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">
              Investors
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Building Long-Term Value
            </h2>
            <p className="text-white/60 leading-relaxed mb-6">
              A decades-long track record and expert workforce has earned us the trust of clients,
              investors, partners, and communities the world over. Using our unique capabilities in
              complex ocean infrastructure development, we're driving innovation for a sustainable future.
            </p>
            <p className="text-white/50 leading-relaxed mb-8">
              Our disciplined capital allocation strategy focuses on high-return deepwater projects,
              strategic investments in floating wind, and consistent shareholder returns through
              dividends and share repurchases. With a $12.6B order backlog, we have strong visibility
              into future revenue growth.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {financials.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white/5 border border-white/5 rounded-md p-4"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <item.icon className="w-4 h-4 text-cyan-400/70" />
                    <span className="text-xs text-white/40 uppercase tracking-wider">{item.label}</span>
                  </div>
                  <div className="text-xl font-bold text-white">{item.value}</div>
                </motion.div>
              ))}
            </div>

            <Link href="/investors">
              <span className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white font-medium rounded-md hover:bg-white/5 transition-all cursor-pointer" data-testid="button-investor-relations">
                Investor Relations
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-auto lg:min-w-[340px]"
          >
            <div className="bg-[#0f1d33] border border-white/10 rounded-md p-8">
              <div className="text-white/40 text-xs uppercase tracking-wider mb-1">Share Price</div>
              <div className="text-white font-mono text-sm mb-1">KYOF</div>
              <div className="text-4xl font-bold text-white mb-1">$47.82</div>
              <div className="flex items-center gap-2 mt-1 mb-4">
                <span className="text-emerald-400 text-sm font-medium">+1.24 (+2.66%)</span>
              </div>
              <div className="border-t border-white/10 pt-4 space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/40 text-xs">52-Week High</span>
                  <span className="text-white text-sm font-medium">$54.18</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/40 text-xs">52-Week Low</span>
                  <span className="text-white text-sm font-medium">$31.45</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/40 text-xs">Market Cap</span>
                  <span className="text-white text-sm font-medium">$9.6B</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/40 text-xs">P/E Ratio</span>
                  <span className="text-white text-sm font-medium">18.7x</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/40 text-xs">Avg Volume</span>
                  <span className="text-white text-sm font-medium">2.1M</span>
                </div>
              </div>
              <div className="text-white/30 text-xs mt-4">
                {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} | 20min delay
              </div>
            </div>
            <div className="mt-4 text-center">
              <Link href="/investors">
                <span className="inline-flex items-center gap-2 text-cyan-400 font-medium text-sm cursor-pointer hover:text-cyan-300" data-testid="link-investor-relations">
                  Full Financial Overview
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </motion.div>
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

function PartnersCertifications() {
  const certifications = [
    { name: "ISO 9001:2015", description: "Quality Management Systems" },
    { name: "ISO 14001:2015", description: "Environmental Management" },
    { name: "ISO 45001:2018", description: "Occupational Health & Safety" },
    { name: "API Spec Q1", description: "Quality Program Specification" },
    { name: "IOGP Member", description: "International Oil & Gas Producers" },
    { name: "DNV GL Certified", description: "Marine & Offshore Classification" },
  ];

  const partners = [
    "Schlumberger",
    "TechnipFMC",
    "Saipem",
    "Bureau Veritas",
    "Lloyd's Register",
    "ABS",
    "Siemens Gamesa",
    "Equinor",
  ];

  return (
    <section className="py-24 bg-[#060e1a]" data-testid="section-partners-certifications">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">
            Trust & Quality
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Partners & Certifications
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            We maintain the highest standards of quality, safety, and environmental management,
            validated by leading international certification bodies and trusted by industry partners worldwide.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-[#0f1d33] border border-white/5 rounded-md p-4 text-center hover:border-cyan-400/20 transition-all"
              data-testid={`card-cert-${i}`}
            >
              <CheckCircle2 className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
              <div className="text-sm font-semibold text-white mb-1">{cert.name}</div>
              <div className="text-xs text-white/40 leading-snug">{cert.description}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-8">
            <h3 className="text-xl font-semibold text-white mb-2">Trusted By Industry Leaders</h3>
            <p className="text-sm text-white/40">
              Collaborating with the world's leading energy and marine technology companies.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            {partners.map((partner, i) => (
              <motion.div
                key={partner}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white/5 border border-white/5 rounded-md px-6 py-3 text-white/50 text-sm font-medium hover:border-cyan-400/20 hover:text-white/70 transition-all"
                data-testid={`badge-partner-${i}`}
              >
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-cyan-400/50" />
                  {partner}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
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
      <VideoBanner />
      <CompanyIntro />
      <ProductsSolutions />
      <WhyKeystoneOffshore />
      <ServicesPreview />
      <GlobalOperations />
      <InvestorBanner />
      <NewsSection />
      <PartnersCertifications />
      <CTASection />
    </div>
  );
}
