"use client";

import { ChevronRight, Mail, MapPin, Menu, PhoneCall, X } from "lucide-react";
import { useRef, useState } from "react";
import { BOOKING_EMAIL, EMERGENCY_PHONE } from "../config/site";
import { useBooking } from "./booking-provider";

const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "Doctors", href: "/#doctors" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const emergencyClasses =
    "inline-flex min-h-11 shrink-0 items-center gap-2.5 text-[#3d3b37] md:border-l md:border-[#e8dfd1] md:pl-5";
  const emergencyContent = (
    <>
      <PhoneCall aria-hidden="true" className="hidden h-4 w-4 text-[#9a6d24] sm:block" />
      <span className="flex flex-col text-left leading-tight">
        <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.18em] text-[#806025]">
          24/7 Emergency
        </span>
        <span className="mt-0.5 whitespace-nowrap text-xs font-semibold tracking-wide sm:text-sm">
          {EMERGENCY_PHONE ? EMERGENCY_PHONE.display : "+91 xxxxxxxxxxxx"}
        </span>
        {!EMERGENCY_PHONE ? <span className="sr-only">Number pending</span> : null}
      </span>
    </>
  );

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 border-b border-[#e8dfd1] bg-[#fbfaf7]/95 text-[#1d1d1f] shadow-[0_4px_18px_rgba(45,34,17,0.04)] backdrop-blur-xl"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex h-16 w-[min(1200px,94vw)] items-center justify-between gap-4">
        <a href="/#top" className="text-xl font-bold leading-none tracking-tight sm:text-2xl" aria-label="ONCOMAX home">
          <span>ONCO</span>
          <span className="text-[#9a6d24]">MAX</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative inline-flex min-h-10 items-center justify-center rounded-lg px-3 text-sm font-semibold text-[#3d3b37] transition-colors duration-200 after:absolute after:bottom-1 after:left-1/2 after:h-0.5 after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-[#ad823c] after:transition-[width] after:duration-200 hover:bg-[#f5ead8] hover:text-[#734c18] hover:after:w-5 focus-visible:bg-[#f5ead8] focus-visible:text-[#734c18] focus-visible:after:w-5 motion-reduce:transition-none motion-reduce:after:transition-none lg:px-4"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {EMERGENCY_PHONE ? (
            <a
              href={`tel:${EMERGENCY_PHONE.tel}`}
              className={`${emergencyClasses} transition-colors hover:text-[#734c18] motion-reduce:transition-none`}
              aria-label={`Call 24/7 emergency line ${EMERGENCY_PHONE.display}`}
            >
              {emergencyContent}
            </a>
          ) : (
            <div className={emergencyClasses} title="Emergency number pending confirmation">
              {emergencyContent}
            </div>
          )}
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-site-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#d2d2d7] bg-white text-[#1d1d1f] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-site-navigation"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
        className="border-t border-[#e8dfd1] bg-[#fbfaf7] md:hidden"
      >
        <div className="mx-auto grid w-[min(1200px,94vw)] gap-1 py-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="group flex min-h-12 items-center justify-between rounded-xl px-4 text-sm font-semibold text-[#3d3b37] transition-colors hover:bg-white hover:text-[#734c18] focus-visible:bg-white focus-visible:text-[#734c18] motion-reduce:transition-none"
            >
              {link.label}
              <ChevronRight aria-hidden="true" className="h-4 w-4 text-[#a67834] transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  const { openBooking } = useBooking();

  return (
    <footer id="contact" className="scroll-mt-16 border-t border-black/10 bg-[#f5f5f7] py-12">
      <div className="section-shell grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="text-xl font-semibold">
            <span className="text-[#1d1d1f]">ONCO</span>
            <span className="text-[#9a6d24]">MAX</span>
            <span className="text-[#1d1d1f]"> Hyderabad</span>
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#515154]">
            Premier maxillofacial surgery and oral oncology center delivering structured treatment
            pathways with transparent communication and modern surgical planning.
          </p>
          <nav aria-label="Footer navigation" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-[#515154]">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-[#0066cc]">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-[#515154]">
            <span className="inline-flex max-w-2xl items-start gap-2">
              <MapPin className="h-4 w-4 text-[#806025]" />
              Hyderabad, Telangana
            </span>
            <span className="inline-flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#806025]" />
              {BOOKING_EMAIL}
            </span>
            {EMERGENCY_PHONE ? (
              <a
                href={`tel:${EMERGENCY_PHONE.tel}`}
                className="inline-flex items-center gap-2 hover:text-[#0066cc]"
              >
                <PhoneCall className="h-4 w-4 text-[#806025]" />
                {EMERGENCY_PHONE.display}
              </a>
            ) : null}
          </div>
        </div>

        <button
          type="button"
          onClick={() => openBooking()}
          className="pill-btn inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold"
        >
          Book Consultation
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </footer>
  );
}
