import type { Metadata } from "next";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
} from "lucide-react";
import { SITE } from "@/lib/constants";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — Reach Clinical Pathology Lab",
  description:
    "Get in touch with Clinical Pathology Lab, Agra. Call, WhatsApp, or visit us. Book tests, resolve report queries, or inquire about corporate health programs.",
};

export default function ContactPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Contact Us
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            We&apos;re here to help — reach out for test bookings, report
            queries, or any questions
          </p>
        </div>
      </section>

      {/* Two-column: Form + Info */}
      <section className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left — Contact Form */}
          <div>
            <h2 className="text-2xl font-bold text-primary mb-6">
              Send Us a Message
            </h2>
            <ContactForm />
          </div>

          {/* Right — Contact Information */}
          <div>
            <h2 className="text-2xl font-bold text-primary mb-6">
              Get in Touch
            </h2>
            <div className="space-y-6">
              {/* Phone */}
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-warm-bg rounded-lg flex items-center justify-center shrink-0">
                  <Phone size={22} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-dark mb-1">Phone</h3>
                  <a
                    href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                    className="text-primary hover:underline block"
                  >
                    {SITE.phone}
                  </a>
                  <a
                    href={`tel:${SITE.phoneAlt.replace(/\s/g, "")}`}
                    className="text-primary hover:underline block"
                  >
                    {SITE.phoneAlt}
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#25D366]/10 rounded-lg flex items-center justify-center shrink-0">
                  <MessageCircle size={22} className="text-[#25D366]" />
                </div>
                <div>
                  <h3 className="font-semibold text-dark mb-1">WhatsApp</h3>
                  <a
                    href={`https://wa.me/${SITE.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#25D366] hover:underline"
                  >
                    Message us on WhatsApp
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-warm-bg rounded-lg flex items-center justify-center shrink-0">
                  <Mail size={22} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-dark mb-1">Email</h3>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-secondary hover:underline"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-warm-bg rounded-lg flex items-center justify-center shrink-0">
                  <MapPin size={22} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-dark mb-1">Address</h3>
                  <p className="text-muted">{SITE.address}</p>
                  <a
                    href={SITE.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary text-sm hover:underline mt-1 inline-block"
                  >
                    View on Google Maps
                  </a>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-warm-bg rounded-lg flex items-center justify-center shrink-0">
                  <Clock size={22} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-dark mb-1">
                    Operating Hours
                  </h3>
                  <div className="text-muted text-sm space-y-1">
                    <p>Monday - Saturday: 7:00 AM - 8:00 PM</p>
                    <p>Sunday: 7:00 AM - 2:00 PM</p>
                    <p className="text-xs mt-2 text-muted/70">
                      Collection centre timings may vary
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="w-full h-72 md:h-96 bg-warm-bg rounded-xl flex items-center justify-center border border-border">
          <div className="text-center text-muted">
            <MapPin size={48} className="mx-auto mb-3 text-primary" />
            <p className="text-lg font-medium">Google Maps — CPL Main Lab</p>
            <p className="text-sm mt-1">Interactive map coming soon</p>
          </div>
        </div>
      </section>
    </div>
  );
}
