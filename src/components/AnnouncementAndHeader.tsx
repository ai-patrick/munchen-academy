import React, { useState } from 'react';
import { ACADEMY_IMAGES, ModalMode } from '../data/academyData';
import { AcademyImage } from './AcademyImage';

interface AnnouncementAndHeaderProps {
  onOpenModal: (mode: ModalMode) => void;
}

export const AnnouncementAndHeader: React.FC<AnnouncementAndHeaderProps> = ({ onOpenModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* 1. Slim Static Announcement Bar above Navbar */}
      <div className="w-full bg-gold text-on-gold border-l-4 border-red-accent">
        <div className="max-w-7xl mx-auto px-page-margin py-2 flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-title-md text-red-accent" aria-hidden="true">
              campaign
            </span>
            <p className="font-label text-label-lg text-on-gold">
              FREE LESSON AVAILABLE! German Exam Preparation for A1, A2 and B1 · Goethe, telc and ÖSD
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenModal('register')}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-on-gold underline underline-offset-4 hover:text-light-secondary transition-colors duration-150 ease-state-change cursor-pointer"
          >
            <span>Register now</span>
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant shadow-sm">
        <div className="max-w-7xl mx-auto px-page-margin py-3 flex items-center justify-between gap-gutter-lg">
          {/* Brand Mark */}
          <a
            href="#"
            className="inline-flex items-center shrink-0 bg-logo-bg px-2.5 py-1.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            aria-label="MIC German Academy Home"
          >
            <AcademyImage
              src={ACADEMY_IMAGES.logo.src}
              alt={ACADEMY_IMAGES.logo.alt}
              className="h-10 w-auto object-contain"
              fallbackIcon="school"
              fallbackLabel="MIC"
              darkFallback
            />
          </a>

          {/* Primary Nav */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
            <a
              href="#exam-prep"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-150 ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-body-md text-light-primary" aria-hidden="true">
                workspace_premium
              </span>
              <span>Exam Prep</span>
            </a>
            <a
              href="#programmes"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-150 ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-body-md text-light-primary" aria-hidden="true">
                menu_book
              </span>
              <span>Programmes</span>
            </a>
            <a
              href="#free-lesson"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-150 ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-body-md text-light-secondary" aria-hidden="true">
                co_present
              </span>
              <span>Free Lesson</span>
            </a>
            <a
              href="#admissions"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-150 ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-body-md text-light-primary" aria-hidden="true">
                how_to_reg
              </span>
              <span>Admissions</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-150 ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-body-md text-light-primary" aria-hidden="true">
                mail
              </span>
              <span>Contact</span>
            </a>
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('free-lesson')}
              className="hidden sm:inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-surface text-light-secondary border-2 border-light-secondary font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-150 ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book a Free Lesson</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('register')}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors duration-150 ease-state-change shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Register German Course</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant text-light-primary hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-light-outline-variant bg-light-surface px-page-margin py-3 flex flex-col gap-gutter-sm"
          >
            <a
              href="#exam-prep"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 font-label text-label-lg text-light-on-surface hover:text-light-primary flex items-center gap-gutter-sm"
            >
              <span className="material-symbols-outlined text-body-md text-light-primary" aria-hidden="true">
                workspace_premium
              </span>
              <span>Exam Prep</span>
            </a>
            <a
              href="#programmes"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 font-label text-label-lg text-light-on-surface hover:text-light-primary flex items-center gap-gutter-sm"
            >
              <span className="material-symbols-outlined text-body-md text-light-primary" aria-hidden="true">
                menu_book
              </span>
              <span>Programmes</span>
            </a>
            <a
              href="#free-lesson"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 font-label text-label-lg text-light-on-surface hover:text-light-primary flex items-center gap-gutter-sm"
            >
              <span className="material-symbols-outlined text-body-md text-light-secondary" aria-hidden="true">
                co_present
              </span>
              <span>Free Lesson</span>
            </a>
            <a
              href="#admissions"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 font-label text-label-lg text-light-on-surface hover:text-light-primary flex items-center gap-gutter-sm"
            >
              <span className="material-symbols-outlined text-body-md text-light-primary" aria-hidden="true">
                how_to_reg
              </span>
              <span>Admissions</span>
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 font-label text-label-lg text-light-on-surface hover:text-light-primary flex items-center gap-gutter-sm"
            >
              <span className="material-symbols-outlined text-body-md text-light-primary" aria-hidden="true">
                mail
              </span>
              <span>Contact</span>
            </a>
          </nav>
        )}

        {/* 3. Quick-Links Row below Main Navbar */}
        <div className="w-full bg-light-surface-container-low border-t border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-page-margin py-2 flex flex-wrap items-center gap-gutter-sm">
            <a
              href="#exam-prep"
              className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-surface text-light-on-surface border border-light-outline-variant font-label text-label-md hover:bg-light-primary-container hover:text-light-on-primary-container transition-colors duration-150 ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-body-sm text-light-primary" aria-hidden="true">
                workspace_premium
              </span>
              <span>German Exam Preparation</span>
            </a>
            <a
              href="#free-lesson"
              className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-surface text-light-on-surface border border-light-outline-variant font-label text-label-md hover:bg-light-secondary-container hover:text-light-on-secondary-container transition-colors duration-150 ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-body-sm text-light-secondary" aria-hidden="true">
                play_lesson
              </span>
              <span>Free Lesson</span>
            </a>
            <a
              href="#programmes"
              className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-surface text-light-on-surface border border-light-outline-variant font-label text-label-md hover:bg-light-primary-container hover:text-light-on-primary-container transition-colors duration-150 ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-body-sm text-light-primary" aria-hidden="true">
                calendar_month
              </span>
              <span>Programmes</span>
            </a>
            <a
              href="#admissions"
              className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-surface text-light-on-surface border border-light-outline-variant font-label text-label-md hover:bg-light-primary-container hover:text-light-on-primary-container transition-colors duration-150 ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-body-sm text-light-primary" aria-hidden="true">
                assignment_turned_in
              </span>
              <span>Admissions</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-surface text-light-on-surface border border-light-outline-variant font-label text-label-md hover:bg-light-primary-container hover:text-light-on-primary-container transition-colors duration-150 ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-body-sm text-light-primary" aria-hidden="true">
                support_agent
              </span>
              <span>Contact</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
};
