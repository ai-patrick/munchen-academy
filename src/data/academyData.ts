export type ExamLevel = 'A1' | 'A2' | 'B1';
export type ExamProvider = 'Goethe' | 'telc' | 'ÖSD';
export type ProgrammeTrack = '2-Month Exam Preparation' | '3-Month German Programme';
export type ModalMode = 'register' | 'free-lesson' | 'contact' | 'whatsapp';

export interface ExamCombinationDetail {
  examTitle: string;
  summary: string;
  duration: string;
  writtenMinutes: number;
  oralMinutes: number;
  passScore: string;
  focusHighlight: string;
}

export interface SkillCardItem {
  id: 'listening' | 'reading' | 'writing' | 'speaking';
  title: string;
  icon: string;
  accent: 'primary' | 'secondary';
  description: string;
  levelFocus: Record<ExamLevel, string>;
}

export const ACADEMY_IMAGES = {
  logo: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_20.33.54_aeb8bb33.jpeg',
    alt: 'München International College',
  },
  hero: {
    src: '/assets/aistudio/home_f2e2156f.jpg',
    alt: 'Adult learners and instructor in a modern MIC German Academy seminar room',
  },
  examPrep: {
    src: '/assets/aistudio/home1_57645146.jpg',
    alt: 'Student preparing for German A1, A2, and B1 exams with workbooks and flashcards',
  },
  programme: {
    src: '/assets/aistudio/home2_7bfdd5ef.jpg',
    alt: 'Small group German language seminar at MIC German Academy',
  },
  freeLesson: {
    src: '/assets/aistudio/home3_4961938a.jpg',
    alt: 'MIC German Academy instructor guiding a student during a free introductory lesson',
  },
} as const;

export const EXAM_LEVELS: ExamLevel[] = ['A1', 'A2', 'B1'];
export const EXAM_PROVIDERS: ExamProvider[] = ['Goethe', 'telc', 'ÖSD'];

export const EXAM_DETAILS: Record<ExamLevel, Record<ExamProvider, ExamCombinationDetail>> = {
  A1: {
    Goethe: {
      examTitle: 'Goethe-Zertifikat A1: Start Deutsch 1',
      summary: '2 months of structured preparation covering all 4 skills: Listening, Reading, Writing, and Speaking.',
      duration: '2 Months · 3×/week',
      writtenMinutes: 65,
      oralMinutes: 15,
      passScore: '60 / 100 pts',
      focusHighlight: 'Everyday greetings, short forms, simple announcements, and group speaking cards.',
    },
    telc: {
      examTitle: 'telc Deutsch A1',
      summary: '2 months of targeted telc A1 exam training across Listening, Reading, Writing, and group Speaking.',
      duration: '2 Months · 3×/week',
      writtenMinutes: 65,
      oralMinutes: 15,
      passScore: '60 / 100 pts',
      focusHighlight: 'Authentic telc item formats, brief personal messages, and timed mock simulations.',
    },
    ÖSD: {
      examTitle: 'ÖSD Zertifikat A1',
      summary: '2 months of structured ÖSD A1 coaching covering Austrian & standard German across all 4 skills.',
      duration: '2 Months · 3×/week',
      writtenMinutes: 70,
      oralMinutes: 15,
      passScore: '60 / 100 pts',
      focusHighlight: 'Listening comprehension across DACH accents, form completion, and partner roleplay.',
    },
  },
  A2: {
    Goethe: {
      examTitle: 'Goethe-Zertifikat A2',
      summary: '2 months of structured Goethe A2 preparation building fluency across Listening, Reading, Writing, and Speaking.',
      duration: '2 Months · 3×/week',
      writtenMinutes: 90,
      oralMinutes: 15,
      passScore: '60 / 100 pts',
      focusHighlight: 'Workplace & daily dialogues, two-part writing emails, and joint activity planning.',
    },
    telc: {
      examTitle: 'telc Deutsch A2',
      summary: '2 months of focused telc A2 training covering reading comprehension, listening, writing, and oral pairs.',
      duration: '2 Months · 3×/week',
      writtenMinutes: 80,
      oralMinutes: 15,
      passScore: '60 / 100 pts',
      focusHighlight: 'Practical signage & classified ads reading, concise SMS/email replies, and picture prompts.',
    },
    ÖSD: {
      examTitle: 'ÖSD Zertifikat A2',
      summary: '2 months of comprehensive ÖSD A2 exam preparation for everyday & DACH communication across 4 skills.',
      duration: '2 Months · 3×/week',
      writtenMinutes: 90,
      oralMinutes: 15,
      passScore: '60 / 100 pts',
      focusHighlight: 'Multi-speaker audio drills, structured correspondence, and topic discussion cards.',
    },
  },
  B1: {
    Goethe: {
      examTitle: 'Goethe-Zertifikat B1 (Modular)',
      summary: '2 months of intensive Goethe B1 modular training across Reading, Listening, Writing, and Speaking.',
      duration: '2 Months · 4×/week',
      writtenMinutes: 165,
      oralMinutes: 15,
      passScore: '60% per module',
      focusHighlight: 'Opinion essays, formal replies, structured short presentations, and modular mock testing.',
    },
    telc: {
      examTitle: 'telc Deutsch B1 (Zertifikat Deutsch)',
      summary: '2 months of intensive telc B1 coaching including Language Elements, Reading, Listening, Writing, and Speaking.',
      duration: '2 Months · 4×/week',
      writtenMinutes: 150,
      oralMinutes: 15,
      passScore: '180 / 300 pts',
      focusHighlight: 'Grammar & vocabulary cloze drills (Sprachbausteine), formal letters, and collaborative planning.',
    },
    ÖSD: {
      examTitle: 'ÖSD Zertifikat B1',
      summary: '2 months of structured ÖSD B1 preparation across all 4 modules with individualised speaking & writing feedback.',
      duration: '2 Months · 4×/week',
      writtenMinutes: 165,
      oralMinutes: 15,
      passScore: '60% per module',
      focusHighlight: 'Press & radio comprehension, persuasive opinion paragraphs, and 3-part oral exam practice.',
    },
  },
};

