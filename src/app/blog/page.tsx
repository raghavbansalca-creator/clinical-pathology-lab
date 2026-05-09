import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  Clock,
  Calendar,
  ArrowRight,
  Stethoscope,
  Users,
} from "lucide-react";
import { BLOG_POSTS, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Health Blog — Expert Diagnostic Insights",
  description:
    "Expert health insights from our senior pathologists at Clinical Pathology Lab, Agra. Learn about blood tests, preventive health, and diagnostic education.",
};

const CATEGORY_COLORS: Record<string, string> = {
  "Test Education": "bg-accent-light text-accent",
  "Preventive Health": "bg-accent-light text-accent",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  const categories = [...new Set(BLOG_POSTS.map((p) => p.category))];

  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <BookOpen className="w-4 h-4" />
            Knowledge Centre
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Health Education
          </h1>
          <p className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto">
            Expert health insights from our pathologists
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-surface border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-sm font-medium text-muted">Filter by:</span>
            <button className="px-4 py-1.5 rounded-full text-sm font-medium bg-primary text-white">
              All Posts
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                className="px-4 py-1.5 rounded-full text-sm font-medium bg-warm-bg text-dark hover:bg-primary-light transition-colors"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Author Attribution */}
      <section className="bg-light">
        <div className="max-w-6xl mx-auto px-4 pt-10 pb-2">
          <div className="flex items-center gap-3 text-sm text-muted">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-dark">
                By Clinical Pathology Lab Team
              </p>
              <p className="text-muted">
                Reviewed by our senior pathologists
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-10 md:py-16 bg-light">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="bg-surface rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-border group"
              >
                {/* Placeholder Image */}
                <div className="h-48 bg-gradient-to-br from-primary/10 via-secondary/10 to-primary-light/20 flex items-center justify-center relative">
                  <Stethoscope className="w-16 h-16 text-primary/25" />
                  <span
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${
                      CATEGORY_COLORS[post.category] || "bg-accent-light text-accent"
                    }`}
                  >
                    {post.category}
                  </span>
                </div>

                <div className="p-6">
                  <h2 className="text-lg md:text-xl font-bold text-dark mb-2 group-hover:text-primary transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="text-muted text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-xs text-muted">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(post.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
                    >
                      Read More
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-primary py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Stay Informed
          </h2>
          <p className="text-lg text-white/90 mb-6">
            Follow us on social media for daily health tips.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
                "Hi, I'd like to receive health tips from CPL."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-6 py-3 rounded-full hover:bg-accent/90 transition-colors"
            >
              Message Us on WhatsApp
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 bg-white/15 text-white font-semibold px-6 py-3 rounded-full hover:bg-white/25 transition-colors"
            >
              Call {SITE.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
