import { motion } from "framer-motion";
import { Link } from "wouter";
import { NEWS_ITEMS, COMPANY } from "@/lib/constants";
import { ArrowRight, Mail } from "lucide-react";

export default function Newsroom() {
  return (
    <div className="bg-[#040c18]">
      <section className="relative h-[40vh] min-h-[350px] overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/hero-fpso.png" alt="Newsroom" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040c18]/90 via-[#040c18]/60 to-[#040c18]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040c18] via-transparent to-transparent" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 w-full">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-4">Media</div>
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Newsroom</h1>
              <p className="text-lg text-white/60 max-w-xl">
                The latest news, insights, and press releases from {COMPANY.shortName}.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="latest" className="py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Latest</div>
            <h2 className="text-3xl font-bold text-white">Recent News</h2>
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
                  <div className="text-white/40 text-xs mb-3">{NEWS_ITEMS[0].date}</div>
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
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-cyan-400/70 text-xs font-medium">{item.category}</span>
                        <span className="text-white/30 text-xs">{item.date}</span>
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                    <div className="text-white/40 text-xs mb-2">{item.date}</div>
                    <h4 className="text-base font-semibold text-white mb-2 line-clamp-2">{item.title}</h4>
                    <p className="text-sm text-white/50 line-clamp-2">{item.excerpt}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="media" className="py-24 bg-[#060e1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Media Relations</div>
              <h2 className="text-3xl font-bold text-white mb-6">Press Contact</h2>
              <p className="text-white/60 leading-relaxed mb-6">
                For media inquiries, interview requests, and press materials, please contact our communications team.
              </p>
              <div className="flex items-center gap-3 mb-4">
                <Mail className="w-5 h-5 text-cyan-400/70" />
                <a href={`mailto:${COMPANY.email}`} className="text-white/70 hover:text-white transition-colors">
                  {COMPANY.email}
                </a>
              </div>
              <Link href="/contact">
                <span className="inline-flex items-center gap-2 mt-4 text-cyan-400 font-medium text-sm cursor-pointer hover:text-cyan-300" data-testid="link-media-contact">
                  Contact Form
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="text-cyan-400 text-sm font-medium tracking-[0.15em] uppercase mb-3">Resources</div>
              <h2 className="text-3xl font-bold text-white mb-6">Press Materials</h2>
              <p className="text-white/60 leading-relaxed mb-6">
                Access our brand guidelines, high-resolution images, executive bios, and fact sheets for editorial use.
              </p>
              <div className="space-y-3">
                {["Brand Guidelines", "Executive Biographies", "Company Fact Sheet", "Image Library"].map((item) => (
                  <div key={item} className="flex items-center justify-between bg-[#0f1d33] border border-white/5 rounded-md p-4 hover:border-cyan-400/20 transition-all">
                    <span className="text-white text-sm font-medium">{item}</span>
                    <ArrowRight className="w-4 h-4 text-white/30" />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
