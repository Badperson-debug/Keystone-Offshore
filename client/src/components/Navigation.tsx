import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { NAV_ITEMS, COMPANY } from "@/lib/constants";
import { Menu, X, ChevronDown, Search, Phone, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [location] = useLocation();
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const handleMouseEnter = (label: string) => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    dropdownTimeout.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  return (
    <>
      <div className="hidden lg:block bg-[#0a1628] text-white/70 text-xs">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-8">
          <div className="flex items-center gap-6">
            <a href={`tel:${COMPANY.phoneRaw}`} className="flex items-center gap-1.5 hover:text-white transition-colors" data-testid="link-phone-topbar">
              <Phone className="w-3 h-3" />
              {COMPANY.phone}
            </a>
            <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-1.5 hover:text-white transition-colors" data-testid="link-email-topbar">
              <Mail className="w-3 h-3" />
              {COMPANY.email}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span>{COMPANY.address}</span>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#0a1628]/95 backdrop-blur-md shadow-lg"
            : "bg-[#0a1628]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link href="/" data-testid="link-logo">
              <div className="flex items-center gap-3 cursor-pointer">
                <div className="w-10 h-10 rounded-md bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
                  <span className="text-white font-bold text-lg font-sans">K</span>
                </div>
                <div className="hidden sm:block">
                  <div className="text-white font-semibold text-base leading-tight tracking-tight">
                    Keystone Offshore
                  </div>
                  <div className="text-cyan-400/80 text-[10px] uppercase tracking-[0.2em] leading-tight">
                    Inc
                  </div>
                </div>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1" data-testid="nav-desktop">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link href={item.href}>
                    <span
                      className={`flex items-center gap-1 px-4 py-2 text-sm font-medium cursor-pointer transition-colors ${
                        location === item.href
                          ? "text-cyan-400"
                          : "text-white/80 hover:text-white"
                      }`}
                      data-testid={`nav-${item.label.toLowerCase().replace(/\s/g, "-")}`}
                    >
                      {item.label}
                      {item.children && (
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${
                            activeDropdown === item.label ? "rotate-180" : ""
                          }`}
                        />
                      )}
                    </span>
                  </Link>

                  <AnimatePresence>
                    {item.children && activeDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-0 w-64 bg-[#0f1d33] border border-white/10 rounded-md shadow-xl overflow-hidden"
                        onMouseEnter={() => item.children && handleMouseEnter(item.label)}
                        onMouseLeave={handleMouseLeave}
                      >
                        <div className="py-2">
                          {item.children.map((child) => (
                            <Link key={child.label} href={child.href}>
                              <span
                                className="block px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 cursor-pointer transition-colors"
                                data-testid={`nav-sub-${child.label.toLowerCase().replace(/\s/g, "-")}`}
                              >
                                {child.label}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Link href="/contact">
                <span className="hidden lg:inline-flex items-center px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-md hover:from-cyan-400 hover:to-blue-500 transition-all cursor-pointer" data-testid="button-contact-nav">
                  Contact Us
                </span>
              </Link>

              <button
                className="lg:hidden text-white p-2"
                onClick={() => setMobileOpen(!mobileOpen)}
                data-testid="button-mobile-menu"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-[#0f1d33] border-t border-white/10 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-1">
                {NAV_ITEMS.map((item) => (
                  <div key={item.label}>
                    <Link href={item.href}>
                      <span className="block px-3 py-3 text-white/90 font-medium text-sm cursor-pointer">
                        {item.label}
                      </span>
                    </Link>
                    {item.children && (
                      <div className="pl-6 space-y-0.5">
                        {item.children.map((child) => (
                          <Link key={child.label} href={child.href}>
                            <span className="block px-3 py-2 text-white/60 text-sm cursor-pointer hover:text-white/90">
                              {child.label}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="pt-3 border-t border-white/10">
                  <Link href="/contact">
                    <span className="block w-full text-center px-5 py-3 text-sm font-medium text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-md cursor-pointer">
                      Contact Us
                    </span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
