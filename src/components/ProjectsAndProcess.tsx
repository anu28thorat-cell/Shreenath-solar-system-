import { useEffect, useState } from 'react';
import {
  Calculator,
  ChevronLeft,
  ChevronRight,
  Expand,
  FileCheck2,
  SearchCheck,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  PROCESS_STEPS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
} from '../data/siteData';
import ImageWithFallback from './ImageWithFallback';

function ProcessIcon({ iconKey }: { iconKey: (typeof PROCESS_STEPS)[number]['iconKey'] }) {
  const cls = 'h-5 w-5';
  switch (iconKey) {
    case 'search':
      return <SearchCheck className={cls} aria-hidden="true" />;
    case 'calculator':
      return <Calculator className={cls} aria-hidden="true" />;
    case 'fileCheck':
      return <FileCheck2 className={cls} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
  }
}

export default function ProjectsAndProcess() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const activeItem =
    lightboxIndex !== null && visibleItems[lightboxIndex]
      ? visibleItems[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const handleCategoryChange = (cat: ProjectCategory) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  return (
    <>
      {/* PROJECTS & GALLERY SECTION */}
      <section id="projects" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold text-[#15803D]">
                घरगुती · व्यावसायिक · औद्योगिक
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
                आमचे सोलर प्रोजेक्ट
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600">
                प्रत्येक प्रकारच्या रूफटॉप सोलर प्रकल्पाची संदर्भ गॅलरी. कोणताही फोटो मोठ्या स्वरूपात पाहण्यासाठी त्यावर क्लिक करा.
              </p>
            </div>

            {/* Interactive Category Filter Buttons */}
            <div
              role="tablist"
              aria-label="Filter solar project categories"
              className="flex flex-wrap items-center gap-1 rounded-xl bg-[#F4F7FA] p-1 border border-slate-200 self-start"
            >
              {PROJECT_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#0B1F3A] text-white'
                        : 'text-slate-700 hover:text-[#0B1F3A] hover:bg-white/70'
                    }`}
                  >
                    {cat.labelMr}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, idx) => (
              <figure
                key={item.id}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-200 hover:border-[#0B1F3A]/40"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open ${item.titleMr} in gallery viewer`}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F5B700]"
                >
                  <ImageWithFallback
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-[#0B1F3A]/0 transition-colors duration-200 group-hover:bg-[#0B1F3A]/25" />
                  <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1F3A]/85 text-white opacity-90 transition-opacity group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="p-5">
                  <p className="text-xs font-semibold text-[#15803D]">
                    {item.categoryLabelMr}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[#0B1F3A]">
                    {item.titleMr}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.descriptionMr}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="mt-6 text-xs sm:text-sm text-slate-500">
            टीप: वरील छायाचित्रे सोलर प्रकल्प प्रकारांचे संदर्भ म्हणून दर्शवली आहेत. कंपनीचे प्रत्यक्ष पूर्ण झालेले फोटो येथे सहज जोडता येतील.
          </p>
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.titleMr}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071426]/92 p-4 sm:p-6 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#0B1F3A] shadow-2xl border border-white/15"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 text-white">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#F5B700]">
                  {activeItem.categoryLabelMr} · {lightboxIndex + 1} / {visibleItems.length}
                </p>
                <h3 className="truncate text-base sm:text-lg font-bold text-white">
                  {activeItem.titleMr}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-black">
              <div className="aspect-[16/10] w-full">
                <img
                  src={activeItem.image}
                  alt={activeItem.alt}
                  className="h-full w-full object-contain"
                />
              </div>

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1F3A]/80 text-white border border-white/20 hover:bg-[#F5B700] hover:text-[#0B1F3A] transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                    }
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1F3A]/80 text-white border border-white/20 hover:bg-[#F5B700] hover:text-[#0B1F3A] transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 text-slate-200">
              <p className="text-sm leading-relaxed">{activeItem.descriptionMr}</p>
              <p className="mt-1 text-xs text-slate-400">{activeItem.noteMr}</p>
            </div>
          </div>
        </div>
      )}

      {/* WORKING PROCESS SECTION */}
      <section id="process" className="bg-[#F4F7FA] py-16 sm:py-20 lg:py-24 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#15803D]">
              सोपी आणि पारदर्शक कार्यपद्धती
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
              काम करण्याची प्रक्रिया
            </h2>
            <p className="mt-3 text-base text-slate-600">
              पहिल्या साइट व्हिजिटपासून नेट मीटरिंग सुरू होईपर्यंत 5 सोप्या टप्प्यांत संपूर्ण काम.
            </p>
          </div>

          <ol className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((item) => (
              <li
                key={item.step}
                className="relative flex flex-col rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#0B1F3A] text-[#F5B700]">
                    <ProcessIcon iconKey={item.iconKey} />
                  </span>
                  <span className="text-lg font-extrabold text-[#EA580C] tabular-nums">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold leading-snug text-[#0B1F3A]">
                  {item.titleMr}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.descriptionMr}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
