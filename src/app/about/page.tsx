import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/constants";
import {
  Target,
  Eye,
  CheckCircle,
  Shield,
  Heart,
  IndianRupee,
  FlaskConical,
  MonitorCheck,
  ArrowRight,
  Award,
  Building2,
  Calendar,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — Our 38-Year Journey",
  description:
    "Learn about Clinical Pathology Lab's 38+ year journey of trusted diagnostics in Agra. Founded in 1985 by Dr. Anil Agarwal, now serving patients across 6+ centres.",
};

const TIMELINE = [
  {
    year: "1985",
    title: "The Beginning",
    description:
      "Dr. Anil Agarwal founds Clinical Pathology Lab on Bypass Road, Agra, with a vision to provide accurate and affordable diagnostics to the local community.",
  },
  {
    year: "1990s",
    title: "Growing Trust",
    description:
      "CPL establishes itself as a trusted name among physicians and patients in Agra. Introduction of automated hematology and biochemistry analyzers.",
  },
  {
    year: "2000s",
    title: "Expanding Services",
    description:
      "Addition of immunoassay, microbiology culture, and advanced hormone testing. CPL becomes a full-spectrum diagnostic laboratory.",
  },
  {
    year: "2010s",
    title: "Histopathology Division",
    description:
      "Dr. Arpit Agarwal joins and launches the histopathology and cytopathology division, making CPL a referral centre for tissue diagnosis and cancer diagnostics.",
  },
  {
    year: "2018",
    title: "Multi-Centre Expansion",
    description:
      "CPL opens collection centres across Agra — Fatehabad Road, Bodla, and Jaipur House — bringing accessible diagnostics closer to patients.",
  },
  {
    year: "2022",
    title: "Incorporated as Altimate Diagnostic",
    description:
      "The practice is formally incorporated as Altimate Diagnostic Pvt. Ltd., establishing a corporate structure for the next phase of growth while retaining the CPL brand identity.",
  },
  {
    year: "2024",
    title: "Regional Reach",
    description:
      "Expansion to Khandauli and Mainpuri with collection centres, serving patients across Western UP with the same quality and trust.",
  },
];

const VALUES = [
  {
    icon: Target,
    title: "Accuracy",
    description:
      "Every report undergoes rigorous quality checks. Abnormal results are verified by our senior pathologists before release.",
  },
  {
    icon: Shield,
    title: "Ethics",
    description:
      "We never recommend unnecessary tests. Our physicians guide patients honestly, prioritizing health over revenue.",
  },
  {
    icon: IndianRupee,
    title: "Accessibility",
    description:
      "Quality diagnostics should not be a luxury. We maintain affordable pricing and operate 6+ centres for convenient access.",
  },
  {
    icon: Heart,
    title: "Patient-First",
    description:
      "From free home collection to proactive critical value alerts, every process is designed around patient well-being.",
  },
];

