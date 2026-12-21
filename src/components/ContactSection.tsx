import React, { useState } from "react";
import { Check, Copy, Instagram } from "lucide-react";
import { CONTACT_INFO, NAV_ITEMS, type SectionId } from "../data/portfolioData";
import { CornerBricks } from "./CornerBricks";

interface ContactSectionProps {
  onNavigate: (id: SectionId) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onNavigate }) => {
  const [copiedKey, setCopiedKey] = useState<"email" | "phone" | null>(null);

  const handleCopy = async (value: string, key: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Fallback ignored gracefully
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-x-clip pt-16 sm:pt-20 pb-24 sm:pb-28 px-4 sm:px-8 lg:px-10"
    >
      <div className="relative z-20 mx-auto w-full max-w-[960px]">
        {/* Top footer header row matching Screenshot 5 */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#d5c6ac]/80 dark:border-white/15">
          <div>
            <div className="font-display text-3xl sm:text-[2.6rem] font-black tracking-[-0.03em] leading-none text-[var(--ink)] flex items-baseline">
              <span>AARYA</span>
              <span
                className="inline-block w-2.5 h-2.5 bg-[#D91E18] ml-1 rounded-[2px]"
                aria-hidden="true"
              />
            </div>
            <p className="mt-2 font-display text-[11px] sm:text-xs font-semibold tracking-[0.06em] text-[var(--ink-muted)] uppercase">
              BUILDING IDEAS INTO DIGITAL EXPERIENCES.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-4 sm:gap-6"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="font-display text-xs sm:text-[13px] font-bold tracking-[0.06em] text-[var(--ink)] hover:text-[#C61515] dark:hover:text-[#ff786e] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Contact metadata row matching Screenshot 5 */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <p className="font-display text-xs font-bold tracking-[0.06em] text-[var(--ink-soft)] uppercase">
              EMAIL
            </p>
            <div className="mt-1.5 flex items-center gap-2">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-[15px] font-bold text-[var(--ink)] hover:text-[#C61515] dark:hover:text-[#ff786e] transition-colors truncate"
              >
                {CONTACT_INFO.email}
              </a>
              <button
                type="button"
                onClick={() => handleCopy(CONTACT_INFO.email, "email")}
                aria-label="Copy email address"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[var(--ink-soft)] hover:text-[var(--ink)] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                {copiedKey === "email" ? (
                  <Check className="h-3.5 w-3.5 text-[#23883D]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          <div>
            <p className="font-display text-xs font-bold tracking-[0.06em] text-[var(--ink-soft)] uppercase">
              PHONE
            </p>
            <div className="mt-1.5 flex items-center gap-2">
              <a
                href={CONTACT_INFO.phoneHref}
                className="font-mono-num text-[15px] font-bold text-[var(--ink)] hover:text-[#C61515] dark:hover:text-[#ff786e] transition-colors"
              >
                {CONTACT_INFO.phone}
              </a>
              <button
                type="button"
                onClick={() => handleCopy(CONTACT_INFO.phone, "phone")}
                aria-label="Copy phone number"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[var(--ink-soft)] hover:text-[var(--ink)] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                {copiedKey === "phone" ? (
                  <Check className="h-3.5 w-3.5 text-[#23883D]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          <div>
            <p className="font-display text-xs font-bold tracking-[0.06em] text-[var(--ink-soft)] uppercase">
              INSTAGRAM
            </p>
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-1.5 inline-block text-[15px] font-bold text-[var(--ink)] hover:text-[#C61515] dark:hover:text-[#ff786e] transition-colors"
            >
              {CONTACT_INFO.instagram}
            </a>
          </div>
        </div>

        {/* Follow row */}
        <div className="mt-7 pt-6 border-t border-[#d5c6ac]/80 dark:border-white/15 flex items-center justify-between gap-4">
          <span className="font-display text-xs font-bold tracking-[0.08em] text-[var(--ink-soft)] uppercase">
            FOLLOW
          </span>
          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--surface-border)] bg-[var(--surface)] px-4 py-2 font-display text-xs font-bold tracking-[0.06em] text-[var(--ink)] hover:border-[#D91E18] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
          >
            <Instagram className="h-3.5 w-3.5" strokeWidth={2.2} />
            <span>{CONTACT_INFO.instagramBadge}</span>
          </a>
        </div>

        {/* Copyright row */}
        <div className="mt-6 pt-5 border-t border-[#d5c6ac]/60 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs font-medium tracking-[0.05em] text-[var(--ink-soft)] uppercase">
          <p>© 2026 AARYA. ALL RIGHTS RESERVED.</p>
          <p>DEVELOPER &amp; AI ENTHUSIAST</p>
        </div>
      </div>

      <CornerBricks position="section" />
    </footer>
  );
};
