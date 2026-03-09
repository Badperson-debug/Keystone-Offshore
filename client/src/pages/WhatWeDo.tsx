import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import {
  ArrowRight,
  Check,
  Wrench,
  Settings,
  Cpu,
  Anchor,
  Wind,
  BarChart3,
  Shield,
  Waves,
  Lightbulb,
  FlaskConical,
  Globe,
  Zap,
  Target,
  Award,
} from "lucide-react";
import { Link } from "wouter";

const SERVICE_DETAILS: Record<
  string,
  {
    extendedDescription: string[];
    capabilities: string[];
    projects: { name: string; detail: string }[];
    icon: typeof Wrench;
  }
> = {
  fpso: {
    icon: Anchor,
    extendedDescription: [
      "Keystone Offshore is a world leader in the design, construction, installation, and operation of Floating Production Storage and Offloading (FPSO) vessels. Our vertically integrated approach spans the entire lifecycle, from initial concept selection and front-end engineering through detailed design, procurement, fabrication, integration, commissioning, and long-term operations and maintenance.",
      "Our proprietary modular construction methodology allows us to execute parallel workstreams across multiple yards, significantly compressing project schedules while maintaining rigorous quality control. Each FPSO is custom-engineered for its specific field conditions, incorporating the latest process technologies, topsides configurations, and hull designs optimized for local metocean environments.",
      "With a fleet of 15+ FPSOs operating across Southeast Asia, the Americas, and the North Sea, we have accumulated an unmatched operational track record. Our dedicated operations teams work around the clock to maintain our industry-leading 98.7% uptime, supported by our proprietary digital monitoring and predictive maintenance platform.",
    ],
    capabilities: [
      "Newbuild and converted FPSO design and engineering",
      "Modular topsides fabrication and integration",
      "Turret mooring systems (internal and external)",
      "Spread mooring and disconnectable systems",
      "Gas processing and injection modules",
      "Water treatment and produced water handling",
      "Crude oil storage with up to 2M barrel capacity",
      "Full lifecycle operations and maintenance",
      "Decommissioning and re-deployment services",
    ],
    projects: [
      { name: "FPSO Pacific Horizon", detail: "2.1B contract, Gulf of Mexico deepwater, 180,000 bpd capacity" },
      { name: "FPSO Seaventure", detail: "Pre-salt development, Santos Basin, Brazil, 150,000 bpd" },
      { name: "FPSO Northstar", detail: "North Sea deepwater conversion, 120,000 bpd, delivered on schedule" },
    ],
  },
  wind: {
    icon: Wind,
    extendedDescription: [
      "Keystone Offshore is at the forefront of the floating offshore wind revolution. Leveraging over two decades of deepwater floating platform expertise, we have developed proprietary semi-submersible and spar-based foundation designs capable of supporting next-generation wind turbines in water depths exceeding 200 meters.",
      "Our floating wind solutions address a vast untapped resource: over 80% of global offshore wind potential is located in waters too deep for conventional fixed-bottom foundations. Our platform technology unlocks these deep-water sites, opening up new wind energy frontiers along the coastlines of the Americas, Asia-Pacific, and Europe.",
      "We partner with leading turbine OEMs and renewable energy developers to deliver integrated floating wind farm solutions, from mooring system design and dynamic cable engineering through to serial manufacturing, installation, and long-term asset management. Our standardized platform approach enables industrialized production at scale.",
    ],
    capabilities: [
      "Semi-submersible and spar floating foundation design",
      "Dynamic cable and mooring system engineering",
      "Turbine-foundation integration and load analysis",
      "Serial manufacturing and assembly optimization",
      "Tow-out and heavy-lift installation planning",
      "Operational monitoring and preventive maintenance",
      "Grid connection and export cable engineering",
      "Environmental impact assessment and permitting support",
      "Hybrid wind-wave energy platform concepts",
    ],
    projects: [
      { name: "Pacific Wind Array", detail: "1.2GW floating wind farm, California coast, 200m+ depth" },
      { name: "North Sea Demonstrator", detail: "100MW pilot, semi-submersible design, 15MW turbines" },
      { name: "East Asia Wind Hub", detail: "800MW project in development, typhoon-resistant design" },
    ],
  },
  digital: {
    icon: Cpu,
    extendedDescription: [
      "Keystone Digital is our integrated technology platform that transforms how offshore assets are monitored, managed, and optimized. Built on a cloud-native architecture, our platform ingests over one million data points per day from sensors deployed across our global fleet, applying advanced AI and machine learning algorithms to deliver actionable operational intelligence.",
      "Our predictive maintenance engine has reduced unplanned downtime by 40% across the fleet, identifying potential equipment failures weeks before they occur. Real-time digital twins of each FPSO provide operators and engineers with a complete virtual representation of vessel systems, enabling remote diagnostics, scenario planning, and performance optimization from our Houston and San Francisco operations centers.",
      "Beyond our own fleet, we offer Keystone Digital as a service to third-party asset owners and operators seeking to modernize their offshore operations. Our platform integrates seamlessly with existing SCADA systems, historians, and enterprise resource planning tools, providing a unified operational view across diverse asset portfolios.",
    ],
    capabilities: [
      "Real-time asset monitoring and alerting (24/7)",
      "AI-driven predictive maintenance analytics",
      "Digital twin modeling and simulation",
      "Remote operations center support",
      "Integrated SCADA and historian connectivity",
      "Process optimization and energy management",
      "Cybersecurity and data governance frameworks",
      "Custom dashboard and reporting tools",
      "API-first architecture for third-party integration",
    ],
    projects: [
      { name: "Fleet-wide Digital Rollout", detail: "Deployed across 15 FPSOs, 40% efficiency improvement" },
      { name: "Remote Ops Center", detail: "24/7 monitoring hub in Houston, 300+ operators supported" },
      { name: "Predictive Maintenance AI", detail: "ML models detecting anomalies 3-6 weeks ahead of failure" },
    ],
  },
  marine: {
    icon: Settings,
    extendedDescription: [
      "Our Marine Technologies division drives innovation in subsea engineering, emission-reducing systems, and advanced marine solutions. With over 50 patents and $200 million invested in R&D, we develop technologies that push the boundaries of offshore capability while minimizing environmental impact.",
      "Our proprietary emission-reduction systems, including closed-loop flare gas recovery and advanced vapor recovery units, have achieved a 35% reduction in greenhouse gas emissions across our fleet. We continue to invest in next-generation carbon capture and electrification solutions for offshore production platforms.",
      "The division also encompasses our subsea engineering capabilities, including riser design, subsea production systems, and pipeline engineering. Our teams collaborate with leading subsea equipment manufacturers to deliver integrated field development solutions optimized for deepwater and ultra-deepwater environments.",
    ],
    capabilities: [
      "Flare gas recovery and vapor management systems",
      "Electrification of offshore production platforms",
      "Carbon capture and storage feasibility studies",
      "Subsea production system engineering",
      "Flexible and rigid riser design and analysis",
      "Pipeline routing and installation engineering",
      "Corrosion management and materials selection",
      "ROV and AUV inspection and survey",
      "Marine growth prevention systems",
    ],
    projects: [
      { name: "Zero-Emission Initiative", detail: "$200M investment in emission-reducing offshore tech" },
      { name: "Deepwater Riser Program", detail: "Novel hybrid riser for 3,000m water depth application" },
      { name: "Carbon Capture Pilot", detail: "Offshore CCS feasibility for depleted reservoir, North Sea" },
    ],
  },
  fluid: {
    icon: Waves,
    extendedDescription: [
      "Keystone Offshore is the global leader in jettyless fluid transfer solutions, with over 60 years of experience designing, manufacturing, and maintaining CALM Buoy mooring systems and Tower Loading Units (TLUs). Our systems enable safe, reliable crude oil and LNG transfer operations in the harshest marine environments worldwide.",
      "Our Catenary Anchor Leg Mooring (CALM) buoy systems are deployed across more than 100 locations globally, providing a cost-effective alternative to conventional jetty-based loading terminals. Each system is custom-engineered for local wave, current, and wind conditions, with design lives exceeding 25 years and industry-leading availability records.",
      "Our Tower Loading Units (TLUs) offer a rigid, weathervaning structure for high-throughput crude oil export, capable of handling tankers up to VLCC class. Combined with our comprehensive lifecycle support services, including planned maintenance, emergency response, and component refurbishment, our fluid transfer solutions deliver decades of reliable performance.",
    ],
    capabilities: [
      "CALM Buoy mooring system design and manufacture",
      "Tower Loading Unit (TLU) engineering",
      "Single Point Mooring (SPM) solutions",
      "Marine hose and hawser systems",
      "Swivel stack and fluid path engineering",
      "Environmental monitoring and oil spill response",
      "Lifecycle maintenance and refurbishment",
      "Emergency disconnect and reconnect systems",
      "Tanker mooring and offtake operations",
    ],
    projects: [
      { name: "Gulf of Mexico CALM Program", detail: "20+ CALM buoys deployed across deepwater fields" },
      { name: "Arctic-Class TLU", detail: "Ice-reinforced tower loading unit for extreme conditions" },
      { name: "LNG Transfer Innovation", detail: "Novel cryogenic hose system for offshore LNG transfer" },
    ],
  },
};

