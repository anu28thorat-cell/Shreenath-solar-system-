import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/siteData';
import ImageWithFallback from './ImageWithFallback';

export default function HeroSection() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    'नमस्कार श्रीनाथ सोलर, मला सोलर सिस्टीम आणि PM सूर्य घर मोफत वीज योजनेबद्दल माहिती हवी आहे.'
  );

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0B1F3A] text-white"
    >
      {/* Full-bleed background photograph of a modern Indian house with solar panels */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={BRAND.heroImage}
          alt="Modern Indian bungalow with rooftop solar panels in morning sunlight"
          loading="eager"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/95 via-[#0B1F3A]/85 to-[#0B1F3A]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/80 via-transparent to-[#0B1F3A]/35"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[calc(100svh-72px)] max-w-3xl flex-col justify-center py-12 sm:py-16 lg:min-h-[640px] lg:py-20">
          {/* Quiet unboxed kicker metadata */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold text-[#F5B700]">
            <span>{BRAND.name}</span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span className="text-white/90">{BRAND.locationFull}</span>
          </div>

          {/* Marathi tagline */}
          <p className="mt-3 text-base sm:text-lg font-medium text-[#FDE68A]">
            “{BRAND.marathiTagline}”
          </p>

          {/* Main Marathi Headline */}
          <h1 className="mt-3 text-[clamp(2.15rem,4.8vw,3.85rem)] font-extrabold leading-[1.18] tracking-tight text-white">
            तुमच्या घराचे उज्ज्वल भविष्य...
            <span className="block text-[#F5B700]">सौर ऊर्जेमुळेच!</span>
          </h1>

          {/* Supporting Headline: PM Surya Ghar */}
          <div className="mt-6 max-w-2xl rounded-xl border border-white/15 bg-[#0B1F3A]/70 p-4 sm:p-5 backdrop-blur-sm">
            <p className="text-lg sm:text-xl font-bold text-white">
              PM सूर्य घर मोफत वीज योजना
            </p>
            <p className="mt-2 inline-block rounded-lg bg-[#F5B700] px-3.5 py-2 text-base sm:text-lg font-extrabold text-[#0B1F3A] tabular-nums">
              सरकारकडून मिळवा 20% ते 40% पर्यंत सबसिडीचा लाभ!
            </p>
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-200">
              टीप: प्रत्यक्ष सबसिडीची पात्रता आणि लाभ लागू असलेल्या सरकारी नियमांनुसार अवलंबून असतात.
            </p>
          </div>

          {/* Primary Conversion CTAs */}
          <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#F5B700] px-6 text-sm sm:text-base font-bold text-[#0B1F3A] transition-colors duration-150 hover:bg-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Get Free Solar Consultation
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={BRAND.phoneHref}
              className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/30 bg-white/10 px-6 text-sm sm:text-base font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white hover:text-[#0B1F3A] tabular-nums"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              Call Now: {BRAND.phoneDisplay}
            </a>

            <a
              href={heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#16A34A] px-6 text-sm sm:text-base font-semibold text-white transition-colors duration-150 hover:bg-[#15803D]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </div>

      {/* Bottom full-width trust bar */}
      <div className="relative z-10 border-t border-white/15 bg-[#071426]/90">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          <div className="py-4 sm:pr-6">
            <p className="text-xs font-medium text-slate-300">सोलर प्रकल्प सेवा</p>
            <p className="mt-0.5 text-sm sm:text-base font-semibold text-white">
              घरगुती · व्यावसायिक · औद्योगिक
            </p>
          </div>
          <div className="py-4 sm:px-6">
            <p className="text-xs font-medium text-slate-300">कार्यक्षेत्र</p>
            <p className="mt-0.5 text-sm sm:text-base font-semibold text-white">
              Karad, Satara, Maharashtra
            </p>
          </div>
          <div className="py-4 sm:pl-6">
            <p className="text-xs font-medium text-slate-300">संस्थापक व थेट संपर्क</p>
            <p className="mt-0.5 text-sm sm:text-base font-semibold text-[#F5B700] tabular-nums">
              {BRAND.founder} · {BRAND.phoneDisplay}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
