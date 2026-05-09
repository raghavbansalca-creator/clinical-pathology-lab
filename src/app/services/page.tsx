import type { Metadata } from "next";
import Image from "next/image";
import {
  TestTubes,
  Droplets,
  FlaskConical,
  Shield,
  Bug,
  Microscope,
  Thermometer,
  Flower2,
  Phone,
  MessageCircle,
  ChevronDown,
  Award,
} from "lucide-react";
import { SERVICES, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Diagnostic Services — 200+ Tests Across 8 Specialties",
  description:
    "Full-spectrum diagnostic testing at Clinical Pathology Lab, Agra. Hematology, biochemistry, histopathology, microbiology, immunoassays & more. 200+ tests with expert pathologist review.",
};

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  TestTubes,
  Droplets,
  FlaskConical,
  Shield,
  Bug,
  Microscope,
  Thermometer,
  Flower2,
};

function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-primary text-white py-16 md:py-24 overflow-hidden">
        <Image
          src="/images/hero-lab.jpg"
          alt=""
          fill
          className="object-cover opacity-15"
          priority
        />
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Our Diagnostic Services
          </h1>
          <p className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto">
            Full-spectrum diagnostic testing across 8 specialties, backed by{" "}
            {SITE.yearsOfService}+ years of clinical expertise and pathologist-reviewed
            reporting.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 md:py-20 bg-light">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
              Departments & Tests
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              Tap any department to see the full list of tests available. For
              pricing, call or WhatsApp us.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {SERVICES.map((service) => {
              const Icon = ICON_MAP[service.icon];
              const isHistopath = service.slug === "histopathology";

              return (
                <details
                  key={service.slug}
                  className={`group rounded-xl bg-surface shadow-sm hover:shadow-md transition-shadow ${
                    isHistopath
                      ? "border-2 border-accent ring-1 ring-accent/20"
                      : "border border-border"
                  }`}
                >
                  <summary className="flex items-start gap-4 p-5 md:p-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <div
                      className={`shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${
                        isHistopath
                          ? "bg-accent/15 text-accent"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      {Icon && <Icon className="w-6 h-6" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-lg font-semibold text-dark">
                          {service.name}
                        </h3>
                        {isHistopath && (
                          <span className="inline-flex items-center gap-1 text-xs font-medium bg-accent/15 text-accent-light px-2 py-0.5 rounded-full">
                            <Award className="w-3 h-3" />
                            Specialty
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted mt-1">
                        {service.shortDesc}
                      </p>
                    </div>
                    <ChevronDown className="w-5 h-5 text-muted shrink-0 mt-1 transition-transform group-open:rotate-180" />
                  </summary>

                  <div className="px-5 pb-5 md:px-6 md:pb-6 pt-0">
                    <div className="border-t border-border pt-4">
                      {isHistopath && (
                        <div className="relative w-full h-40 rounded-lg overflow-hidden mb-4">
                          <Image
                            src="/images/microscope-closeup.jpg"
                            alt="Histopathology microscopy at CPL"
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}
                      <p className="text-sm text-dark/80 mb-4">
                        {service.description}
                      </p>

                      <h4 className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                        Tests Available
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 mb-5">
                        {service.tests.map((test) => (
                          <li
                            key={test}
                            className="text-sm text-dark/75 flex items-start gap-1.5"
                          >
                            <span className="text-secondary mt-0.5 shrink-0">
                              &#x2713;
                            </span>
                            {test}
                          </li>
                        ))}
                      </ul>

                      <a
                        href={whatsappLink(
                          `Hi, I'd like to know more about your ${service.name} services and pricing.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        WhatsApp for Details
                      </a>
                    </div>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12 md:py-16 bg-warm-bg">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
            Not sure which test you need?
          </h2>
          <p className="text-muted mb-8 max-w-lg mx-auto">
            Our pathologists can help you understand which tests are right for
            your symptoms or health goals. Talk to our experts today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-medium px-6 py-3 rounded-lg transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call {SITE.phone}
            </a>
            <a
              href={whatsappLink(
                "Hi, I need help choosing the right diagnostic test. Can you guide me?"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white font-medium px-6 py-3 rounded-lg transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Our Experts
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
