import React from 'react';
import { ArrowRight } from 'lucide-react';
import fertilityHeroImg from '../assets/images/fertility_hormone_performance_1793932873422.jpg';

export const FertilitySection: React.FC = () => {
  const pillars = [
    {
      index: '01',
      label: 'Real Food & Calm Digestion',
      accent: '#00FFFF',
      title: 'Why Food Quality Matters More Than Calorie Numbers',
      body: "500 calories of sugar hits your body very differently than 500 calories of leafy greens, colorful vegetables, and gentle starches. When you replace empty macro fillers with calming whole foods, you settle digestion, lower hidden inflammation, and keep steady energy without living inside a tracking app.",
    },
    {
      index: '02',
      label: 'Strength & Hormone Calm',
      accent: '#A0FF00',
      title: 'Support Hormone Balance Tied to Lower Pregnancy-Loss Risk',
      body: "Too much draining cardio can wear down your recovery and crowd out the calming hormones your body needs to hold a pregnancy. Pairing focused strength work with real rest helps your body handle energy smoothly—building the nutrition and fitness habits that often correlate with protecting against pregnancy loss.",
    },
    {
      index: '03',
      label: 'Confidence Through Every IVF Stage',
      accent: '#FF0619',
      title: 'Know Exactly How to Move and Eat to Facilitate IVF',
      body: "During IVF prep, stimulation, retrieval, and transfer, second-guessing every meal or workout adds stress you don't need. With healthy fats, steady protein, and safe movement adjustments that keep gentle blood flow moving without straining your ovaries, you support your cycle with calm clarity.",
    },
  ];

  return (
    <section id="fertility" className="py-20 bg-[#000000] border-t border-[#333333]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
        {/* High-Stakes Contrast + Reason Why */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#A0FF00]">
              When the Stakes Are Too High to Guess
            </p>

            <h2 className="text-3xl sm:text-4xl font-black text-[#FFFFFF] tracking-tight font-['Space_Grotesk'] text-balance">
              IVF and Fertility is More Than Macros:{' '}
              <span className="text-[#FF0619]">Navigating the Nuance</span>
            </h2>

            <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
              Standard macro calculators only care about the number on the scale—they don&apos;t tell you how digestion, steady blood sugar, and workout recovery tell your body whether it is safe to thrive.
            </p>

            <p className="text-sm text-[#CCCCCC] leading-relaxed">
              Both research and real-world coaching show that dialing in nutrition and healthy fitness outcomes—like lean strength, steady energy, and lower physical stress—often correlate with facilitating IVF cycles and helping prevent pregnancy loss. Instead of guessing through the most important months of your life, you get a calm, practical plan built around your cycle.
            </p>

            <div className="pt-1">
              <a
                href="#schedule"
                className="inline-flex items-center gap-2 bg-[#FF0619] hover:bg-[#e00516] text-[#FFFFFF] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors whitespace-nowrap"
              >
                <span>Map Your Fertility Plan on a Strategy Call</span>
                <ArrowRight className="w-4 h-4 text-[#A0FF00]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl overflow-hidden border border-[#333333] bg-[#050505] min-h-[280px]">
              <img
                src={fertilityHeroImg}
                alt="Woman reviewing calm, balanced nutrition and training guidance"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* 3 Clear Reason-Why Outcomes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {pillars.map((item) => (
            <div
              key={item.index}
              className="p-6 rounded-2xl bg-[#050505] border border-[#333333] space-y-3"
            >
              <div className="flex items-center gap-2 text-xs font-mono font-bold">
                <span style={{ color: item.accent }}>{item.index}.</span>
                <span className="text-[#CCCCCC]/80">{item.label}</span>
              </div>

              <h3 className="text-xl font-bold text-[#FFFFFF] font-['Space_Grotesk']">
                {item.title}
              </h3>

              <p className="text-sm text-[#CCCCCC] leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
