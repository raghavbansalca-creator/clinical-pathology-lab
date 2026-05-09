import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { SITE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 160" className="w-8 h-10">
                <rect x="0" y="0" width="130" height="160" rx="14" ry="14" fill="none" stroke="#FFFFFF" strokeWidth="2.5"/>
                <g transform="translate(52, 28)">
                  <circle cx="0" cy="0" r="13" fill="none" stroke="#FFFFFF" strokeWidth="2.5"/>
                  <rect x="-4" y="13" width="8" height="6" rx="1" fill="#FFFFFF"/>
                  <rect x="-9" y="21" width="18" height="44" rx="3" fill="#FFFFFF"/>
                  <rect x="-22" y="54" width="44" height="4" rx="2" fill="#FFFFFF"/>
                  <polygon points="-26,70 26,70 18,90 -18,90" fill="#FFFFFF"/>
                  <rect x="-24" y="90" width="48" height="4" rx="2" fill="#FFFFFF"/>
                  <g transform="translate(20, 28)">
                    <rect x="-3.5" y="0" width="7" height="15" rx="2" fill="#FFFFFF"/>
                    <path d="M-3.5,15 L-3.5,12 L-14,30 C-15.5,35 -12,39 -5,39 L5,39 C12,39 15.5,35 14,30 L3.5,12 L3.5,15" fill="#FFFFFF"/>
                  </g>
                </g>
              </svg>
              <div>
                <div className="font-bold text-lg leading-tight tracking-wide">CLINICAL<span className="text-[7px] align-super ml-0.5">TM</span></div>
                <div className="font-medium text-sm leading-tight tracking-wide text-gray-300">PATHOLOGY LAB</div>
                <div className="text-xs text-gray-500">Est. {SITE.founded}</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Agra&apos;s heritage pathology lab. {SITE.yearsOfService}+ years of accurate, affordable,
              and accessible diagnostic services. Every report reviewed by our senior pathologists.
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/clinicalpathologylabagra/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="https://www.instagram.com/clinical_pathology_lab/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              {[
                "Hematology",
                "Clinical Biochemistry",
                "Microbiology",
                "Immunoassays & Hormones",
                "Histopathology",
                "Cytopathology",
                "Allergy Testing",
                "Infectious Disease",
              ].map((service) => (
                <li key={service}>
                  <Link href="/services" className="text-gray-400 hover:text-white transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <Phone size={18} className="text-secondary shrink-0 mt-0.5" />
                <div>
                  <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="text-gray-400 hover:text-white transition-colors block">{SITE.phone}</a>
                  <a href={`tel:${SITE.phoneAlt.replace(/\s/g, "")}`} className="text-gray-400 hover:text-white transition-colors block">{SITE.phoneAlt}</a>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="text-secondary shrink-0 mt-0.5" />
                <a href={`mailto:${SITE.email}`} className="text-gray-400 hover:text-white transition-colors">{SITE.email}</a>
              </li>
              <li className="flex gap-3">
                <MapPin size={18} className="text-secondary shrink-0 mt-0.5" />
                <span className="text-gray-400">{SITE.address}</span>
              </li>
              <li className="flex gap-3">
                <Clock size={18} className="text-secondary shrink-0 mt-0.5" />
                <div className="text-gray-400">
                  <div>Mon-Sat: 7:00 AM - 8:00 PM</div>
                  <div>Sun: 7:00 AM - 2:00 PM</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-sm text-gray-500">
          <div>&copy; {new Date().getFullYear()} Clinical Pathology Lab (A Unit of Altimate Diagnostic Pvt Ltd.). All rights reserved.</div>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
