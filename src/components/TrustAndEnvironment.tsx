import { ArrowRight, CheckCircle2, Leaf, ShieldCheck } from 'lucide-react';
import { BRAND, TRUST_PILLARS } from '../data/siteData';
import ImageWithFallback from './ImageWithFallback';

export default function TrustAndEnvironment() {
  return (
    <>
      {/* QUALITY & TRUST SECTION */}
      <section id="trust" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-[#F4F7FA] p-7 sm:p-10 lg:p-12">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4 max-w-3xl">
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#F5B700]">
                  <ShieldCheck className="h-8 w-8" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#15803D]">
                    {BRAND.name}
                  </p>
                  <h2 className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight text-[#0B1F3A]">
                    गुणवत्ता, विश्वास आणि उत्तम सेवा हेच आमचे ओळखचिन्ह!
                  </h2>
                </div>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {TRUST_PILLARS.map((pillar) => (
                <div
                  key={pillar.titleMr}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <CheckCircle2
                    className="h-6 w-6 text-[#15803D]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 text-lg font-bold text-[#0B1F3A]">
                    {pillar.titleMr}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">
                    {pillar.subtitleEn}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {pillar.descriptionMr}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ENVIRONMENTAL SECTION */}
      <section id="environment" className="bg-[#15803D] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#FDE047]">
                <Leaf className="h-5 w-5" aria-hidden="true" />
                स्वच्छ व हरित भविष्य
              </div>
              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.2] tracking-tight text-white">
                आज सोलर बसवा...
                <span className="block">उद्याचा खर्च वाचवा.</span>
                <span className="block text-[#FDE047]">पर्यावरणही जपा!</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-emerald-50">
                सूर्यप्रकाश ही निसर्गाची अखंड आणि प्रदूषणमुक्त भेट आहे. सौर ऊर्जेचा स्वीकार करून
                तुम्ही तुमचा वीज खर्च तर कमी करताच, सोबत पुढील पिढीसाठी स्वच्छ आणि हिरवे पर्यावरणही सुरक्षित ठेवता.
              </p>
              <a
                href="#contact"
                className="mt-7 inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#F5B700] px-6 text-sm sm:text-base font-bold text-[#0B1F3A] transition-colors hover:bg-[#FACC15]"
              >
                Get Free Solar Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/20 shadow-lg">
                <div className="aspect-[4/3] w-full bg-[#166534]">
                  <ImageWithFallback
                    src={BRAND.earthImage}
                    alt="Clean solar energy panels beside lush green rolling hills symbolizing environmental protection"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
