import React from 'react';
import { ACADEMY_IMAGES, ModalMode } from '../data/academyData';
import { AcademyImage } from './AcademyImage';

interface FooterAndFloatingActionsProps {
  onOpenModal: (mode: ModalMode) => void;
}

export const FooterAndFloatingActions: React.FC<FooterAndFloatingActionsProps> = ({
  onOpenModal,
}) => {
  return (
    <>
      {/* Footer & Contact */}
      <footer
        id="contact"
        className="bg-black-accent text-light-on-primary border-t-4 border-red-accent pb-36"
      >
        <div className="max-w-7xl mx-auto px-page-margin py-12 grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          <div className="md:col-span-5 flex flex-col items-start gap-gutter-sm">
            <a href="#" className="inline-flex items-center bg-logo-bg px-3 py-2 rounded-md">
              <AcademyImage
                src={ACADEMY_IMAGES.logo.src}
                alt={ACADEMY_IMAGES.logo.alt}
                className="h-12 w-auto object-contain"
                fallbackIcon="school"
                fallbackLabel="MIC"
                darkFallback
                compact
              />
            </a>
            <p className="font-body text-body-sm text-light-inverse-on-surface max-w-prose">
              German Exam Preparation for A1, A2, and B1 across Goethe, telc, and ÖSD, and our 3-month German programme built around all 4 skills.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-gold">Quick Links</h3>
            <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-inverse-on-surface">
              <li>
                <a href="#exam-prep" className="hover:text-gold transition-colors duration-150 ease-state-change">
                  German Exam Preparation
                </a>
              </li>
              <li>
                <a href="#free-lesson" className="hover:text-gold transition-colors duration-150 ease-state-change">
                  Free Lesson
                </a>
              </li>
              <li>
                <a href="#programmes" className="hover:text-gold transition-colors duration-150 ease-state-change">
                  Programmes
                </a>
              </li>
              <li>
                <a href="#admissions" className="hover:text-gold transition-colors duration-150 ease-state-change">
                  Admissions
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-gold">Contact Admissions</h3>
            <p className="font-body text-body-sm text-light-inverse-on-surface">
              Reach our admissions desk to book a free lesson or register for an upcoming German course.
            </p>
            <button
              type="button"
              onClick={() => onOpenModal('contact')}
              className="inline-flex self-start items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-md hover:opacity-90 transition-opacity duration-150 ease-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                mail
              </span>
              <span>Contact Admissions</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons Fixed at Bottom Right (Stacked) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-gutter-sm">
        <button
          type="button"
          onClick={() => onOpenModal('register')}
          className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors duration-150 ease-state-change shadow-lg whitespace-nowrap cursor-pointer"
        >
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            school
          </span>
          <span>Register German Course</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenModal('free-lesson')}
          className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-light-surface text-light-secondary border-2 border-light-secondary font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-150 ease-state-change shadow-lg whitespace-nowrap cursor-pointer"
        >
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            co_present
          </span>
          <span>Book a Free Lesson</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenModal('whatsapp')}
          aria-label="Chat on WhatsApp"
          className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-whatsapp text-on-whatsapp hover:opacity-90 transition-opacity duration-150 ease-state-change shadow-xl cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            chat
          </span>
        </button>
      </div>
    </>
  );
};
