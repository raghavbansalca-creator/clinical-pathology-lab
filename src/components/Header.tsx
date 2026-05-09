"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";

function LogoIcon({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 160" className={className}>
      <rect x="0" y="0" width="130" height="160" rx="14" ry="14" fill="none" stroke="#1E3A5F" strokeWidth="2.5"/>
      <g transform="translate(52, 28)">
        <circle cx="0" cy="0" r="13" fill="none" stroke="#1E3A5F" strokeWidth="2.5"/>
        <rect x="-4" y="13" width="8" height="6" rx="1" fill="#1E3A5F"/>
        <rect x="-9" y="21" width="18" height="44" rx="3" fill="#1E3A5F"/>
        <rect x="-22" y="54" width="44" height="4" rx="2" fill="#1E3A5F"/>
        <polygon points="-26,70 26,70 18,90 -18,90" fill="#1E3A5F"/>
        <rect x="-24" y="90" width="48" height="4" rx="2" fill="#1E3A5F"/>
        <g transform="translate(20, 28)">
          <rect x="-3.5" y="0" width="7" height="15" rx="2" fill="#C62828"/>
          <path d="M-3.5,15 L-3.5,12 L-14,30 C-15.5,35 -12,39 -5,39 L5,39 C12,39 15.5,35 14,30 L3.5,12 L3.5,15" fill="#C62828"/>
          <ellipse cx="0" cy="31" rx="5" ry="3.5" fill="#E53935" opacity="0.35"/>
        </g>
      </g>
    </svg>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <>
      {/* Top bar */}
      <div className="bg-primary text-white text-sm hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="flex items-center gap-1 hover:text-accent-light transition-colors">
              <Phone size={14} />
              {SITE.phone}
            </a>
            <span className="text-white/40">|</span>
            <span className="text-white/70">{SITE.address.split(",").slice(0, 3).join(",")}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="bg-white/10 text-white/90 px-3 py-0.5 rounded-full text-xs font-medium">
              Est. {SITE.founded} &bull; {SITE.yearsOfService}+ Years of Trust
            </span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="bg-white sticky top-0 z-50 shadow-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <LogoIcon className="w-8 h-10 md:w-10 md:h-12" />
              <div className="hidden sm:block">
                <div className="font-bold text-accent text-lg leading-tight tracking-wide" style={{ fontFamily: "Raleway, sans-serif" }}>
                  CLINICAL<span className="text-[8px] align-super ml-0.5">TM</span>
                </div>
                <div className="font-medium text-secondary text-sm leading-tight tracking-wide" style={{ fontFamily: "Raleway, sans-serif" }}>
                  PATHOLOGY LAB
                </div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => link.children && setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className="px-3 py-2 text-sm font-medium text-dark hover:text-primary transition-colors flex items-center gap-1"
                  >
                    {link.label}
                    {link.children && <ChevronDown size={14} />}
                  </Link>
                  {link.children && openDropdown === link.label && (
                    <div className="absolute top-full left-0 bg-white shadow-lg rounded-lg py-2 min-w-[180px] border border-border">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-dark hover:bg-warm-bg hover:text-primary transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* CTA + Mobile toggle */}
            <div className="flex items-center gap-3">
              <a
                href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi, I'd like to inquire about your diagnostic services.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ea952] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Us
              </a>
              <a
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                className="hidden md:inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                <Phone size={16} />
                Call Now
              </a>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 text-dark hover:text-primary transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-border shadow-lg">
            <nav className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 text-base font-medium text-dark hover:bg-warm-bg hover:text-primary rounded-lg transition-colors"
                  >
                    {link.label}
                  </Link>
                  {link.children?.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setMobileOpen(false)}
                      className="block pl-8 pr-4 py-2 text-sm text-muted hover:text-primary transition-colors"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ))}
              <div className="pt-4 flex flex-col gap-2">
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="flex items-center justify-center gap-2 bg-accent text-white px-4 py-3 rounded-lg font-medium"
                >
                  <Phone size={18} />
                  Call: {SITE.phone}
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
