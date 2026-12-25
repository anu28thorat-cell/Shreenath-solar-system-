import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/siteData';

export default function AboutSection() {
  const aboutWhatsAppUrl = buildWhatsAppUrl(
    'नमस्कार अमित पवार सर, मला श्रीनाथ सोलरकडून सोलर सिस्टीम बसवण्याबाबत मार्गदर्शन हवे आहे.'
  );

  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Original Founder Photograph — Exact Crop from Uploaded Poster */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7FA] shadow-sm">
              <div className="aspect-[370/412] w-full overflow-hidden bg-slate-100">
                <img
                  src={BRAND.founderPhotoSrc}
                  alt="Amit Pawar — Founder of Shrinath Solar, Karad, Satara"
                  className="h-full w-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="border-t border-slate-200 bg-[#0B1F3A] px-6 py-5 text-white">
                <h3 className="text-xl font-bold tracking-tight text-white">
                  {BRAND.founder}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#F5B700]">
                  {BRAND.founderDesignation}
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-slate-200">
                  <MapPin className="h-4 w-4 text-[#F5B700] shrink-0" aria-hidden="true" />
                  {BRAND.locationFull}
                </p>
              </div>
            </div>
          </div>

          {/* Company Introduction */}
          <div className="lg:col-span-7">
            <p className="text-sm font-bold text-[#15803D]">
              {BRAND.name} · {BRAND.locationShort}
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
              आमच्याबद्दल
            </h2>
            <p className="mt-4 text-xl sm:text-2xl font-bold leading-snug text-[#0B1F3A]">
              “{BRAND.aboutTagline}”
            </p>
            <p className="mt-2 text-sm font-semibold tracking-wide text-[#EA580C]">
              {BRAND.tagline}
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700 max-w-[65ch]">
              <p>
                कराड, सातारा (महाराष्ट्र) येथे कार्यरत असलेली <strong className="text-[#0B1F3A]">SHRINATH SOLAR</strong> ही
                घरगुती, व्यावसायिक आणि औद्योगिक सोलर प्रकल्पांसाठी विश्वासार्ह सेवा देणारी संस्था आहे.
                संस्थापक <strong className="text-[#0B1F3A]">{BRAND.founder}</strong> यांच्या नेतृत्वाखाली आम्ही
                प्रत्येक ग्राहकाला गरजेनुसार अचूक तांत्रिक मार्गदर्शन, स्वच्छ इंस्टॉलेशन आणि वेळेत सेवा देतो.
              </p>
              <p>
                साइट निरीक्षणापासून योग्य सिस्टीम डिझाईन, कोटेशन, PM सूर्य घर सबसिडी अर्ज प्रक्रिया आणि
                नेट मीटरिंग जोडणीपर्यंतची संपूर्ण जबाबदारी आम्ही प्रामाणिकपणे पार पाडतो.
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-1 gap-5 border-y border-slate-200 py-6 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-medium text-slate-500">संस्था</dt>
                <dd className="mt-1 text-base font-bold text-[#0B1F3A]">{BRAND.name}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">संस्थापक</dt>
                <dd className="mt-1 text-base font-bold text-[#0B1F3A]">{BRAND.founder}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">ठिकाण</dt>
                <dd className="mt-1 text-base font-bold text-[#0B1F3A]">{BRAND.locationShort}</dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <a
                href={BRAND.phoneHref}
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0B1F3A] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#123057] tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now: {BRAND.phoneDisplay}
              </a>
              <a
                href={aboutWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#16A34A] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp वर संपर्क करा
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
