import React from 'react';
import { ArrowRight } from 'lucide-react';
import enduranceImg from '../assets/images/endurance_running_marathon_1793932153088.jpg';

export const EnduranceStrategySection: React.FC = () => {
  const pillars = [
    {
      index: '01',
      kicker: '5K · 10K · Sprint Triathlon',
      accent: '#00FFFF',
      title: 'Feel Fast Without Living in Your Running Shoes',
      body: 'Stop starting mile one too fast, running out of gas halfway, or trying to squeeze 15 hours of workouts into a packed workweek. You get a realistic schedule focused on your biggest opportunity so you line up confident and finish with speed to spare.',
    },
    {
      index: '02',
      kicker: 'Half Marathon · Marathon (BQ) · Long-Course Triathlon',
      accent: '#FF0619',
      title: 'Cross the Finish Line Strong—No Mile 20 Crash',
      body: "Long races shouldn't end in cramps, an upset stomach, or heavy legs coming off the bike. We dial in a race pace you can hold, practice fueling your stomach handles comfortably, and ease your training before race day so you arrive fresh instead of worn out.",
    },
    {
      index: '03',
      kicker: 'Running Form · Strength · Staying Healthy',
      accent: '#A0FF00',
      title: 'Get Stronger With Light, Springy Legs',
      body: "Send a few quick phone videos of your run or lifts. You'll fix small form habits before they turn into nagging calf, knee, or hip pain—and lift in a way that gives you real power without leaving your legs sore on key run days.",
    },
  ];

  return (
    <section id="endurance" className="py-20 bg-[#050505] border-t border-[#333333]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Editorial Intro */}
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
              How Your Running &amp; Race Day Transform
            </p>

            <h2 className="text-3xl sm:text-4xl font-black text-[#FFFFFF] tracking-tight font-['Space_Grotesk'] text-balance">
              Stop Fading at <span className="text-[#FF0619]">Mile 20, Off the Bike,</span> or Getting Sidelined.
            </h2>

            <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
              Most dedicated runners and triathletes aren&apos;t falling short because they don&apos;t work hard enough—they&apos;re following generic advice built for someone else&apos;s body and calendar. Whether you want to finish your first Half Marathon smiling, finally qualify for Boston, or hold strong form off the bike, fixing the right pieces transforms how every mile feels.
            </p>

            <div className="pt-1">
              <a
                href="#schedule"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#A0FF00] hover:text-[#00FFFF] transition-colors whitespace-nowrap"
              >
                <span>Talk through your next race goal on a call</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* 3 Clean Outcome Columns */}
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
