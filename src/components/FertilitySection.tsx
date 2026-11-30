import React from 'react';
import { ArrowRight } from 'lucide-react';
import fertilityHeroImg from '../assets/images/fertility_hormone_performance_1793932873422.jpg';

interface FertilitySectionProps {
  onSelectFreeIntro?: () => void;
}

export const FertilitySection: React.FC<FertilitySectionProps> = ({ onSelectFreeIntro }) => {
  const pillars = [
    {
      index: '01',
      label: 'Food Matrix & Gut Integrity',
      accent: '#00FFFF',
      title: 'Food Quality Beats Calorie Math',
      body: '500 calories of fast-clearing sugar sends a very different insulin and inflammatory signal than 500 calories of leafy greens, salads, and cold resistant-starch potatoes. We support gut mucosal renewal, phytonutrient defenses, and stable energy without obsessive macro tracking.',
    },
    {
      index: '02',
      label: 'Metabolic Sink & Luteal Support',
      accent: '#A0FF00',
      title: 'Protect Hormones & Early Pregnancy Stability',
      body: 'Excessive cardio can spike cortisol at the expense of progesterone, threatening luteal phase stability and endometrial lining quality. Strategic resistance training turns lean muscle into a metabolic sink for glucose—improving insulin sensitivity and recovery markers that often correlate with lower pregnancy-loss risk.',
    },
    {
      index: '03',
      label: 'IVF Timing & Cellular Signaling',
      accent: '#FF0619',
      title: 'Training & Fuel Built to Facilitate IVF',
      body: 'Dietary fats supply essential sterol building blocks for steroid hormones, while ~30g leucine-rich protein supports tissue and endometrial repair. Across active IVF stimulation, retrieval, and embryo transfer, we calibrate intensity to support pelvic perfusion, reduce torsion risk, and facilitate your cycle.',
    },
  ];

  return (
    <section id="fertility" className="py-20 bg-[#000000] border-t border-[#333333]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#A0FF00]">
              Nutrition, Metabolism &amp; Hormone Strategy
            </p>

            <h2 className="text-3xl sm:text-4xl font-black text-[#FFFFFF] tracking-tight font-['Space_Grotesk'] text-balance">
              IVF and Fertility is More Than Macros:{' '}
              <span className="text-[#FF0619]">Navigating the Nuance</span>
            </h2>

            <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
              Generic macro apps only measure weight math—they ignore how food quality, gut health, glucose disposal, and training stress communicate with your endocrine and reproductive systems.
            </p>

            <p className="text-sm text-[#CCCCCC] leading-relaxed">
              Research and clinical practice consistently show that targeted nutrition and fitness performance outcomes—such as stronger insulin sensitivity, lean muscle reserve, and controlled recovery stress—often correlate with facilitating IVF cycles and supporting the hormone and endometrial stability needed to help prevent pregnancy loss. We build a clear, individualized nutrition and training strategy tailored to your biomarkers, gut health, and cycle.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <a
                href="#schedule"
                className="inline-flex items-center gap-2 bg-[#FF0619] hover:bg-[#e00516] text-[#FFFFFF] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors whitespace-nowrap"
              >
                <span>Book Fertility &amp; Metabolic Strategy ($185)</span>
                <ArrowRight className="w-4 h-4 text-[#A0FF00]" />
              </a>

              <button
                type="button"
                onClick={() => {
                  if (onSelectFreeIntro) {
                    onSelectFreeIntro();
                  } else {
                    const el = document.getElementById('schedule');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A0FF00] hover:text-[#00FFFF] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Or start with a Free 30-Min Intro Call</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl overflow-hidden border border-[#333333] bg-[#050505] min-h-[280px]">
              <img
                src={fertilityHeroImg}
                alt="Athlete reviewing metabolic and biomarker tracking"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* 3 Clean Mechanism Columns */}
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
