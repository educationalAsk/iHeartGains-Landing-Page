import React, { useMemo } from 'react';
import { Calendar as CalendarIcon, ExternalLink, ShieldCheck } from 'lucide-react';

export type BookingMode = 'free' | '30' | '45' | '60';

interface BookingSectionProps {
  selectedMode: BookingMode;
  onModeChange: (mode: BookingMode) => void;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  selectedMode,
  onModeChange,
}) => {
  const env = (import.meta as any).env || {};
  const urlFree = (env.VITE_APPOINTMENT_SCHEDULE_URL_FREE || '').trim();
  const url30 = (env.VITE_APPOINTMENT_SCHEDULE_URL_30 || '').trim();
  const url45 = (env.VITE_APPOINTMENT_SCHEDULE_URL_45 || '').trim();
  const url60 = (env.VITE_APPOINTMENT_SCHEDULE_URL_60 || '').trim();
  const defaultUrl = (env.VITE_APPOINTMENT_SCHEDULE_URL || '').trim();

  const hasDedicatedUrls = Boolean(urlFree || url30 || url45 || url60);

  const activeScheduleUrl = useMemo(() => {
    if (selectedMode === 'free' && urlFree) return urlFree;
    if (selectedMode === '30' && url30) return url30;
    if (selectedMode === '45' && url45) return url45;
    if (selectedMode === '60' && url60) return url60;
    return defaultUrl || url60 || url45 || url30 || urlFree;
  }, [selectedMode, urlFree, url30, url45, url60, defaultUrl]);

  return (
    <section id="schedule" className="py-20 bg-[#000000] border-t border-[#333333]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Clear Booking Expectations & Sales Reassurance */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF0619]">
                Direct Workspace Scheduling
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-[#FFFFFF] tracking-tight font-['Space_Grotesk'] text-balance">
                Lock In Your 1-on-1 Strategy Call
              </h2>
              <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
                Pick an open slot directly on the iHeartGains calendar. No account sign-up, no monthly commitment, and your Google Meet link is emailed automatically.
              </p>
            </div>

            {selectedMode === 'free' && (
              <div className="p-4 rounded-xl bg-[#050505] border border-[#A0FF00]/70 space-y-1">
                <p className="text-xs font-mono font-bold text-[#A0FF00]">
                  Free 30-Min Intro Call Selected
                </p>
                <p className="text-xs text-[#CCCCCC] leading-relaxed">
                  Type <strong className="text-[#FFFFFF]">&ldquo;Beginner Runner Intro&rdquo;</strong> or{' '}
                  <strong className="text-[#FFFFFF]">&ldquo;Fertility Intro&rdquo;</strong> in your booking note so we tailor the prequel to your next step.
                </p>
              </div>
            )}

            <div className="space-y-4 pt-2 border-t border-[#333333]">
              <div className="space-y-1">
                <p className="text-xs font-mono font-bold text-[#00FFFF]">
                  01. Choose Your Time
                </p>
                <p className="text-sm text-[#CCCCCC]">
                  Live openings update straight from Google Calendar—Monday through Friday, conflict-free.
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-mono font-bold text-[#A0FF00]">
                  02. Share Your Goal or 3 Topics
                </p>
                <p className="text-sm text-[#CCCCCC]">
                  Note whether you are booking the Free 30-Min Intro (beginner runner or fertility prequel), a race/IVF build, or your 3 À La Carte topics.
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-mono font-bold text-[#FF0619]">
                  03. Walk Away With a Clear Plan
                </p>
                <p className="text-sm text-[#CCCCCC]">
                  Leave the call knowing your exact next move—whether a simple starting roadmap or a deeper race/IVF strategy.
                </p>
              </div>
            </div>

            {hasDedicatedUrls && (
              <div className="pt-2 space-y-2">
                <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#CCCCCC]">
                  Select Session Type
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { key: 'free' as BookingMode, label: 'Free Intro · 30m' },
                    { key: '30' as BookingMode, label: '30 min · $95' },
                    { key: '45' as BookingMode, label: '45 min · $140' },
                    { key: '60' as BookingMode, label: '60 min · $175–$185' },
                  ].map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => onModeChange(opt.key)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-bold tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                        selectedMode === opt.key
                          ? opt.key === 'free'
                            ? 'bg-[#A0FF00] text-[#000000]'
                            : 'bg-[#FF0619] text-[#FFFFFF]'
                          : 'bg-[#050505] text-[#CCCCCC] border border-[#333333] hover:border-[#00FFFF]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <p className="text-xs text-[#CCCCCC]/75">
              Plans change? Reschedule directly from your confirmation email up to 12 hours ahead with zero penalty.
            </p>
          </div>

          {/* Right: Embedded Google Calendar Appointment Schedule */}
          <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-[#050505] border border-[#333333] space-y-4">
            {activeScheduleUrl ? (
              <>
                <div className="rounded-xl overflow-hidden bg-[#FFFFFF] border border-[#333333]">
                  <iframe
                    src={activeScheduleUrl}
                    title="iHeartGains Google Calendar Appointment Schedule"
                    className="w-full h-[640px] border-0"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#CCCCCC]">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#00FFFF]" />
                    <span>Instant Google Meet link emailed upon confirmation</span>
                  </span>
                  <a
                    href={activeScheduleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#00FFFF] hover:text-[#A0FF00] font-semibold"
                  >
                    <span>Open booking page in new tab</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </>
            ) : (
              <div className="p-8 rounded-xl bg-[#000000] border border-dashed border-[#333333] text-center space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#050505] border border-[#FF0619] text-[#FF0619] flex items-center justify-center mx-auto">
                  <CalendarIcon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-[#FFFFFF] font-['Space_Grotesk']">
                  Google Workspace Appointment Schedule
                </h3>
                <p className="text-xs text-[#CCCCCC] max-w-md mx-auto leading-relaxed">
                  Add your Google Calendar Appointment Schedule embed URL as{' '}
                  <code className="text-[#00FFFF] font-mono">VITE_APPOINTMENT_SCHEDULE_URL</code>{' '}
                  in Cloudflare Pages and redeploy to display your live booking calendar here.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
