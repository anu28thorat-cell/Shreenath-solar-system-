import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Factory,
  Gauge,
  Home,
  MessageCircle,
  SunMedium,
  Wrench,
} from 'lucide-react';
import {
  BENEFITS,
  BRAND,
  buildWhatsAppUrl,
  SERVICES,
  type ServiceItem,
} from '../data/siteData';
import ImageWithFallback from './ImageWithFallback';

function ServiceIcon({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  const cls = 'h-5 w-5';
  switch (iconKey) {
    case 'home':
      return <Home className={cls} aria-hidden="true" />;
    case 'building':
      return <Building2 className={cls} aria-hidden="true" />;
    case 'factory':
      return <Factory className={cls} aria-hidden="true" />;
    case 'gauge':
      return <Gauge className={cls} aria-hidden="true" />;
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />;
  }
}

export default function ServicesAndBenefits() {
  const subsidyWhatsAppUrl = buildWhatsAppUrl(
    'नमस्कार श्रीनाथ सोलर, मला PM सूर्य घर मोफत वीज योजना व सबसिडीच्या पात्रतेबद्दल माहिती मिळवावी आहे.'
  );

  return (
    <>
      {/* SERVICES SECTION */}
      <section id="services" className="bg-[#F4F7FA] py-16 sm:py-20 lg:py-24 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold text-[#15803D]">
                {BRAND.name} · सोलर सोल्यूशन्स
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
                आमच्या सेवा
              </h2>
              <p className="mt-3 text-base text-slate-600">
                घरापासून मोठ्या औद्योगिक प्रकल्पांपर्यंत — सुरक्षित डिझाईन, इंस्टॉलेशन आणि नेट मीटरिंगची संपूर्ण सेवा.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap self-start md:self-auto rounded-lg border border-[#0B1F3A]/20 bg-white px-5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A] hover:text-white"
            >
              मोफत कोटेशन मिळवा
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-200 hover:border-[#0B1F3A]/35"
              >
                {service.image ? (
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.subtitleEn}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[16/9] w-full flex-col justify-between bg-[#0B1F3A] p-6 text-white">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#F5B700] text-[#0B1F3A]">
                        <ServiceIcon iconKey={service.iconKey} />
                      </span>
                      <span className="text-sm font-bold text-[#F5B700] tabular-nums">
                        {service.number}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-slate-200">
                      {service.subtitleEn}
                    </p>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
                    <span className="tabular-nums font-semibold text-[#EA580C]">
                      {service.number}. {service.subtitleEn}
                    </span>
                    {service.image && (
                      <span className="text-[#0B1F3A]">
                        <ServiceIcon iconKey={service.iconKey} />
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 text-xl font-bold leading-snug text-[#0B1F3A]">
                    {service.titleMr}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                    {service.descriptionMr}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <a
                      href={buildWhatsAppUrl(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#15803D] transition-colors hover:text-[#0B1F3A]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      WhatsApp वर माहिती घ्या
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE SOLAR ENERGY */}
      <section id="benefits" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
            <div className="lg:col-span-5">
              <p className="text-sm font-bold text-[#15803D]">
                सौर ऊर्जेचे फायदे
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
                सोलर का बसवावे?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 max-w-[46ch]">
                वाढत्या वीज दरांच्या युगात सौर ऊर्जा ही केवळ बचत नाही, तर तुमच्या घरासाठी,
                दुकानासाठी आणि शेतासाठी दीर्घकालीन सुरक्षित गुंतवणूक आहे.
              </p>

              <div className="mt-7 rounded-xl bg-[#F4F7FA] border border-slate-200 p-6">
                <div className="flex items-start gap-3">
                  <SunMedium className="h-6 w-6 text-[#D99B00] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-base font-bold text-[#0B1F3A]">
                      {BRAND.marathiTagline}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      एकदाच गुंतवणूक करा आणि पुढील अनेक वर्षे स्वच्छ व विश्वासार्ह सौर ऊर्जेचा लाभ घ्या.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ul className="divide-y divide-slate-200 border-y border-slate-200">
                {BENEFITS.map((item) => (
                  <li
                    key={item.titleMr}
                    className="flex items-start gap-4 py-5 sm:py-6"
                  >
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#16A34A]/10 text-[#15803D]">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#0B1F3A]">
                        {item.titleMr}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        {item.detailEn}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PM SURYA GHAR SUBSIDY SECTION */}
      <section id="subsidy" className="bg-[#0B1F3A] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/15 bg-[#123057]/75 p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="text-sm font-bold text-[#F5B700]">
                  शासकीय सोलर योजना मार्गदर्शन
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  PM सूर्य घर मोफत वीज योजना
                </h2>
                <p className="mt-4 inline-block rounded-lg bg-[#F5B700] px-4 py-2.5 text-lg sm:text-xl font-extrabold text-[#0B1F3A] tabular-nums">
                  सरकारकडून मिळवा 20% ते 40% पर्यंत सबसिडीचा लाभ!
                </p>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200">
                  ऑनलाइन अर्ज, आवश्यक कागदपत्रे आणि नेट मीटरिंग समन्वयामध्ये श्रीनाथ सोलरकडून
                  संपूर्ण मार्गदर्शन दिले जाते.
                </p>
                <p className="mt-3 max-w-2xl text-xs sm:text-sm leading-relaxed text-slate-300">
                  महत्त्वाची सूचना: सबसिडीची वास्तविक पात्रता, मर्यादा आणि लाभ हे भारत सरकार व
                  संबंधित वीज वितरण कंपनीच्या लागू असलेल्या नियमांवर आणि धोरणांवर अवलंबून असतात.
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-4">
                <a
                  href={subsidyWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-13 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#16A34A] px-6 text-base font-bold text-white transition-colors hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  सबसिडीची माहिती मिळवा
                </a>
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#0B1F3A]"
                >
                  मोफत सल्ला बुक करा
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
