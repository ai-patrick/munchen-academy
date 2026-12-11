import React from 'react';

interface BenefitCard {
  icon: string;
  title: string;
  body: string;
}

const BENEFIT_CARDS: BenefitCard[] = [
  {
    icon: 'workspace_premium',
    title: 'Quality Teaching, Industry Standard',
    body: 'Learn German through structured, standards-aligned teaching that builds real communication. Lessons follow a recognised curriculum across listening, reading, writing and speaking, so your progress is measured against international benchmarks.',
  },
  {
    icon: 'groups',
    title: 'Learn and Network With Others',
    body: 'Study alongside motivated learners, practise conversation in pairs and groups, and build connections with fellow students. The friendships and contacts you make here become part of how you keep improving.',
  },
  {
    icon: 'public',
    title: 'A Chance to Work and Live Abroad',
    body: 'German opens pathways to study, work and live in German-speaking countries and beyond. Strong language skills widen those opportunities — the journey starts with the level you reach here.',
  },
];

export const WhyLearnGermanSection: React.FC = () => {
  return (
    <section id="why-german" className="w-full bg-[#F8F7F9]">
      {/* Thin black/red/gold stripe above the section only */}
      <div className="grid grid-cols-3 w-full h-[3px]" aria-hidden="true">
        <span className="bg-[#111111]" />
        <span className="bg-[#C8102E]" />
        <span className="bg-[#FFCE00]" />
      </div>

      <div className="max-w-7xl mx-auto px-page-margin py-section">
        <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-[#410052] text-balance">
            Why Learn German With Us?
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            More than a course — skills, connections and possibilities that carry you beyond the classroom.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {BENEFIT_CARDS.map((card) => (
            <article
              key={card.title}
              className="rounded-sm bg-white border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
            >
              <span
                className="material-symbols-outlined text-[28px] text-[#850020] self-start"
                aria-hidden="true"
              >
                {card.icon}
              </span>
              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-title-lg text-[#410052]">
                  {card.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  {card.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
