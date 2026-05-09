"use client";

import { Phone, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/constants";

export default function MobileCallBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 md:hidden z-40 bg-primary border-t border-border shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
      <div className="grid grid-cols-2 divide-x divide-border">
        <a
          href={`tel:${SITE.phone.replace(/\s/g, "")}`}
          className="flex items-center justify-center gap-2 py-3 text-white font-medium text-sm active:bg-dark transition-colors"
        >
          <Phone size={18} />
          Call Now
        </a>
        <a
          href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi, I'd like to inquire about your diagnostic services.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3 text-[#25D366] font-medium text-sm active:bg-dark transition-colors"
        >
          <MessageCircle size={18} />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
