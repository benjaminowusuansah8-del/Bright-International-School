import { ArrowRight, Settings2 } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { MEDIA } from '../data/defaultContent';

export function AboutPage() {
  const { content, navigate, setStaffEditorOpen } = useSchool();

  return (
    <div className="animate-fade-rise">
      <PageBanner
        kicker="About Our School"
        title="Guided by excellence, character, and care."
        description="Learn about our vision, mission, core values, and educational commitment to families in Kwadaso Agric Nzema, Kumasi."
        breadcrumb={[{ label: 'Home', route: 'home' }, { label: 'About Us' }]}
        action={{ label: 'Apply for Admission', route: 'admissions' }}
      />

      {/* Vision & Mission */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <p className="text-xs font-semibold text-[#8C6508] tracking-wide mb-2">Our Vision</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F3A] mb-4">
                Where we are headed
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">{content.vision}</p>
            </div>
            <div className="lg:border-l lg:border-slate-200 lg:pl-12">
              <p className="text-xs font-semibold text-[#8C6508] tracking-wide mb-2">Our Mission</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F3A] mb-4">
                How we serve our learners
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">{content.mission}</p>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              Vision, mission, and headteacher’s message contain editable placeholder text pending official
              sign-off from school leadership.
            </p>
            <button
              type="button"
              onClick={() => setStaffEditorOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#8C6508] cursor-pointer"
            >
              <Settings2 className="w-3.5 h-3.5" />
              Edit in Staff Content Editor
            </button>
          </div>
        </div>
      </section>

      {/* Headteacher's Welcome */}
      <section className="bg-[#F8F9FC] py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="aspect-[4/3] rounded-md overflow-hidden border border-slate-200 bg-white">
                <SafeImage
                  src={MEDIA.heroCampus}
                  alt="Illustrative placeholder photograph for Bright International School"
                  fallbackTitle="Official Headteacher Portrait Placeholder"
                />
              </div>
              <p className="text-xs text-slate-500 italic mt-2">
                Placeholder image — replace with an approved portrait of the Headteacher or campus.
              </p>
              <div className="mt-5 pt-4 border-t border-slate-200">
                <p className="font-serif text-lg font-semibold text-[#0B1F3A]">
                  {content.headteacherName}
                </p>
                <p className="text-sm text-slate-600">{content.headteacherTitle}</p>
              </div>
            </div>

            <div className="lg:col-span-8 max-w-2xl">
              <p className="text-xs font-semibold text-[#8C6508] tracking-wide mb-2">
                Leadership Message
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F3A] mb-6">
                Headteacher’s Welcome
              </h2>
              <div className="space-y-4 text-base text-slate-700 leading-[1.75]">
                {content.headteacherMessage.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#8C6508] tracking-wide mb-2">Core Values</p>
            <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
              Principles that shape daily school life
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {content.values.map((val, idx) => (
              <div key={val.id} className="pt-5 border-t border-[#C69214]">
                <p className="text-xs font-semibold text-[#8C6508] tabular-nums mb-2">
                  0{idx + 1}.
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#0B1F3A]">{val.title}</h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Parent Testimonials (Honest Placeholder Slots) */}
      <section className="bg-[#F8F9FC] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#8C6508] tracking-wide mb-2">
              Community Voices
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
              Parent Testimonials
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              We do not publish fabricated reviews or identifiable student details without written
              permission. These slots are reserved for verified parent reflections approved by the
              school.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.testimonials.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-dashed border-slate-300 rounded-md p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-slate-500 mb-3">
                    {item.verified ? 'Verified Testimonial' : item.roleLabel}
                  </p>
                  <p className="font-serif text-base italic text-slate-700 leading-relaxed">
                    “{item.quote}”
                  </p>
                </div>
                <p className="mt-6 pt-4 border-t border-slate-100 text-xs font-medium text-slate-600">
                  {item.parentName}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => navigate('academics')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E52] rounded-md transition-colors cursor-pointer"
            >
              Explore Academic Programmes
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('school-life')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B1F3A] border border-slate-300 hover:bg-white rounded-md transition-colors cursor-pointer"
            >
              View School Life
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
