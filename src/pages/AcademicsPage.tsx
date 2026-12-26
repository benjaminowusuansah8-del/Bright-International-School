import { ArrowRight, Clock, BookOpen } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';

export function AcademicsPage() {
  const { content, navigate } = useSchool();

  return (
    <div className="animate-fade-rise">
      <PageBanner
        kicker="Academic Programmes"
        title="Coherent learning from Nursery through JHS."
        description="Explore each stage of learning at Bright International School. Curriculum details are prepared for alignment with Ghana’s education framework and will be finalized by school staff."
        breadcrumb={[{ label: 'Home', route: 'home' }, { label: 'Academics' }]}
        action={{ label: 'Apply for Admission', route: 'admissions' }}
      />

      {/* Level Switcher Cards */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-16">
          {content.programmes.map((prog, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={prog.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-16 border-b border-slate-200 last:border-b-0 last:pb-0"
              >
                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[4/3] rounded-md overflow-hidden border border-slate-200 bg-slate-100">
                    <SafeImage
                      src={prog.image}
                      alt={prog.imageAlt}
                      fallbackTitle={prog.name}
                    />
                  </div>
                  <p className="text-xs text-slate-500 italic mt-2">
                    Illustrative preview image — to be replaced with official school photography.
                  </p>
                </div>

                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
                  <p className="text-xs font-semibold text-[#8C6508] mb-2">
                    Stage 0{index + 1} · {prog.ageRange}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
                    {prog.name}
                  </h2>
                  <p className="mt-4 text-base text-slate-600 leading-relaxed">{prog.overview}</p>

                  <div className="mt-6 space-y-2.5 text-sm text-slate-700">
                    <div className="flex items-start gap-2.5">
                      <BookOpen className="w-4 h-4 text-[#8C6508] shrink-0 mt-0.5" />
                      <span>
                        <strong>Core subjects & areas:</strong> {prog.subjects.slice(0, 4).join(', ')}
                        {prog.subjects.length > 4 ? ' and more' : ''}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-[#8C6508] shrink-0 mt-0.5" />
                      <span>
                        <strong>School hours:</strong> {prog.schoolHours}
                      </span>
                    </div>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => navigate(prog.id)}
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E52] rounded-md transition-colors cursor-pointer"
                    >
                      View {prog.shortLabel} Programme Details
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Curriculum & Integrity Note */}
      <section className="bg-[#F8F9FC] py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F3A]">
              Accurate, verified school information
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-2xl">
              To maintain transparency for parents and guardians, this website does not invent
              accreditation badges, examination results, tuition fees, or unverified facilities.
              Official fee schedules, GES/NaCCA alignment documents, and downloadable term guides
              should be requested directly from the school office or uploaded once confirmed.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate('future-learning')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1F3A] bg-white border border-slate-300 hover:border-[#C69214] rounded-md transition-colors cursor-pointer"
            >
              Learning for the Future
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
