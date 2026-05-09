import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  Home,
  FlaskConical,
  Stethoscope,
  MessageCircle,
} from "lucide-react";
import { CENTRES, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Our Centres — 8+ Locations Across Agra & Western UP",
  description:
    "Find a Clinical Pathology Lab centre near you. 6+ locations across Agra and Western UP including collection centres and a full-service laboratory. Home sample collection available.",
};

export default function CentresPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-primary text-white py-16 md:py-20 overflow-hidden">
        <Image
          src="/images/hero-lab.jpg"
          alt=""
          fill
          className="object-cover opacity-15"
          priority
        />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Our Centres
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            8+ locations across Agra &amp; Western UP — bringing trusted
            diagnostics closer to you
          </p>
        </div>
      </section>

      {/* Google Maps Embed */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="w-full h-72 md:h-96 rounded-xl overflow-hidden border border-border shadow-sm">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3549.5!2d78.007672!3d27.209546!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39747753d2f11fd1%3A0x7c81fcd2e0e7c61c!2sClinical%20Pathology%20Lab!5e0!3m2!1sen!2sin!4v1"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Clinical Pathology Lab - Main Branch Location"
          />
        </div>
      </section>

      {/* Centre Cards */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <h2 className="text-2xl md:text-3xl font-bold text-primary mb-8 text-center">
          Find a Centre Near You
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CENTRES.map((centre) => (
            <div
              key={centre.name}
              className="bg-surface border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              {/* Type Badge */}
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${
                    centre.type === "Full Lab"
                      ? "bg-accent/10 text-accent"
                      : "bg-secondary/10 text-secondary"
                  }`}
                >
                  {centre.type === "Full Lab" ? (
                    <FlaskConical size={14} />
                  ) : (
                    <Stethoscope size={14} />
                  )}
                  {centre.type}
                </span>
              </div>

              {/* Name */}
              <h3 className="text-lg font-bold text-dark mb-2">
                {centre.name}
              </h3>

              {/* Address */}
              <div className="flex gap-2 text-sm text-muted mb-3">
                <MapPin size={16} className="shrink-0 mt-0.5 text-primary" />
                <span>{centre.address}</span>
              </div>

              {/* Hours */}
              <div className="flex gap-2 text-sm text-muted mb-3">
                <Clock size={16} className="shrink-0 mt-0.5 text-secondary" />
                <span>{centre.hours}</span>
              </div>

              {/* Phone */}
              <div className="flex gap-2 text-sm mb-4">
                <Phone size={16} className="shrink-0 mt-0.5 text-primary" />
                <a
                  href={`tel:${centre.phone.replace(/\s/g, "")}`}
                  className="text-primary font-medium hover:underline"
                >
                  {centre.phone}
                </a>
              </div>

              {/* Get Directions */}
              <div className="mt-auto">
                <a
                  href={centre.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent/80 transition-colors"
                >
                  <Navigation size={16} />
                  Get Directions on Google Maps
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Home Sample Collection */}
      <section className="bg-warm-bg py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative w-full md:w-80 h-56 md:h-64 rounded-xl overflow-hidden shrink-0 shadow-md">
                <Image
                  src="/images/home-collection.jpg"
                  alt="CPL phlebotomist performing home sample collection"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
                  Home Sample Collection
                </h2>
                <p className="text-muted text-lg leading-relaxed">
                  Can&apos;t visit our centre? No problem. Our trained phlebotomists
                  will come to your doorstep and collect samples in a safe,
                  hygienic manner. Available across Agra city and select areas of
                  Western UP.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 mt-8 text-left">
              <div className="bg-surface rounded-lg p-5 shadow-sm border border-border">
                <h3 className="font-semibold text-dark mb-2">Areas Served</h3>
                <p className="text-sm text-muted">
                  All major localities in Agra — New Agra, Tajganj, Kamla Nagar,
                  Sikandra, Dayal Bagh, Shahganj, Trans-Yamuna &amp; more.
                </p>
              </div>
              <div className="bg-surface rounded-lg p-5 shadow-sm border border-border">
                <h3 className="font-semibold text-dark mb-2">How It Works</h3>
                <p className="text-sm text-muted">
                  Call or WhatsApp us with your test details. We&apos;ll
                  schedule a convenient time slot and our phlebotomist will visit
                  your home.
                </p>
              </div>
              <div className="bg-surface rounded-lg p-5 shadow-sm border border-border">
                <h3 className="font-semibold text-dark mb-2">Free Service</h3>
                <p className="text-sm text-muted">
                  Home collection is complimentary for most tests. Reports
                  delivered via WhatsApp or available for pickup at any centre.
                </p>
              </div>
            </div>

            <div className="text-center">
              <a
                href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
                  "Hi, I would like to book a home sample collection."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1da851] text-white font-semibold px-8 py-3 rounded-full text-lg transition-colors shadow-md"
              >
                <MessageCircle size={22} />
                Book Home Collection
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Not sure which centre is closest?
          </h2>
          <p className="text-white/80 mb-6 text-lg">
            Call us and we&apos;ll guide you to the nearest CPL location.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center gap-2 bg-white text-primary font-semibold px-8 py-3 rounded-full text-lg hover:bg-warm-bg transition-colors"
            >
              <Phone size={20} />
              {SITE.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-semibold px-8 py-3 rounded-full text-lg hover:bg-white/10 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
