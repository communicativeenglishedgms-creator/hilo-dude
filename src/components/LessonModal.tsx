import { useEffect, useState } from 'react';
import { CheckCircle2, Volume2, X } from 'lucide-react';
import type { Lesson } from '../data/curriculum';
import { isSpeechSupported, speakText, stopSpeaking } from '../utils/speech';

interface LessonModalProps {
  lesson: Lesson | null;
  isCompleted: boolean;
  onClose: () => void;
  onToggleComplete: (id: string) => void;
}

export function LessonModal({
  lesson,
  isCompleted,
  onClose,
  onToggleComplete,
}: LessonModalProps) {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [audioUnavailable, setAudioUnavailable] = useState(false);

  useEffect(() => {
    if (!lesson) return;
    setAudioUnavailable(false);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        stopSpeaking();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      stopSpeaking();
    };
  }, [lesson, onClose]);

  if (!lesson) return null;

  const handleSpeak = (key: string, text: string) => {
    if (!isSpeechSupported()) {
      setAudioUnavailable(true);
      return;
    }
    setActiveKey(key);
    speakText(
      text,
      0.9,
      () => setActiveKey(key),
      () => setActiveKey(null),
      () => {
        setActiveKey(null);
        setAudioUnavailable(true);
      }
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#131B26]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lesson-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          stopSpeaking();
          onClose();
        }
      }}
    >
      <div className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-xl border border-[#E2E6EC] shadow-xl">
        <div className="sticky top-0 bg-white border-b border-[#E2E6EC] px-6 py-4 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs text-[#667587] font-medium">
              Lesson {lesson.number} <span aria-hidden="true">·</span> {lesson.level}{' '}
              <span aria-hidden="true">·</span> {lesson.duration}{' '}
              <span aria-hidden="true">·</span> {lesson.focus}
            </p>
            <h2
              id="lesson-modal-title"
              className="font-display text-2xl font-semibold tracking-tight text-[#131B26]"
            >
              {lesson.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onClose();
            }}
            aria-label="Close lesson"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#526071] hover:bg-[#EEF1F5] hover:text-[#131B26] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-6 space-y-8">
          <p className="text-[15px] leading-relaxed text-[#526071]">{lesson.summary}</p>

          {audioUnavailable && (
            <p className="text-xs text-[#B42318] bg-[#FDECEB] border border-[#F5C2C0] rounded-md px-3 py-2">
              Audio playback is not available in this browser. Read each line aloud to practice rhythm.
            </p>
          )}

          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#E2E6EC] pb-2">
              <h3 className="text-sm font-semibold text-[#131B26] font-sans">Sample Dialogue</h3>
              <button
                type="button"
                onClick={() =>
                  handleSpeak(
                    'full',
                    lesson.dialogue.map((line) => `${line.speaker}: ${line.text}`).join('. ')
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F4C5C] hover:text-[#0A3844] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                {activeKey === 'full' ? 'Reading aloud...' : 'Listen to full dialogue'}
              </button>
            </div>

            <div className="divide-y divide-[#E2E6EC]">
              {lesson.dialogue.map((line, index) => {
                const lineKey = `${lesson.id}-${index}`;
                return (
                  <div key={lineKey} className="py-4 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-[#0F4C5C]">{line.speaker}</p>
                      <p className="text-[15px] text-[#131B26] leading-relaxed">{line.text}</p>
                      {line.note && (
                        <p className="text-xs text-[#667587] pt-0.5">Note: {line.note}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSpeak(lineKey, line.text)}
                      aria-label={`Listen to ${line.speaker}`}
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-md shrink-0 transition-colors cursor-pointer ${
                        activeKey === lineKey
                          ? 'bg-[#0F4C5C] text-white'
                          : 'text-[#526071] hover:bg-[#EEF1F5] hover:text-[#131B26]'
                      }`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-[#131B26] font-sans border-b border-[#E2E6EC] pb-2">
              Key Vocabulary
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {lesson.vocabulary.map((item) => (
                <div key={item.word} className="p-4 rounded-lg bg-[#F7F8FA] border border-[#E2E6EC] space-y-1">
                  <p className="text-sm font-semibold text-[#131B26]">{item.word}</p>
                  <p className="font-mono text-xs text-[#0F4C5C]">{item.pronunciation}</p>
                  <p className="text-xs leading-relaxed text-[#526071] pt-1">{item.meaning}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="p-4 rounded-lg bg-[#E6F0F3]/60 border border-[#C7DCE2] space-y-1">
            <h3 className="text-xs font-semibold text-[#0F4C5C] font-sans">Speaking Tip</h3>
            <p className="text-sm leading-relaxed text-[#131B26]">{lesson.tip}</p>
          </section>
        </div>

        <div className="sticky bottom-0 bg-[#F7F8FA] border-t border-[#E2E6EC] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onToggleComplete(lesson.id)}
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
              isCompleted
                ? 'bg-[#E7F5EF] text-[#0D6E4E] border border-[#B7DFCE] hover:bg-[#D7EEE4]'
                : 'bg-[#0F4C5C] text-white hover:bg-[#0A3844]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? 'Completed' : 'Mark Lesson Complete'}
          </button>
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onClose();
            }}
            className="px-4 py-2 text-sm font-medium text-[#526071] hover:text-[#131B26] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
