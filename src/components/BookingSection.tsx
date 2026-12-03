import React from 'react';
import { Calendar as CalendarIcon, ExternalLink, ShieldCheck } from 'lucide-react';

export const BookingSection: React.FC = () => {
  const env = (import.meta as any).env || {};
  const activeScheduleUrl = (
    env.VITE_APPOINTMENT_SCHEDULE_URL ||
    env.VITE_APPOINTMENT_SCHEDULE_URL_FREE ||
    env.VITE_APPOINTMENT_SCHEDULE_URL_60 ||
    env.VITE_APPOINTMENT_SCHEDULE_URL_45 ||
    env.VITE_APPOINTMENT_SCHEDULE_URL_30 ||
    ''
  ).trim();

  return (
    <section id="schedule" className="py-20 bg-[#000000] border-t border-[#333333]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Single-Offer Qualification Call Copy */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF0619]">
                Direct Workspace Scheduling
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-[#FFFFFF] tracking-tight font-['Space_Grotesk'] text-balance">
                Book Your 1-on-1 Strategy Call
              </h2>
              <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
                Pick an open slot directly on the iHeartGains calendar. No third-party login required, and your Google Meet link is emailed immediately.
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-[#333333]">
              <div className="space-y-1">
                <p className="text-xs font-mono font-bold text-[#00FFFF]">
                  01. Choose an Open Time
                </p>
                <p className="text-sm text-[#CCCCCC]">
                  Live availability syncs straight from Google Calendar—Monday through Friday, conflict-free.
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-mono font-bold text-[#A0FF00]">
                  02. Share Your Goal in the Booking Note
                </p>
                <p className="text-sm text-[#CCCCCC]">
                  Include your upcoming race target, starting level, or IVF/fertility timeline so we hit the ground running.
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-mono font-bold text-[#FF0619]">
                  03. Build the Right Path Together
                </p>
                <p className="text-sm text-[#CCCCCC]">
                  We diagnose your top bottleneck live on the call and decide together if the Apex Performance Partnership—or a tailored starting scope—fits your goals.
                </p>
              </div>
            </div>

            <p className="text-xs text-[#CCCCCC]/75">
              Need to adjust your time? Reschedule directly from your confirmation email up to 12 hours ahead with zero penalty.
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
