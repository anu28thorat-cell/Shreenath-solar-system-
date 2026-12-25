import { useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/siteData';

type FormState = {
  fullName: string;
  mobile: string;
  city: string;
  projectType: 'Home' | 'Commercial' | 'Industrial';
  monthlyBill: string;
  message: string;
};

type FormErrors = Partial<Record<'fullName' | 'mobile' | 'city', string>>;

const INITIAL_FORM: FormState = {
  fullName: '',
  mobile: '',
  city: 'Karad',
  projectType: 'Home',
  monthlyBill: '',
  message: '',
};

const PROJECT_TYPE_LABELS: Record<FormState['projectType'], string> = {
  Home: 'घरगुती (Home)',
  Commercial: 'व्यावसायिक (Commercial)',
  Industrial: 'औद्योगिक (Industrial)',
};

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const directWhatsAppUrl = buildWhatsAppUrl(
    'नमस्कार श्रीनाथ सोलर, मला मोफत सोलर कन्सल्टेशन व कोटेशनसाठी संपर्क साधायचा आहे.'
  );

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) {
      next.fullName = 'कृपया तुमचे पूर्ण नाव लिहा.';
    }
    const digitsOnly = form.mobile.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      next.mobile = 'कृपया वैध 10 अंकी मोबाईल नंबर टाका.';
    }
    if (!form.city.trim()) {
      next.city = 'कृपया तुमचे शहर किंवा गाव लिहा.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const cleanMobile = form.mobile.replace(/\D/g, '').slice(-10);
    const lines = [
      'नमस्कार श्रीनाथ सोलर (SHRINATH SOLAR),',
      'मला मोफत सोलर कन्सल्टेशन आणि कोटेशन हवे आहे.',
      '',
      `नाव: ${form.fullName.trim()}`,
      `मोबाईल नंबर: ${cleanMobile}`,
      `शहर / ठिकाण: ${form.city.trim()}`,
      `प्रकल्प प्रकार: ${PROJECT_TYPE_LABELS[form.projectType]}`,
      `मासिक वीज बिल: ${form.monthlyBill.trim() || 'सांगितलेले नाही'}`,
    ];

    if (form.message.trim()) {
      lines.push(`संदेश: ${form.message.trim()}`);
    }

    const messageText = lines.join('\n');
    const url = buildWhatsAppUrl(messageText);

    setSubmittedMessage(messageText);
    setSubmittedUrl(url);
    setCopied(false);

    // Programmatically trigger a safe new-tab link anchor without using window.open/alert
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="bg-[#F4F7FA] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Direct Company Contact Info & Google Maps */}
          <div className="lg:col-span-5">
            <p className="text-sm font-bold text-[#15803D]">
              {BRAND.name} · थेट संपर्क
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
              आजच संपर्क करा!
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              तुमच्या घरासाठी, दुकानासाठी किंवा कारखान्यासाठी योग्य सोलर सिस्टीमची माहिती व
              मोफत साइट व्हिजिटसाठी थेट कॉल करा किंवा WhatsApp वर मेसेज पाठवा.
            </p>

            <div className="mt-7 space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
              <div>
                <p className="text-xs font-medium text-slate-500">कंपनी</p>
                <p className="mt-0.5 text-lg font-extrabold text-[#0B1F3A]">
                  {BRAND.name}
                </p>
              </div>
              <div className="border-t border-slate-100 pt-4">
                <p className="text-xs font-medium text-slate-500">संस्थापक</p>
                <p className="mt-0.5 text-base font-bold text-[#0B1F3A]">
                  {BRAND.founder} ({BRAND.founderDesignation})
                </p>
              </div>
              <div className="border-t border-slate-100 pt-4">
                <p className="text-xs font-medium text-slate-500">मोबाईल नंबर</p>
                <a
                  href={BRAND.phoneHref}
                  className="mt-0.5 inline-flex items-center gap-2 text-xl font-extrabold text-[#0B1F3A] hover:text-[#15803D] tabular-nums"
                >
                  <Phone className="h-5 w-5 text-[#EA580C]" aria-hidden="true" />
                  {BRAND.phoneDisplay}
                </a>
              </div>
              <div className="border-t border-slate-100 pt-4">
                <p className="text-xs font-medium text-slate-500">ठिकाण</p>
                <p className="mt-0.5 inline-flex items-center gap-2 text-base font-semibold text-[#0B1F3A]">
                  <MapPin className="h-4 w-4 text-[#EA580C] shrink-0" aria-hidden="true" />
                  {BRAND.locationFull}
                </p>
                <div className="mt-2.5">
                  <a
                    href={BRAND.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#0B1F3A]"
                  >
                    Google Maps वर ठिकाण पहा
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <a
                href={BRAND.phoneHref}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0B1F3A] px-5 text-sm font-bold text-white transition-colors hover:bg-[#123057] tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                CALL NOW
              </a>
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#16A34A] px-5 text-sm font-bold text-white transition-colors hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WHATSAPP
              </a>
            </div>
          </div>

          {/* Right Column: Validated Customer Enquiry Form -> WhatsApp */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
              <h3 className="text-2xl font-extrabold text-[#0B1F3A]">
                Get Free Quote / सोलर चौकशी फॉर्म
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                माहिती भरल्यानंतर तुमची चौकशी थेट <strong className="text-[#0B1F3A]">SHRINATH SOLAR</strong> च्या
                अधिकृत WhatsApp नंबरवर (<span className="tabular-nums font-semibold">{BRAND.phoneDisplay}</span>) पाठवण्यासाठी तयार होईल.
              </p>

              {submittedUrl ? (
                <div className="mt-6 rounded-xl border border-[#16A34A]/30 bg-emerald-50/70 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-[#15803D] mt-0.5" aria-hidden="true" />
                    <div>
                      <h4 className="text-lg font-bold text-[#0B1F3A]">
                        तुमचा WhatsApp मेसेज तयार आहे!
                      </h4>
                      <p className="mt-1 text-sm text-slate-700">
                        जर WhatsApp आपोआप उघडले नसेल, तर खालील बटणावर क्लिक करून मेसेज त्वरित पाठवा.
                      </p>
                    </div>
                  </div>

                  <pre className="mt-4 whitespace-pre-wrap rounded-lg border border-slate-200 bg-white p-4 font-sans text-sm leading-relaxed text-slate-800">
                    {submittedMessage}
                  </pre>

                  <div className="mt-5 flex flex-col sm:flex-row flex-wrap gap-3">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#16A34A] px-6 text-sm font-bold text-white transition-colors hover:bg-[#15803D]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp वर मेसेज पाठवा
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-slate-50"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy Message
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedUrl(null)}
                      className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 text-sm font-semibold text-slate-600 transition-colors hover:text-[#0B1F3A]"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      माहिती बदला
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-sm font-semibold text-[#0B1F3A]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm({ ...form, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        placeholder="उदा. राजेश पाटील"
                        className={`mt-1.5 w-full rounded-lg border bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-[#0B1F3A] ${
                          errors.fullName ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-mobile"
                        className="block text-sm font-semibold text-[#0B1F3A]"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="enquiry-mobile"
                        type="tel"
                        required
                        inputMode="numeric"
                        autoComplete="tel"
                        value={form.mobile}
                        onChange={(e) => {
                          setForm({ ...form, mobile: e.target.value });
                          if (errors.mobile) setErrors({ ...errors, mobile: undefined });
                        }}
                        placeholder="10 अंकी मोबाईल नंबर"
                        className={`mt-1.5 w-full rounded-lg border bg-white px-4 py-3 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:outline-2 focus:outline-[#0B1F3A] ${
                          errors.mobile ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.mobile && (
                        <p className="mt-1 text-xs font-medium text-red-600">{errors.mobile}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-city"
                        className="block text-sm font-semibold text-[#0B1F3A]"
                      >
                        City / Location *
                      </label>
                      <input
                        id="enquiry-city"
                        type="text"
                        required
                        value={form.city}
                        onChange={(e) => {
                          setForm({ ...form, city: e.target.value });
                          if (errors.city) setErrors({ ...errors, city: undefined });
                        }}
                        placeholder="उदा. Karad, Satara"
                        className={`mt-1.5 w-full rounded-lg border bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-[#0B1F3A] ${
                          errors.city ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.city && (
                        <p className="mt-1 text-xs font-medium text-red-600">{errors.city}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-type"
                        className="block text-sm font-semibold text-[#0B1F3A]"
                      >
                        Solar Project Type
                      </label>
                      <select
                        id="enquiry-type"
                        value={form.projectType}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            projectType: e.target.value as FormState['projectType'],
                          })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-2 focus:outline-[#0B1F3A]"
                      >
                        <option value="Home">Home (घरगुती)</option>
                        <option value="Commercial">Commercial (व्यावसायिक)</option>
                        <option value="Industrial">Industrial (औद्योगिक)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-bill"
                      className="block text-sm font-semibold text-[#0B1F3A]"
                    >
                      Monthly Electricity Bill (₹)
                    </label>
                    <input
                      id="enquiry-bill"
                      type="text"
                      value={form.monthlyBill}
                      onChange={(e) => setForm({ ...form, monthlyBill: e.target.value })}
                      placeholder="उदा. ₹2,500 / ₹10,000"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-[#0B1F3A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-sm font-semibold text-[#0B1F3A]"
                    >
                      Message
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="तुमची गरज किंवा प्रश्न येथे लिहा (उदा. PM सूर्य घर सबसिडी, छताचा आकार इ.)"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-[#0B1F3A]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-lg bg-[#F5B700] px-6 text-base font-extrabold text-[#0B1F3A] transition-colors duration-150 hover:bg-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    Get Free Solar Consultation
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
