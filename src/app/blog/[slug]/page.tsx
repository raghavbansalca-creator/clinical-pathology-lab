import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Phone,
  MessageCircle,
  ChevronRight,
  Stethoscope,
  UserCheck,
} from "lucide-react";
import { BLOG_POSTS, SITE } from "@/lib/constants";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: `${post.title} — CPL Health Blog`,
    description: post.excerpt,
  };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const POST_CONTENT: Record<string, React.ReactNode> = {
  "understanding-cbc-results": (
    <>
      <p className="text-dark/80 leading-relaxed mb-6">
        A Complete Blood Count (CBC) is one of the most frequently ordered blood
        tests and for good reason. It provides a comprehensive snapshot of your
        overall health by measuring the key components of your blood: red blood
        cells (RBCs), white blood cells (WBCs), hemoglobin, hematocrit, and
        platelets. At CPL, our automated hematology analyzers process CBC
        samples with high precision, and every abnormal result is verified by
        our pathologists through a peripheral smear examination.
      </p>
      <h2 className="text-xl font-bold text-primary mb-3">
        What Does a CBC Measure?
      </h2>
      <p className="text-dark/80 leading-relaxed mb-6">
        The CBC report includes several parameters. Hemoglobin (Hb) indicates
        the oxygen-carrying capacity of your blood; low values may suggest
        anemia, which is especially common in women and children in India. The
        WBC count and differential help identify infections, allergic reactions,
        or immune disorders. Platelet count is critical for evaluating bleeding
        risks. RBC indices such as MCV, MCH, and MCHC help classify the type of
        anemia. For example, a low MCV often points to iron deficiency, while a
        high MCV may suggest vitamin B12 or folate deficiency.
      </p>
      <h2 className="text-xl font-bold text-primary mb-3">
        When Should You Get a CBC?
      </h2>
      <p className="text-dark/80 leading-relaxed mb-6">
        Physicians commonly order a CBC as part of routine health check-ups, to
        evaluate symptoms like fatigue, weakness, fever, or unexplained
        bruising, and before surgical procedures. If you are managing a chronic
        condition such as kidney disease or undergoing chemotherapy, your doctor
        may recommend regular CBC monitoring. At CPL, routine CBC results are
        typically available within 4 hours of sample collection.
      </p>
    </>
  ),
};

function getDefaultContent(title: string) {
  return (
    <>
      <p className="text-dark/80 leading-relaxed mb-6">
        Understanding your diagnostic test results is an important part of
        managing your health. This article explores key concepts related to{" "}
        <strong>{title.toLowerCase()}</strong>, helping you make informed
        decisions about your well-being.
      </p>
      <h2 className="text-xl font-bold text-primary mb-3">
        Why This Matters for Your Health
      </h2>
      <p className="text-dark/80 leading-relaxed mb-6">
        Regular health screenings and understanding what your test numbers mean
        can help detect potential issues early, when they are most treatable.
        Our pathologists at CPL review every report to ensure accuracy and
        clinical relevance. If any result is significantly abnormal, we
        proactively reach out to the patient or the referring physician.
      </p>
      <h2 className="text-xl font-bold text-primary mb-3">
        Talk to Our Experts
      </h2>
      <p className="text-dark/80 leading-relaxed mb-6">
        If you have questions about your test results or would like to discuss
        which tests are right for you, our senior pathologists are available for
        consultation. You can visit any of our centres across Agra and Mainpuri,
        or reach us by phone or WhatsApp.
      </p>
    </>
  );
}

const CATEGORY_COLORS: Record<string, string> = {
  "Test Education": "bg-accent-light text-accent",
  "Preventive Health": "bg-accent-light text-accent",
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-dark mb-2">Post Not Found</h1>
          <Link href="/blog" className="text-primary hover:underline">
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Breadcrumb */}
      <section className="bg-light border-b border-border">
        <div className="max-w-3xl mx-auto px-4 py-3">
          <nav className="flex items-center gap-1.5 text-sm text-muted">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/blog" className="hover:text-primary transition-colors">
              Blog
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-dark font-medium truncate max-w-[200px] sm:max-w-none">
              {post.title}
            </span>
          </nav>
        </div>
      </section>

      {/* Post Header */}
      <article className="bg-surface">
        <div className="max-w-3xl mx-auto px-4 pt-10 pb-8">
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 ${
              CATEGORY_COLORS[post.category] || "bg-accent-light text-accent"
            }`}
          >
            {post.category}
          </span>

          <h1 className="text-2xl md:text-4xl font-bold text-primary mb-4 leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted mb-6">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {post.readTime}
            </span>
            <span className="flex items-center gap-1.5">
              <Stethoscope className="w-4 h-4" />
              CPL Pathology Team
            </span>
          </div>

          {/* Placeholder Hero Image */}
          <div className="h-56 md:h-72 bg-gradient-to-br from-primary/10 via-secondary/5 to-primary-light/15 rounded-2xl flex items-center justify-center mb-8">
            <Stethoscope className="w-20 h-20 text-primary/20" />
          </div>

          {/* Content Body */}
          <div className="prose-custom">
            {POST_CONTENT[slug] || getDefaultContent(post.title)}
          </div>

          {/* Reviewer Attribution */}
          <div className="mt-10 p-5 bg-warm-bg rounded-xl border border-border flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <UserCheck className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted mb-0.5">Reviewed by</p>
              <p className="font-semibold text-dark">
                Dr. Anil Agarwal, Chief Pathologist, CPL
              </p>
              <p className="text-sm text-muted">
                MBBS, MD (Pathology) &middot; {SITE.yearsOfService}+ years of
                experience
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* CTA */}
      <section className="bg-primary py-10 md:py-14">
        <div className="max-w-3xl mx-auto px-4 text-center text-white">
          <h2 className="text-xl md:text-2xl font-bold mb-2">
            Get Tested at CPL
          </h2>
          <p className="text-white/85 mb-6">
            Book your test today. Walk-in or call for home collection.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-6 py-3 rounded-full hover:bg-accent/90 transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call {SITE.phone}
            </a>
            <a
              href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
                "Hi CPL, I'd like to book a test."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/15 text-white font-semibold px-6 py-3 rounded-full hover:bg-white/25 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="py-12 md:py-16 bg-light">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-primary mb-8 text-center">
            More Health Articles
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((related) => (
              <Link
                key={related.slug}
                href={`/blog/${related.slug}`}
                className="bg-surface rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow border border-border group block"
              >
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold mb-3 ${
                    CATEGORY_COLORS[related.category] ||
                    "bg-accent-light text-accent"
                  }`}
                >
                  {related.category}
                </span>
                <h3 className="font-bold text-dark group-hover:text-primary transition-colors mb-2 leading-snug">
                  {related.title}
                </h3>
                <p className="text-sm text-muted line-clamp-2 mb-3">
                  {related.excerpt}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Read More
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to All Articles
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
