import React from 'react';
import { ArrowRight, Check } from 'lucide-react';

export const OfferSection: React.FC = () => {
  const deliverables = [
    {
      index: '01',
      accent: '#00FFFF',
      title: 'Full Biomechanical & Metabolic Intake',
      description:
        'Complete smartphone stride and lift video audit, injury and tissue-load history, plus a fueling and endocrine/metabolic baseline.',
    },
    {
      index: '02',
      accent: '#FF0619',
      title: 'Rolling Week-by-Week Adaptive Programming',
      description:
        'Custom running, triathlon, and strength training adjusted continuously around work travel, HRV, soreness, or IVF and cycle phases—zero static templates.',
    },
    {
      index: '03',
      accent: '#A0FF00',
      title: 'Ongoing 1-on-1 Calls & Unlimited Form Checks',
      description:
        'Regular 1-on-1 strategy calls paired with ongoing asynchronous video stride and lifting reviews whenever you need coaching eyes.',
    },
    {
      index: '04',
      accent: '#00FFFF',
      title: 'Race-Day & IVF Execution Command',
      description:
        'Gut-tested 60–90g/hr fueling and sodium targets, individualized 14–21 day tapers, cycle-calibrated movement adjustments, and direct messaging access.',
    },
  ];

  const fitChecklist = [
    'Marathoners targeting a Boston Qualifier or major breakthrough PR',
    'Half-Marathon, 70.3, and Ironman athletes fixing Mile 20 or T2 blow-ups',
    'Active women balancing training, gut health, and IVF or fertility timelines',
    'Time-crunched athletes wanting total decision relief and direct coach access',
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
            Instead of piecing together scattered tips, PDF templates, and generic macro apps, you get one unified performance team in your corner for 6 to 12 months.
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
                <span className="text-[#CCCCCC] tabular-nums">6–12 Month Partnership</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#FFFFFF] font-['Space_Grotesk']">
                Total Decision Relief &amp; Peak Execution
              </h3>
              <p className="text-sm text-[#CCCCCC] leading-relaxed">
                Built for athletes and fertility-focused clients who want their endurance training, biomechanics, strength pairing, and metabolic nutrition engineered as one adaptive system.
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

          {/* 4 Core Pillars of the Partnership */}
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
                Who This Partnership Is Built For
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
                Whether you&apos;re ready for the full Apex Partnership or starting as a beginner runner or IVF client, we diagnose your best next step together on the call.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
