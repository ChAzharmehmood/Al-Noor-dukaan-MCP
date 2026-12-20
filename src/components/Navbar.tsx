import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../data/catalog';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'mcp', label: 'MCP Service' },
  { id: 'agent', label: 'AI Agent' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#17231D]/10 bg-[#FAF7F2]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="whitespace-nowrap shrink-0 font-serif text-2xl font-semibold tracking-tight text-[#113124] transition-colors hover:text-[#1F533E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89246]"
        >
          Al-Noor Dry Fruits
        </a>

        {/* Zone 2: Clean single-line typography navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = currentPage === link.id;
            return (
              <a
                key={link.id}
                href={link.id === 'home' ? '#/' : `#/${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(link.id);
                }}
                aria-current={active ? 'page' : undefined}
                className={`relative whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89246] ${
                  active
                    ? 'text-[#113124]'
                    : 'text-[#4A554E] hover:text-[#113124]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[#B89246] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden shrink-0 items-center md:flex">
          <button
            type="button"
            onClick={() => handleSelect('agent')}
            className="cursor-pointer whitespace-nowrap shrink-0 rounded-lg bg-[#113124] px-4 py-2 text-sm font-medium text-[#FAF7F2] transition-colors duration-200 hover:bg-[#1F533E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89246]"
          >
            Chat with Agent
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#113124] transition-colors hover:bg-[#F2ECE0] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#17231D]/10 bg-[#FAF7F2] px-4 pt-3 pb-5 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = currentPage === link.id;
              return (
                <a
                  key={link.id}
                  href={link.id === 'home' ? '#/' : `#/${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(link.id);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`flex h-11 items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#F2ECE0] text-[#113124]'
                      : 'text-[#4A554E] hover:bg-[#F2ECE0]/70 hover:text-[#113124]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('agent')}
              className="mt-2 h-11 w-full cursor-pointer rounded-lg bg-[#113124] text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#1F533E]"
            >
              Chat with Agent
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
