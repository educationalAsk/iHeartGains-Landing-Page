import React from 'react';

const FAQS = [
  {
    question: 'Why personal coaching instead of a downloadable training plan?',
    answer:
      'Downloaded plans treat every body the same—ignoring your injury history, energy levels, and busy weeks. With 1-on-1 coaching, your running, strength, and nutrition adjust with you so you finish stronger and stay healthy.',
  },
  {
    question: 'What happens during the Strategy Call?',
    answer:
      'We talk through your goals, what has been slowing you down, and your race or fertility timeline. From there, we see if the 6-to-12 month Apex Performance Partnership fits what you want to achieve—or map a focused starting plan matched to where you are today.',
  },
  {
    question: 'What should I bring before we meet on Google Meet?',
    answer:
      'Just bring your target race date or fertility timeline, what a normal week looks like for you, and any aches or frustrations you want solved. If running form or lifting technique is a focus, bring 2–3 quick phone videos from the side and front.',
  },
  {
    question: 'Can my partner or coach join, and what if my schedule changes?',
    answer:
      'Partners, spouses, and support staff are always welcome on the call. If life gets busy, you can reschedule directly from your Google Calendar invite up to 12 hours before your session.',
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
