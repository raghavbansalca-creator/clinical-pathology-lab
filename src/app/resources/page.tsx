import type { Metadata } from "next";
import Image from "next/image";
import {
  FileDown,
  Phone,
  MessageCircle,
  BookOpen,
  HelpCircle,
  ClipboardList,
} from "lucide-react";
import { FAQ, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Patient Resources — Test Preparation & FAQs",
  description:
    "Prepare for your lab tests with CPL's patient guides. Find test preparation instructions, FAQs, and report download information.",
};

const TEST_PREP_GUIDES = [
  {
    title: "Fasting Blood Sugar (FBS)",
    instructions: [
      "Fast for 10-12 hours before the test (no food or beverages except plain water).",
      "Your last meal should be the previous night's dinner — avoid heavy, oily food.",
      "Do not skip medications unless your doctor advises otherwise.",
      "Morning sample is preferred — visit the lab between 7:00-9:00 AM.",
      "Avoid chewing gum or smoking during the fasting period.",
    ],
  },
  {
    title: "Lipid Profile",
    instructions: [
      "Fast for 10-12 hours before the test (water is allowed).",
      "Avoid alcohol for at least 24 hours before the test.",
      "Avoid heavy, fatty meals the night before.",
      "Continue your regular medications unless instructed otherwise by your doctor.",
      "Morning sample between 7:00-10:00 AM provides the most accurate results.",
    ],
  },
  {
    title: "Thyroid Panel (T3, T4, TSH)",
    instructions: [
      "No fasting is required for thyroid tests.",
      "If you are on thyroid medication (e.g., Thyroxine), take it after the blood draw, not before.",
      "Morning sample is preferred for TSH — levels fluctuate throughout the day.",
      "Inform the lab if you are taking biotin supplements, as they can interfere with results.",
      "No special dietary restrictions needed.",
    ],
  },
  {
    title: "Urine Collection (Routine & 24-Hour)",
    instructions: [
      "For routine urine: Collect a midstream, clean-catch sample in the sterile container provided.",
      "First morning sample is preferred for routine analysis.",
      "For 24-hour urine: Discard the first morning void, then collect all urine for the next 24 hours.",
      "Keep the 24-hour collection container refrigerated or in a cool place.",
      "Label the container with your name, date, and start/end time of collection.",
    ],
  },
  {
    title: "Stool Sample",
    instructions: [
      "Collect the sample in the sterile container provided by the lab.",
      "Avoid contamination with urine or water.",
      "For occult blood test: Avoid red meat, beets, and vitamin C supplements for 3 days prior.",
      "Deliver the sample to the lab within 1-2 hours of collection.",
      "If testing for parasites, multiple samples on different days may be required.",
    ],
  },
  {
    title: "FNAC / Biopsy",
    instructions: [
      "Inform your doctor about all medications, especially blood thinners (aspirin, warfarin, clopidogrel).",
      "Blood thinners may need to be stopped 3-7 days before the procedure — consult your doctor.",
      "No fasting is required unless your doctor specifies.",
      "Wear comfortable, loose clothing that allows easy access to the biopsy site.",
      "Arrange for someone to accompany you, especially for deep-seated biopsies.",
      "After the procedure, follow the pathologist's instructions regarding wound care.",
    ],
  },
];

export default function ResourcesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Patient Resources
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Everything you need to prepare for your tests and understand your
            results
          </p>
        </div>
      </section>

      {/* Report Download */}
      <section className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="bg-warm-bg rounded-xl p-8 md:p-10 border border-border">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="relative w-full md:w-48 h-36 rounded-lg overflow-hidden shrink-0 shadow-sm">
              <Image
                src="/images/lab-equipment.jpg"
                alt="Laboratory equipment at CPL"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-primary mb-3">
                Download Your Reports
              </h2>
              <p className="text-muted mb-4 leading-relaxed">
                We are working on an online report portal where you will be able
                to download your lab reports securely. In the meantime, reports
                are available via:
              </p>
              <ul className="space-y-2 text-muted text-sm">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-secondary rounded-full mt-2 shrink-0" />
                  <span>
                    <strong>WhatsApp delivery</strong> — Reports sent directly to
                    your registered phone number
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-secondary rounded-full mt-2 shrink-0" />
                  <span>
                    <strong>Centre pickup</strong> — Collect printed reports from
                    any CPL centre
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-secondary rounded-full mt-2 shrink-0" />
                  <span>
                    <strong>Email</strong> — Request report delivery via email by
                    calling us
                  </span>
                </li>
              </ul>
              <div className="mt-5 inline-flex items-center gap-2 bg-warm-bg text-primary text-sm font-medium px-4 py-2 rounded-lg border border-border">
                <BookOpen size={16} />
                Online report portal coming soon
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Test Preparation Guides */}
      <section className="max-w-7xl mx-auto px-4 pb-12 md:pb-16">
        <div className="text-center mb-10">
          <div className="relative w-full max-w-md h-48 rounded-xl overflow-hidden mx-auto mb-6 shadow-sm">
            <Image
              src="/images/blood-sample.jpg"
              alt="Lab professional preparing a blood sample for testing"
              fill
              className="object-cover"
            />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
            Test Preparation Guides
          </h2>
          <p className="text-muted max-w-xl mx-auto">
            Proper preparation ensures accurate results. Tap on a test to see
            the preparation instructions.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {TEST_PREP_GUIDES.map((guide) => (
            <details
              key={guide.title}
              className="group bg-surface border border-border rounded-lg overflow-hidden"
            >
              <summary className="flex items-center justify-between cursor-pointer px-6 py-4 hover:bg-warm-bg transition-colors">
                <span className="font-semibold text-dark">{guide.title}</span>
                <span className="text-primary transition-transform group-open:rotate-180">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </summary>
              <div className="px-6 pb-5 pt-1">
                <ul className="space-y-2">
                  {guide.instructions.map((instruction, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-muted"
                    >
                      <span className="w-5 h-5 bg-warm-bg text-primary rounded-full flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                        {i + 1}
                      </span>
                      <span>{instruction}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-warm-bg py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <div className="w-14 h-14 bg-warm-bg rounded-xl flex items-center justify-center mx-auto mb-4 border border-border">
              <HelpCircle size={28} className="text-primary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              Quick answers to the most common questions about our services
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {FAQ.map((item) => (
              <details
                key={item.question}
                className="group bg-surface border border-border rounded-lg overflow-hidden shadow-sm"
              >
                <summary className="flex items-center justify-between cursor-pointer px-6 py-4 hover:bg-warm-bg transition-colors">
                  <span className="font-semibold text-dark pr-4">
                    {item.question}
                  </span>
                  <span className="text-primary transition-transform group-open:rotate-180 shrink-0">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </summary>
                <div className="px-6 pb-5 pt-1">
                  <p className="text-muted text-sm leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Still have questions?
          </h2>
          <p className="text-white/80 mb-6 text-lg">
            Our team is happy to help — call or WhatsApp us anytime
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center gap-2 bg-white text-primary font-semibold px-8 py-3 rounded-full text-lg hover:bg-warm-bg transition-colors"
            >
              <Phone size={20} />
              {SITE.phone}
            </a>
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1da851] text-white font-semibold px-8 py-3 rounded-full text-lg transition-colors"
            >
              <MessageCircle size={20} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
