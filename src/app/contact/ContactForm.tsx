"use client";

import { useState } from "react";
import { Send } from "lucide-react";

const INQUIRY_TYPES = [
  "General",
  "Test Booking",
  "Report Issue",
  "Home Collection",
  "Corporate Inquiry",
] as const;

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    inquiryType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert(
      `Thank you, ${formData.name}! Your inquiry has been received. We will contact you shortly at ${formData.phone}.`
    );
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-success/10 border border-success/30 rounded-xl p-8 text-center">
        <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Send size={28} className="text-success" />
        </div>
        <h3 className="text-xl font-bold text-dark mb-2">Message Sent!</h3>
        <p className="text-muted">
          Thank you for reaching out. Our team will get back to you shortly.
        </p>
        <button
          onClick={() => {
            setFormData({ name: "", phone: "", inquiryType: "", message: "" });
            setSubmitted(false);
          }}
          className="mt-4 text-primary font-semibold hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-dark mb-1.5"
        >
          Full Name <span className="text-alert">*</span>
        </label>
        <input
          type="text"
          id="name"
          required
          value={formData.name}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, name: e.target.value }))
          }
          placeholder="Your full name"
          className="w-full px-4 py-3 border border-border rounded-lg text-dark placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
        />
      </div>

      {/* Phone */}
      <div>
        <label
          htmlFor="phone"
          className="block text-sm font-medium text-dark mb-1.5"
        >
          Phone Number <span className="text-alert">*</span>
        </label>
        <input
          type="tel"
          id="phone"
          required
          value={formData.phone}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, phone: e.target.value }))
          }
          placeholder="Your phone number"
          className="w-full px-4 py-3 border border-border rounded-lg text-dark placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
        />
      </div>

      {/* Inquiry Type */}
      <div>
        <label
          htmlFor="inquiryType"
          className="block text-sm font-medium text-dark mb-1.5"
        >
          Inquiry Type <span className="text-alert">*</span>
        </label>
        <select
          id="inquiryType"
          required
          value={formData.inquiryType}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, inquiryType: e.target.value }))
          }
          className="w-full px-4 py-3 border border-border rounded-lg text-dark focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors bg-white"
        >
          <option value="" disabled>
            Select inquiry type
          </option>
          {INQUIRY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-dark mb-1.5"
        >
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          value={formData.message}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, message: e.target.value }))
          }
          placeholder="Tell us how we can help..."
          className="w-full px-4 py-3 border border-border rounded-lg text-dark placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-accent hover:bg-accent/90 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 text-lg"
      >
        <Send size={20} />
        Send Message
      </button>
    </form>
  );
}
