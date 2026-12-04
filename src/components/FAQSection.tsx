import React from 'react';

const FAQS = [
  {
    question: 'What if I am a beginner runner or not sure where to start?',
    answer:
      'You do not have to be fast or experienced to book. On the Strategy Call, we look at where you are starting from today—whether building toward your first race safely or preparing for IVF—and match you with the right starting plan.',
  },
  {
    question: 'Is the Strategy Call just a high-pressure sales pitch?',
    answer:
      'No. We spend the call diagnosing what has actually been slowing you down and mapping out what needs to change. If the 6-to-12 month Apex Performance Partnership fits your goals, we show you how it works—or recommend a narrower step if that serves you better.',
  },
  {
    question: 'Why personal coaching instead of downloading another training plan?',
    answer:
      'Downloaded plans ignore your injury history, work stress, and how fast you actually recover—which is why 86.2% of marathoners still miss their goal. With 1-on-1 coaching, every week adapts to your real body so you stay healthy and finish stronger.',
  },
  {
    question: 'What should I bring, and can my partner or coach join?',
    answer:
      'Partners, spouses, and support staff are always welcome. Just bring your goal race date or IVF timeline, a snapshot of your normal week, and 2–3 quick phone clips if running form is a priority. Need to move your slot? Reschedule up to 12 hours ahead right from your invite.',
  },
];

export const FAQSection: React.FC = () => {
  return (
    <section id="faq" className="py-20 bg-[#050505] border-t border-[#333333]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#00FFFF]">
            Straight Answers
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#FFFFFF] tracking-tight font-['Space_Grotesk'] text-balance">
            Before You Claim Your Call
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
