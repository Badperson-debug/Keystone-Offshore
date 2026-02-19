import { Link } from "wouter";
import { COMPANY, NAV_ITEMS } from "@/lib/constants";
import { Phone, Mail, MapPin, Youtube, ArrowRight, Globe, Anchor } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#060e1a] text-white/70">
      <div className="bg-gradient-to-r from-cyan-500/10 to-blue-600/10 border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <Globe className="w-6 h-6 text-cyan-400 mx-auto mb-3" />
              <h4 className="text-white font-semibold text-sm mb-1">Global Operations</h4>
              <p className="text-xs leading-relaxed">Operating across 12 countries with regional offices in Houston, Singapore, and Rio de Janeiro.</p>
            </div>
            <div>
              <Anchor className="w-6 h-6 text-cyan-400 mx-auto mb-3" />
              <h4 className="text-white font-semibold text-sm mb-1">Industry Leader</h4>
              <p className="text-xs leading-relaxed">Over 25 years of deepwater experience delivering world-class floating production and offshore wind solutions.</p>
            </div>
            <div>
              <Mail className="w-6 h-6 text-cyan-400 mx-auto mb-3" />
              <h4 className="text-white font-semibold text-sm mb-1">Stay Connected</h4>
              <p className="text-xs leading-relaxed">Subscribe to our newsletter for the latest updates on projects, innovations, and career opportunities.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          <div className="lg:col-span-2">
            <div className="mb-5">
              <div className="flex items-center gap-3">
                <svg viewBox="0 0 40 40" className="h-10 w-10 flex-shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 6L34 20L20 34L6 20L20 6Z" stroke="white" strokeWidth="2" fill="none" />
                  <path d="M20 13L27 20L20 27L13 20L20 13Z" stroke="white" strokeWidth="1.5" fill="none" />
                  <circle cx="20" cy="20" r="2.5" fill="white" />
                </svg>
                <span className="text-white font-bold text-xl tracking-wide" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>KEYSTONE OFFSHORE INC</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4 max-w-sm">
              The world's deepwater ocean-infrastructure leader. Delivering sustainable offshore solutions that power the global energy transition.
            </p>
            <p className="text-xs leading-relaxed mb-6 max-w-sm">
              Keystone Offshore Inc is committed to pioneering innovative marine technologies while maintaining the highest standards of safety, environmental stewardship, and corporate responsibility across all global operations.
            </p>
            <div className="space-y-2.5 text-sm mb-6">
              <a href={`tel:${COMPANY.phoneRaw}`} className="flex items-center gap-2 hover:text-white transition-colors" data-testid="link-phone-footer">
                <Phone className="w-4 h-4 text-cyan-400/70" />
                {COMPANY.phone}
              </a>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 hover:text-white transition-colors" data-testid="link-email-footer">
                <Mail className="w-4 h-4 text-cyan-400/70" />
                {COMPANY.email}
              </a>
              <a href={`mailto:${COMPANY.ceoEmail}`} className="flex items-center gap-2 hover:text-white transition-colors" data-testid="link-ceo-email-footer">
                <Mail className="w-4 h-4 text-cyan-400/70" />
                {COMPANY.ceoEmail}
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400/70 flex-shrink-0" />
                {COMPANY.fullAddress}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-md bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors" data-testid="link-youtube-footer">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Company</h4>
            <ul className="space-y-2.5">
              <li><Link href="/who-we-are"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-who-we-are">Who We Are</span></Link></li>
              <li><Link href="/who-we-are#heritage"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-heritage">Our Heritage</span></Link></li>
              <li><Link href="/who-we-are#leadership"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-leadership">Leadership</span></Link></li>
              <li><Link href="/who-we-are#governance"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-governance">Governance</span></Link></li>
              <li><Link href="/careers"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-careers">Careers</span></Link></li>
              <li><Link href="/contact"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-contact">Contact</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Services</h4>
            <ul className="space-y-2.5">
              <li><Link href="/what-we-do#fpso"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-fpso">FPSO & Operations</span></Link></li>
              <li><Link href="/what-we-do#wind"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-wind">Floating Offshore Wind</span></Link></li>
              <li><Link href="/what-we-do#digital"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-digital">Digital Services</span></Link></li>
              <li><Link href="/what-we-do#marine"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-marine">Marine Technologies</span></Link></li>
              <li><Link href="/what-we-do#fluid"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-fluid">Fluid Transfer</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Sustainability</h4>
            <ul className="space-y-2.5">
              <li><Link href="/sustainability#environmental"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-environmental">Environment</span></Link></li>
              <li><Link href="/sustainability#safety"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-safety">Health & Safety</span></Link></li>
              <li><Link href="/sustainability#inclusion"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-inclusion">Inclusion & Diversity</span></Link></li>
              <li><Link href="/sustainability#social"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-social">Social Impact</span></Link></li>
              <li><Link href="/sustainability#ethics"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-ethics">Ethics & Compliance</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Investors</h4>
            <ul className="space-y-2.5">
              <li><Link href="/investors#shares"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-shares">Share Information</span></Link></li>
              <li><Link href="/investors#press"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-press">Press Releases</span></Link></li>
              <li><Link href="/investors#results"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-results">Results</span></Link></li>
              <li><Link href="/investors#calendar"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-calendar">Financial Calendar</span></Link></li>
              <li><Link href="/investors#contact"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-ir-contact">IR Contact</span></Link></li>
              <li><Link href="/newsroom"><span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid="footer-newsroom">Newsroom</span></Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="text-white font-semibold text-sm mb-3">Regional Offices</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <span>Houston, TX, USA</span>
                <span>Singapore</span>
                <span>Rio de Janeiro, Brazil</span>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-3">Certifications</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <span>ISO 9001:2015 Certified</span>
                <span>ISO 14001:2015 Certified</span>
                <span>ISO 45001:2018 Certified</span>
                <span>API Spec Q1 Certified</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs">
            &copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs">
            <Link href="/sustainability#ethics">
              <span className="hover:text-white transition-colors cursor-pointer" data-testid="footer-privacy">Privacy Policy</span>
            </Link>
            <Link href="/sustainability#ethics">
              <span className="hover:text-white transition-colors cursor-pointer" data-testid="footer-terms">Terms of Use</span>
            </Link>
            <Link href="/sustainability#ethics">
              <span className="hover:text-white transition-colors cursor-pointer" data-testid="footer-cookies">Cookie Policy</span>
            </Link>
            <Link href="/sustainability#ethics">
              <span className="hover:text-white transition-colors cursor-pointer" data-testid="footer-sitemap">Sitemap</span>
            </Link>
            <Link href="/sustainability#ethics">
              <span className="hover:text-white transition-colors cursor-pointer" data-testid="footer-disclaimer">Disclaimer</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
