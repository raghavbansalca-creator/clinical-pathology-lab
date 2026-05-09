import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Clock,
  FlaskConical,
  MapPin,
  Home,
  Download,
  ChevronRight,
  Award,
  ShieldCheck,
  TestTubes,
  Droplets,
  Shield,
  Bug,
  Microscope,
  Thermometer,
  Flower2,
  ArrowRight,
  CheckCircle2,
  Quote,
} from "lucide-react";
import {
  SITE,
  SERVICES,
  PACKAGES,
  TESTIMONIALS,
  CENTRES,
} from "@/lib/constants";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  TestTubes: <TestTubes className="w-8 h-8" />,
  Droplets: <Droplets className="w-8 h-8" />,
  FlaskConical: <FlaskConical className="w-8 h-8" />,
  Shield: <Shield className="w-8 h-8" />,
  Bug: <Bug className="w-8 h-8" />,
  Microscope: <Microscope className="w-8 h-8" />,
  Thermometer: <Thermometer className="w-8 h-8" />,
  Flower2: <Flower2 className="w-8 h-8" />,
};

export default function HomePage() {
  const featuredPackages = PACKAGES.slice(0, 3);

  return (
    <>
      {/* ====== HERO SECTION ====== */}
      <section className="relative bg-gradient-to-br from-primary via-primary-dark to-primary overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
                <Award className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-white/90">
                  Serving Agra since 1985
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                Trusted Diagnostics{" "}
                <span className="text-accent-light">Since 1985</span>
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Agra&apos;s Heritage Pathology Lab &mdash; Accurate. Affordable.
                Accessible.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
                <a
                  href={`https://wa.me/${SITE.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold px-8 py-3.5 rounded-lg transition-all duration-200"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Us
                </a>
              </div>

              <div className="mt-8 flex items-center gap-6 justify-center lg:justify-start text-sm text-white/70">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-accent-light" />
                  Doctor-Reviewed Reports
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-accent-light" />
                  Same-Day Results
                </span>
              </div>
            </div>

            {/* Hero image */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="w-full max-w-md aspect-square rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
                <Image
                  src="/images/hero-lab.jpg"
                  alt="Clinical Pathology Lab - Modern diagnostic laboratory"
                  width={500}
                  height={500}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== TRUST BAR ====== */}
      <section className="bg-secondary border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                icon: <Award className="w-7 h-7 text-white" />,
                stat: `${SITE.yearsOfService}+`,
                label: "Years",
              },
              {
                icon: <FlaskConical className="w-7 h-7 text-white" />,
                stat: "200+",
                label: "Tests",
              },
              {
                icon: <MapPin className="w-7 h-7 text-white" />,
                stat: `${CENTRES.length}+`,
                label: "Centres",
              },
              {
                icon: <ShieldCheck className="w-7 h-7 text-white" />,
                stat: "Every Report",
                label: "Doctor-Reviewed",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 justify-center md:justify-start"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xl font-bold text-white">{item.stat}</p>
                  <p className="text-sm text-white/70">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== QUICK ACCESS GRID ====== */}
      <section className="bg-warm-bg py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-primary">
              How Can We Help You?
            </h2>
            <p className="mt-2 text-muted">Quick access to our key services</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              {
                icon: <FlaskConical className="w-7 h-7" />,
                label: "Our Tests",
                href: "/services",
              },
              {
                icon: <CheckCircle2 className="w-7 h-7" />,
                label: "Health Packages",
                href: "/#packages",
              },
              {
                icon: <MapPin className="w-7 h-7" />,
                label: "Find a Centre",
                href: "/contact",
              },
              {
                icon: <Home className="w-7 h-7" />,
                label: "Home Collection",
                href: "/contact",
              },
              {
                icon: <Download className="w-7 h-7" />,
                label: "Download Reports",
                href: "/contact",
              },
              {
                icon: <Phone className="w-7 h-7" />,
                label: "Contact Us",
                href: "/contact",
              },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group flex flex-col items-center gap-3 bg-surface rounded-xl p-6 shadow-sm hover:shadow-md border border-border hover:border-primary/20 transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="w-14 h-14 bg-primary/5 group-hover:bg-primary/10 rounded-xl flex items-center justify-center text-primary transition-colors">
                  {item.icon}
                </div>
                <span className="text-sm font-semibold text-dark text-center">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ====== SERVICES OVERVIEW ====== */}
      <section className="bg-warm-bg py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
              Our Departments
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              Full-Spectrum Diagnostic Services
            </h2>
            <p className="mt-3 text-muted max-w-2xl mx-auto">
              From routine blood tests to specialised histopathology, our
              departments cover every aspect of diagnostic medicine.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services#${service.slug}`}
                className="group bg-surface rounded-xl p-6 shadow-sm hover:shadow-md border border-border hover:border-primary/20 transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="w-14 h-14 bg-primary/5 group-hover:bg-primary group-hover:text-white rounded-xl flex items-center justify-center text-primary transition-all duration-200 mb-4">
                  {SERVICE_ICONS[service.icon] || (
                    <FlaskConical className="w-8 h-8" />
                  )}
                </div>
                <h3 className="text-lg font-semibold text-dark mb-1">
                  {service.name}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {service.shortDesc}
                </p>
                <span className="inline-flex items-center gap-1 text-sm text-primary font-medium mt-3 group-hover:gap-2 transition-all">
                  View Tests <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>

          {/* Decorative lab equipment image */}
          <div className="mt-10 flex flex-col items-center gap-6">
            <div className="w-full max-w-2xl rounded-xl overflow-hidden shadow-md border border-border">
              <Image
                src="/images/lab-equipment.jpg"
                alt="Advanced diagnostic lab equipment at CPL"
                width={800}
                height={400}
                className="object-cover w-full h-48 md:h-56"
              />
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ====== HEALTH PACKAGES PREVIEW ====== */}
      <section id="packages" className="bg-light py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-2">
              Health Packages
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              Comprehensive Health Check-Ups
            </h2>
            <p className="mt-3 text-muted max-w-2xl mx-auto">
              Preventive care packages designed for every age and need. All
              reports reviewed by senior pathologists.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredPackages.map((pkg) => {
              const isPopular = "popular" in pkg && pkg.popular;
              return (
                <div
                  key={pkg.name}
                  className={`relative bg-surface rounded-xl border-2 p-6 transition-all duration-200 hover:shadow-lg ${
                    isPopular
                      ? "border-accent shadow-md scale-[1.02]"
                      : "border-border hover:border-primary/20"
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-accent text-white text-xs font-semibold px-4 py-1 rounded-full">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <h3 className="text-xl font-bold text-dark mt-2">
                    {pkg.name}
                  </h3>
                  <p className="text-sm text-muted mt-1">{pkg.recommended}</p>

                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-primary">
                      &#8377;{pkg.price}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2">
                    {pkg.tests.map((test) => (
                      <li
                        key={test}
                        className="flex items-start gap-2 text-sm text-dark"
                      >
                        <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                        {test}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                    className={`mt-6 w-full inline-flex items-center justify-center gap-2 font-semibold px-6 py-3 rounded-lg transition-colors ${
                      isPopular
                        ? "bg-accent hover:bg-accent/90 text-white"
                        : "bg-primary hover:bg-primary-dark text-white"
                    }`}
                  >
                    <Phone className="w-4 h-4" />
                    Call to Book
                  </a>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ====== TESTIMONIALS ====== */}
      <section className="bg-warm-bg py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-2">
              Testimonials
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              Trusted by Patients &amp; Physicians
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-surface rounded-xl p-6 shadow-sm border border-border"
              >
                <Quote className="w-8 h-8 text-primary/20 mb-3" />
                <p className="text-dark leading-relaxed text-sm">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-primary">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-dark">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-muted">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== BOTTOM CTA ====== */}
      <section className="bg-gradient-to-br from-primary to-primary-dark py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
            Ready to Book a Test?
          </h2>
          <p className="mt-4 text-lg text-white/80">
            Call us, WhatsApp us, or walk into any of our {CENTRES.length}{" "}centres across Agra &amp; Mainpuri. Free home sample collection available.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <a
              href={`https://wa.me/${SITE.whatsapp}?text=Hi%2C%20I%20want%20to%20book%20a%20test`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold px-8 py-3.5 rounded-lg transition-all duration-200"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold px-8 py-3.5 rounded-lg transition-all duration-200"
            >
              <MapPin className="w-5 h-5" />
              Find a Centre
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
