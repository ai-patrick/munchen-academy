import React from 'react';
import {
  ACADEMY_IMAGES,
  EXAM_DETAILS,
  EXAM_LEVELS,
  EXAM_PROVIDERS,
  ExamLevel,
  ExamProvider,
  ModalMode,
  ProgrammeTrack,
} from '../data/academyData';
import { AcademyImage } from './AcademyImage';

interface HeroSectionProps {
  selectedLevel: ExamLevel;
  selectedProvider: ExamProvider;
  onSelectLevel: (level: ExamLevel) => void;
  onSelectProvider: (provider: ExamProvider) => void;
  onOpenModal: (mode: ModalMode, track?: ProgrammeTrack) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  selectedLevel,
  selectedProvider,
  onSelectLevel,
  onSelectProvider,
  onOpenModal,
}) => {
  const activeDetail = EXAM_DETAILS[selectedLevel][selectedProvider];

  return (
    <section
      id="exam-selector"
      className="relative bg-light-inverse-surface overflow-visible pb-gutter-xl lg:pb-16"
    >
      {/* Background Editorial Photo + Dark Purple Scrim */}
      <div className="absolute inset-0 overflow-hidden">
        <AcademyImage
          src={ACADEMY_IMAGES.hero.src}
          alt={ACADEMY_IMAGES.hero.alt}
          className="w-full h-full object-cover object-center"
          darkFallback
        />
        <div className="absolute inset-0 bg-gradient-to-r from-light-inverse-surface via-light-primary/90 to-light-scrim/65" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-page-margin pt-12 pb-12 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          {/* Left Column: Pill, Headline, Copy, CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
            {/* Pill Label */}
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-gold text-on-gold border-l-4 border-red-accent font-label text-label-md uppercase tracking-wider">
              <span>MIC German Language Academy</span>
            </span>

            {/* Big Bold Headline with one key word in gold */}
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
              Your Journey to the <span className="text-gold">German</span> Language Starts Here.
            </h1>

            <p className="font-body text-body-lg text-light-inverse-on-surface max-w-prose text-pretty">
              Focused German Exam Preparation for A1, A2, and B1 across Goethe, telc, and ÖSD, alongside our structured 3-month German programme covering all 4 skills.
            </p>

            {/* Hero Action Buttons */}
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => onOpenModal('register', '2-Month Exam Preparation')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary border border-gold font-label text-label-lg hover:bg-light-on-primary-container transition-colors duration-150 ease-state-change shadow-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md text-gold" aria-hidden="true">
                  school
                </span>
                <span>Register German Course</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('free-lesson', '2-Month Exam Preparation')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-surface text-light-secondary border-2 border-light-secondary font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-150 ease-state-change shadow-md whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Book a Free Lesson</span>
              </button>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-x-2.5 gap-y-1 text-body-sm text-light-inverse-on-surface/85">
              <span className="inline-flex items-center gap-1 whitespace-nowrap">
                <span className="material-symbols-outlined text-[16px] leading-none text-gold" aria-hidden="true">
                  check
                </span>
                <span>Industry-standard teaching</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 whitespace-nowrap">
                <span className="material-symbols-outlined text-[16px] leading-none text-gold" aria-hidden="true">
                  check
                </span>
                <span>Learn with others</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 whitespace-nowrap">
                <span className="material-symbols-outlined text-[16px] leading-none text-gold" aria-hidden="true">
                  check
                </span>
                <span>Pathways abroad</span>
              </span>
            </div>
          </div>

          {/* Right Column: Overlapping German Exam Selection Card */}
          <div className="lg:col-span-5 lg:-mb-24">
            <article className="rounded-lg bg-light-surface border-2 border-light-primary shadow-xl overflow-hidden">
              {/* Card Header with subtle German accent stripe */}
              <header className="bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md border-b-4 border-gold flex items-center justify-between gap-gutter-sm">
                <div>
                  <h2 className="font-headline text-title-lg text-light-on-primary">
                    German Exam Selection
                  </h2>
                  <p className="font-body text-body-sm text-light-primary-container">
                    Choose your level and exam provider
                  </p>
                </div>
                <span className="material-symbols-outlined text-headline-sm text-gold" aria-hidden="true">
                  quiz
                </span>
              </header>

              <div className="p-gutter-lg flex flex-col gap-gutter-md bg-light-surface">
                {/* Level Selector: A1 / A2 / B1 */}
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                    1. Select Level (3 levels)
                  </span>
                  <div className="grid grid-cols-3 gap-gutter-sm" role="group" aria-label="Exam level">
                    {EXAM_LEVELS.map((level) => {
                      const isSelected = level === selectedLevel;
                      return (
                        <button
                          key={level}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => onSelectLevel(level)}
                          className={`px-gutter-md py-2 rounded-md border font-label text-label-lg transition-colors duration-150 ease-state-change cursor-pointer ${
                            isSelected
                              ? 'bg-light-primary text-light-on-primary border-light-primary'
                              : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary'
                          }`}
                        >
                          <span>{level}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Provider Selector: Goethe / telc / ÖSD */}
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                    2. Select Provider (3 providers)
                  </span>
                  <div className="grid grid-cols-3 gap-gutter-sm" role="group" aria-label="Exam provider">
                    {EXAM_PROVIDERS.map((provider) => {
                      const isSelected = provider === selectedProvider;
                      return (
                        <button
                          key={provider}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => onSelectProvider(provider)}
                          className={`px-gutter-md py-2 rounded-md border font-label text-label-lg transition-colors duration-150 ease-state-change cursor-pointer ${
                            isSelected
                              ? 'bg-light-secondary text-light-on-secondary border-light-secondary'
                              : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-secondary'
                          }`}
                        >
                          <span>{provider}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selection Summary */}
                <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
                  <p className="font-body text-title-md text-light-primary">
                    {selectedLevel} · {selectedProvider} Exam Preparation
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {activeDetail.summary}
                  </p>
                  <p className="font-label text-label-md text-light-on-surface pt-1 tabular-nums">
                    {activeDetail.duration} · Written {activeDetail.writtenMinutes} min · Oral {activeDetail.oralMinutes} min · Pass {activeDetail.passScore}
                  </p>
                </div>

                {/* Card Action */}
                <div className="flex flex-col sm:flex-row gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => onOpenModal('register', '2-Month Exam Preparation')}
                    className="flex-1 inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors duration-150 ease-state-change whitespace-nowrap cursor-pointer"
                  >
                    <span>Register German Course</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModal('free-lesson', '2-Month Exam Preparation')}
                    className="flex-1 inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-full bg-light-surface text-light-secondary border-2 border-light-secondary font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-150 ease-state-change whitespace-nowrap cursor-pointer"
                  >
                    <span>Book a Free Lesson</span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};
