import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { ArrowRight } from "lucide-react";

export default function WhatWeDo() {
  return (
    <div className="bg-[#040c18]">
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/hero-fpso.png" alt="Our Services" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040c18]/90 via-[#040c18]/60 to-[#040c18]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040c18] via-transparent to-transparent" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 w-full">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-4">Our Expertise</div>
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">What We Do</h1>
              <p className="text-lg text-white/60 max-w-xl">
                World-class offshore solutions from design and engineering through construction, installation, and operations.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {SERVICES.map((service, idx) => (
        <section
          key={service.id}
          id={service.id}
          className={`py-24 ${idx % 2 === 0 ? "bg-[#040c18]" : "bg-[#060e1a]"}`}
        >
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${idx % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
              <motion.div
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={idx % 2 === 1 ? "lg:order-2" : ""}
              >
                <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">{service.subtitle}</div>
                <h2 className="text-3xl font-bold text-white mb-6">{service.title}</h2>
                <p className="text-white/60 leading-relaxed mb-8">{service.description}</p>
                <div className="grid grid-cols-3 gap-4">
                  {service.stats.map((stat) => (
                    <div key={stat.label} className="bg-[#0f1d33] border border-white/5 rounded-md p-4 text-center">
                      <div className="text-xl lg:text-2xl font-bold text-cyan-400">{stat.value}</div>
                      <div className="text-xs text-white/40 mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: idx % 2 === 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={idx % 2 === 1 ? "lg:order-1" : ""}
              >
                <div className="relative rounded-md overflow-hidden">
                  <img src={service.image} alt={service.title} className="w-full h-[400px] object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040c18]/40 to-transparent" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
