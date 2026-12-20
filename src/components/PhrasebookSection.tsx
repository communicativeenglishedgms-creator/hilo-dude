import { useMemo, useState } from 'react';
import { Bookmark, Search, Volume2 } from 'lucide-react';
import { PHRASES, PHRASE_CATEGORIES, type PhraseCategory } from '../data/curriculum';
import { isSpeechSupported, speakText } from '../utils/speech';

interface PhrasebookSectionProps {
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

export function PhrasebookSection({ savedIds, onToggleSave }: PhrasebookSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Saved' | PhraseCategory>('All');
  const [query, setQuery] = useState('');
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [audioWarning, setAudioWarning] = useState(false);

  const filteredPhrases = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return PHRASES.filter((phrase) => {
      if (selectedCategory === 'Saved' && !savedIds.includes(phrase.id)) return false;
      if (
        selectedCategory !== 'All' &&
        selectedCategory !== 'Saved' &&
        phrase.category !== selectedCategory
      ) {
        return false;
      }
      if (!normalized) return true;
      return (
        phrase.expression.toLowerCase().includes(normalized) ||
        phrase.meaning.toLowerCase().includes(normalized) ||
        phrase.reply.toLowerCase().includes(normalized) ||
        phrase.category.toLowerCase().includes(normalized)
      );
    });
  }, [query, savedIds, selectedCategory]);

  const handleListen = (id: string, text: string) => {
    if (!isSpeechSupported()) {
      setAudioWarning(true);
      return;
    }
    setAudioWarning(false);
    setSpeakingId(id);
    speakText(
      text,
      0.92,
      () => setSpeakingId(id),
      () => setSpeakingId(null),
      () => {
        setSpeakingId(null);
        setAudioWarning(true);
      }
    );
  };

  return (
    <section id="phrases" className="py-20 border-t border-[#E2E6EC]">
      <div className="max-w-[1160px] mx-auto px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-3xl sm:text-[34px] font-semibold tracking-tight text-[#131B26] balance-text">
              Everyday Phrasebook
            </h2>
            <p className="text-[15px] leading-relaxed text-[#526071]">
              Search natural spoken expressions by situation, hear the rhythm aloud, and save favorites for quick review.
            </p>
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#667587] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search phrases or topics"
              aria-label="Search phrases"
              className="w-full h-10 pl-9 pr-3 text-sm bg-white border border-[#E2E6EC] rounded-md text-[#131B26] placeholder:text-[#667587] focus:border-[#0F4C5C] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EEF1F5] rounded-lg w-fit">
          {(['All', ...PHRASE_CATEGORIES, 'Saved'] as const).map((tab) => {
            const active = selectedCategory === tab;
            const label = tab === 'Saved' ? `Saved (${savedIds.length})` : tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedCategory(tab)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#131B26] shadow-xs'
                    : 'text-[#526071] hover:text-[#131B26]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {audioWarning && (
          <p className="text-xs text-[#B42318] bg-[#FDECEB] border border-[#F5C2C0] rounded-md px-3 py-2">
            Speech playback is unavailable in this browser. The stressed words are capitalized to guide your reading aloud.
          </p>
        )}

        {filteredPhrases.length === 0 ? (
          <div className="p-10 text-center bg-white border border-[#E2E6EC] rounded-xl space-y-2">
            <p className="text-sm font-medium text-[#131B26]">No phrases match your current filter.</p>
            <p className="text-xs text-[#667587]">
              Try another keyword or switch back to All phrases.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setQuery('');
              }}
              className="mt-2 px-4 py-2 text-xs font-medium text-[#0F4C5C] border border-[#E2E6EC] rounded-md hover:bg-[#F7F8FA] transition-colors cursor-pointer"
            >
              Show All Phrases
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPhrases.map((phrase) => {
              const saved = savedIds.includes(phrase.id);
              const playing = speakingId === phrase.id;
              return (
                <article
                  key={phrase.id}
                  className="bg-white border border-[#E2E6EC] rounded-xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-xs text-[#667587]">{phrase.category}</p>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleListen(phrase.id, phrase.expression)}
                          aria-label={`Listen to ${phrase.expression}`}
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-md transition-colors cursor-pointer ${
                            playing
                              ? 'bg-[#0F4C5C] text-white'
                              : 'text-[#526071] hover:bg-[#EEF1F5] hover:text-[#131B26]'
                          }`}
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleSave(phrase.id)}
                          aria-label={saved ? 'Remove saved phrase' : 'Save phrase'}
                          aria-pressed={saved}
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-md transition-colors cursor-pointer ${
                            saved
                              ? 'bg-[#E6F0F3] text-[#0F4C5C]'
                              : 'text-[#526071] hover:bg-[#EEF1F5] hover:text-[#131B26]'
                          }`}
                        >
                          <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                    </div>

                    <h3 className="font-sans text-[17px] font-semibold text-[#131B26] leading-snug">
                      {phrase.expression}
                    </h3>
                    <p className="font-mono text-xs text-[#0F4C5C]">Stress: {phrase.stressHint}</p>
                    <p className="text-sm text-[#526071] leading-relaxed">{phrase.meaning}</p>
                  </div>

                  <p className="text-xs text-[#667587] border-t border-[#E2E6EC] pt-3">
                    Natural reply: <span className="text-[#131B26] font-medium">“{phrase.reply}”</span>
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
