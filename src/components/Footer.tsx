import { Mail, MapPin, Phone, MessageSquare, Lock, Settings2 } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { RouteId } from '../types';
import { SchoolCrest } from './SchoolCrest';

export function Footer() {
  const { navigate, content, setStaffEditorOpen } = useSchool();

  const quickLinks: { label: string; route: RouteId }[] = [
    { label: 'Home', route: 'home' },
    { label: 'About Us', route: 'about' },
    { label: 'Learning for the Future', route: 'future-learning' },
    { label: 'School Life & Gallery', route: 'school-life' },
    { label: 'News & Events', route: 'news' },
    { label: 'Admissions', route: 'admissions' },
    { label: 'Contact Us', route: 'contact' },
  ];

  const academicLinks: { label: string; route: RouteId }[] = [
    { label: 'Programmes Overview', route: 'academics' },
    { label: 'Nursery Programme', route: 'nursery' },
    { label: 'Primary School', route: 'primary' },
    { label: 'Junior High School (JHS)', route: 'jhs' },
  ];

  const hasWhatsapp = content.contact.whatsappNumber.replace(/\D/g, '').length >= 9;
  const whatsappUrl = hasWhatsapp
    ? `https://wa.me/${content.contact.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
        'Hello Bright International School, I would like to enquire about admissions.'
      )}`
    : undefined;

  return (
    <footer className="bg-[#071426] text-slate-200 border-t border-[#C69214]/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-3 text-left cursor-pointer"
            >
              <SchoolCrest className="w-9 h-10 shrink-0" variant="gold" />
              <span className="font-serif text-lg font-semibold text-white leading-tight">
                {content.schoolName}
              </span>
            </button>
            <p className="mt-4 text-sm font-medium text-[#DFB03A]">{content.motto}</p>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Serving learners from Nursery through Junior High School (JHS) in Kwadaso Agric Nzema,
              Kumasi, Ghana.
            </p>
            <p className="mt-4 text-xs text-slate-400">
              Crest and photography shown are placeholders pending the school’s official assets.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-sans text-sm font-semibold text-white mb-4">Explore</h2>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => navigate(link.route)}
                    className="text-slate-300 hover:text-[#DFB03A] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Programmes & Portal */}
          <div>
            <h2 className="font-sans text-sm font-semibold text-white mb-4">Academics & Portal</h2>
            <ul className="space-y-2.5 text-sm">
              {academicLinks.map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => navigate(link.route)}
                    className="text-slate-300 hover:text-[#DFB03A] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-white/10">
              <button
                type="button"
                onClick={() => navigate('portal')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#DFB03A] hover:text-white transition-colors cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                School Portal · Coming Soon
              </button>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Planned future access for parents, students, and teachers.
              </p>
            </div>
          </div>

          {/* Contact Summary */}
          <div>
            <h2 className="font-sans text-sm font-semibold text-white mb-4">Location & Contact</h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DFB03A] shrink-0 mt-0.5" />
                <span>
                  {content.contact.addressLine}, {content.contact.cityRegion}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#DFB03A] shrink-0 mt-0.5" />
                <a
                  href={`tel:${content.contact.phoneDisplay.replace(/[^\d+]/g, '')}`}
                  className="hover:text-[#DFB03A] transition-colors"
                >
                  {content.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#DFB03A] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${content.contact.emailDisplay}`}
                  className="break-all hover:text-[#DFB03A] transition-colors"
                >
                  {content.contact.emailDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#DFB03A] shrink-0 mt-0.5" />
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#DFB03A] hover:underline"
                  >
                    Chat on WhatsApp
                  </a>
                ) : (
                  <span className="text-slate-400">WhatsApp link activates once official number is added</span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {content.schoolName}. Kwadaso Agric Nzema, Kumasi, Ghana.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => navigate('admissions')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Notice
            </button>
            <button
              type="button"
              onClick={() => setStaffEditorOpen(true)}
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#DFB03A] transition-colors cursor-pointer"
            >
              <Settings2 className="w-3.5 h-3.5" />
              Staff Content Editor
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