export const SKILL_CARDS: SkillCardItem[] = [
  {
    id: 'listening',
    title: 'Listening (Hören)',
    icon: 'headphones',
    accent: 'primary',
    description: 'Guided audio comprehension drills modelled on Goethe, telc, and ÖSD formats.',
    levelFocus: {
      A1: 'Short everyday conversations, public transport announcements, and voicemail messages.',
      A2: 'Radio snippets, workplace dialogues, and multi-detail everyday instructions.',
      B1: 'Extended interviews, radio reports, and nuanced speaker viewpoints at natural speed.',
    },
  },
  {
    id: 'reading',
    title: 'Reading (Lesen)',
    icon: 'menu_book',
    accent: 'secondary',
    description: 'Structured text analysis strategies for A1, A2, and B1 reading modules.',
    levelFocus: {
      A1: 'Short personal notes, timetables, notices, and straightforward web listings.',
      A2: 'Newspaper briefs, schedules, service notices, and multi-paragraph personal emails.',
      B1: 'Editorial articles, consumer guides, formal correspondence, and opinion texts.',
    },
  },
  {
    id: 'writing',
    title: 'Writing (Schreiben)',
    icon: 'edit_note',
    accent: 'secondary',
    description: 'Clear letter, email, and short-essay structure with instructor feedback.',
    levelFocus: {
      A1: 'Travel/registration forms and concise 30-word invitations or appointment requests.',
      A2: 'Two structured messages (informal SMS and semi-formal email) addressing all prompt points.',
      B1: 'Guided personal emails, formal response letters, and structured 80-word opinion posts.',
    },
  },
  {
    id: 'speaking',
    title: 'Speaking (Sprechen)',
    icon: 'record_voice_over',
    accent: 'primary',
    description: 'Interactive oral practice simulating pair dialogues and presentations.',
    levelFocus: {
      A1: 'Self-introduction, asking/answering everyday question cards, and polite requests.',
      A2: 'Personal Q&A cards, everyday topic monologue, and negotiating a shared activity.',
      B1: 'Joint event planning, structured mini-presentation with follow-up Q&A, and feedback.',
    },
  },
];

export const COHORT_SCHEDULES = [
  'Morning Intensive · 09:00 – 12:00 CET',
  'Afternoon Cohort · 14:00 – 17:00 CET',
  'Evening Working Professionals · 18:30 – 20:30 CET',
  'Weekend Exam Clinic · Sat & Sun',
] as const;

export const FREE_LESSON_SLOTS = [
  'Tomorrow · 10:00 CET (Online or Munich Campus)',
  'Tomorrow · 17:30 CET (Online or Munich Campus)',
  'This Thursday · 14:00 CET (Online or Munich Campus)',
  'This Saturday · 11:00 CET (Online or Munich Campus)',
] as const;

export const WHATSAPP_DISPLAY_NUMBER = '+254 727 072145';
export const WHATSAPP_E164_NUMBER = '254727072145';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_E164_NUMBER}?text=${encodeURIComponent(message)}`;
}

