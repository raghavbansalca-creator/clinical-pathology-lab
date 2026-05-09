import type { Metadata } from "next";
import {
  Phone,
  MessageCircle,
  Star,
  Check,
  Building2,
  Sparkles,
} from "lucide-react";
import { PACKAGES, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Health Packages — Preventive Health Check-ups Starting Rs 999",
  description:
    "Affordable preventive health check-up packages at Clinical Pathology Lab, Agra. Essential, Comprehensive, Premium, Senior Care & Women's Wellness packages starting from Rs 999.",
};

function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

const COLOR_THEMES: Record<
  string,
  { border: string; badge: string; bg: string; price: string; button: string; buttonHover: string }
> = {
  secondary: {
    border: "border-secondary",
    badge: "bg-secondary/10 text-secondary",
    bg: "bg-secondary/5",
    price: "text-secondary",
    button: "bg-secondary",
    buttonHover: "hover:bg-secondary/90",
  },
  primary: {
    border: "border-primary",
    badge: "bg-primary/10 text-primary",
    bg: "bg-primary/5",
    price: "text-primary",
    button: "bg-primary",
    buttonHover: "hover:bg-primary/90",
  },
  accent: {
    border: "border-accent",
    badge: "bg-accent/10 text-accent",
    bg: "bg-accent/5",
    price: "text-accent",
    button: "bg-accent",
    buttonHover: "hover:bg-accent/90",
  },
};

export default function PackagesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Health Packages
          </h1>
          <p className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto">
            Preventive health check-ups designed for every age and need.
            Catch problems early with comprehensive, affordable screening.
          </p>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-12 md:py-20 bg-light">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
              Choose Your Health Package
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              All packages include pathologist-reviewed reports and free home
              sample collection across Agra.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PACKAGES.map((pkg) => {
              const theme = COLOR_THEMES[pkg.color] || COLOR_THEMES.primary;
              const isPopular = "popular" in pkg && pkg.popular;

              return (
                <div
                  key={pkg.name}
                  className={`relative rounded-xl bg-surface shadow-sm hover:shadow-md transition-shadow border-2 ${
                    isPopular ? "border-accent ring-2 ring-accent/20" : theme.border
                  } flex flex-col`}
                >
                  {isPopular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1 bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                        <Star className="w-3 h-3 fill-current" />
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className={`p-5 md:p-6 rounded-t-xl ${theme.bg}`}>
                    <h3 className="text-lg font-bold text-dark">{pkg.name}</h3>
                    <div className="mt-2">
                      <span className="text-xs text-muted uppercase tracking-wider">
                        Starting from
                      </span>
                      <div className={`text-3xl font-bold ${theme.price} mt-0.5`}>
                        &#8377;{pkg.price}
                      </div>
                    </div>
                    <p className="text-sm text-muted mt-2">
                      <span className="font-medium text-dark/70">Recommended for:</span>{" "}
                      {pkg.recommended}
                    </p>
                  </div>

                  <div className="flex-1 p-5 md:p-6 pt-4 flex flex-col">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">
                      Included Tests
                    </h4>
                    <ul className="space-y-2 flex-1 mb-5">
                      {pkg.tests.map((test) => (
                        <li
                          key={test}
                          className="flex items-start gap-2 text-sm text-dark/80"
                        >
                          <Check className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                          {test}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-col gap-2">
                      <a
                        href={whatsappLink(
                          `Hi, I'd like to book the ${pkg.name} (Rs ${pkg.price}). Please share the details.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center gap-2 ${theme.button} ${theme.buttonHover} text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors w-full`}
                      >
                        <MessageCircle className="w-4 h-4" />
                        WhatsApp to Book
                      </a>
                      <a
                        href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                        className="inline-flex items-center justify-center gap-2 border border-border hover:border-primary/30 text-dark/70 hover:text-dark text-sm font-medium px-4 py-2.5 rounded-lg transition-colors w-full"
                      >
                        <Phone className="w-4 h-4" />
                        Call to Book
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-center text-sm text-muted mt-8 flex items-center justify-center gap-1.5">
            <Sparkles className="w-4 h-4 text-accent" />
            Custom packages available. Contact us for personalized health
            screening plans.
          </p>
        </div>
      </section>

      {/* Corporate Wellness */}
      <section className="py-12 md:py-16 bg-warm-bg">
        <div className="max-w-4xl mx-auto px-4">
          <div className="rounded-xl bg-surface border border-border p-8 md:p-12 text-center">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
              <Building2 className="w-7 h-7 text-primary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
              Corporate Wellness Programs
            </h2>
            <p className="text-muted max-w-xl mx-auto mb-6">
              Invest in your team's health with tailored corporate health
              screening packages. We handle end-to-end coordination — from
              scheduling to report delivery — with special corporate pricing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={whatsappLink(
                  "Hi, I'd like to request a quote for a corporate health screening program. Please share the details."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white font-medium px-6 py-3 rounded-lg transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Request Corporate Quote
              </a>
              <a
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center justify-center gap-2 border border-border text-primary hover:bg-primary/5 font-medium px-6 py-3 rounded-lg transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
