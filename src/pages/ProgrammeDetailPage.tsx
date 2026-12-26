import { ArrowRight, Clock, FileText, Check } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { ProgrammeId } from '../types';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';

interface ProgrammeDetailPageProps {
  programmeId: ProgrammeId;
}

export function ProgrammeDetailPage({ programmeId }: ProgrammeDetailPageProps) {
  const { content, navigate } = useSchool();
  const prog = content.programmes.find((p) => p.id === programmeId) ?? content.programmes[0];

  return (
    <div className="animate-fade-rise">
      <PageBanner
        kicker={`Academics · ${prog.ageRange}`}
        title={prog.name}
        description={prog.tagline}
        breadcrumb={[
          { label: 'Home', route: 'home' },
          { label: 'Academics', route: 'academics' },
          { label: prog.shortLabel },
        ]}
        action={{ label: `Enquire for ${prog.shortLabel}`, route: 'admissions' }}
      />

      {/* Level Switch Tabs */}
      <div className="bg-[#F8F9FC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-3 flex items-center gap-2 overflow-x-auto">
          {content.programmes.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              className={`px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                item.id === prog.id
                  ? 'bg-[#0B1F3A] text-white'
                  : 'text-slate-600 hover:bg-slate-200/70 hover:text-[#0B1F3A]'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      {/* Overview & Photo */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">
                Overview & Learning Approach
              </h2>
              <p className="mt-4 text-base text-slate-700 leading-relaxed">{prog.overview}</p>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">{prog.approach}</p>
            </div>

            <div className="pt-6 border-t border-slate-200">
              <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mb-2">
                Ghana Curriculum Alignment
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{prog.curriculumNote}</p>
            </div>

            <div className="pt-6 border-t border-slate-200 flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#8C6508] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#0B1F3A]">School Hours</h3>
                <p className="text-sm text-slate-600 mt-1">{prog.schoolHours}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-md overflow-hidden border border-slate-200 bg-slate-100">
              <SafeImage src={prog.image} alt={prog.imageAlt} fallbackTitle={prog.name} />
            </div>
            <p className="text-xs text-slate-500 italic mt-2">
              Illustrative placeholder photograph — to be replaced with official school photography.
            </p>
          </div>
        </div>
      </section>

      {/* Subjects, Activities & Skills */}
      <section className="bg-[#F8F9FC] py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-white border border-slate-200 rounded-md p-6">
            <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mb-4">
              Subjects & Learning Areas
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {prog.subjects.map((subj) => (
                <li key={subj} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#8C6508] shrink-0 mt-0.5" />
                  <span>{subj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-md p-6">
            <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mb-4">
              Age-Appropriate Activities
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {prog.activities.map((act) => (
                <li key={act} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#8C6508] shrink-0 mt-0.5" />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-md p-6">
            <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mb-4">
              Skills Developed
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {prog.skillsDeveloped.map((skill) => (
                <li key={skill} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#8C6508] shrink-0 mt-0.5" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Downloadable Resources Placeholder Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F3A]">
              Downloadable Resources
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Official PDF handbooks, calendars, and book lists will appear here once uploaded by
              the school (requires file hosting or CMS integration).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {prog.resources.map((res) => (
              <div
                key={res.title}
                className="p-5 rounded-md border border-dashed border-slate-300 bg-[#F8F9FC] flex items-start gap-4"
              >
                <FileText className="w-5 h-5 text-[#8C6508] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#0B1F3A]">{res.title}</p>
                  <p className="text-xs text-[#8C6508] font-medium mt-0.5">{res.status}</p>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{res.note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              Interested in enrolling your child in the {prog.name}? No tuition fees are published
              until confirmed by the school.
            </p>
            <button
              type="button"
              onClick={() => navigate('admissions')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B1F3A] bg-[#DFB03A] hover:bg-[#C69214] hover:text-white rounded-md transition-colors cursor-pointer"
            >
              Submit Admissions Enquiry
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
