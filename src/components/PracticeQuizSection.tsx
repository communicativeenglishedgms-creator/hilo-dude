import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/curriculum';

interface PracticeQuizSectionProps {
  completedLessonsCount: number;
  totalLessonsCount: number;
  savedPhrasesCount: number;
  bestScore: number;
  onFinishQuiz: (score: number) => void;
  onResetAllProgress: () => void;
}

export function PracticeQuizSection({
  completedLessonsCount,
  totalLessonsCount,
  savedPhrasesCount,
  bestScore,
  onFinishQuiz,
  onResetAllProgress,
}: PracticeQuizSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = QUIZ_QUESTIONS[currentIndex];
  const answered = selectedOption !== null;
  const isCorrect = selectedOption === current.correctIndex;

  const handleSelectOption = (optionIndex: number) => {
    if (answered) return;
    setSelectedOption(optionIndex);
    if (optionIndex === current.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      onFinishQuiz(score);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <section id="practice" className="py-20 border-t border-[#E2E6EC] bg-white">
      <div className="max-w-[1160px] mx-auto px-6 space-y-10">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-display text-3xl sm:text-[34px] font-semibold tracking-tight text-[#131B26] balance-text">
            Quick Conversation Check
          </h2>
          <p className="text-[15px] leading-relaxed text-[#526071]">
            Choose the most natural English reply for eight real-world situations and review the explanation right away.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-[#F7F8FA] border border-[#E2E6EC] rounded-xl p-6 sm:p-8 space-y-6">
            {finished ? (
              <div className="space-y-6 py-4">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#0F4C5C]">Session Complete</p>
                  <h3 className="font-display text-3xl font-semibold text-[#131B26] tabular-nums">
                    You scored {score} out of {QUIZ_QUESTIONS.length}
                  </h3>
                  <p className="text-[15px] text-[#526071] leading-relaxed max-w-lg">
                    {score >= 7
                      ? 'Excellent command of everyday tone and polite phrasing. Keep practicing aloud to make these responses automatic.'
                      : score >= 5
                        ? 'Solid progress. Review the phrasebook categories above for any situations that felt less familiar, then try again.'
                        : 'A good starting baseline. Read two lessons aloud first, then come back for another round.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0F4C5C] rounded-md hover:bg-[#0A3844] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Retake Quiz
                  </button>
                  <a
                    href="#lessons"
                    className="px-4 py-2.5 text-sm font-medium text-[#131B26] hover:text-[#0F4C5C] transition-colors"
                  >
                    Review Lessons
                  </a>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#667587] border-b border-[#E2E6EC] pb-4">
                  <span>
                    Question <span className="font-mono tabular-nums text-[#131B26]">{currentIndex + 1}</span> of{' '}
                    <span className="font-mono tabular-nums text-[#131B26]">{QUIZ_QUESTIONS.length}</span>
                  </span>
                  <span>{current.scenario}</span>
                </div>

                <h3 className="font-sans text-lg sm:text-xl font-semibold text-[#131B26] leading-snug">
                  {current.prompt}
                </h3>

                <div className="space-y-3">
                  {current.options.map((option, index) => {
                    const isPicked = selectedOption === index;
                    const isRightAnswer = index === current.correctIndex;

                    let stateClass =
                      'bg-white border-[#E2E6EC] text-[#131B26] hover:border-[#0F4C5C]';
                    if (answered) {
                      if (isRightAnswer) {
                        stateClass = 'bg-[#E7F5EF] border-[#0D6E4E] text-[#131B26]';
                      } else if (isPicked) {
                        stateClass = 'bg-[#FDECEB] border-[#B42318] text-[#131B26]';
                      } else {
                        stateClass = 'bg-white border-[#E2E6EC] text-[#667587]';
                      }
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleSelectOption(index)}
                        disabled={answered}
                        className={`w-full text-left px-4 py-3.5 rounded-lg border text-sm font-medium transition-colors duration-150 flex items-start justify-between gap-3 ${stateClass} ${
                          answered ? 'cursor-default' : 'cursor-pointer'
                        }`}
                      >
                        <span className="leading-relaxed">{option}</span>
                        {answered && isRightAnswer && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D6E4E] shrink-0">
                            <CheckCircle2 className="w-4 h-4" />
                            Correct
                          </span>
                        )}
                        {answered && isPicked && !isRightAnswer && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B42318] shrink-0">
                            <XCircle className="w-4 h-4" />
                            Selected
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div className="pt-4 border-t border-[#E2E6EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1 max-w-lg">
                      <p
                        className={`text-xs font-semibold ${
                          isCorrect ? 'text-[#0D6E4E]' : 'text-[#B42318]'
                        }`}
                      >
                        {isCorrect ? 'Correct choice' : 'Not quite right'}
                      </p>
                      <p className="text-sm text-[#526071] leading-relaxed">{current.explanation}</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0F4C5C] rounded-md hover:bg-[#0A3844] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {currentIndex + 1 < QUIZ_QUESTIONS.length ? 'Next Question' : 'View Results'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          <aside className="lg:col-span-4 border border-[#E2E6EC] rounded-xl p-6 space-y-6">
            <h3 className="text-sm font-semibold font-sans text-[#131B26]">Your Progress</h3>
            <dl className="divide-y divide-[#E2E6EC]">
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-sm text-[#526071]">Current Score</dt>
                <dd className="font-mono text-sm font-medium text-[#131B26] tabular-nums">
                  {score} / {QUIZ_QUESTIONS.length}
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-sm text-[#526071]">Best Quiz Score</dt>
                <dd className="font-mono text-sm font-medium text-[#131B26] tabular-nums">
                  {bestScore} / {QUIZ_QUESTIONS.length}
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-sm text-[#526071]">Lessons Completed</dt>
                <dd className="font-mono text-sm font-medium text-[#131B26] tabular-nums">
                  {completedLessonsCount} / {totalLessonsCount}
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-sm text-[#526071]">Saved Phrases</dt>
                <dd className="font-mono text-sm font-medium text-[#131B26] tabular-nums">
                  {savedPhrasesCount}
                </dd>
              </div>
            </dl>
            <p className="text-xs leading-relaxed text-[#667587]">
              Progress is saved automatically in your browser. No account or sign-in required.
            </p>
            <button
              type="button"
              onClick={() => {
                onResetAllProgress();
                handleRestart();
              }}
              className="w-full py-2 px-4 text-xs font-medium text-[#526071] border border-[#E2E6EC] rounded-md hover:bg-[#F7F8FA] hover:text-[#131B26] transition-colors cursor-pointer"
            >
              Reset Saved Progress
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
