import React, { useEffect, useState } from 'react';
import {
  buildWhatsAppUrl,
  COHORT_SCHEDULES,
  EXAM_LEVELS,
  EXAM_PROVIDERS,
  ExamLevel,
  ExamProvider,
  FREE_LESSON_SLOTS,
  ModalMode,
  ProgrammeTrack,
  WHATSAPP_DISPLAY_NUMBER,
} from '../data/academyData';
import { WhatsAppIcon } from './WhatsAppIcon';

export interface SubmissionRecord {
  id: string;
  mode: ModalMode;
  fullName: string;
  email: string;
  phone: string;
  level: ExamLevel;
  provider: ExamProvider;
  track: ProgrammeTrack;
  scheduleOrSlot: string;
  format: 'Online' | 'Munich Campus';
  notes: string;
  createdAt: string;
}

interface AdmissionsModalProps {
  isOpen: boolean;
  mode: ModalMode;
  initialLevel: ExamLevel;
  initialProvider: ExamProvider;
  initialTrack: ProgrammeTrack;
  submissions: SubmissionRecord[];
  onChangeMode: (mode: ModalMode) => void;
  onClose: () => void;
  onSubmitRecord: (record: SubmissionRecord) => void;
}

const MODE_TABS: { id: ModalMode; label: string; icon: string }[] = [
  { id: 'register', label: 'Register Course', icon: 'school' },
  { id: 'free-lesson', label: 'Free Lesson', icon: 'co_present' },
  { id: 'contact', label: 'Admissions Desk', icon: 'mail' },
  { id: 'whatsapp', label: 'WhatsApp', icon: 'chat' },
];

