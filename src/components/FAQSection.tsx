import React from 'react';

const FAQS = [
  {
    question: 'Why a coaching partnership instead of a downloadable training plan?',
    answer:
      'Generic plans assume every athlete recovers at the same rate, carries the same injury history, and trains without life stress. Adaptive 1-on-1 coaching diagnoses your real limiters—pacing, durability, strength timing, or metabolic health—and adjusts week by week.',
  },
  {
    question: 'What happens during the initial Strategy Call?',
    answer:
      'We review your goals, training history, injury or fertility timeline, and top bottlenecks. From there, we see whether the 6-to-12 month Apex Performance Partnership is the right fit or map a narrower starting plan tailored to where you are right now.',
  },
  {
    question: 'What should I prepare before we meet on Google Meet?',
    answer:
      'Have your target race date or fertility timeline, current weekly routine, and any key pain points handy. If movement mechanics are a priority, bring 2–3 short smartphone clips (side and front angles) of your running stride or primary lifts.',
  },
  {
    question: 'Can my coach or partner join, and what if I need to reschedule?',
    answer:
      'Partners, spouses, and support staff are always welcome on the call. If something comes up, you can reschedule directly from your Google Calendar confirmation up to 12 hours before your slot.',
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
