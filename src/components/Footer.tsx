import type { RoutePath } from '../routes';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-navy-deep text-light-surface-bright border-t border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex flex-col gap-3">
          <span className="font-headline text-title-lg text-light-surface-bright">
            AIML Labs Private Limited
          </span>
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            Applied AI research and production-grade intelligent systems.
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="font-label text-label-md text-dark-primary uppercase tracking-wider">
            Company
          </h3>
          <ul className="flex flex-col gap-2 font-body text-body-sm text-dark-on-surface-variant">
            <li>
              <a href="/about-us" onClick={(e) => handleLinkClick(e, '/about-us')} className="hover:text-light-surface-bright transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="/company-profile" onClick={(e) => handleLinkClick(e, '/company-profile')} className="hover:text-light-surface-bright transition-colors">
                Company Profile
              </a>
            </li>
            <li>
              <a href="/our-team" onClick={(e) => handleLinkClick(e, '/our-team')} className="hover:text-light-surface-bright transition-colors">
                Our Team
              </a>
            </li>
            <li>
              <a href="/news-updates" onClick={(e) => handleLinkClick(e, '/news-updates')} className="hover:text-light-surface-bright transition-colors">
                News &amp; Updates
              </a>
            </li>
            <li>
              <a href="/faq" onClick={(e) => handleLinkClick(e, '/faq')} className="hover:text-light-surface-bright transition-colors">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="font-label text-label-md text-dark-primary uppercase tracking-wider">
            Capabilities
          </h3>
          <ul className="flex flex-col gap-2 font-body text-body-sm text-dark-on-surface-variant">
            <li>
              <a href="/our-services" onClick={(e) => handleLinkClick(e, '/our-services')} className="hover:text-light-surface-bright transition-colors">
                Our Services
              </a>
            </li>
            <li>
              <a href="/ai-ml-solutions" onClick={(e) => handleLinkClick(e, '/ai-ml-solutions')} className="hover:text-light-surface-bright transition-colors">
                AI &amp; Machine Learning Solutions
              </a>
            </li>
            <li>
              <a href="/data-science" onClick={(e) => handleLinkClick(e, '/data-science')} className="hover:text-light-surface-bright transition-colors">
                Data Science
              </a>
            </li>
            <li>
              <a href="/projects-portfolio" onClick={(e) => handleLinkClick(e, '/projects-portfolio')} className="hover:text-light-surface-bright transition-colors">
                Projects &amp; Portfolio
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="font-label text-label-md text-dark-primary uppercase tracking-wider">
            People &amp; Legal
          </h3>
          <ul className="flex flex-col gap-2 font-body text-body-sm text-dark-on-surface-variant">
            <li>
              <a href="/careers" onClick={(e) => handleLinkClick(e, '/careers')} className="hover:text-light-surface-bright transition-colors">
                Careers
              </a>
            </li>
            <li>
              <a href="/internship-opportunities" onClick={(e) => handleLinkClick(e, '/internship-opportunities')} className="hover:text-light-surface-bright transition-colors">
                Internship Opportunities
              </a>
            </li>
            <li>
              <a href="/hr-employee-info" onClick={(e) => handleLinkClick(e, '/hr-employee-info')} className="hover:text-light-surface-bright transition-colors">
                Recruitment &amp; HR Desk
              </a>
            </li>
            <li>
              <a href="/contact-us" onClick={(e) => handleLinkClick(e, '/contact-us')} className="hover:text-light-surface-bright transition-colors">
                Contact Us
              </a>
            </li>
            <li>
              <a href="/privacy-legal" onClick={(e) => handleLinkClick(e, '/privacy-legal')} className="hover:text-light-surface-bright transition-colors">
                Privacy Policy &amp; Legal
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-dark-outline-variant bg-dark-surface-dim">
        <div className="max-w-7xl mx-auto px-page-margin py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-body text-body-sm text-dark-on-surface-variant">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 tabular-nums">
            <span>
              HR:{' '}
              <a href="mailto:hr@ai-mllabs.com" className="text-dark-primary hover:underline">
                hr@ai-mllabs.com
              </a>{' '}
              ·{' '}
              <a href="tel:+917760309798" className="text-dark-primary hover:underline">
                +91 7760309798
              </a>
            </span>
            <span>
              Representative:{' '}
              <a href="mailto:bharath@ai-mllabs.com" className="text-dark-primary hover:underline">
                bharath@ai-mllabs.com
              </a>{' '}
              ·{' '}
              <a href="tel:+917338339898" className="text-dark-primary hover:underline">
                +91 7338339898
              </a>
            </span>
          </div>
          <span>© 2026 AIML Labs Private Limited. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
