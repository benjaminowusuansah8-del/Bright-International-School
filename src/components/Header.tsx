import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { RouteId } from '../types';
import { SchoolCrest } from './SchoolCrest';

const ACADEMICS_ROUTES: { id: RouteId; label: string; note: string }[] = [
  { id: 'academics', label: 'Programmes Overview', note: 'All levels & curriculum note' },
  { id: 'nursery', label: 'Nursery', note: 'Early Years foundation' },
  { id: 'primary', label: 'Primary School', note: 'BPS 1–6 framework' },
  { id: 'jhs', label: 'Junior High School', note: 'JHS 1–3 preparation' },
];

export function Header() {
  const { route, navigate, content } = useSchool();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [academicsOpen, setAcademicsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setAcademicsOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAcademicsOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleNav = (id: RouteId) => {
    setAcademicsOpen(false);
    setMobileOpen(false);
    navigate(id);
  };

  const isAcademicsActive = ['academics', 'nursery', 'primary', 'jhs'].includes(route);

  const linkClass = (active: boolean) =>
    `text-sm font-medium whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors cursor-pointer ${
      active
        ? 'text-[#0B1F3A] border-[#C69214]'
        : 'text-slate-600 border-transparent hover:text-[#0B1F3A] hover:border-slate-300'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Crest & Single-line Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 text-left shrink-0 whitespace-nowrap cursor-pointer focus-visible:outline-[#C69214]"
          aria-label="Bright International School Home"
        >
          <SchoolCrest className="w-8 h-9 shrink-0" />
          <span className="font-serif text-[17px] sm:text-[19px] font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap">
            {content.schoolName}
          </span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          <button type="button" onClick={() => handleNav('about')} className={linkClass(route === 'about')}>
            About
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setAcademicsOpen((v) => !v)}
              aria-expanded={academicsOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 ${linkClass(isAcademicsActive)}`}
            >
              Academics
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  academicsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {academicsOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-2 w-64 bg-white border border-slate-200 rounded-md shadow-lg py-2 z-50"
              >
                {ACADEMICS_ROUTES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="menuitem"
                    onClick={() => handleNav(item.id)}
                    className={`w-full text-left px-4 py-2.5 transition-colors cursor-pointer ${
                      route === item.id ? 'bg-[#FBF4DE]/60 text-[#0B1F3A]' : 'hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <div className="text-sm font-semibold">{item.label}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{item.note}</div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNav('future-learning')}
            className={linkClass(route === 'future-learning')}
          >
            Future Learning
          </button>

          <button
            type="button"
            onClick={() => handleNav('school-life')}
            className={linkClass(route === 'school-life')}
          >
            School Life
          </button>

          <button type="button" onClick={() => handleNav('news')} className={linkClass(route === 'news')}>
            News
          </button>

          <button type="button" onClick={() => handleNav('contact')} className={linkClass(route === 'contact')}>
            Contact
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('admissions')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] bg-[#DFB03A] hover:bg-[#C69214] hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Apply Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-200 text-[#0B1F3A] hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <nav aria-label="Mobile navigation" className="px-5 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
            {[
              { id: 'home' as RouteId, label: 'Home' },
              { id: 'about' as RouteId, label: 'About Us' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-3 py-3 text-base font-medium rounded-md cursor-pointer ${
                  route === item.id ? 'bg-[#F8F9FC] text-[#0B1F3A] font-semibold' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="py-2 border-y border-slate-100 my-1">
              <p className="px-3 pb-1 text-xs font-semibold text-slate-500">Academic Programmes</p>
              {ACADEMICS_ROUTES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full text-left px-5 py-2.5 text-sm rounded-md cursor-pointer ${
                    route === item.id ? 'bg-[#F8F9FC] text-[#0B1F3A] font-semibold' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {[
              { id: 'future-learning' as RouteId, label: 'Learning for the Future' },
              { id: 'school-life' as RouteId, label: 'School Life & Gallery' },
              { id: 'news' as RouteId, label: 'News & Events' },
              { id: 'contact' as RouteId, label: 'Contact Us' },
              { id: 'portal' as RouteId, label: 'School Portal (Coming Soon)' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-3 py-3 text-base font-medium rounded-md cursor-pointer ${
                  route === item.id ? 'bg-[#F8F9FC] text-[#0B1F3A] font-semibold' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="pt-3">
              <button
                type="button"
                onClick={() => handleNav('admissions')}
                className="w-full py-3 px-4 text-center text-sm font-semibold text-[#0B1F3A] bg-[#DFB03A] hover:bg-[#C69214] hover:text-white rounded-md transition-colors cursor-pointer"
              >
                Apply for Admission
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
