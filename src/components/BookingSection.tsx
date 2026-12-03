import React from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';

const DEFAULT_SCHEDULE_URL =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ231FcUUC50sn1K_idm8qMIbZdZcc-juyf7jXQbL9MFDHBIaAYkSq5dBg5BOYurDWVKNu4rFD6E?gv=true';

function normalizeScheduleUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  try {
    const url = new URL(trimmed);
    if (
      url.hostname === 'calendar.google.com' &&
      url.pathname.startsWith('/appointments/schedules/')
    ) {
      url.pathname = `/calendar${url.pathname}`;
    }
    if (url.hostname === 'calendar.google.com' && !url.searchParams.has('gv')) {
      url.searchParams.set('gv', 'true');
    }
    return url.toString();
  } catch {
    return trimmed;
  }
}

export const BookingSection: React.FC = () => {
  const env = (import.meta as any).env || {};
  const rawUrl = (
    env.VITE_APPOINTMENT_SCHEDULE_URL ||
    env.VITE_APPOINTMENT_SCHEDULE_URL_FREE ||
    env.VITE_APPOINTMENT_SCHEDULE_URL_60 ||
    env.VITE_APPOINTMENT_SCHEDULE_URL_45 ||
    env.VITE_APPOINTMENT_SCHEDULE_URL_30 ||
    DEFAULT_SCHEDULE_URL
  ).trim();

  const embedUrl = normalizeScheduleUrl(rawUrl);
  const directUrl = embedUrl.replace(/([?&])gv=true(&|$)/, (_, sep, end) =>
    end === '&' ? sep : ''
  );

  return (
    <section id="schedule" className="py-20 bg-[#000000] border-t border-[#333333]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Clear Outcome-Driven Call Expectations */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF0619]">
                Your First Step
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-[#FFFFFF] tracking-tight font-['Space_Grotesk'] text-balance">
                Book Your 1-on-1 Strategy Call
              </h2>
              <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
                Pick an open time directly on the iHeartGains calendar. No account sign-up needed, and your Google Meet link arrives by email right away.
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-[#333333]">
              <div className="space-y-1">
                <p className="text-xs font-mono font-bold text-[#00FFFF]">
                  01. Pick a Time in the Next 3–4 Days
                </p>
                <p className="text-sm text-[#CCCCCC]">
                  Open times release 3 to 4 days ahead (Monday through Friday) straight from Google Calendar so spots stay fresh and focused.
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-mono font-bold text-[#A0FF00]">
                  02. Tell Us Where You Want to Go
                </p>
                <p className="text-sm text-[#CCCCCC]">
                  Drop a quick note with your goal race, what feels stuck right now, or your IVF timeline so we can focus on what matters most to you.
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-mono font-bold text-[#FF0619]">
                  03. Leave With Clarity and a Real Next Step
                </p>
                <p className="text-sm text-[#CCCCCC]">
                  We talk through what has been holding you back and decide together whether the Apex Performance Partnership—or a simpler starting step—is your best fit.
                </p>
              </div>
            </div>

            <p className="text-xs text-[#CCCCCC]/75">
              Something come up? You can move your time straight from your confirmation email up to 12 hours ahead with no hassle.
            </p>
          </div>

          {/* Right: Embedded Google Calendar Appointment Schedule */}
          <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-[#050505] border border-[#333333] space-y-4">
            <div className="rounded-xl overflow-hidden bg-[#FFFFFF] border border-[#333333]">
              <iframe
                src={embedUrl}
                title="iHeartGains Google Calendar Appointment Schedule"
                className="w-full h-[660px] border-0"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#CCCCCC]">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#00FFFF]" />
                <span>Instant Google Meet link emailed upon confirmation</span>
              </span>
              <a
                href={directUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#000000] border border-[#333333] hover:border-[#00FFFF] text-[#00FFFF] hover:text-[#A0FF00] font-semibold transition-colors whitespace-nowrap"
              >
                <span>Open Booking Page Directly</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
