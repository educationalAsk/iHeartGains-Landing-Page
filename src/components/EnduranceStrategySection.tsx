import React from 'react';
import { ArrowRight } from 'lucide-react';
import enduranceImg from '../assets/images/endurance_running_marathon_1793932153088.jpg';

export const EnduranceStrategySection: React.FC = () => {
  const pillars = [
    {
      index: '01',
      kicker: '5K · 10K · Sprint Triathlon',
      accent: '#00FFFF',
      title: 'Run Fast Without Giving Up Your Life',
      body: "Stop going out too hard in mile one, running out of gas halfway, or burning 15 hours a week chasing generic workouts. You follow a focused schedule built around your biggest opportunity so you finish sharp and still have energy for work and family.",
    },
    {
      index: '02',
      kicker: 'Half Marathon · Marathon (BQ) · Long-Course Triathlon',
      accent: '#FF0619',
      title: 'Protect All Those Months of Training From a Mile 20 Crash',
      body: "Nothing hurts worse than training for 4 months only to cramp, get an upset stomach, or lose pace off the bike. We dial in pacing you can hold, fueling your stomach tolerates comfortably, and a pre-race ease-up matched to your body so you arrive fresh.",
    },
    {
      index: '03',
      kicker: 'Running Form · Strength · Staying Healthy',
      accent: '#A0FF00',
      title: 'Spot Hidden Form Habits Before They Sideline You',
      body: "Send a few quick phone clips of your run or lifts. You'll catch small movement habits before they turn into nagging calf, knee, or hip pain—and add targeted strength that gives you springy legs on run days instead of heavy soreness.",
    },
  ];

  return (
    <section id="endurance" className="py-20 bg-[#050505] border-t border-[#333333]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Editorial Intro: Blame Removal + Reason Why */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 flex order-2 lg:order-1">
            <div className="w-full rounded-2xl overflow-hidden border border-[#333333] bg-[#000000] min-h-[280px]">
              <img
                src={enduranceImg}
                alt="Runner maintaining strong, relaxed form on the road"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center space-y-5 order-1 lg:order-2">
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#00FFFF]">
              It Isn&apos;t Your Effort—It&apos;s Your Strategy
            </p>

            <h2 className="text-3xl sm:text-4xl font-black text-[#FFFFFF] tracking-tight font-['Space_Grotesk'] text-balance">
              Stop Wasting Another Season <span className="text-[#FF0619]">Fading Late or Getting Hurt.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
              When hard-working runners stall out or get injured, they usually blame their willpower or think they need more miles. In reality, they are following plans written for a stranger&apos;s recovery speed, joints, and schedule. Once you fix the right two or three pieces for <em>your</em> body, every mile gets lighter—and your race times finally reflect the work you put in.
            </p>

            <div className="pt-1">
              <a
                href="#schedule"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#A0FF00] hover:text-[#00FFFF] transition-colors whitespace-nowrap"
              >
                <span>Pinpoint what has been slowing you down on a 1-on-1 call</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* 3 Specific Outcome Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.index}
              className="p-6 rounded-2xl bg-[#000000] border border-[#333333] space-y-3"
            >
              <div className="flex items-center gap-2 text-xs font-mono font-bold">
                <span style={{ color: pillar.accent }}>{pillar.index}.</span>
                <span className="text-[#CCCCCC]/80">{pillar.kicker}</span>
              </div>

              <h3 className="text-xl font-bold text-[#FFFFFF] font-['Space_Grotesk']">
                {pillar.title}
              </h3>

              <p className="text-sm text-[#CCCCCC] leading-relaxed">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
