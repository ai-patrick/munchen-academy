import React from 'react';

interface LoopEntry {
  provider: string;
  detail: string;
  accent: 'primary' | 'secondary';
}

const LOOP_ENTRIES: LoopEntry[] = [
  {
    provider: 'Goethe-Zertifikat',
    detail: 'A1 · A2 · B1 Exam Preparation',
    accent: 'primary',
  },
  {
    provider: 'telc Deutsch',
    detail: 'A1 · A2 · B1 Structured Formats',
    accent: 'secondary',
  },
  {
    provider: 'ÖSD Zertifikat',
    detail: 'A1 · A2 · B1 DACH Standards',
    accent: 'primary',
  },
  {
    provider: 'All 4 Exam Skills',
    detail: 'Hören · Lesen · Schreiben · Sprechen',
    accent: 'secondary',
  },
  {
    provider: 'MIC Academic Tracks',
    detail: '2-Month Exam Prep · 3-Month German Programme',
    accent: 'primary',
  },
];

const TrackItems: React.FC<{ hidden?: boolean }> = ({ hidden = false }) => (
  <div className="flex items-center shrink-0" aria-hidden={hidden}>
    {LOOP_ENTRIES.map((entry, idx) => (
      <div key={`${entry.provider}-${idx}`} className="flex items-center shrink-0">
        <div className="flex items-baseline gap-2 px-6 whitespace-nowrap">
          <span
            className={`font-headline text-title-md ${
              entry.accent === 'primary' ? 'text-light-primary' : 'text-light-secondary'
            }`}
          >
            {entry.provider}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            {entry.detail}
          </span>
        </div>
        <span className="text-light-outline-variant select-none" aria-hidden="true">
          ·
        </span>
      </div>
    ))}
  </div>
);

export const ExamPartnersLoop: React.FC = () => {
  return (
    <section
      aria-label="German examination tracks and providers"
      className="w-full bg-light-surface-container-low border-t border-light-outline-variant py-3.5 overflow-hidden select-none"
    >
      <div className="partner-marquee-wrapper relative w-full overflow-hidden">
        <div className="partner-marquee-track">
          <TrackItems />
          <TrackItems hidden />
        </div>
      </div>
    </section>
  );
};
