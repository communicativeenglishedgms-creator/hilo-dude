import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import heroImage from './assets/images/hero_english_conversation_1797773224901.jpg';
import meetingImage from './assets/images/lesson_workplace_meeting_1797773225031.jpg';
import cafeImage from './assets/images/lesson_everyday_cafe_1797773221109.jpg';
import { Header } from './components/Header';
import { LessonModal } from './components/LessonModal';
import { PhrasebookSection } from './components/PhrasebookSection';
import { PracticeQuizSection } from './components/PracticeQuizSection';
import {
  LESSONS,
  PHRASES,
  QUIZ_QUESTIONS,
  type Lesson,
  type LessonLevel,
} from './data/curriculum';

const STORAGE_KEY = 'clearspeak_progress_v1';

interface StoredProgress {
  completedLessons: string[];
  savedPhrases: string[];
  bestScore: number;
}

const DEFAULT_PROGRESS: StoredProgress = {
  completedLessons: [],
  savedPhrases: [],
  bestScore: 0,
};

function loadProgress(): StoredProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      savedPhrases: Array.isArray(parsed.savedPhrases) ? parsed.savedPhrases : [],
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : 0,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

interface EditorialPhotoProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

function EditorialPhoto({ src, alt, fallbackTitle, className = '' }: EditorialPhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#E6F0F3] to-[#EEF1F5] text-[#0F4C5C] p-6 text-center ${className}`}
      >
        <BookOpen className="w-8 h-8" aria-hidden="true" />
        <p className="text-sm font-medium">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}

