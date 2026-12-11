import { useEffect, useState } from 'react';
import { AnnouncementAndHeader } from './components/AnnouncementAndHeader';
import { HeroSection } from './components/HeroSection';
import { ExamPrepSection } from './components/ExamPrepSection';
import { WhyLearnGermanSection } from './components/WhyLearnGermanSection';
import { ProgrammesSection } from './components/ProgrammesSection';
import { FreeLessonAdmissionsSection } from './components/FreeLessonAdmissionsSection';
import { ExamPartnersLoop } from './components/ExamPartnersLoop';
import { FooterAndFloatingActions } from './components/FooterAndFloatingActions';
import { AdmissionsModal, SubmissionRecord } from './components/AdmissionsModal';
import { ExamLevel, ExamProvider, ModalMode, ProgrammeTrack } from './data/academyData';

const STORAGE_KEY = 'mic_german_academy_submissions_v1';

export default function App() {
  const [selectedLevel, setSelectedLevel] = useState<ExamLevel>('A1');
  const [selectedProvider, setSelectedProvider] = useState<ExamProvider>('Goethe');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>('register');
  const [modalTrack, setModalTrack] = useState<ProgrammeTrack>('2-Month Exam Preparation');
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SubmissionRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
    } catch {
      // Ignore storage quota errors
    }
  }, [submissions]);

  const handleOpenModal = (mode: ModalMode, track?: ProgrammeTrack) => {
    setModalMode(mode);
    if (track) {
      setModalTrack(track);
    }
    setModalOpen(true);
  };

  const handleAddSubmission = (record: SubmissionRecord) => {
    setSubmissions((prev) => [record, ...prev]);
  };

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body antialiased">
      <AnnouncementAndHeader onOpenModal={(mode) => handleOpenModal(mode)} />

      <main>
        <HeroSection
          selectedLevel={selectedLevel}
          selectedProvider={selectedProvider}
          onSelectLevel={setSelectedLevel}
          onSelectProvider={setSelectedProvider}
          onOpenModal={handleOpenModal}
        />

        <ExamPrepSection
          selectedLevel={selectedLevel}
          selectedProvider={selectedProvider}
        />

        <ProgrammesSection onOpenModal={handleOpenModal} />

        <WhyLearnGermanSection />

        <FreeLessonAdmissionsSection onOpenModal={handleOpenModal} />

        <ExamPartnersLoop />
      </main>

      <FooterAndFloatingActions onOpenModal={(mode) => handleOpenModal(mode)} />

      <AdmissionsModal
        isOpen={modalOpen}
        mode={modalMode}
        initialLevel={selectedLevel}
        initialProvider={selectedProvider}
        initialTrack={modalTrack}
        submissions={submissions}
        onChangeMode={setModalMode}
        onClose={() => setModalOpen(false)}
        onSubmitRecord={handleAddSubmission}
      />
    </div>
  );
}