const INFRASTRUCTURE = [
  {
    title: "Automated Hematology Analyzer",
    description: "5-part differential CBC with quality flagging",
    image: "/images/lab-equipment.jpg",
  },
  {
    title: "Fully Automated Biochemistry",
    description: "High-throughput metabolic and organ function testing",
    image: "/images/hero-lab.jpg",
  },
  {
    title: "Chemiluminescence Immunoassay",
    description: "Precision hormone and tumor marker analysis",
    image: "/images/lab-equipment.jpg",
  },
  {
    title: "Histopathology Processing Unit",
    description: "Tissue processing, microtomy, and special staining",
    image: "/images/hero-lab.jpg",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-accent-light font-medium text-sm uppercase tracking-widest mb-3">
            Since {SITE.founded}
          </p>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Our Story</h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            {SITE.yearsOfService} years of trusted diagnostics — from a single
            lab bench to a multi-centre diagnostic network serving Western UP.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-20 bg-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
              Our Journey
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              From a single-room pathology lab in 1985 to Agra&apos;s most
              trusted diagnostic network.
            </p>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 border-l border-border -translate-x-1/2" />

            <div className="space-y-10">
              {TIMELINE.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative flex flex-col md:flex-row items-start gap-4 md:gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white -translate-x-1/2 z-10 shadow-sm" />

                  {/* Content */}
                  <div
                    className={`ml-10 md:ml-0 md:w-1/2 ${
                      index % 2 === 0
                        ? "md:pr-12 md:text-right"
                        : "md:pl-12 md:text-left"
                    }`}
                  >
                    <span className="inline-block bg-primary/10 text-primary font-bold text-sm px-3 py-1 rounded-full mb-2">
                      {item.year}
                    </span>
                    <h3 className="text-lg font-semibold text-dark mb-1">
                      {item.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder's Message */}
      <section className="py-16 md:py-20 bg-warm-bg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-5 gap-8 md:gap-12 items-center">
            {/* Founder Photo */}
            <div className="md:col-span-2">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-border">
                <Image
                  src="/images/doctor-consultation.jpg"
                  alt="Dr. Anil Agarwal — Founder & Chief Pathologist"
                  width={1400}
                  height={2100}
                  className="object-cover rounded-xl w-full h-full"
                />
              </div>
            </div>

            {/* Message */}
            <div className="md:col-span-3">
              <p className="text-accent font-medium text-sm uppercase tracking-widest mb-2">
                Founder&apos;s Message
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">
                Dr. Anil Agarwal
              </h2>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  When I started Clinical Pathology Lab in 1985, my goal was
                  simple — provide Agra with diagnostic reports that physicians
                  could trust completely. A report is not just a piece of paper;
                  it is the foundation on which treatment decisions are made.
                </p>
                <p>
                  Over nearly four decades, I have personally reviewed hundreds
                  of thousands of reports. Every abnormal finding, every critical
                  value — I believe it deserves a pathologist&apos;s eye, not
                  just a machine&apos;s output. That principle has never changed.
                </p>
                <p>
                  Today, with Dr. Arpit leading our histopathology division and
                  our network reaching six centres, CPL serves more families than
                  ever. But the promise remains the same — accurate, affordable,
                  and personally accountable diagnostics.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3 text-sm text-muted">
                <Award className="w-5 h-5 text-accent" />
                <span>
                  MBBS, MD (Pathology) &middot; {SITE.yearsOfService}+ years of
                  practice
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-20 bg-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="bg-surface rounded-2xl p-8 border border-border">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-primary mb-3">Our Mission</h2>
              <p className="text-muted leading-relaxed">
                To deliver accurate, timely, and affordable diagnostic services
                to every patient — backed by pathologist oversight, modern
                technology, and a commitment to clinical excellence that
                physicians and families can rely on.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-surface rounded-2xl p-8 border border-border">
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-4">
                <Eye className="w-6 h-6 text-secondary" />
              </div>
              <h2 className="text-xl font-bold text-primary mb-3">Our Vision</h2>
              <p className="text-muted leading-relaxed">
                To be the most trusted diagnostic partner in Western Uttar
                Pradesh — setting the standard for quality, accessibility, and
                patient-centric care in regional diagnostics, while making
                specialist pathology services available locally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20 bg-warm-bg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
              Our Core Values
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              The principles that have guided CPL for {SITE.yearsOfService}{" "}
              years.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="bg-surface rounded-xl p-6 shadow-sm border border-border text-center hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-dark mb-2">{value.title}</h3>
                <p className="text-muted text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="py-16 md:py-20 bg-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
              Our Infrastructure
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              Modern diagnostic equipment operated by experienced professionals,
              ensuring precise and reliable results.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {INFRASTRUCTURE.map((item) => (
              <div
                key={item.title}
                className="group rounded-xl overflow-hidden border border-border hover:shadow-md transition-shadow"
              >
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={1400}
                    height={1050}
                    className="object-cover rounded-xl w-full h-full"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-dark mb-1">{item.title}</h3>
                  <p className="text-muted text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-primary text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="flex items-center justify-center gap-1 mb-1">
                <Calendar className="w-5 h-5 text-accent-light" />
              </div>
              <p className="text-3xl md:text-4xl font-bold">
                {SITE.yearsOfService}+
              </p>
              <p className="text-white/70 text-sm mt-1">Years of Service</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1 mb-1">
                <Building2 className="w-5 h-5 text-accent-light" />
              </div>
              <p className="text-3xl md:text-4xl font-bold">6+</p>
              <p className="text-white/70 text-sm mt-1">Centres</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1 mb-1">
                <FlaskConical className="w-5 h-5 text-accent-light" />
              </div>
              <p className="text-3xl md:text-4xl font-bold">500+</p>
              <p className="text-white/70 text-sm mt-1">Tests Offered</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1 mb-1">
                <CheckCircle className="w-5 h-5 text-accent-light" />
              </div>
              <p className="text-3xl md:text-4xl font-bold">2</p>
              <p className="text-white/70 text-sm mt-1">Senior Pathologists</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-warm-bg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
            The People Behind Your Reports
          </h2>
          <p className="text-muted mb-8 max-w-xl mx-auto">
            Every report at CPL is reviewed by a qualified pathologist. Meet the
            doctors who stand behind your diagnostics.
          </p>
          <Link
            href="/team"
            className="inline-flex items-center gap-2 bg-accent text-white px-8 py-3.5 rounded-lg font-medium hover:bg-accent/90 transition-colors"
          >
            Meet Our Doctors
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
