import React from 'react';
import { ArrowRight } from 'lucide-react';
import fertilityHeroImg from '../assets/images/fertility_hormone_performance_1793932873422.jpg';

export const FertilitySection: React.FC = () => {
  const pillars = [
    {
      index: '01',
      label: 'Real Food & Calm Digestion',
      accent: '#00FFFF',
      title: 'Nourish Your Body Beyond Calorie Math',
      body: "500 calories of sugar affects your energy and inflammation very differently than 500 calories of leafy greens, colorful vegetables, and gentle starches. You'll eat real foods that settle digestion, calm inflammation, and keep your energy steady all day without obsessing over an app.",
    },
    {
      index: '02',
      label: 'Strength & Hormone Calm',
      accent: '#A0FF00',
      title: 'Protect Your Cycle & Early Pregnancy Stability',
      body: 'Too much exhausting cardio can drain your body and crowd out the calming hormones needed to sustain a healthy cycle. By building lean strength and protecting recovery, you help your body handle energy smoothly—key fitness and nutrition habits that often correlate with lower pregnancy-loss risk.',
    },
    {
      index: '03',
      label: 'Support Through Every IVF Step',
      accent: '#FF0619',
      title: 'Move and Eat Safely to Facilitate IVF',
      body: 'From prep months through stimulation, retrieval, and transfer, you never have to guess what is safe. With healthy fats, steady protein, and smart movement adjustments that keep gentle blood flow moving without straining your ovaries, you step into your IVF cycle feeling supported and ready.',
    },
  ];

  return (
    <section id="fertility" className="py-20 bg-[#000000] border-t border-[#333333]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#A0FF00]">
              Nutrition, Fitness &amp; Fertility Support
            </p>

            <h2 className="text-3xl sm:text-4xl font-black text-[#FFFFFF] tracking-tight font-['Space_Grotesk'] text-balance">
              IVF and Fertility is More Than Macros:{' '}
              <span className="text-[#FF0619]">Navigating the Nuance</span>
            </h2>

            <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
              Generic macro apps only measure weight math—they don&apos;t tell you how food quality, calm digestion, steady blood sugar, and smart workout recovery help your body feel safe, nourished, and balanced.
            </p>

            <p className="text-sm text-[#CCCCCC] leading-relaxed">
              Both research and real-world coaching show that building smart nutrition habits and healthy fitness outcomes—like lean strength, steady energy, and lower physical stress—often correlate with facilitating IVF cycles and helping protect against pregnancy loss. We give you a clear, calming nutrition and movement plan tailored to your cycle and timeline.
            </p>

            <div className="pt-1">
              <a
                href="#schedule"
                className="inline-flex items-center gap-2 bg-[#FF0619] hover:bg-[#e00516] text-[#FFFFFF] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors whitespace-nowrap"
              >
                <span>Talk Through Your Fertility Goals on a Call</span>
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

        {/* 3 Clean Outcome Columns */}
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
