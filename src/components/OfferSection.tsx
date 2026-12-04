import React from 'react';
import { ArrowRight, Check } from 'lucide-react';

export const OfferSection: React.FC = () => {
  const deliverables = [
    {
      index: '01',
      accent: '#00FFFF',
      title: 'Clarity From Day One on What Was Holding You Back',
      description:
        'We review your training background, quick smartphone clips of how you move, and your everyday food and energy habits so you stop guessing and start fixing what matters.',
    },
    {
      index: '02',
      accent: '#FF0619',
      title: 'A Living Plan Built Around Your Real Week',
      description:
        'Your running, triathlon, strength, and nutrition adjust week by week around work travel, tired mornings, soreness, or your IVF calendar—never a rigid spreadsheet.',
    },
    {
      index: '03',
      accent: '#A0FF00',
      title: 'Direct Coach Eyes Whenever You Need Reassurance',
      description:
        'Ongoing 1-on-1 calls plus quick video form checks keep you from pushing too hard on the wrong day or letting small habits grow into missed weeks.',
    },
    {
      index: '04',
      accent: '#00FFFF',
      title: 'Peace of Mind on Race Morning or Through IVF',
      description:
        'Step up to the start line rested, fueled, and certain of your pace—or move through every phase of IVF with calm energy and direct guidance in your corner.',
    },
  ];

  const fitChecklist = [
    'You are tired of repeating generic templates that leave you faded or sore',
    'You want a breakthrough Half, Full Marathon (BQ), or triathlon finish without burning out',
    'You want calm, grounded nutrition and movement guidance through IVF and early pregnancy prep',
    'You value having one trusted partner take away the daily second-guessing',
  ];

  return (
    <section id="offer" className="py-20 bg-[#050505] border-t border-[#333333]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF0619]">
            Decision Relief · One Unified Partnership
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#FFFFFF] tracking-tight font-['Space_Grotesk'] text-balance">
            The iHeartGains <span className="text-[#00FFFF]">Apex Performance Partnership</span>
          </h2>
          <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
            Instead of piecing together conflicting videos, downloadable PDFs, and macro apps on your own, you get one trusted partner guiding your training, recovery, and nutrition for 6 to 12 months.
          </p>
        </div>

        {/* Single Flagship Offer Card */}
        <div className="p-6 sm:p-10 rounded-2xl bg-[#000000] border border-[#FF0619]/80 space-y-8">
          {/* Top Summary + Genuine Capacity Scarcity */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#333333]">
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold">
                <span className="text-[#A0FF00]">Private 1-on-1 Coaching</span>
                <span className="text-[#CCCCCC]/50">·</span>
                <span className="text-[#CCCCCC] tabular-nums">6–12 Month Transformation</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#FFFFFF] font-['Space_Grotesk']">
                Stop Second-Guessing. Start Seeing Real Progress.
              </h3>
              <p className="text-sm text-[#CCCCCC] leading-relaxed">
                Because every week is adjusted personally around your life, race goals, or IVF schedule, enrollment stays small so no client ever gets cookie-cutter attention.
              </p>
            </div>

            <div className="lg:text-right shrink-0 space-y-1">
              <div className="text-xs font-mono uppercase tracking-wider text-[#00FFFF]">
                How We Start
              </div>
              <div className="text-xl sm:text-2xl font-black text-[#FFFFFF] font-['Space_Grotesk']">
                By Strategy Call
              </div>
              <div className="text-xs text-[#A0FF00] font-mono">
                Capped Roster · 1-on-1 Attention
              </div>
            </div>
          </div>

          {/* 4 Outcome Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {deliverables.map((item) => (
              <div
                key={item.index}
                className="p-5 rounded-xl bg-[#050505] border border-[#333333] space-y-2"
              >
                <div className="text-xs font-mono font-bold" style={{ color: item.accent }}>
                  {item.index}.
                </div>
                <h4 className="text-base sm:text-lg font-bold text-[#FFFFFF] font-['Space_Grotesk']">
                  {item.title}
                </h4>
                <p className="text-sm text-[#CCCCCC] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Identity Commitment Checklist + Risk-Reversed CTA */}
          <div className="pt-6 border-t border-[#333333] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#00FFFF]">
                This Call Is For You If:
              </p>
              <ul className="space-y-2">
                {fitChecklist.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#CCCCCC]">
                    <Check className="w-4 h-4 text-[#A0FF00] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 space-y-3 lg:text-right">
              <a
                href="#schedule"
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 bg-[#FF0619] hover:bg-[#e00516] text-[#FFFFFF] font-bold text-sm px-7 py-4 rounded-xl transition-colors whitespace-nowrap"
              >
                <span>Reserve Your Strategy Call</span>
                <ArrowRight className="w-4 h-4 text-[#A0FF00]" />
              </a>
              <p className="text-xs text-[#CCCCCC]/80 leading-relaxed">
                Whether you&apos;re chasing a breakthrough finish or starting fresh as a beginner runner or IVF client, you leave the call with a clear next step—with zero pressure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
