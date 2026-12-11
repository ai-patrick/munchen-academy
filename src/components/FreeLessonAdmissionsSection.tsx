import React from 'react';
import { ACADEMY_IMAGES, ModalMode, ProgrammeTrack } from '../data/academyData';
import { AcademyImage } from './AcademyImage';

interface FreeLessonAdmissionsSectionProps {
  onOpenModal: (mode: ModalMode, track?: ProgrammeTrack) => void;
}

export const FreeLessonAdmissionsSection: React.FC<FreeLessonAdmissionsSectionProps> = ({
  onOpenModal,
}) => {
  return (
    <section
      id="free-lesson"
      className="w-full bg-light-inverse-surface text-light-inverse-on-surface py-section"
    >
      <div
        id="admissions"
        className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
      >
        {/* Left Copy & Admissions Steps (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="inline-flex self-start items-center gap-gutter-xs px-3 py-1 rounded-full bg-gold text-on-gold border-l-4 border-red-accent font-label text-label-md">
              Free Lesson &amp; Admissions
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-primary text-balance">
              Start with a Free Lesson, Then Enrol with Clarity
            </h2>
            <p className="font-body text-body-lg text-light-inverse-on-surface max-w-prose text-pretty">
              Meet an instructor, review your current German level across A1, A2, or B1, and select either the 3-month German programme or 2-month exam preparation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            <button
              type="button"
              onClick={() => onOpenModal('free-lesson')}
              className="text-left rounded-lg bg-light-primary/60 border border-light-inverse-primary/30 p-gutter-md flex flex-col gap-gutter-xs hover:bg-light-primary/80 hover:border-gold transition-colors duration-150 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg text-gold" aria-hidden="true">
                co_present
              </span>
              <h3 className="font-headline text-title-md text-light-on-primary">
                Book a Free Lesson
              </h3>
              <p className="font-body text-body-sm text-light-inverse-on-surface">
                Experience our teaching style in an introductory session.
              </p>
            </button>

            <a
              href="#exam-selector"
              className="text-left rounded-lg bg-light-primary/60 border border-light-inverse-primary/30 p-gutter-md flex flex-col gap-gutter-xs hover:bg-light-primary/80 hover:border-gold transition-colors duration-150"
            >
              <span className="material-symbols-outlined text-title-lg text-gold" aria-hidden="true">
                tune
              </span>
              <h3 className="font-headline text-title-md text-light-on-primary">
                Choose Your Track
              </h3>
              <p className="font-body text-body-sm text-light-inverse-on-surface">
                Pick A1, A2, or B1 and Goethe, telc, or ÖSD exam focus.
              </p>
            </a>

            <button
              type="button"
              onClick={() => onOpenModal('register')}
              className="text-left rounded-lg bg-light-primary/60 border border-light-inverse-primary/30 p-gutter-md flex flex-col gap-gutter-xs hover:bg-light-primary/80 hover:border-gold transition-colors duration-150 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg text-gold" aria-hidden="true">
                how_to_reg
              </span>
              <h3 className="font-headline text-title-md text-light-on-primary">
                Complete Admissions
              </h3>
              <p className="font-body text-body-sm text-light-inverse-on-surface">
                Register directly with our admissions team to begin.
              </p>
            </button>
          </div>

          <p className="font-body text-body-md text-light-inverse-on-surface/90">
            Quality teaching. Real connections. Opportunities beyond the classroom.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => onOpenModal('register')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-gold text-on-gold font-label text-label-lg hover:bg-light-tertiary-container transition-colors duration-150 ease-state-change shadow-md whitespace-nowrap cursor-pointer"
            >
              <span>Register German Course</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('free-lesson')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-surface text-light-secondary border-2 border-light-secondary font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-150 ease-state-change whitespace-nowrap cursor-pointer"
            >
              <span>Book a Free Lesson</span>
            </button>
          </div>
        </div>

        {/* Right Editorial Image (5 cols) */}
        <div className="lg:col-span-5">
          <div className="rounded-xl overflow-hidden border-2 border-gold shadow-xl">
            <AcademyImage
              src={ACADEMY_IMAGES.freeLesson.src}
              alt={ACADEMY_IMAGES.freeLesson.alt}
              className="w-full h-80 lg:h-96 object-cover"
              fallbackIcon="co_present"
              fallbackLabel="Free Introductory German Lesson"
              darkFallback
            />
          </div>
        </div>
      </div>
    </section>
  );
};
