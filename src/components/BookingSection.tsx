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
          {/* Left: Urgency + Commitment + Reciprocity / Risk Reversal */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF0619]">
                Rolling 3–4 Day Availability
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-[#FFFFFF] tracking-tight font-['Space_Grotesk'] text-balance">
                Lock In Your 1-on-1 Strategy Call Today
              </h2>
              <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
                Wait until next month and nothing changes. Grab an open time in the next 3 to 4 days—no account sign-up needed, and your Google Meet link arrives by email right away.
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-[#333333]">
              <div className="space-y-1">
                <p className="text-xs font-mono font-bold text-[#00FFFF]">
                  01. Claim an Open Time in the Next 3–4 Days
                </p>
                <p className="text-sm text-[#CCCCCC]">
                  Daily openings are capped and only release 3 to 4 days out (Monday through Friday) so every session gets full focus.
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-mono font-bold text-[#A0FF00]">
                  02. Write Down Your #1 Goal in the Booking Note
                </p>
                <p className="text-sm text-[#CCCCCC]">
                  Share your upcoming race date, where you feel stuck, or your IVF timeline so we spend zero time on small talk and dive straight into answers.
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-mono font-bold text-[#FF0619]">
                  03. Walk Away With Real Clarity—Either Way
                </p>
                <p className="text-sm text-[#CCCCCC]">
                  You leave knowing what has been holding you back and your best next move—whether that&apos;s the full Apex Partnership or a simpler starting step.
                </p>
              </div>
            </div>

            <p className="text-xs text-[#CCCCCC]/75">
              Zero lock-in just by booking: if your week shifts, move your time straight from your confirmation email up to 12 hours ahead.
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
