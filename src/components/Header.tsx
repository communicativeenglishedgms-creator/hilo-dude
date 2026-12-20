import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onStartPractice: () => void;
}

const NAV_LINKS = [
  { href: '#lessons', label: 'Lessons' },
  { href: '#phrases', label: 'Phrases' },
  { href: '#practice', label: 'Practice' },
  { href: '#about', label: 'About' },
];

export function Header({ onStartPractice }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F7F8FA]/95 backdrop-blur-sm border-b border-[#E2E6EC]">
      <div className="max-w-[1160px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-[#131B26] whitespace-nowrap shrink-0"
        >
          ClearSpeak
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8 text-sm font-medium text-[#526071]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#131B26] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onStartPractice}
            className="px-4 py-2 text-sm font-medium text-white bg-[#0F4C5C] rounded-md hover:bg-[#0A3844] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start Practice
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#131B26] hover:bg-[#EEF1F5] transition-colors duration-150 cursor-pointer"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[#E2E6EC] bg-white px-6 py-4 space-y-3">
          <nav aria-label="Mobile" className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-2 text-sm font-medium text-[#526071] hover:text-[#131B26] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onStartPractice();
            }}
            className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#0F4C5C] rounded-md hover:bg-[#0A3844] transition-colors cursor-pointer"
          >
            Start Practice
          </button>
        </div>
      )}
    </header>
  );
}
