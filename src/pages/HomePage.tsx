import { ArrowRight, Calendar, MapPin, Phone, Mail, Lock, MessageSquare } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { MEDIA } from '../data/defaultContent';
import { SafeImage } from '../components/SafeImage';

export function HomePage() {
  const { content, navigate } = useSchool();

  return (
    <div className="animate-fade-rise">
      {/* HERO SECTION */}
      <section className="relative bg-[#071426] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={MEDIA.heroCampus}
            alt="Ghanaian students walking together with books across a sunlit school courtyard"
            className="w-full h-full object-cover object-center"
            fallbackTitle="Bright International School Campus"
            eager
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#071426]/92 via-[#0B1F3A]/72 to-[#0B1F3A]/35"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24 sm:py-32 lg:py-36">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#DFB03A] tracking-wide mb-4">
              Kwadaso Agric Nzema, Kumasi · Nursery through JHS
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[58px] font-semibold leading-[1.1] tracking-tight text-white">
              {content.motto}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              An internationally inspired Ghanaian school community dedicated to academic excellence,
              creativity, discipline, and strong character from the earliest years through Junior High
              School.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('admissions')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#0B1F3A] bg-[#DFB03A] hover:bg-[#E7BE53] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Apply for Admission
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('academics')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white border border-white/40 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Our Programmes
              </button>
            </div>
            <p className="mt-8 text-xs text-slate-300/90">
              Illustrative preview photography shown until official school images are supplied.
            </p>
          </div>
        </div>
      </section>

      {/* WELCOME SECTION */}
      <section className="bg-white py-20 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#8C6508] tracking-wide mb-3">
                Welcome to Bright International School
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F3A] leading-tight">
                {content.welcomeHeadline}
              </h2>
              <div className="mt-6 space-y-4 text-base text-slate-600 leading-relaxed max-w-2xl">
                {content.welcomeBody.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#8C6508] transition-colors cursor-pointer"
                >
                  Read our Vision & Mission
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('portal')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0B1F3A] transition-colors cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5 text-[#8C6508]" />
                  School Portal · Coming Soon
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 lg:pt-8 border-t lg:border-t-0 lg:border-l border-slate-200 pt-8 lg:pl-12">
              {content.values.map((val, idx) => (
                <div key={val.id}>
                  <p className="text-xs font-semibold text-[#8C6508] tabular-nums mb-1.5">
                    0{idx + 1}.
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">{val.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{val.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMME CARDS */}
      <section className="bg-[#F8F9FC] py-20 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#8C6508] tracking-wide mb-2">
                Academic Pathways
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
                Nursery through Junior High School
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('academics')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#8C6508] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Compare all levels
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.programmes.map((prog) => (
              <article
                key={prog.id}
                className="bg-white border border-slate-200 rounded-md overflow-hidden flex flex-col hover:border-[#C69214] transition-colors"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <SafeImage
                    src={prog.image}
                    alt={prog.imageAlt}
                    fallbackTitle={prog.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs text-slate-500 mb-2">
                    {prog.shortLabel} · Ghana Curriculum Pathway
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#0B1F3A]">{prog.name}</h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed flex-1">{prog.tagline}</p>
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => navigate(prog.id)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#8C6508] transition-colors cursor-pointer"
                    >
                      Explore {prog.shortLabel}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 21ST-CENTURY LEARNING SPOTLIGHT */}
      <section className="bg-white py-20 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#8C6508] tracking-wide mb-2">
                  Proposed Enrichment Framework
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F3A] leading-tight">
                  Learning for the Future
                </h2>
                <p className="mt-4 text-base text-slate-600 leading-relaxed">
                  Alongside core Ghanaian curriculum subjects, we propose six forward-looking
                  learning areas to prepare young people for thoughtful citizenship and modern work.
                  Each area is marked as proposed until confirmed by school leadership.
                </p>
              </div>

              <div className="mt-8">
                <div className="aspect-[4/3] rounded-md overflow-hidden border border-slate-200 bg-slate-100">
                  <SafeImage
                    src={MEDIA.futureStem}
                    alt="Ghanaian students collaborating on a small tabletop robotics kit and laptop"
                    fallbackTitle="Proposed STEM & Robotics Learning"
                  />
                </div>
                <p className="text-xs text-slate-500 mt-2 italic">
                  Illustrative preview: proposed collaborative STEM and coding activity.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between">
              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {content.futureLearningAreas.map((area) => (
                  <div key={area.id} className="py-5 flex items-start justify-between gap-6">
                    <div>
                      <p className="text-xs text-slate-500 mb-1">
                        <span className="font-semibold text-[#8C6508] tabular-nums">{area.number}</span>
                        {' · '}
                        {area.status}
                      </p>
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#0B1F3A]">
                        {area.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{area.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => navigate('future-learning')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E52] rounded-md transition-colors cursor-pointer"
                >
                  Explore Learning for the Future
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHOTO GALLERY PREVIEW */}
      <section className="bg-[#F8F9FC] py-20 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#8C6508] tracking-wide mb-2">
                School Life & Gallery Preview
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
                A glimpse into learning and community
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Placeholder documentary photographs reflecting the Ghanaian school setting until official
                campus photos are supplied.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('school-life')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#8C6508] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open full gallery & clubs
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <button
              type="button"
              onClick={() => navigate('school-life')}
              className="md:col-span-8 group text-left rounded-md overflow-hidden border border-slate-200 bg-white cursor-pointer"
            >
              <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                <SafeImage
                  src={MEDIA.schoolLife}
                  alt="Ghanaian students enjoying outdoor sports on a sunlit school field"
                  fallbackTitle="Outdoor Sports & Community"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-4">
                <span className="text-sm font-semibold text-[#0B1F3A]">
                  Sports, teamwork & outdoor community life
                </span>
                <span className="text-xs text-slate-500 shrink-0">Placeholder</span>
              </div>
            </button>

            <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-6">
              {[
                { src: MEDIA.nursery, alt: 'Nursery learning', title: 'Early Years discovery' },
                { src: MEDIA.jhsScience, alt: 'JHS science practical', title: 'Practical science enquiry' },
              ].map((tile) => (
                <button
                  key={tile.title}
                  type="button"
                  onClick={() => navigate('school-life')}
                  className="group text-left rounded-md overflow-hidden border border-slate-200 bg-white cursor-pointer flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <SafeImage
                      src={tile.src}
                      alt={tile.alt}
                      fallbackTitle={tile.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="px-4 py-3 text-xs font-semibold text-[#0B1F3A]">{tile.title}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NEWS & UPCOMING EVENTS */}
      <section className="bg-white py-20 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Latest News */}
            <div className="lg:col-span-7">
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs font-semibold text-[#8C6508] tracking-wide mb-2">Updates</p>
                  <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">School News</h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('news')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#8C6508] cursor-pointer"
                >
                  All news
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {content.news.slice(0, 3).map((item) => (
                  <article key={item.id} className="py-6">
                    <p className="text-xs text-slate-500">
                      {item.category} · {item.date}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mt-1.5">
                      <button
                        type="button"
                        onClick={() => navigate('news')}
                        className="text-left hover:text-[#8C6508] transition-colors cursor-pointer"
                      >
                        {item.title}
                      </button>
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                  </article>
                ))}
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="lg:col-span-5">
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs font-semibold text-[#8C6508] tracking-wide mb-2">Calendar</p>
                  <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">Upcoming Events</h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('news')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#8C6508] cursor-pointer"
                >
                  Full calendar
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                {content.events.slice(0, 3).map((evt) => (
                  <div
                    key={evt.id}
                    className="p-5 rounded-md bg-[#F8F9FC] border border-slate-200"
                  >
                    <div className="flex items-center gap-2 text-xs font-medium text-[#8C6508]">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>
                        {evt.dateLabel} · {evt.timeLabel}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#0B1F3A] mt-2">
                      {evt.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">{evt.description}</p>
                    <p className="text-xs text-slate-500 mt-2">{evt.location}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL ADMISSIONS INVITATION & CONTACT SUMMARY */}
      <section className="bg-[#0B1F3A] text-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#DFB03A] tracking-wide mb-3">
                Admissions & Enquiries
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight text-white">
                Begin a conversation about your child’s education.
              </h2>
              <p className="mt-4 text-base text-slate-200 leading-relaxed max-w-2xl">
                We welcome admissions enquiries for Nursery, Primary, and Junior High School. Submit
                an enquiry online or request a campus visit in Kwadaso Agric Nzema, Kumasi.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => navigate('admissions')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B1F3A] bg-[#DFB03A] hover:bg-[#E7BE53] rounded-md transition-colors cursor-pointer"
                >
                  Apply for Admission
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white border border-white/35 hover:bg-white/10 rounded-md transition-colors cursor-pointer"
                >
                  Contact the School Office
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-white/15 pt-8 lg:pt-0 lg:pl-10 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#DFB03A] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Campus Location</p>
                  <p className="text-slate-300 mt-0.5">
                    {content.contact.addressLine}, {content.contact.cityRegion}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#DFB03A] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Telephone</p>
                  <p className="text-slate-300 mt-0.5">
                    <a
                      href={`tel:${content.contact.phoneDisplay.replace(/[^\d+]/g, '')}`}
                      className="hover:text-[#DFB03A] underline-offset-4 hover:underline transition-colors"
                    >
                      {content.contact.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#DFB03A] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Email</p>
                  <p className="text-slate-300 mt-0.5 break-all">
                    <a
                      href={`mailto:${content.contact.emailDisplay}`}
                      className="hover:text-[#DFB03A] underline-offset-4 hover:underline transition-colors"
                    >
                      {content.contact.emailDisplay}
                    </a>
                  </p>
                </div>
              </div>
              {content.contact.whatsappNumber.replace(/\D/g, '').length >= 9 && (
                <div className="flex items-start gap-3">
                  <MessageSquare className="w-5 h-5 text-[#DFB03A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">WhatsApp</p>
                    <p className="text-slate-300 mt-0.5">
                      <a
                        href={`https://wa.me/${content.contact.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
                          'Hello Bright International School, I would like to enquire about admissions.'
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#DFB03A] hover:text-white underline-offset-4 hover:underline transition-colors"
                      >
                        Chat on WhatsApp ({content.contact.phoneDisplay})
                      </a>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
