import { ArrowRight, Info, Check } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { MEDIA } from '../data/defaultContent';

export function FutureLearningPage() {
  const { content, navigate } = useSchool();

  return (
    <div className="animate-fade-rise">
      <PageBanner
        kicker="21st-Century Readiness"
        title="Learning for the Future"
        description="Six forward-looking enrichment pillars designed to complement Ghana’s core curriculum with practical inquiry, digital responsibility, creativity, and leadership."
        breadcrumb={[{ label: 'Home', route: 'home' }, { label: 'Learning for the Future' }]}
        action={{ label: 'Enquire About Admissions', route: 'admissions' }}
      />

      {/* Transparency Notice */}
      <section className="bg-[#FBF4DE]/60 border-b border-[#C69214]/30">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-5 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#8C6508] shrink-0 mt-0.5" />
          <p className="text-sm text-[#0B1F3A] leading-relaxed">
            <strong>Important note:</strong> The areas listed below are presented as{' '}
            <strong>proposed learning areas</strong> until Bright International School confirms
            which clubs, devices, laboratories, and enrichment activities are currently offered on
            campus. School staff can update each status anytime via the Staff Content Editor.
          </p>
        </div>
      </section>

      {/* Feature visual & intro */}
      <section className="bg-white py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F3A] leading-tight">
              Balancing strong fundamentals with modern problem-solving.
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Academic excellence starts with fluent reading, sound numeracy, and disciplined study
              habits. Building on that base, 21st-century learning invites students to observe
              carefully, use technology responsibly, collaborate kindly, and serve their communities
              with confidence.
            </p>
            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              Every proposed activity is framed to be age-appropriate—from gentle curiosity and
              communication in Nursery to structured enquiry, safe digital habits, and leadership in
              Primary and JHS.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-md overflow-hidden border border-slate-200 bg-slate-100">
              <SafeImage
                src={MEDIA.futureStem}
                alt="Ghanaian junior high students collaborating with a mentor on coding and a robotics kit"
                fallbackTitle="Proposed STEM & Robotics Exploration"
              />
            </div>
            <p className="text-xs text-slate-500 italic mt-2">
              Illustrative placeholder image showing collaborative robotics and coding exploration.
            </p>
          </div>
        </div>
      </section>

      {/* Six Pillars */}
      <section className="bg-[#F8F9FC] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {content.futureLearningAreas.map((area) => (
              <article
                key={area.id}
                className="bg-white border border-slate-200 rounded-md p-7 sm:p-8 flex flex-col"
              >
                <div className="flex items-center justify-between gap-4 text-xs mb-3">
                  <span className="font-semibold text-[#8C6508] tabular-nums">
                    Pillar {area.number}
                  </span>
                  <span className="text-slate-600 font-medium">{area.status}</span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#0B1F3A] leading-snug">
                  {area.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{area.summary}</p>
                <ul className="mt-5 pt-5 border-t border-slate-100 space-y-2.5 text-sm text-slate-700 flex-1">
                  {area.focusPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#8C6508] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-12 bg-[#0B1F3A] text-white rounded-md p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
                Want to know which enrichment programmes are currently active?
              </h2>
              <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                Reach out through our Admissions Enquiry form or Contact page to speak with the school
                office about current clubs, schedules, and planned additions.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1F3A] bg-[#DFB03A] hover:bg-[#E7BE53] rounded-md transition-colors cursor-pointer"
              >
                Ask the School Office
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
