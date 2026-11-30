import React from 'react';
import { ArrowRight } from 'lucide-react';
import enduranceImg from '../assets/images/endurance_running_marathon_1793932153088.jpg';

export const EnduranceStrategySection: React.FC = () => {
  const pillars = [
    {
      index: '01',
      kicker: '5K · 10K · Sprint Triathlon',
      accent: '#00FFFF',
      title: 'Fast Finishes Without Wasted Hours',
      body: 'You do not need 50-mile weeks or Ironman volume to run a faster 5K or crush a Sprint Triathlon. We pinpoint whether early pacing mistakes, top-end speed, or a slow bike-to-run transition is holding you back—and fit the highest-return work into your actual week.',
    },
    {
      index: '02',
      kicker: 'Half Marathon · Marathon (BQ) · 70.3 & Ironman',
      accent: '#FF0619',
      title: 'Solve Mile 20 & T2 Before Race Morning',
      body: 'Long-course races are won on durability, gut tolerance, and restraint. We calibrate your bike wattage cap, test 60–90g/hr carbohydrate and sodium targets, and design an individualized taper matched to how quickly your body sheds fatigue.',
    },
    {
      index: '03',
      kicker: 'Biomechanics · Strength Pairing',
      accent: '#A0FF00',
      title: 'Build Speed Without Heavy Legs or Breakdown',
      body: 'Bring 2–3 short smartphone clips of your stride or primary lifts. We spot hip-ankle mobility restrictions and asymmetries before they sideline your build, and pair strength work that boosts power without robbing key endurance days.',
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
                alt="Endurance athlete pacing along road course"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center space-y-5 order-1 lg:order-2">
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#00FFFF]">
              Endurance &amp; Biomechanical Consulting
            </p>

            <h2 className="text-3xl sm:text-4xl font-black text-[#FFFFFF] tracking-tight font-['Space_Grotesk'] text-balance">
              Stop Guessing at <span className="text-[#FF0619]">Mile 20, T2,</span> or in the Weight Room.
            </h2>

            <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
              Most dedicated athletes aren&apos;t failing from a lack of effort—they&apos;re following advice built for an imaginary average runner. Whether you are chasing your first confident Half Marathon, shaving 10 minutes for a Boston Qualifier, or managing 70.3 bike-to-run fatigue, one targeted strategy fixes what extra junk miles never will.
            </p>

            <div className="pt-1">
              <a
                href="#schedule"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#A0FF00] hover:text-[#00FFFF] transition-colors whitespace-nowrap"
              >
                <span>Bring your race goal to a 1-on-1 call</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* 3 Clean Strategy Columns */}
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
