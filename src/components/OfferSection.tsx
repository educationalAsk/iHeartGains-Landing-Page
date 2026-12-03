import React from 'react';
import { ArrowRight, Check } from 'lucide-react';

export const OfferSection: React.FC = () => {
  const deliverables = [
    {
      index: '01',
      accent: '#00FFFF',
      title: 'Finally Know What Has Been Holding You Back',
      description:
        'We review your training history, a few quick phone clips of how you move, and your everyday food and energy habits so you stop guessing what needs fixing.',
    },
    {
      index: '02',
      accent: '#FF0619',
      title: 'A Plan That Adapts Around Real Life',
      description:
        'Your running, triathlon, strength, and food choices adjust week by week around work travel, tired days, soreness, or your IVF calendar—never a rigid spreadsheet.',
    },
    {
      index: '03',
      accent: '#A0FF00',
      title: 'Ongoing 1-on-1 Coaching & Quick Form Checks',
      description:
        'Regular strategy calls paired with quick video form checks whenever you need them, so you always feel confident about how hard to push and how to move.',
    },
    {
      index: '04',
      accent: '#00FFFF',
      title: 'Calm Confidence on Race Morning or Through IVF',
      description:
        'Walk up to the start line rested, fueled, and sure of your pace—or move through every stage of IVF with steady energy, gentle adjustments, and direct coach support.',
    },
  ];

  const fitChecklist = [
    'Runners ready to chase a Boston Qualifier or beat a stubborn personal best',
    'Half-Marathon and triathlon athletes tired of fading in the final stretch',
    'Active women who want calm, confident nutrition and movement support through IVF',
    'Busy people who want one trusted coach to take away all the daily guesswork',
  ];

  return (
    <section id="offer" className="py-20 bg-[#050505] border-t border-[#333333]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF0619]">
            One Complete Coaching Partnership
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#FFFFFF] tracking-tight font-['Space_Grotesk'] text-balance">
            The iHeartGains <span className="text-[#00FFFF]">Apex Performance Partnership</span>
          </h2>
          <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
            Instead of juggling scattered tips, downloadable PDFs, and confusing macro apps, you get one dedicated partner in your corner for 6 to 12 months—helping you become stronger, healthier, and more confident every week.
          </p>
        </div>

        {/* Single Flagship Offer Card */}
        <div className="p-6 sm:p-10 rounded-2xl bg-[#000000] border border-[#FF0619]/80 space-y-8">
          {/* Top Summary Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#333333]">
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold">
                <span className="text-[#A0FF00]">Flagship 1-on-1 Coaching</span>
                <span className="text-[#CCCCCC]/50">·</span>
                <span className="text-[#CCCCCC] tabular-nums">6–12 Month Transformation</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#FFFFFF] font-['Space_Grotesk']">
                Stop Guessing. Start Seeing Real Results.
              </h3>
              <p className="text-sm text-[#CCCCCC] leading-relaxed">
                Built for athletes and fertility-focused clients who want their training, strength, recovery, and nutrition working together smoothly—so progress feels natural instead of exhausting.
              </p>
            </div>

            <div className="lg:text-right shrink-0 space-y-1">
              <div className="text-xs font-mono uppercase tracking-wider text-[#00FFFF]">
                Enrollment Process
              </div>
              <div className="text-xl sm:text-2xl font-black text-[#FFFFFF] font-['Space_Grotesk']">
                By Strategy Call
              </div>
              <div className="text-xs text-[#A0FF00] font-mono">
                Limited 1-on-1 Coaching Spots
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

          {/* Fit + Single Primary CTA */}
          <div className="pt-6 border-t border-[#333333] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#00FFFF]">
                Who Thrives Inside This Partnership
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
                <span>Book Your Strategy Call</span>
                <ArrowRight className="w-4 h-4 text-[#A0FF00]" />
              </a>
              <p className="text-xs text-[#CCCCCC]/80 leading-relaxed">
                Whether you&apos;re chasing a breakthrough race or starting fresh as a beginner runner or IVF client, we map the right starting plan together on your call.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
