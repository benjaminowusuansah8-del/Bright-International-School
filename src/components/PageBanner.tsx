import { ArrowRight } from 'lucide-react';
import { RouteId } from '../types';
import { useSchool } from '../context/SchoolContext';

interface PageBannerProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumb?: { label: string; route?: RouteId }[];
  action?: { label: string; route: RouteId };
}

export function PageBanner({ kicker, title, description, breadcrumb, action }: PageBannerProps) {
  const { navigate } = useSchool();

  return (
    <section className="bg-[#0B1F3A] text-white border-b border-[#C69214]/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-14 sm:py-16 lg:py-20">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
              {breadcrumb.map((item, idx) => (
                <li key={item.label} className="flex items-center gap-2">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#DFB03A]">
                      /
                    </span>
                  )}
                  {item.route ? (
                    <button
                      type="button"
                      onClick={() => navigate(item.route!)}
                      className="hover:text-white underline-offset-4 hover:underline transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <span className="text-white/90">{item.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-wider text-[#DFB03A] mb-3">{kicker}</p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.15] tracking-tight text-white">
              {title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {description}
            </p>
          </div>
          {action && (
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => navigate(action.route)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1F3A] bg-[#DFB03A] hover:bg-[#E7BE53] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {action.label}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
