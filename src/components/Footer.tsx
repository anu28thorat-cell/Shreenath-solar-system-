import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl, NAV_LINKS } from '../data/siteData';

export default function Footer() {
  const floatingWhatsAppUrl = buildWhatsAppUrl(
    'नमस्कार श्रीनाथ सोलर, मला सोलर सिस्टीमबद्दल चौकशी करायची आहे.'
  );

  return (
    <>
      <footer className="bg-[#0B1F3A] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand Column with Exact Original Logo in Crisp White Backing */}
            <div className="md:col-span-5">
              <div className="inline-block rounded-xl bg-white p-3">
                <img
                  src={BRAND.logoSrc}
                  alt="SHRINATH SOLAR — Bright Energy, Better Tomorrow"
                  className="h-12 sm:h-14 w-auto object-contain"
                />
              </div>
              <p className="mt-4 text-sm font-bold tracking-wide text-[#F5B700]">
                {BRAND.tagline}
              </p>
              <p className="mt-2 text-base font-medium text-white">
                “{BRAND.aboutTagline}”
              </p>
              <p className="mt-3 text-sm text-slate-300">
                Founder: {BRAND.founder}
              </p>
            </div>

            {/* Navigation Column */}
            <div className="md:col-span-3">
              <h3 className="text-sm font-bold text-[#F5B700]">Quick Links</h3>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-200 transition-colors hover:text-[#F5B700]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div className="md:col-span-4">
              <h3 className="text-sm font-bold text-[#F5B700]">संपर्क माहिती</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                <li>
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center gap-2.5 font-semibold text-white hover:text-[#F5B700] tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-[#F5B700] shrink-0" aria-hidden="true" />
                    {BRAND.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={floatingWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 font-semibold text-emerald-300 hover:text-emerald-200"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    WhatsApp वर संपर्क करा
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-slate-200 hover:text-[#F5B700]"
                  >
                    <MapPin className="h-4 w-4 text-[#F5B700] shrink-0" aria-hidden="true" />
                    <span>{BRAND.locationShort}, Maharashtra</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
            </p>
            <p>{BRAND.locationFull}</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button — Visible on every section */}
      <a
        href={floatingWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Shrinath Solar on WhatsApp"
        className="fixed bottom-4 right-4 z-40 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#16A34A] px-3.5 sm:px-5 text-sm font-bold text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp Enquiry</span>
      </a>
    </>
  );
}
