import React from 'react';

const FAQS = [
  {
    question: 'Why strategy consulting instead of a downloadable training plan?',
    answer:
      'Generic plans assume every athlete recovers at the same rate, carries the same injury history, and trains in a stress-free vacuum. A 1-on-1 strategy diagnoses your actual limiters—pacing, durability, strength timing, or fueling—and fits the solution to your real week.',
  },
  {
    question: 'How does the $175 À La Carte 3-Subject Consult work?',
    answer:
      'Choose any three priorities—such as marathon pacing, individualized taper timing, video stride mechanics, strength pairing, or IVF nutrition—and list them in your booking note. We spend the full 60 minutes resolving all three.',
  },
  {
    question: 'What should I bring before we meet on Google Meet?',
    answer:
      'Have your target goal, upcoming race or IVF timeline, and a quick snapshot of your current training week handy. For biomechanics reviews, bring 2–3 short smartphone videos (side and front angles) of your running stride or primary lifts.',
  },
  {
    question: 'Can my coach or partner join, and what if I need to reschedule?',
    answer:
      'Coaches, partners, and support staff are always welcome on the call. You can also reschedule straight from your Google Calendar confirmation up to 12 hours ahead with zero fee.',
  },
];

export const FAQSection: React.FC = () => {
  return (
    <section id="faq" className="py-20 bg-[#050505] border-t border-[#333333]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#00FFFF]">
            Common Questions
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#FFFFFF] tracking-tight font-['Space_Grotesk'] text-balance">
            Everything You Need Before You Book
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FAQS.map((faq) => (
            <div
              key={faq.question}
              className="p-6 rounded-2xl bg-[#000000] border border-[#333333] space-y-2.5"
            >
              <h3 className="text-base font-bold text-[#FFFFFF] font-['Space_Grotesk']">
                {faq.question}
              </h3>
              <p className="text-sm text-[#CCCCCC] leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