export default function App() {
  const [progress, setProgress] = useState<StoredProgress>(() => loadProgress());
  const [levelFilter, setLevelFilter] = useState<'All' | LessonLevel>('All');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota or private-mode restrictions.
    }
  }, [progress]);

  const filteredLessons = useMemo(() => {
    if (levelFilter === 'All') return LESSONS;
    return LESSONS.filter((lesson) => lesson.level === levelFilter);
  }, [levelFilter]);

  const toggleLessonComplete = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      completedLessons: prev.completedLessons.includes(id)
        ? prev.completedLessons.filter((item) => item !== id)
        : [...prev.completedLessons, id],
    }));
  };

  const toggleSavedPhrase = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      savedPhrases: prev.savedPhrases.includes(id)
        ? prev.savedPhrases.filter((item) => item !== id)
        : [...prev.savedPhrases, id],
    }));
  };

  const handleFinishQuiz = (score: number) => {
    setProgress((prev) => ({
      ...prev,
      bestScore: Math.max(prev.bestScore, score),
    }));
  };

  const handleResetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
  };

  const scrollToPractice = () => {
    document.getElementById('practice')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen bg-[#F7F8FA] text-[#131B26] flex flex-col">
      <Header onStartPractice={scrollToPractice} />

      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 lg:py-20">
          <div className="max-w-[1160px] mx-auto px-6 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.6rem)] font-semibold leading-[1.1] tracking-tight text-[#131B26] balance-text">
                  Speak English clearly in everyday moments
                </h1>
                <p className="text-base sm:text-[17px] leading-relaxed text-[#526071] max-w-xl">
                  Short conversation lessons, practical spoken phrases with audio, and quick self-checks designed for confident daily communication at home, on the road, and at work.
                </p>
                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <button
                    type="button"
                    onClick={scrollToPractice}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#0F4C5C] rounded-md hover:bg-[#0A3844] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Start Practice
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#lessons"
                    className="text-sm font-medium text-[#131B26] hover:text-[#0F4C5C] underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    Browse Lessons
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px] rounded-xl overflow-hidden border border-[#E2E6EC] bg-white">
                  <EditorialPhoto
                    src={heroImage}
                    alt="Three adult learners practicing English conversation around a sunlit library table"
                    fallbackTitle="Everyday English Conversation"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-[#E2E6EC] pt-8">
              <div className="space-y-1">
                <p className="font-mono text-2xl font-medium text-[#131B26] tabular-nums">
                  {LESSONS.length}
                </p>
                <p className="text-xs text-[#667587]">Guided dialogue lessons</p>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-2xl font-medium text-[#131B26] tabular-nums">
                  {PHRASES.length}
                </p>
                <p className="text-xs text-[#667587]">Everyday audio phrases</p>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-2xl font-medium text-[#131B26] tabular-nums">
                  {QUIZ_QUESTIONS.length}
                </p>
                <p className="text-xs text-[#667587]">Quick response checks</p>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-2xl font-medium text-[#131B26] tabular-nums">Free</p>
                <p className="text-xs text-[#667587]">Open access, no sign-in</p>
              </div>
            </div>
          </div>
        </section>

        {/* Lessons */}
        <section id="lessons" className="py-20 border-t border-[#E2E6EC] bg-white">
          <div className="max-w-[1160px] mx-auto px-6 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h2 className="font-display text-3xl sm:text-[34px] font-semibold tracking-tight text-[#131B26] balance-text">
                  Conversation Lessons
                </h2>
                <p className="text-[15px] leading-relaxed text-[#526071]">
                  Pick a level, read the dialogue aloud, and listen to the phrasing before marking each lesson complete.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EEF1F5] rounded-lg w-fit">
                {(['All', 'Beginner', 'Intermediate', 'Workplace'] as const).map((level) => {
                  const active = levelFilter === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setLevelFilter(level)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-[#131B26] shadow-xs'
                          : 'text-[#526071] hover:text-[#131B26]'
                      }`}
                    >
                      {level === 'All' ? 'All Levels' : level}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredLessons.map((lesson) => {
                const completed = progress.completedLessons.includes(lesson.id);
                return (
                  <article
                    key={lesson.id}
                    className="bg-[#F7F8FA] border border-[#E2E6EC] rounded-xl p-6 flex flex-col justify-between gap-6 transition-colors duration-150 hover:border-[#B9C5D1]"
                  >
                    <div className="space-y-3">
                      <p className="text-xs text-[#667587]">
                        {lesson.level} <span aria-hidden="true">·</span> {lesson.duration}{' '}
                        <span aria-hidden="true">·</span> {lesson.focus}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-[#131B26] leading-snug">
                        {lesson.number}. {lesson.title}
                      </h3>
                      <p className="text-sm text-[#526071] leading-relaxed">{lesson.summary}</p>
                    </div>

                    <div className="flex items-center justify-between gap-4 border-t border-[#E2E6EC] pt-4">
                      <button
                        type="button"
                        onClick={() => setActiveLesson(lesson)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F4C5C] hover:text-[#0A3844] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Open Lesson
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      {completed && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0D6E4E]">
                          <CheckCircle2 className="w-4 h-4" />
                          Done
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Phrasebook */}
        <PhrasebookSection
          savedIds={progress.savedPhrases}
          onToggleSave={toggleSavedPhrase}
        />

        {/* Practice Quiz */}
        <PracticeQuizSection
          completedLessonsCount={progress.completedLessons.length}
          totalLessonsCount={LESSONS.length}
          savedPhrasesCount={progress.savedPhrases.length}
          bestScore={progress.bestScore}
          onFinishQuiz={handleFinishQuiz}
          onResetAllProgress={handleResetProgress}
        />

        {/* About / Method */}
        <section id="about" className="py-20 border-t border-[#E2E6EC]">
          <div className="max-w-[1160px] mx-auto px-6 space-y-12">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-3xl sm:text-[34px] font-semibold tracking-tight text-[#131B26] balance-text">
                A simple three-step rhythm for daily fluency
              </h2>
              <p className="text-[15px] leading-relaxed text-[#526071]">
                Real speaking confidence grows through short, repeatable sessions rather than memorizing long grammar charts.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#E2E6EC] pt-8">
              <div className="space-y-2">
                <p className="font-mono text-xs text-[#0F4C5C]">01. Listen</p>
                <h3 className="font-display text-xl font-semibold text-[#131B26]">Hear the stress</h3>
                <p className="text-sm leading-relaxed text-[#526071]">
                  Play each dialogue line or phrase and notice which key words carry the main stress and pause.
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-mono text-xs text-[#0F4C5C]">02. Repeat</p>
                <h3 className="font-display text-xl font-semibold text-[#131B26]">Say it out loud</h3>
                <p className="text-sm leading-relaxed text-[#526071]">
                  Reading aloud trains muscle memory so polite openers and follow-up questions feel natural when you speak.
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-mono text-xs text-[#0F4C5C]">03. Respond</p>
                <h3 className="font-display text-xl font-semibold text-[#131B26]">Test your instincts</h3>
                <p className="text-sm leading-relaxed text-[#526071]">
                  Take the short conversation check to see how tone and word choice shape everyday reactions.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <figure className="space-y-3">
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#E2E6EC] bg-white">
                  <EditorialPhoto
                    src={cafeImage}
                    alt="Two adults having a friendly conversation over coffee by a bright window"
                    fallbackTitle="Everyday Social English"
                  />
                </div>
                <figcaption className="text-xs text-[#667587]">
                  Everyday social English <span aria-hidden="true">·</span> Greetings, cafes, and small talk
                </figcaption>
              </figure>

              <figure className="space-y-3">
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#E2E6EC] bg-white">
                  <EditorialPhoto
                    src={meetingImage}
                    alt="Two colleagues smiling while reviewing meeting notes at a minimalist desk"
                    fallbackTitle="Clear Workplace Communication"
                  />
                </div>
                <figcaption className="text-xs text-[#667587]">
                  Workplace communication <span aria-hidden="true">·</span> Status updates and polite feedback
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E2E6EC] bg-white py-10">
        <div className="max-w-[1160px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-display text-lg font-semibold text-[#131B26]">ClearSpeak</p>
            <p className="text-xs text-[#667587]">
              Practical communicative English for daily life and work.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-6 text-xs text-[#526071]">
            <a href="#lessons" className="hover:text-[#131B26] transition-colors">
              Lessons
            </a>
            <a href="#phrases" className="hover:text-[#131B26] transition-colors">
              Phrases
            </a>
            <a href="#practice" className="hover:text-[#131B26] transition-colors">
              Practice
            </a>
            <a href="#about" className="hover:text-[#131B26] transition-colors">
              About
            </a>
          </nav>

          <p className="text-xs text-[#667587]">© 2026 ClearSpeak English</p>
        </div>
      </footer>

      <LessonModal
        lesson={activeLesson}
        isCompleted={activeLesson ? progress.completedLessons.includes(activeLesson.id) : false}
        onClose={() => setActiveLesson(null)}
        onToggleComplete={toggleLessonComplete}
      />
    </div>
  );
}
