import React from 'react';
import { ACADEMY_IMAGES, ModalMode, ProgrammeTrack } from '../data/academyData';
import { AcademyImage } from './AcademyImage';

interface ProgrammesSectionProps {
  onOpenModal: (mode: ModalMode, track?: ProgrammeTrack) => void;
}

export const ProgrammesSection: React.FC<ProgrammesSectionProps> = ({ onOpenModal }) => {
  return (
    <section
      id="programmes"
      className="w-full bg-light-surface-container-low border-y border-light-outline-variant py-section"
    >
      <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Editorial Image (5 cols) */}
        <div className="lg:col-span-5 order-2 lg:order-1">
          <div className="rounded-xl overflow-hidden border-2 border-light-secondary shadow-lg bg-light-surface">
            <AcademyImage
              src={ACADEMY_IMAGES.programme.src}
              alt={ACADEMY_IMAGES.programme.alt}
              className="w-full h-80 lg:h-96 object-cover"
              fallbackIcon="groups"
              fallbackLabel="3-Month German Programme"
            />
            <div className="p-gutter-md bg-light-secondary text-light-on-secondary flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-lg">3-Month German Programme</span>
              <span className="material-symbols-outlined text-title-md text-gold" aria-hidden="true">
                school
              </span>
            </div>
          </div>
        </div>

        {/* Right Content (7 cols) */}
        <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="inline-flex self-start items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">
              Academic Pathways
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-primary text-balance">
              Two Clear Tracks for Every Learner
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Whether you are starting from foundational German or targeting an upcoming exam, choose the pathway built for your stage.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
            {/* Card 1: 3-Month German Programme */}
            <article className="h-full rounded-lg bg-light-surface border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-sm">
              <div className="flex flex-col gap-gutter-sm">
                <header>
                  <span className="font-label text-label-md text-light-secondary uppercase">
                    Core Track
                  </span>
                  <h3 className="font-headline text-title-lg text-light-primary">
                    3-Month German Programme
                  </h3>
                </header>
                <p className="font-body text-body-md text-light-on-surface">
                  Comprehensive grammar, vocabulary, and everyday communication across all 4 skills for A1, A2, or B1 learners.
                </p>
              </div>
              <footer className="pt-gutter-sm border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => onOpenModal('register', '3-Month German Programme')}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-150 ease-state-change cursor-pointer"
                >
                  <span>Register German Course</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </footer>
            </article>

            {/* Card 2: 2-Month Exam Preparation */}
            <article className="h-full rounded-lg bg-light-surface border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-sm">
              <div className="flex flex-col gap-gutter-sm">
                <header>
                  <span className="font-label text-label-md text-light-secondary uppercase">
                    Exam Track · 2 Months
                  </span>
                  <h3 className="font-headline text-title-lg text-light-primary">
                    German Exam Preparation
                  </h3>
                </header>
                <p className="font-body text-body-md text-light-on-surface">
                  Targeted 2-month training tailored to Goethe, telc, and ÖSD examination structures across 3 levels.
                </p>
              </div>
              <footer className="pt-gutter-sm border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => onOpenModal('free-lesson', '2-Month Exam Preparation')}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-secondary hover:text-light-primary transition-colors duration-150 ease-state-change cursor-pointer"
                >
                  <span>Book a Free Lesson</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </footer>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};
