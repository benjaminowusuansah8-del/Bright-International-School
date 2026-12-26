import { useState } from 'react';
import { Lock, BookOpen, CalendarCheck, FileBarChart2, Megaphone, Library, ArrowRight } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { PageBanner } from '../components/PageBanner';

type RoleView = 'parents' | 'students' | 'teachers';

const ROLE_FEATURES: Record<
  RoleView,
  { heading: string; summary: string; modules: { icon: typeof BookOpen; title: string; desc: string }[] }
> = {
  parents: {
    heading: 'Planned Parent & Guardian Access',
    summary:
      'A secure, private view allowing verified parents and guardians to stay closely connected with their child’s attendance, term progress, and school notices.',
    modules: [
      { icon: CalendarCheck, title: 'Attendance Updates', desc: 'Daily presence summaries and absence notifications.' },
      { icon: FileBarChart2, title: 'Results & Report Cards', desc: 'Secure access to published end-of-term reports and teacher remarks.' },
      { icon: Megaphone, title: 'School Announcements', desc: 'Official circulars, term calendars, and PTA meeting reminders.' },
      { icon: BookOpen, title: 'Homework Overview', desc: 'Visibility into assigned classwork and submission timelines.' },
    ],
  },
  students: {
    heading: 'Planned Student Access',
    summary:
      'An age-appropriate digital workspace supporting organised study habits, homework tracking, and supervised reading resources.',
    modules: [
      { icon: BookOpen, title: 'Homework & Assignments', desc: 'Clear weekly task lists and class instructions.' },
      { icon: Library, title: 'Digital Library', desc: 'Curated reading materials, revision guides, and approved learning links.' },
      { icon: Megaphone, title: 'Class Notices', desc: 'Reminders for projects, clubs, and school assemblies.' },
      { icon: FileBarChart2, title: 'Progress Summaries', desc: 'Personal academic reflection and goal tracking.' },
    ],
  },
  teachers: {
    heading: 'Planned Teacher & Staff Access',
    summary:
      'Streamlined tools for authorised faculty to record attendance, publish assignments, share notices, and prepare student progress reports securely.',
    modules: [
      { icon: CalendarCheck, title: 'Class Registers', desc: 'Digital daily attendance tracking linked to parent alerts.' },
      { icon: FileBarChart2, title: 'Assessment & Reports', desc: 'Continuous assessment entry and report card generation.' },
      { icon: BookOpen, title: 'Lesson & Homework Sharing', desc: 'Post class notes, exercises, and study resources.' },
      { icon: Megaphone, title: 'Direct Circulars', desc: 'Draft announcements pending school administration approval.' },
    ],
  },
};

export function PortalPage() {
  const { navigate } = useSchool();
  const [role, setRole] = useState<RoleView>('parents');
  const active = ROLE_FEATURES[role];

  return (
    <div className="animate-fade-rise">
      <PageBanner
        kicker="Future Expansion · Coming Soon"
        title="School Portal"
        description="Planned secure entry point for parents, students, and teachers to access attendance, results, report cards, homework, announcements, and a digital library."
        breadcrumb={[{ label: 'Home', route: 'home' }, { label: 'School Portal (Coming Soon)' }]}
      />

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          {/* Status Banner */}
          <div className="p-6 sm:p-8 rounded-md bg-[#FBF4DE]/65 border border-[#C69214]/40 flex items-start gap-4 mb-12">
            <Lock className="w-6 h-6 text-[#8C6508] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B1F3A]">
                Coming Soon — Separate Secure Integration Required
              </h2>
              <p className="text-sm text-slate-700 mt-2 leading-relaxed max-w-3xl">
                The School Portal is intentionally inactive on this public website. No login form is
                shown and no real student records are stored or displayed here. Launching this
                portal requires a dedicated, authenticated school management backend with encrypted
                storage, role-based access control, and verified user accounts.
              </p>
            </div>
          </div>

          {/* Role Preview Selector */}
          <div className="mb-8 flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F8F9FC] border border-slate-200 rounded-md w-fit">
            {[
              { id: 'parents' as const, label: 'Parents & Guardians' },
              { id: 'students' as const, label: 'Students' },
              { id: 'teachers' as const, label: 'Teachers & Staff' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setRole(item.id)}
                className={`px-4 py-2 text-sm font-medium rounded-sm transition-colors cursor-pointer ${
                  role === item.id
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mb-10 max-w-2xl">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F3A]">
              {active.heading}
            </h3>
            <p className="mt-2 text-base text-slate-600 leading-relaxed">{active.summary}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {active.modules.map((mod) => {
              const Icon = mod.icon;
              return (
                <div key={mod.title} className="p-6 rounded-md bg-[#F8F9FC] border border-slate-200">
                  <Icon className="w-5 h-5 text-[#8C6508] mb-3" />
                  <h4 className="font-serif text-lg font-semibold text-[#0B1F3A]">{mod.title}</h4>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{mod.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              In the meantime, please contact the school office directly for academic reports or
              parent enquiries.
            </p>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E52] rounded-md transition-colors cursor-pointer"
            >
              Contact the School Office
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
