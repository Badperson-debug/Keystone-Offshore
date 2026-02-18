import { Link } from "wouter";
import { COMPANY, NAV_ITEMS } from "@/lib/constants";
import { Phone, Mail, MapPin, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#060e1a] text-white/70">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-md bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">K</span>
              </div>
              <div>
                <div className="text-white font-semibold text-base leading-tight">
                  Keystone Offshore
                </div>
                <div className="text-cyan-400/80 text-[10px] uppercase tracking-[0.2em]">
                  Inc
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6 max-w-sm">
              The world's deepwater ocean-infrastructure leader. Delivering sustainable offshore solutions that power the global energy transition.
            </p>
            <div className="space-y-2.5 text-sm">
              <a href={`tel:${COMPANY.phoneRaw}`} className="flex items-center gap-2 hover:text-white transition-colors" data-testid="link-phone-footer">
                <Phone className="w-4 h-4 text-cyan-400/70" />
                {COMPANY.phone}
              </a>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 hover:text-white transition-colors" data-testid="link-email-footer">
                <Mail className="w-4 h-4 text-cyan-400/70" />
                {COMPANY.email}
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400/70 flex-shrink-0" />
                {COMPANY.fullAddress}
              </div>
            </div>
          </div>

          {NAV_ITEMS.filter(item => item.children).slice(0, 3).map((section) => (
            <div key={section.label}>
              <h4 className="text-white font-semibold text-sm mb-4">{section.label}</h4>
              <ul className="space-y-2.5">
                {section.children!.map((child) => (
                  <li key={child.label}>
                    <Link href={child.href}>
                      <span className="text-sm hover:text-white transition-colors cursor-pointer" data-testid={`footer-${child.label.toLowerCase().replace(/\s/g, "-")}`}>
                        {child.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs">
            &copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-xs">
            <Link href="/sustainability#ethics">
              <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            </Link>
            <Link href="/sustainability#ethics">
              <span className="hover:text-white transition-colors cursor-pointer">Terms of Use</span>
            </Link>
            <Link href="/sustainability#ethics">
              <span className="hover:text-white transition-colors cursor-pointer">Cookie Policy</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