const PRODUCTS = [
  {
    title: "Offshore Products",
    description:
      "Proprietary equipment and hardware solutions engineered for the most demanding offshore environments, including turret systems, swivel stacks, and mooring components.",
    image: "/images/offshore-products.jpg",
    link: "/what-we-do#fpso",
  },
  {
    title: "Marine & Mooring Solutions",
    description:
      "Complete mooring system packages from design through installation and lifecycle support, covering CALM buoys, SPMs, and conventional mooring systems.",
    image: "/images/offshore-mooring.jpg",
    link: "/what-we-do#fluid",
  },
  {
    title: "Construction & Yard Services",
    description:
      "World-class fabrication and integration capabilities at our San Francisco yard complex, supporting FPSO conversions, newbuild modules, and marine structures.",
    image: "/images/singapore-yards.jpg",
    link: "/what-we-do#fpso",
  },
];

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

export default function WhatWeDo() {
  return (
    <div className="bg-[#040c18]">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-operations.png"
            alt="Keystone Offshore Services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040c18]/95 via-[#040c18]/70 to-[#040c18]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040c18] via-[#040c18]/30 to-transparent" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 w-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="text-cyan-400 text-sm font-semibold tracking-[0.2em] uppercase mb-4" data-testid="text-hero-label">
                Our Expertise
              </div>
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight" data-testid="text-hero-title">
                What We Do
              </h1>
              <p className="text-xl lg:text-2xl text-white/60 max-w-2xl leading-relaxed mb-10" data-testid="text-hero-subtitle">
                World-class offshore solutions spanning the full project lifecycle, from concept and engineering through construction, installation, and decades of safe operations.
              </p>
              <div className="flex flex-wrap gap-3">
                {SERVICES.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white/5 border border-white/10 text-white/80 text-sm hover:bg-cyan-400/10 hover:border-cyan-400/30 hover:text-cyan-400 transition-all duration-300"
                    data-testid={`link-hero-service-${s.id}`}
                  >
                    {s.title}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-24 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="text-center max-w-4xl mx-auto mb-20">
            <div className="text-cyan-400 text-sm font-semibold tracking-[0.15em] uppercase mb-4">
              Integrated Offshore Solutions
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6" data-testid="text-overview-title">
              End-to-End Capability Across the Offshore Value Chain
            </h2>
            <p className="text-white/60 text-lg leading-relaxed">
              Keystone Offshore delivers a comprehensive suite of services and technologies that address every phase of offshore energy development. From floating production systems and renewable energy platforms to digital operations and marine engineering, our integrated approach reduces interfaces, compresses timelines, and delivers superior project outcomes for our clients and partners worldwide.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {SERVICES.map((service, idx) => {
              const detail = SERVICE_DETAILS[service.id];
              const Icon = detail?.icon || Wrench;
              return (
                <motion.a
                  key={service.id}
                  href={`#${service.id}`}
                  {...stagger}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="group bg-[#0f1d33] border border-white/5 rounded-md p-6 text-center hover:border-cyan-400/30 hover:bg-[#0f1d33]/80 transition-all duration-300"
                  data-testid={`card-overview-service-${service.id}`}
                >
                  <div className="w-12 h-12 rounded-md bg-cyan-400/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-cyan-400/20 transition-colors">
                    <Icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h3 className="text-white font-semibold text-sm mb-2">{service.title}</h3>
                  <p className="text-white/40 text-xs leading-relaxed">{service.subtitle}</p>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Individual Service Sections */}
      {SERVICES.map((service, idx) => {
        const detail = SERVICE_DETAILS[service.id];
        if (!detail) return null;
        const Icon = detail.icon;
        const isEven = idx % 2 === 0;

        return (
          <section
            key={service.id}
            id={service.id}
            className={`py-28 ${isEven ? "bg-[#040c18]" : "bg-[#060e1a]"}`}
          >
            <div className="max-w-7xl mx-auto px-4 lg:px-6">
              {/* Service Header with Image */}
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20 ${!isEven ? "" : ""}`}>
                <motion.div
                  {...fadeUp}
                  className={!isEven ? "lg:order-2" : ""}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-md bg-cyan-400/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <span className="text-cyan-400 text-sm font-semibold tracking-[0.15em] uppercase">
                      {service.subtitle}
                    </span>
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-white mb-8" data-testid={`text-service-title-${service.id}`}>
                    {service.title}
                  </h2>

                  {detail.extendedDescription.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-white/60 leading-relaxed mb-4"
                    >
                      {para}
                    </p>
                  ))}

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mt-8">
                    {service.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="bg-[#0f1d33] border border-white/5 rounded-md p-4 text-center"
                        data-testid={`stat-${service.id}-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <div className="text-xl lg:text-2xl font-bold text-cyan-400">
                          {stat.value}
                        </div>
                        <div className="text-xs text-white/40 mt-1">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={!isEven ? "lg:order-1" : ""}
                >
                  <div className="relative rounded-md overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-[450px] object-cover"
                      data-testid={`img-service-${service.id}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#040c18]/60 to-transparent" />
                  </div>
                </motion.div>
              </div>

              {/* Capabilities and Projects */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Technical Capabilities */}
                <motion.div {...fadeUp}>
                  <div className="flex items-center gap-3 mb-6">
                    <Wrench className="w-5 h-5 text-cyan-400" />
                    <h3 className="text-xl font-bold text-white">Technical Capabilities</h3>
                  </div>
                  <ul className="space-y-3">
                    {detail.capabilities.map((cap, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                        <span className="text-white/60 text-sm leading-relaxed">{cap}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Key Projects */}
                <motion.div {...fadeUp} transition={{ delay: 0.2, duration: 0.6 }}>
                  <div className="flex items-center gap-3 mb-6">
                    <Target className="w-5 h-5 text-cyan-400" />
                    <h3 className="text-xl font-bold text-white">Key Projects & Track Record</h3>
                  </div>
                  <div className="space-y-4">
                    {detail.projects.map((proj, pIdx) => (
                      <div
                        key={pIdx}
                        className="bg-[#0f1d33] border border-white/5 rounded-md p-5"
                        data-testid={`project-${service.id}-${pIdx}`}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <Award className="w-4 h-4 text-cyan-400" />
                          <h4 className="text-white font-semibold text-sm">{proj.name}</h4>
                        </div>
                        <p className="text-white/50 text-sm leading-relaxed">{proj.detail}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Products & Solutions Section */}
      <section className="py-28 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div {...fadeUp} className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-cyan-400 text-sm font-semibold tracking-[0.15em] uppercase mb-4">
              Integrated Offerings
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6" data-testid="text-products-title">
              Products & Solutions
            </h2>
            <p className="text-white/60 text-lg leading-relaxed">
              Our portfolio of proprietary products, marine solutions, and construction capabilities delivers end-to-end project execution from a single, accountable partner.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRODUCTS.map((product, idx) => (
              <motion.div
                key={product.title}
                {...stagger}
                transition={{ delay: idx * 0.15, duration: 0.5 }}
                className="group bg-[#0f1d33] border border-white/5 rounded-md overflow-hidden hover:border-cyan-400/20 transition-all duration-300"
                data-testid={`card-product-${idx}`}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1d33] via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-white font-bold text-lg mb-3">{product.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-5">{product.description}</p>
                  <Link
                    href={product.link}
                    className="inline-flex items-center gap-2 text-cyan-400 text-sm font-medium hover:text-cyan-300 transition-colors"
                    data-testid={`link-product-readmore-${idx}`}
                  >
                    Read More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Excellence Section */}
      <section className="py-28 bg-[#040c18]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div {...fadeUp}>
              <div className="text-cyan-400 text-sm font-semibold tracking-[0.15em] uppercase mb-4">
                Innovation & Research
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-8" data-testid="text-engineering-title">
                Engineering Excellence
              </h2>
              <p className="text-white/60 leading-relaxed mb-5">
                At the core of Keystone Offshore is a relentless commitment to engineering innovation. Our global R&D centers in Houston, San Francisco, and Oslo employ over 400 engineers and scientists who work at the intersection of offshore engineering, digital technology, and environmental science.
              </p>
              <p className="text-white/60 leading-relaxed mb-5">
                We invest over $200 million annually in research and development, focusing on breakthrough technologies that improve safety, reduce emissions, and enhance the efficiency of offshore energy production. Our patent portfolio of 50+ active patents spans floating platform design, subsea systems, digital analytics, and emission-reduction technologies.
              </p>
              <p className="text-white/60 leading-relaxed mb-8">
                Through strategic partnerships with leading universities, national laboratories, and technology companies, we accelerate the translation of fundamental research into field-proven solutions that deliver measurable value to our clients and the broader energy industry.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: FlaskConical, label: "R&D Centers", value: "3 Global" },
                  { icon: Lightbulb, label: "Active Patents", value: "50+" },
                  { icon: Globe, label: "Countries", value: "12" },
                  { icon: Zap, label: "Annual R&D Spend", value: "$200M+" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#0f1d33] border border-white/5 rounded-md p-4 flex items-center gap-4"
                    data-testid={`stat-engineering-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <div className="w-10 h-10 rounded-md bg-cyan-400/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <div className="text-lg font-bold text-cyan-400">{item.value}</div>
                      <div className="text-xs text-white/40">{item.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="space-y-6">
                {[
                  {
                    icon: Shield,
                    title: "Safety-First Design Philosophy",
                    text: "Every system and process is engineered with multiple layers of redundancy, fail-safe mechanisms, and comprehensive risk assessment protocols that exceed international regulatory requirements.",
                  },
                  {
                    icon: BarChart3,
                    title: "Data-Driven Decision Making",
                    text: "Our digital infrastructure captures, processes, and analyzes millions of operational data points daily, enabling evidence-based engineering decisions and continuous performance improvement.",
                  },
                  {
                    icon: Cpu,
                    title: "Advanced Simulation & Modeling",
                    text: "State-of-the-art computational fluid dynamics, finite element analysis, and coupled dynamic simulation tools validate designs before fabrication, reducing risk and optimizing performance.",
                  },
                  {
                    icon: Globe,
                    title: "Global Standards Compliance",
                    text: "Our engineering practices comply with and often exceed requirements from DNV, ABS, Bureau Veritas, Lloyd's Register, and all applicable national and international regulatory bodies.",
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={item.title}
                    {...stagger}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    className="bg-[#0f1d33] border border-white/5 rounded-md p-6"
                    data-testid={`card-excellence-${idx}`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <item.icon className="w-5 h-5 text-cyan-400" />
                      <h3 className="text-white font-semibold">{item.title}</h3>
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed">{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 bg-[#060e1a] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-400 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-400 rounded-full blur-[150px]" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 lg:px-6 text-center">
          <motion.div {...fadeUp}>
            <div className="text-cyan-400 text-sm font-semibold tracking-[0.15em] uppercase mb-4">
              Partner With Us
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6" data-testid="text-cta-title">
              Ready to Discuss Your Next Offshore Project?
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              Whether you are planning a deepwater development, exploring floating wind opportunities, or seeking to optimize your existing offshore operations, our team of experts is ready to help you achieve your goals.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-md bg-cyan-400 text-[#040c18] font-semibold hover:bg-cyan-300 transition-colors"
                data-testid="link-cta-contact"
              >
                Contact Our Team <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-md border border-white/20 text-white/80 font-semibold hover:border-cyan-400/40 hover:text-cyan-400 transition-all"
                data-testid="link-cta-careers"
              >
                Join Our Team <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
