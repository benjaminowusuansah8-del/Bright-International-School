import { useState } from 'react';
import { Calendar, MapPin, Settings2 } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { NewsItem } from '../types';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';

export function NewsEventsPage() {
  const { content, setStaffEditorOpen } = useSchool();
  const [view, setView] = useState<'all' | 'news' | 'events'>('all');
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  return (
    <div className="animate-fade-rise">
      <PageBanner
        kicker="School Communications"
        title="News & Upcoming Events"
        description="Official updates, announcements, and term calendar reminders from Bright International School. Sample entries are clearly marked until updated by staff."
        breadcrumb={[{ label: 'Home', route: 'home' }, { label: 'News & Events' }]}
      />

      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
            <div className="flex items-center gap-1 p-1 bg-[#F8F9FC] border border-slate-200 rounded-md">
              {[
                { id: 'all' as const, label: 'All Updates' },
                { id: 'news' as const, label: `News (${content.news.length})` },
                { id: 'events' as const, label: `Events (${content.events.length})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setView(tab.id)}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    view === tab.id
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setStaffEditorOpen(true)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B1F3A] border border-slate-300 hover:border-[#C69214] px-3.5 py-2 rounded-md transition-colors cursor-pointer"
            >
              <Settings2 className="w-3.5 h-3.5 text-[#8C6508]" />
              Add or Edit News & Events
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* News List */}
            {(view === 'all' || view === 'news') && (
              <div className={view === 'all' ? 'lg:col-span-7' : 'lg:col-span-12'}>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F3A] mb-6">
                  Announcements & News
                </h2>
                {content.news.length === 0 ? (
                  <p className="text-sm text-slate-500">No news items published yet.</p>
                ) : (
                  <div className="space-y-6">
                    {content.news.map((item) => (
                      <article
                        key={item.id}
                        className="border border-slate-200 rounded-md overflow-hidden bg-white flex flex-col sm:flex-row"
                      >
                        {item.image && (
                          <div className="sm:w-48 shrink-0 aspect-[4/3] sm:aspect-auto bg-slate-100">
                            <SafeImage
                              src={item.image}
                              alt={item.imageAlt ?? item.title}
                              fallbackTitle={item.title}
                            />
                          </div>
                        )}
                        <div className="p-6 flex flex-col flex-1">
                          <p className="text-xs text-slate-500">
                            {item.category} · {item.date}
                          </p>
                          <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mt-1.5">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                            {selectedNews?.id === item.id ? item.body : item.summary}
                          </p>
                          <div className="mt-4">
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedNews((prev) => (prev?.id === item.id ? null : item))
                              }
                              className="text-xs font-semibold text-[#0B1F3A] hover:text-[#8C6508] underline underline-offset-4 cursor-pointer"
                            >
                              {selectedNews?.id === item.id ? 'Show less' : 'Read full notice'}
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Events List */}
            {(view === 'all' || view === 'events') && (
              <div className={view === 'all' ? 'lg:col-span-5' : 'lg:col-span-12'}>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F3A] mb-6">
                  Upcoming Events
                </h2>
                {content.events.length === 0 ? (
                  <p className="text-sm text-slate-500">No upcoming events scheduled yet.</p>
                ) : (
                  <div className="space-y-4">
                    {content.events.map((evt) => (
                      <article
                        key={evt.id}
                        className="p-6 rounded-md bg-[#F8F9FC] border border-slate-200"
                      >
                        <p className="text-xs font-semibold text-[#8C6508]">{evt.category}</p>
                        <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mt-1">
                          {evt.title}
                        </h3>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                          {evt.description}
                        </p>
                        <div className="mt-4 pt-3 border-t border-slate-200 space-y-1.5 text-xs text-slate-600">
                          <p className="flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5 text-[#8C6508]" />
                            <span>
                              {evt.dateLabel} · {evt.timeLabel}
                            </span>
                          </p>
                          <p className="flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-[#8C6508]" />
                            <span>{evt.location}</span>
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
