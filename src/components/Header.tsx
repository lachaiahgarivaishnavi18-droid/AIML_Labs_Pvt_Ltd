import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { NavSection, RoutePath } from '../routes';

interface HeaderProps {
  activeSection: NavSection;
  onNavigate: (path: RoutePath) => void;
}

const NAV_LINKS: Array<{ label: string; path: RoutePath; section: NavSection }> = [
  { label: 'Home', path: '/', section: 'home' },
  { label: 'About', path: '/about-us', section: 'about' },
  { label: 'Services', path: '/our-services', section: 'services' },
  { label: 'Solutions', path: '/ai-ml-solutions', section: 'solutions' },
  { label: 'Projects', path: '/projects-portfolio', section: 'projects' },
  { label: 'Careers', path: '/careers', section: 'careers' },
];

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-navy-deep text-light-surface-bright border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin h-20 flex items-center justify-between gap-8">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-3 shrink-0 rounded focus-visible:outline-2 focus-visible:outline-electric-blue whitespace-nowrap"
        >
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className="shrink-0">
            <rect width="36" height="36" rx="8" fill="#2878F0" />
            <path d="M10 25L18 10L26 25H21.8L18 17.5L14.2 25H10Z" fill="#FFFFFF" />
            <circle cx="18" cy="23.5" r="2.2" fill="#101D35" />
          </svg>
          <span className="font-headline text-title-lg text-light-surface-bright tracking-tight whitespace-nowrap shrink-0">
            AIML LABS
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.section;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-label-lg py-1 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-light-surface-bright border-b-2 border-electric-blue'
                    : 'text-dark-on-surface-variant hover:text-light-surface-bright'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact-us"
            onClick={(e) => handleLinkClick(e, '/contact-us')}
            aria-current={activeSection === 'contact' ? 'page' : undefined}
            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Contact Us
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-dark-outline-variant bg-dark-surface-container text-light-surface-bright hover:bg-dark-surface-container-high cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-dark-outline-variant bg-navy-deep px-page-margin py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.section;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-label text-label-lg py-2 whitespace-nowrap ${
                    isActive ? 'text-light-surface-bright' : 'text-dark-on-surface-variant hover:text-light-surface-bright'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/contact-us"
              onClick={(e) => handleLinkClick(e, '/contact-us')}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg mt-2 whitespace-nowrap"
            >
              Contact Us
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
