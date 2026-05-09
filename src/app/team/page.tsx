import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE, TEAM } from "@/lib/constants";
import {
  Phone,
  MessageCircle,
  Award,
  ShieldCheck,
  ClipboardCheck,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Team — Doctor-Led Diagnostics",
  description:
    "Meet the pathologists behind Clinical Pathology Lab. Dr. Anil Agarwal (Founder) and Dr. Arpit Agarwal lead a team delivering accurate diagnostics in Agra since 1985.",
};

export default function TeamPage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-accent-light font-medium text-sm uppercase tracking-widest mb-3">
            Doctor-Led Diagnostics
          </p>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Our Team</h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Every report at {SITE.shortName} is reviewed by a qualified
            pathologist — not just processed by machines.
          </p>
        </div>
      </section>

      {/* Doctor Profiles */}
      <section className="py-16 md:py-20 bg-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
              Our Pathologists
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              The doctors who personally review your diagnostic reports and
              ensure clinical accuracy.
            </p>
          </div>

          <div className="space-y-12">
            {TEAM.map((doctor, index) => (
              <div
                key={doctor.name}
                className="bg-surface rounded-2xl overflow-hidden border border-border"
              >
                <div
                  className={`grid md:grid-cols-5 gap-0 ${
                    index % 2 === 1 ? "md:direction-rtl" : ""
                  }`}
                >
                  {/* Doctor Photo */}
                  <div
                    className={`md:col-span-2 ${
                      index % 2 === 1 ? "md:order-2" : ""
                    }`}
                  >
                    <div className="aspect-square md:aspect-auto md:h-full min-h-[300px] relative overflow-hidden">
                      <Image
                        src={
                          index === 0
                            ? "/images/doctor-consultation.jpg"
                            : "/images/microscope-closeup.jpg"
                        }
                        alt={doctor.name}
                        width={1400}
                        height={index === 0 ? 2100 : 2489}
                        className="object-cover rounded-xl w-full h-full"
                      />
                    </div>
                  </div>

                  {/* Details */}
                  <div
                    className={`md:col-span-3 p-6 md:p-10 flex flex-col justify-center ${
                      index % 2 === 1 ? "md:order-1" : ""
                    }`}
                  >
                    <div>
                      <p className="text-accent font-medium text-sm uppercase tracking-wider mb-1">
                        {doctor.role}
                      </p>
                      <h3 className="text-2xl md:text-3xl font-bold text-dark mb-2">
                        {doctor.name}
                      </h3>

                      <div className="flex flex-wrap items-center gap-3 mb-5">
                        <span className="inline-flex items-center gap-1.5 text-sm text-primary bg-warm-bg px-3 py-1 rounded-full border border-border">
                          <Award className="w-3.5 h-3.5 text-primary" />
                          {doctor.qualifications}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-sm text-primary bg-warm-bg px-3 py-1 rounded-full border border-border">
                          <ClipboardCheck className="w-3.5 h-3.5 text-secondary" />
                          {doctor.experience}
                        </span>
                      </div>

                      <p className="text-muted leading-relaxed mb-6">
                        {doctor.description}
                      </p>

                      {/* Specializations */}
                      <div>
                        <p className="text-xs font-semibold text-dark uppercase tracking-wider mb-2">
                          Specializations
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {doctor.specializations.map((spec) => (
                            <span
                              key={spec}
                              className="bg-warm-bg text-primary text-xs font-medium px-3 py-1.5 rounded-full border border-border"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Commitment */}
      <section className="py-16 md:py-20 bg-warm-bg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShieldCheck className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
              Our Quality Commitment
            </h2>
            <p className="text-muted leading-relaxed mb-6">
              At {SITE.shortName}, every single report is reviewed by our senior
              pathologists before it reaches you. Abnormal or critical findings
              are never released without a pathologist&apos;s verification and,
              when necessary, a direct call to your referring physician.
            </p>
            <div className="grid sm:grid-cols-3 gap-6 mt-10">
              <div className="bg-surface rounded-xl p-5 shadow-sm border border-border">
                <p className="text-3xl font-bold text-primary mb-1">100%</p>
                <p className="text-muted text-sm">
                  Reports reviewed by pathologists
                </p>
              </div>
              <div className="bg-surface rounded-xl p-5 shadow-sm border border-border">
                <p className="text-3xl font-bold text-primary mb-1">
                  Proactive
                </p>
                <p className="text-muted text-sm">
                  Critical value alerts to physicians
                </p>
              </div>
              <div className="bg-surface rounded-xl p-5 shadow-sm border border-border">
                <p className="text-3xl font-bold text-primary mb-1">Daily</p>
                <p className="text-muted text-sm">
                  Internal quality control checks
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Team */}
      <section className="py-16 md:py-20 bg-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Support Team Photo */}
            <div className="aspect-video rounded-2xl overflow-hidden border border-border">
              <Image
                src="/images/hero-lab.jpg"
                alt="CPL Support Team — Laboratory professionals at work"
                width={1400}
                height={933}
                className="object-cover rounded-xl w-full h-full"
              />
            </div>

            {/* Description */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
                The Team Behind the Scenes
              </h2>
              <p className="text-muted leading-relaxed mb-4">
                Our pathologists are supported by a dedicated team of trained
                laboratory technicians, experienced phlebotomists, and patient
                care coordinators who ensure a smooth experience from sample
                collection to report delivery.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-muted">
                  <ShieldCheck className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <span>
                    Trained phlebotomists for painless and hygienic sample
                    collection — at our centres and at your home
                  </span>
                </li>
                <li className="flex items-start gap-3 text-muted">
                  <ShieldCheck className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <span>
                    Experienced laboratory technicians operating and maintaining
                    all diagnostic equipment
                  </span>
                </li>
                <li className="flex items-start gap-3 text-muted">
                  <ShieldCheck className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <span>
                    Patient care coordinators to assist with bookings, report
                    collection, and queries
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA — Consult Our Experts */}
      <section className="py-16 md:py-20 bg-warm-bg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
            Consult Our Experts
          </h2>
          <p className="text-muted mb-8 max-w-xl mx-auto">
            Have questions about your reports or need guidance on which tests to
            take? Speak directly with our pathologists.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 bg-accent text-white px-8 py-3.5 rounded-lg font-medium hover:bg-accent/90 transition-colors w-full sm:w-auto justify-center"
            >
              <Phone className="w-4 h-4" />
              Call {SITE.phone}
            </a>
            <a
              href={`https://wa.me/${SITE.whatsapp}?text=Hi%2C%20I%20would%20like%20to%20consult%20a%20pathologist.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-3.5 rounded-lg font-medium hover:bg-[#1DA851] transition-colors w-full sm:w-auto justify-center"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>
          <div className="mt-8">
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-primary font-medium text-sm hover:underline"
            >
              Read Our Story
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
