import React from 'react';
import { ArrowRight } from 'lucide-react';

interface SessionsSectionProps {
  onSelectFreeIntro: () => void;
}

export const SessionsSection: React.FC<SessionsSectionProps> = ({ onSelectFreeIntro }) => {
  const sessions = [
    {
      title: 'Goal & Performance Strategy Call',
      duration: '30 min',
      price: '$95',
      kicker: 'Fast Clarity',
      accent: '#00FFFF',
      description:
        'Ideal for 5K to Half Marathon runners, Sprint Triathletes, or breaking a single training bottleneck with practical pacing and weekly schedule fixes.',
    },
    {
      title: 'Biomechanics or Race-Day Peak',
      duration: '45 min',
      price: '$140',
      kicker: 'Video Audit or Taper Plan',
      accent: '#A0FF00',
      description:
        'Choose either a video stride/lift review to eliminate movement leaks, OR a custom marathon/70.3/Ironman taper, bike wattage, and fueling plan.',
    },
    {
      title: 'Comprehensive or Fertility Strategy',
      duration: '60 min',
      price: '$185',
      kicker: 'Full Architecture',
      accent: '#FF0619',
      description:
        'Our deepest 1-on-1 session for complete athletic limiter diagnostics or More Than Macros IVF, gut health, and metabolic hormone strategy.',
    },
  ];

  const customTopics = [
    'Race-day pacing & split targets',
    '14–21 day personalized taper design',
    'Triathlon wattage & T2 transitions',
    'Time-crunched weekly priority mapping',
    'Video running stride or lift review',
    'Strength pairing without leg fatigue',
    'Joint & tissue load guardrails',
    '60–90g/hr carb & sweat-sodium fueling',
    'Food matrix, gut health & IVF timing',
  ];

  return (
    <section id="sessions" className="py-20 bg-[#050505] border-t border-[#333333]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF0619]">
            Simple, Transparent Sessions
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#FFFFFF] tracking-tight font-['Space_Grotesk'] text-balance">
            Pay for Answers You Need—<span className="text-[#00FFFF]">Never a Monthly Lock-In</span>
          </h2>
          <p className="text-sm sm:text-base text-[#CCCCCC]">
            Start with a free 30-minute prequel call if you are brand new, or jump straight into the session built for your goal.
          </p>
        </div>

        {/* Special Free 30-Minute Prequel CTA for Beginner Runners & Potential Fertility Clients */}
        <div
          id="free-intro"
          className="p-6 sm:p-8 rounded-2xl bg-[#000000] border border-[#A0FF00]/75 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold">
              <span className="text-[#A0FF00]">First Step Prequel</span>
              <span className="text-[#CCCCCC]/50">·</span>
              <span className="text-[#FFFFFF] tabular-nums">30 min · Free ($0)</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-[#FFFFFF] font-['Space_Grotesk'] text-balance">
              Beginner Runner or Potential Fertility Client? Start With a Free 30-Minute Strategy Call.
            </h3>

            <p className="text-sm text-[#CCCCCC] leading-relaxed">
              Not sure which deep-dive session fits you yet? Use this free 30-minute prequel to review where you are starting from, identify your top bottleneck, and map out whether a focused $95–$185 strategy call makes sense next—zero sales pressure.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-2 text-xs sm:text-sm text-[#CCCCCC]">
              <p>
                <strong className="text-[#00FFFF]">Beginner Runners:</strong> Build early pacing confidence, avoid overuse aches, and set a realistic first-race roadmap.
              </p>
              <p>
                <strong className="text-[#FF0619]">Potential IVF &amp; Fertility Clients:</strong> Walk through your timeline, nutrition questions, and fitness load before committing to a full build.
              </p>
            </div>

            <button
              type="button"
              onClick={onSelectFreeIntro}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#A0FF00] hover:bg-[#8ee600] text-[#000000] font-black text-sm px-6 py-3.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Claim Free 30-Min Intro Call</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Core 3 Paid Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sessions.map((session) => (
            <div
              key={session.title}
              className="p-6 rounded-2xl bg-[#000000] border border-[#333333] flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="font-bold" style={{ color: session.accent }}>
                    {session.kicker}
                  </span>
                  <span className="text-[#CCCCCC] tabular-nums">{session.duration}</span>
                </div>

                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-lg font-bold text-[#FFFFFF] font-['Space_Grotesk']">
                    {session.title}
                  </h3>
                  <span className="text-2xl font-black text-[#FFFFFF] font-mono tabular-nums shrink-0">
                    {session.price}
                  </span>
                </div>

                <p className="text-sm text-[#CCCCCC] leading-relaxed">
                  {session.description}
                </p>
              </div>

              <a
                href="#schedule"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] hover:text-[#A0FF00] transition-colors whitespace-nowrap"
              >
                <span>Reserve This Session</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#FF0619]" />
              </a>
            </div>
          ))}
        </div>

        {/* Featured Custom 3-Subject Consult Copy Block */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#000000] border border-[#FF0619]/70 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono font-bold">
              <span className="text-[#A0FF00]">Build Your Own</span>
              <span className="text-[#CCCCCC]/50">·</span>
              <span className="text-[#CCCCCC] tabular-nums">60 min · $175</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-[#FFFFFF] font-['Space_Grotesk'] text-balance">
              The À La Carte 3-Subject Consult
            </h3>

            <p className="text-sm text-[#CCCCCC] leading-relaxed">
              Want a little of everything? Pick any three topics from the list and bring them straight to your booking note. We spend the full hour solving your top three priorities—no templates, no fluff.
            </p>

            <div className="pt-2">
              <a
                href="#schedule"
                className="inline-flex items-center gap-2 bg-[#FF0619] hover:bg-[#e00516] text-[#FFFFFF] font-bold text-sm px-6 py-3 rounded-xl transition-colors whitespace-nowrap"
              >
                <span>Book a 3-Subject Consult ($175)</span>
                <ArrowRight className="w-4 h-4 text-[#A0FF00]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#00FFFF] mb-3">
              Pick Any 3 Topics For Your Call
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm text-[#CCCCCC]">
              {customTopics.map((topic, idx) => (
                <li key={topic} className="flex items-baseline gap-2">
                  <span className="font-mono text-[11px] text-[#A0FF00] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