export const AdmissionsModal: React.FC<AdmissionsModalProps> = ({
  isOpen,
  mode,
  initialLevel,
  initialProvider,
  initialTrack,
  submissions,
  onChangeMode,
  onClose,
  onSubmitRecord,
}) => {
  const [level, setLevel] = useState<ExamLevel>(initialLevel);
  const [provider, setProvider] = useState<ExamProvider>(initialProvider);
  const [track, setTrack] = useState<ProgrammeTrack>(initialTrack);
  const [cohortSchedule, setCohortSchedule] = useState<string>(COHORT_SCHEDULES[0]);
  const [lessonSlot, setLessonSlot] = useState<string>(FREE_LESSON_SLOTS[0]);
  const [studyFormat, setStudyFormat] = useState<'Online' | 'Munich Campus'>('Munich Campus');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [whatsappMessage, setWhatsappMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedRecord, setConfirmedRecord] = useState<SubmissionRecord | null>(null);
  const [copiedWhatsapp, setCopiedWhatsapp] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setLevel(initialLevel);
      setProvider(initialProvider);
      setTrack(initialTrack);
      setConfirmedRecord(null);
      setErrors({});
      setCopiedWhatsapp(false);
      setWhatsappMessage(
        `Hello MIC German Academy Admissions, I am interested in ${initialLevel} · ${initialProvider} (${initialTrack}) and would like details on upcoming start dates and a free lesson.`
      );
    }
  }, [isOpen, initialLevel, initialProvider, initialTrack]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validateForm = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (mode === 'whatsapp') {
      if (!fullName.trim()) nextErrors.fullName = 'Please enter your name.';
      if (!phone.trim()) nextErrors.phone = 'Please provide your WhatsApp number.';
      if (!whatsappMessage.trim()) nextErrors.notes = 'Please enter a message.';
    } else {
      if (!fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
      if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        nextErrors.email = 'Please enter a valid email address.';
      }
      if ((mode === 'register' || mode === 'free-lesson') && !phone.trim()) {
        nextErrors.phone = 'Please enter a phone or WhatsApp number.';
      }
      if (mode === 'contact' && !notes.trim()) {
        nextErrors.notes = 'Please enter your question for the admissions team.';
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const refNumber = `MIC-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: SubmissionRecord = {
      id: refNumber,
      mode,
      fullName: fullName.trim(),
      email: email.trim() || 'whatsapp-enquiry@mic-german.de',
      phone: phone.trim() || 'Provided via email',
      level,
      provider,
      track,
      scheduleOrSlot:
        mode === 'free-lesson'
          ? lessonSlot
          : mode === 'register'
          ? cohortSchedule
          : 'Direct Admissions Enquiry',
      format: studyFormat,
      notes: mode === 'whatsapp' ? whatsappMessage.trim() : notes.trim(),
      createdAt: new Date().toLocaleString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    onSubmitRecord(record);
    setConfirmedRecord(record);
  };

  const composedWhatsappText = [
    whatsappMessage.trim(),
    fullName.trim() ? `Name: ${fullName.trim()}` : '',
    phone.trim() ? `Contact: ${phone.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const handleCopyWhatsapp = async () => {
    try {
      await navigator.clipboard.writeText(composedWhatsappText);
      setCopiedWhatsapp(true);
      setTimeout(() => setCopiedWhatsapp(false), 2000);
    } catch {
      setCopiedWhatsapp(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-scrim/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admissions-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg bg-light-surface border-2 border-light-primary shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <header className="bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md border-b-4 border-gold flex items-center justify-between gap-gutter-sm sticky top-0 z-10">
          <div>
            <h2 id="admissions-modal-title" className="font-headline text-title-lg text-light-on-primary">
              MIC German Academy · Admissions
            </h2>
            <p className="font-body text-body-sm text-light-primary-container">
              A1, A2 &amp; B1 Exam Preparation (Goethe, telc, ÖSD) and 3-Month German Programme
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-on-primary/10 text-light-on-primary hover:bg-light-on-primary/20 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        {/* Mode Switcher Tabs */}
        <div className="px-gutter-lg pt-gutter-md bg-light-surface-container-low border-b border-light-outline-variant flex flex-wrap gap-gutter-sm pb-3">
          {MODE_TABS.map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  onChangeMode(tab.id);
                  setConfirmedRecord(null);
                  setErrors({});
                }}
                className={`inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full font-label text-label-md border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  active
                    ? tab.id === 'whatsapp'
                      ? 'bg-whatsapp text-on-whatsapp border-whatsapp'
                      : 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface text-light-on-surface border-light-outline-variant hover:border-light-primary'
                }`}
              >
                {tab.id === 'whatsapp' ? (
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                ) : (
                  <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                    {tab.icon}
                  </span>
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-gutter-lg">
          {confirmedRecord ? (
            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-start gap-gutter-md">
                <div className="w-11 h-11 rounded-full bg-gold text-on-gold flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    check_circle
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-secondary uppercase tabular-nums">
                    Reference {confirmedRecord.id} · {confirmedRecord.createdAt}
                  </span>
                  <h3 className="font-headline text-headline-sm text-light-primary">
                    {confirmedRecord.mode === 'register' && 'Course Registration Received'}
                    {confirmedRecord.mode === 'free-lesson' && 'Free Lesson Request Confirmed'}
                    {confirmedRecord.mode === 'contact' && 'Enquiry Sent to Admissions'}
                    {confirmedRecord.mode === 'whatsapp' && 'WhatsApp Enquiry Logged'}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface">
                    Thank you, <strong>{confirmedRecord.fullName}</strong>. Our München International College admissions desk has recorded your request and will contact you shortly at{' '}
                    <strong>
                      {confirmedRecord.mode === 'whatsapp'
                        ? confirmedRecord.phone
                        : confirmedRecord.email}
                    </strong>.
                  </p>
                </div>
              </div>

              <div className="rounded-md bg-light-surface border border-light-outline-variant p-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm text-body-sm">
                <div>
                  <span className="font-label text-label-md text-light-on-surface-variant block">
                    Track &amp; Level
                  </span>
                  <span className="font-body text-light-on-surface">
                    {confirmedRecord.level} · {confirmedRecord.provider} ({confirmedRecord.track})
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-md text-light-on-surface-variant block">
                    Schedule &amp; Format
                  </span>
                  <span className="font-body text-light-on-surface">
                    {confirmedRecord.scheduleOrSlot} · {confirmedRecord.format}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-2">
                <button
                  type="button"
                  onClick={() => setConfirmedRecord(null)}
                  className="px-gutter-md py-2 rounded-full border border-light-outline-variant text-light-on-surface font-label text-label-md hover:border-light-primary transition-colors cursor-pointer"
                >
                  Submit Another Request
                </button>
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello MIC German Academy Admissions (${confirmedRecord.id}), I just submitted a ${confirmedRecord.mode} request for ${confirmedRecord.level} · ${confirmedRecord.provider} (${confirmedRecord.track}). Name: ${confirmedRecord.fullName}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-whatsapp text-white font-label text-label-md hover:opacity-90 transition-opacity"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-gutter-lg py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
              {/* Track, Level & Provider Selection for Register & Free Lesson */}
              {(mode === 'register' || mode === 'free-lesson') && (
                <>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                      Programme Track
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                      {(['2-Month Exam Preparation', '3-Month German Programme'] as ProgrammeTrack[]).map(
                        (option) => {
                          const selected = track === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setTrack(option)}
                              className={`px-gutter-md py-2.5 rounded-md border text-left font-label text-label-lg transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                                  : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary'
                              }`}
                            >
                              {option}
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                        Target Level
                      </span>
                      <div className="grid grid-cols-3 gap-gutter-xs">
                        {EXAM_LEVELS.map((lvl) => (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() => setLevel(lvl)}
                            className={`py-2 rounded-md border font-label text-label-lg transition-colors cursor-pointer ${
                              level === lvl
                                ? 'bg-light-primary text-light-on-primary border-light-primary'
                                : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary'
                            }`}
                          >
                            {lvl}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                        Exam Provider
                      </span>
                      <div className="grid grid-cols-3 gap-gutter-xs">
                        {EXAM_PROVIDERS.map((prov) => (
                          <button
                            key={prov}
                            type="button"
                            onClick={() => setProvider(prov)}
                            className={`py-2 rounded-md border font-label text-label-lg transition-colors cursor-pointer ${
                              provider === prov
                                ? 'bg-light-secondary text-light-on-secondary border-light-secondary'
                                : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-secondary'
                            }`}
                          >
                            {prov}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                        {mode === 'free-lesson' ? 'Preferred Free Lesson Slot' : 'Preferred Cohort Schedule'}
                      </span>
                      <select
                        value={mode === 'free-lesson' ? lessonSlot : cohortSchedule}
                        onChange={(e) =>
                          mode === 'free-lesson'
                            ? setLessonSlot(e.target.value)
                            : setCohortSchedule(e.target.value)
                        }
                        className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                      >
                        {(mode === 'free-lesson' ? FREE_LESSON_SLOTS : COHORT_SCHEDULES).map(
                          (slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          )
                        )}
                      </select>
                    </label>

                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                        Study Format
                      </span>
                      <div className="grid grid-cols-2 gap-gutter-xs h-full">
                        {(['Munich Campus', 'Online'] as const).map((fmt) => (
                          <button
                            key={fmt}
                            type="button"
                            onClick={() => setStudyFormat(fmt)}
                            className={`py-2 rounded-md border font-label text-label-md transition-colors cursor-pointer ${
                              studyFormat === fmt
                                ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary'
                                : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant'
                            }`}
                          >
                            {fmt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {mode === 'contact' && (
                <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm text-body-sm">
                  <div>
                    <span className="font-label text-label-md text-light-primary block">
                      Admissions Office Hours
                    </span>
                    <span className="text-light-on-surface-variant">
                      Mon–Fri 08:30–18:00 CET · Sat 09:30–14:00 CET
                    </span>
                  </div>
                  <div>
                    <span className="font-label text-label-md text-light-primary block">
                      Direct Contact &amp; WhatsApp
                    </span>
                    <span className="text-light-on-surface-variant">
                      admissions@mic-german.de · {WHATSAPP_DISPLAY_NUMBER}
                    </span>
                  </div>
                </div>
              )}

              {mode === 'whatsapp' && (
                <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm text-body-sm">
                  <div>
                    <span className="font-label text-label-md text-light-primary block">
                      MIC Admissions WhatsApp
                    </span>
                    <span className="text-light-on-surface tabular-nums">
                      {WHATSAPP_DISPLAY_NUMBER}
                    </span>
                  </div>
                  <a
                    href={buildWhatsAppUrl(composedWhatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-whatsapp text-white font-label text-label-md hover:opacity-90 transition-opacity whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Open WhatsApp Chat</span>
                  </a>
                </div>
              )}

              {/* Student Contact Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                    Full Name
                  </span>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Anna Weber"
                    className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                  {errors.fullName && (
                    <span className="font-body text-body-sm text-light-error">{errors.fullName}</span>
                  )}
                </label>

                {mode !== 'whatsapp' ? (
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                      Email Address
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="anna.weber@example.com"
                      className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                    />
                    {errors.email && (
                      <span className="font-body text-body-sm text-light-error">{errors.email}</span>
                    )}
                  </label>
                ) : (
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                      WhatsApp Number
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+49 170 0000000"
                      className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                    />
                    {errors.phone && (
                      <span className="font-body text-body-sm text-light-error">{errors.phone}</span>
                    )}
                  </label>
                )}
              </div>

              {mode !== 'whatsapp' && (
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                    Phone / WhatsApp Number
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+49 170 0000000"
                    className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                  {errors.phone && (
                    <span className="font-body text-body-sm text-light-error">{errors.phone}</span>
                  )}
                </label>
              )}

              {mode === 'whatsapp' ? (
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                      Quick WhatsApp Message
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyWhatsapp}
                      className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
                    >
                      {copiedWhatsapp ? 'Copied to clipboard' : 'Copy message'}
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    value={whatsappMessage}
                    onChange={(e) => setWhatsappMessage(e.target.value)}
                    className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                  {errors.notes && (
                    <span className="font-body text-body-sm text-light-error">{errors.notes}</span>
                  )}
                </div>
              ) : (
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                    {mode === 'contact' ? 'Your Question' : 'Current German Background & Goals (Optional)'}
                  </span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      mode === 'contact'
                        ? 'Ask about A1/A2/B1 exam dates, tuition, or visa letters...'
                        : 'Share your target exam date or any questions for your instructor...'
                    }
                    className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                  {errors.notes && (
                    <span className="font-body text-body-sm text-light-error">{errors.notes}</span>
                  )}
                </label>
              )}

              <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-gutter-md py-2.5 rounded-full border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                {mode === 'whatsapp' ? (
                  <a
                    href={buildWhatsAppUrl(composedWhatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      if (fullName.trim() && phone.trim() && whatsappMessage.trim()) {
                        const refNumber = `MIC-${Math.floor(1000 + Math.random() * 9000)}`;
                        onSubmitRecord({
                          id: refNumber,
                          mode: 'whatsapp',
                          fullName: fullName.trim(),
                          email: 'whatsapp-enquiry@mic-german.de',
                          phone: phone.trim(),
                          level,
                          provider,
                          track,
                          scheduleOrSlot: 'WhatsApp Direct Enquiry',
                          format: studyFormat,
                          notes: whatsappMessage.trim(),
                          createdAt: new Date().toLocaleString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          }),
                        });
                      }
                    }}
                    className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-whatsapp text-white font-label text-label-lg hover:opacity-90 transition-opacity shadow-md cursor-pointer"
                  >
                    <WhatsAppIcon className="w-5 h-5 shrink-0" />
                    <span>Send on WhatsApp</span>
                  </a>
                ) : (
                  <button
                    type="submit"
                    className={`px-gutter-lg py-2.5 rounded-full font-label text-label-lg transition-colors shadow-md cursor-pointer ${
                      mode === 'free-lesson'
                        ? 'bg-light-secondary text-light-on-secondary hover:opacity-95'
                        : 'bg-light-primary text-light-on-primary hover:bg-light-on-primary-container'
                    }`}
                  >
                    {mode === 'register' && 'Submit Course Registration'}
                    {mode === 'free-lesson' && 'Confirm Free Lesson'}
                    {mode === 'contact' && 'Send Admissions Enquiry'}
                  </button>
                )}
              </div>
            </form>
          )}

          {/* Previous Session Submissions */}
          {submissions.length > 0 && (
            <div className="mt-6 pt-4 border-t border-light-outline-variant">
              <p className="font-label text-label-md text-light-on-surface-variant uppercase mb-2">
                Your Submitted Requests ({submissions.length})
              </p>
              <ul className="flex flex-col gap-2">
                {submissions.slice(0, 3).map((item) => (
                  <li
                    key={item.id}
                    className="rounded-md bg-light-surface-container-low border border-light-outline-variant px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-body-sm"
                  >
                    <span className="font-body text-light-on-surface">
                      <strong className="font-label text-light-primary tabular-nums">{item.id}</strong>{' '}
                      · {item.level} {item.provider} ({item.track})
                    </span>
                    <span className="font-body text-light-on-surface-variant tabular-nums">
                      {item.createdAt}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
