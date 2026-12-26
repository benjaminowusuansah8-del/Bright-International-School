import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { GalleryItem } from '../types';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';

const GALLERY_FILTERS: ('All' | GalleryItem['category'])[] = [
  'All',
  'Campus',
  'Nursery',
  'Primary',
  'JHS',
  'STEM & Learning',
  'Sports & Life',
];

export function SchoolLifePage() {
  const { content } = useSchool();
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredGallery =
    filter === 'All' ? content.gallery : content.gallery.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % filteredGallery.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + filteredGallery.length) % filteredGallery.length
        );
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightboxIdx, filteredGallery.length]);

  const activePhoto = lightboxIdx !== null ? filteredGallery[lightboxIdx] : null;

  return (
    <div className="animate-fade-rise">
      <PageBanner
        kicker="School Life & Community"
        title="Life beyond the textbook."
        description="Explore our campus photo gallery preview and proposed student clubs designed to nurture creativity, teamwork, leadership, and healthy well-being."
        breadcrumb={[{ label: 'Home', route: 'home' }, { label: 'School Life & Gallery' }]}
      />

      {/* Photo Gallery */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#8C6508] tracking-wide mb-2">
                Photo Gallery
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
                Campus & Learning Preview
              </h2>
              <p className="mt-2 text-sm text-slate-600 max-w-2xl">
                These photographs are illustrative placeholders until Bright International School
                provides its own approved images (with parental consent where identifiable students
                appear).
              </p>
            </div>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap items-center gap-1.5 mb-8 p-1.5 bg-[#F8F9FC] border border-slate-200 rounded-md w-fit">
            {GALLERY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setLightboxIdx(null);
                }}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === cat
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-slate-200/70'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group text-left bg-white border border-slate-200 rounded-md overflow-hidden hover:border-[#C69214] transition-colors flex flex-col cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex-1">
                  <p className="text-xs text-slate-500">
                    {item.category}
                    {item.isIllustrativePlaceholder ? ' · Placeholder' : ''}
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-[#0B1F3A] mt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Clubs & Extracurriculars */}
      <section className="bg-[#F8F9FC] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#8C6508] tracking-wide mb-2">
              Co-Curricular Activities
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
              Clubs & Student Enrichment
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              The clubs below represent proposed activities for student engagement. Exact club
              schedules and availability will be confirmed by school leadership each term.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.clubs.map((club) => (
              <article
                key={club.id}
                className="bg-white border border-slate-200 rounded-md p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-slate-500 mb-2">{club.level}</p>
                  <h3 className="font-serif text-xl font-semibold text-[#0B1F3A]">{club.name}</h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{club.description}</p>
                </div>
                <p className="mt-5 pt-4 border-t border-slate-100 text-xs font-medium text-[#8C6508]">
                  {club.status}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible Lightbox */}
      {activePhoto && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#071426]/92 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-md overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#0B1F3A]/85 text-white flex items-center justify-center hover:bg-[#0B1F3A] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-slate-950 aspect-[16/10]">
              <SafeImage
                src={activePhoto.image}
                alt={activePhoto.alt}
                fallbackTitle={activePhoto.title}
                className="w-full h-full object-contain"
              />
              {filteredGallery.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxIdx(
                        (lightboxIdx - 1 + filteredGallery.length) % filteredGallery.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1F3A]/80 text-white flex items-center justify-center hover:bg-[#0B1F3A] cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % filteredGallery.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1F3A]/80 text-white flex items-center justify-center hover:bg-[#0B1F3A] cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-xs text-slate-500">
                {activePhoto.category} · Photo {lightboxIdx + 1} of {filteredGallery.length}
              </p>
              <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mt-1">
                {activePhoto.title}
              </h3>
              <p className="text-sm text-slate-600 mt-1">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
