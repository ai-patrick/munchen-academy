import React, { useState } from 'react';
import {
  ACADEMY_IMAGES,
  EXAM_DETAILS,
  ExamLevel,
  ExamProvider,
  SKILL_CARDS,
  SkillCardItem,
} from '../data/academyData';
import { AcademyImage } from './AcademyImage';

interface ExamPrepSectionProps {
  selectedLevel: ExamLevel;
  selectedProvider: ExamProvider;
}

export const ExamPrepSection: React.FC<ExamPrepSectionProps> = ({
  selectedLevel,
  selectedProvider,
}) => {
  const [activeSkillId, setActiveSkillId] = useState<SkillCardItem['id'] | null>(null);
  const activeDetail = EXAM_DETAILS[selectedLevel][selectedProvider];

  return (
    <section id="exam-prep" className="max-w-7xl mx-auto px-page-margin pt-20 pb-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Content (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="inline-flex self-start items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
              German Exam Preparation
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-primary text-balance">
              Focused Preparation Across 3 Levels and 3 Providers
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Over 2 months, learners work through authentic exam formats for Goethe, telc, and ÖSD at A1, A2, and B1, building confidence across all 4 skills.
            </p>
          </div>

          {/* 4 Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {SKILL_CARDS.map((skill) => {
              const isExpanded = activeSkillId === skill.id;
              const isPrimary = skill.accent === 'primary';
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setActiveSkillId(isExpanded ? null : skill.id)}
                  aria-expanded={isExpanded}
                  className={`text-left rounded-lg bg-light-surface-container-low border p-gutter-md flex items-start gap-gutter-md transition-colors duration-150 ease-state-change cursor-pointer ${
                    isExpanded
                      ? isPrimary
                        ? 'border-light-primary ring-1 ring-light-primary'
                        : 'border-light-secondary ring-1 ring-light-secondary'
                      : 'border-light-outline-variant hover:border-light-outline'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-md flex items-center justify-center shrink-0 ${
                      isPrimary
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-secondary text-light-on-secondary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {skill.icon}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3
                      className={`font-headline text-title-md ${
                        isPrimary ? 'text-light-primary' : 'text-light-secondary'
                      }`}
                    >
                      {skill.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {skill.description}
                    </p>
                    {isExpanded && (
                      <p className="mt-2 pt-2 border-t border-light-outline-variant font-body text-body-sm text-light-on-surface">
                        <strong className="font-label text-label-md text-light-primary">
                          {selectedLevel} ({selectedProvider}) Focus:{' '}
                        </strong>
                        {skill.levelFocus[selectedLevel]}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Editorial Image (5 cols) */}
        <div className="lg:col-span-5">
          <div className="rounded-xl overflow-hidden border-2 border-light-outline-variant shadow-lg bg-light-surface-container">
            <AcademyImage
              src={ACADEMY_IMAGES.examPrep.src}
              alt={ACADEMY_IMAGES.examPrep.alt}
              className="w-full h-80 lg:h-96 object-cover"
              fallbackIcon="menu_book"
              fallbackLabel={activeDetail.examTitle}
            />
            <div className="p-gutter-md bg-light-surface border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-light-primary">
                A1 · A2 · B1
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Goethe, telc &amp; ÖSD · 2 months
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
