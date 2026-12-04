import React from 'react';
import { ArrowRight } from 'lucide-react';
import heroImage from '../assets/images/athlete_training_hero_1793930879326.jpg';

export const HeroSection: React.FC = () => {
  return (
    <section id="top" className="relative pt-14 pb-20 md:pt-20 md:pb-24 bg-[#000000] bg-grid-pattern overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[300px] bg-[#FF0619]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Contrast + Loss Aversion + Future Pacing */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 animate-fade-up">
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#00FFFF]">
              For Dedicated Runners, Triathletes &amp; Women Preparing for IVF
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#FFFFFF] leading-[1.08] font-['Space_Grotesk'] text-balance">
              Training Plans Are General.{' '}
              <span className="text-[#FF0619]">We Build Strategies</span> for Your Goals.
            </h1>

            <p className="text-base sm:text-lg text-[#CCCCCC] max-w-2xl leading-relaxed">
              Another 16-week generic schedule won&apos;t save you from fading at Mile 20, nursing another nagging ache, or heading into an IVF cycle unsure how to eat and train—because templates ignore how <em>your</em> body actually recovers and responds.
            </p>

            <p className="text-sm sm:text-base text-[#CCCCCC]/90 max-w-xl leading-relaxed">
              Imagine lining up on race morning with steady legs and a calm stomach—or entering IVF feeling strong, nourished, and confident. On one focused 1-on-1 Strategy Call, we uncover what has been quietly holding you back and map the exact path forward.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#schedule"
                className="inline-flex items-center justify-center gap-2 bg-[#FF0619] hover:bg-[#e00516] text-[#FFFFFF] font-bold text-sm px-7 py-3.5 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <span>Claim Your 1-on-1 Strategy Call</span>
                <ArrowRight className="w-4 h-4 text-[#A0FF00]" />
              </a>

              <a
                href="#offer"
                className="inline-flex items-center justify-center text-[#00FFFF] hover:text-[#FFFFFF] font-semibold text-sm px-5 py-3.5 rounded-xl border border-[#333333] hover:border-[#00FFFF] transition-colors whitespace-nowrap shrink-0"
              >
                See How Coaching Works
              </a>
            </div>
          </div>

          {/* Right: Editorial Hero Media */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl bg-[#050505] border border-[#333333] overflow-hidden relative min-h-[340px] lg:min-h-[420px]">
              <img
                src={heroImage}
                alt="Athlete working through personal performance coaching and training strategy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/85 via-[#000000]/25 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#FFFFFF]">
                  Apex Performance Partnership
                </span>
                <span className="font-mono text-[#A0FF00]">
                  Spots Open 3–4 Days Ahead · Google Meet
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Reason-Why & Quantitative Proof Bar */}
        <div className="mt-14 pt-8 border-t border-[#333333]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#00FFFF]">
              The Real Cost of Guessing With Generic Templates
            </p>
            <p className="text-xs text-[#CCCCCC]/80">
              US Marathon Benchmarks — repeating the same template rarely produces a breakthrough.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-5 rounded-xl bg-[#050505] border border-[#333333]">
              <div className="text-3xl font-black text-[#FFFFFF] font-['Space_Grotesk'] tabular-nums">
                40.2<span className="text-[#FF0619] text-lg font-bold ml-1">yrs</span>
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#CCCCCC] mt-1">
                Average US Marathoner Age
              </div>
              <p className="text-[11px] text-[#CCCCCC]/65 mt-0.5">
                How you recover beats piling on exhausting extra miles
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#050505] border border-[#333333]">
              <div className="text-3xl font-black text-[#FFFFFF] font-mono tabular-nums">
                4:29<span className="text-[#00FFFF] text-xl">:53</span>
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#CCCCCC] mt-1">
                Average Finishing Time
              </div>
              <p className="text-[11px] text-[#CCCCCC]/65 mt-0.5">
                Most runners fade late from early pacing and fueling mistakes
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#050505] border border-[#333333]">
              <div className="text-3xl font-black text-[#FFFFFF] font-['Space_Grotesk'] tabular-nums">
                2.4<span className="text-[#A0FF00] text-2xl">+</span>
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#CCCCCC] mt-1">
                Prior Marathons Run
              </div>
              <p className="text-[11px] text-[#CCCCCC]/65 mt-0.5">
                More races on cookie-cutter plans still leave runners stuck
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#050505] border border-[#333333]">
              <div className="text-3xl font-black text-[#FFFFFF] font-['Space_Grotesk'] tabular-nums">
                13.8<span className="text-[#FF0619] text-2xl">%</span>
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#CCCCCC] mt-1">
                Beat Boston Qualifier Time
              </div>
              <p className="text-[11px] text-[#CCCCCC]/65 mt-0.5">
                86.2% miss BQ—personalized strategy separates the 13.8%
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
