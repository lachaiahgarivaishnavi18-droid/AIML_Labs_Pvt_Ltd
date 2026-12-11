import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  LineChart,
  Palette,
  Terminal,
} from 'lucide-react';
import { StudioImage } from '../components/StudioImage';
import type { RoutePath } from '../routes';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

const CAPABILITIES: Array<{
  title: string;
  description: string;
  ctaLabel: string;
  path: RoutePath;
  Icon: typeof Brain;
}> = [
  {
    title: 'AI & ML Solutions',
    description:
      'Applied AI research and production-grade intelligent systems engineered for reliability and measurable outcomes.',
    ctaLabel: 'Explore Solutions',
    path: '/ai-ml-solutions',
    Icon: Brain,
  },
  {
    title: 'Data Science',
    description:
      'Structured analytical workflows, statistical modeling, and data engineering aligned to business priorities.',
    ctaLabel: 'Explore Data Science',
    path: '/data-science',
    Icon: LineChart,
  },
  {
    title: 'Product Engineering',
    description:
      'Maintainable software architecture, quality assurance, and post-launch optimization with senior oversight.',
    ctaLabel: 'View Engineering',
    path: '/our-services',
    Icon: Terminal,
  },
  {
    title: 'Consulting & Design',
    description:
      'Discovery, strategic framing, and experience design working alongside internal product and engineering teams.',
    ctaLabel: 'Our Approach',
    path: '/about-us',
    Icon: Palette,
  },
];

const DELIVERY_PHASES = [
  {
    phase: 'Phase 01',
    title: 'Discovery and strategic framing',
    description: 'Shared priorities, evidence, and a practical delivery plan.',
  },
  {
    phase: 'Phase 02',
    title: 'Experience and solution design',
    description: 'Accessible interface architecture and technical system design.',
  },
  {
    phase: 'Phase 03',
    title: 'Engineering and quality assurance',
    description: 'Maintainable codebases, rigorous validation, and dependable builds.',
  },
  {
    phase: 'Phase 04',
    title: 'Launch, measurement and improvement',
    description: 'Post-launch optimization, managed engineering, and capability transfer.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const handleNav = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-navy-deep text-light-surface-bright py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-6">
            <span className="font-label text-label-md text-dark-primary uppercase tracking-wider">
              AIML Labs Private Limited
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-surface-bright text-balance">
              Applied AI research and production-grade intelligent systems
            </h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              A product studio combining strategy, experience design, and dependable engineering. We connect business context, user needs, and technical reality in one coherent delivery model.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="/ai-ml-solutions"
                onClick={(e) => handleNav(e, '/ai-ml-solutions')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Discover Our Solutions</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/our-services"
                onClick={(e) => handleNav(e, '/our-services')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-dark-outline-variant bg-dark-surface-container text-light-surface-bright font-label text-label-lg hover:bg-dark-surface-container-high transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Explore Our Services</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="h-full rounded-lg overflow-hidden border border-dark-outline-variant bg-dark-surface-container">
              <StudioImage
                src="/src/assets/images/hero_ai_architecture_1796985180670.jpg"
                alt="Architectural 3D illustration of applied AI systems in deep navy and electric blue"
                className="w-full h-72 md:h-96 lg:h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Studio Snapshot */}
      <section className="bg-section-grey border-b border-light-outline-variant py-8">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface-variant">Company</span>
            <span className="font-title text-title-md text-slate-dark">AIML Labs Private Limited</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface-variant">Core Practice</span>
            <span className="font-title text-title-md text-slate-dark">Applied AI &amp; Data Science</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface-variant">Delivery Model</span>
            <span className="font-title text-title-md text-slate-dark">Strategy, Design &amp; Engineering</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface-variant">Engagement</span>
            <a
              href="/contact-us"
              onClick={(e) => handleNav(e, '/contact-us')}
              className="font-label text-label-lg text-light-primary hover:underline inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4 text-electric-blue" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Core Practice Areas */}
      <section className="py-section-sm lg:py-section-lg bg-light-surface-bright">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2 className="font-headline text-headline-lg text-slate-dark text-balance">
                Capabilities across the full product lifecycle
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                From strategic framing and experience design to applied AI solutions and production engineering.
              </p>
            </div>
            <a
              href="/our-services"
              onClick={(e) => handleNav(e, '/our-services')}
              className="font-label text-label-lg text-light-primary hover:underline inline-flex items-center gap-1 shrink-0 whitespace-nowrap"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4 text-electric-blue" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {CAPABILITIES.map(({ title, description, ctaLabel, path, Icon }) => (
              <article
                key={title}
                className="h-full flex flex-col justify-between gap-6 p-6 rounded-md bg-section-grey border border-light-outline-variant"
              >
                <div className="flex flex-col gap-3">
                  <Icon className="w-6 h-6 text-electric-blue" aria-hidden="true" />
                  <h3 className="font-headline text-title-lg text-slate-dark">{title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {description}
                  </p>
                </div>
                <footer className="pt-4 border-t border-light-outline-variant">
                  <a
                    href={path}
                    onClick={(e) => handleNav(e, path)}
                    className="inline-flex items-center gap-1 font-label text-label-lg text-light-primary hover:underline whitespace-nowrap"
                  >
                    <span>{ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 text-electric-blue" aria-hidden="true" />
                  </a>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Model & Engagement */}
      <section className="py-section-sm lg:py-section-lg bg-section-grey border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="font-headline text-headline-lg text-slate-dark text-balance">
              From ambition to dependable delivery
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Every engagement includes clear ownership, measurable outcomes, and senior cross-functional oversight across focused phases.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="/projects-portfolio"
                onClick={(e) => handleNav(e, '/projects-portfolio')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue transition-colors duration-150 whitespace-nowrap"
              >
                <span>View Projects &amp; Portfolio</span>
              </a>
              <a
                href="/faq"
                onClick={(e) => handleNav(e, '/faq')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-light-outline-variant bg-light-surface-bright text-light-primary font-label text-label-lg hover:bg-section-grey transition-colors duration-150 whitespace-nowrap"
              >
                <span>Read FAQ</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {DELIVERY_PHASES.map((item) => (
              <div
                key={item.phase}
                className="p-5 rounded-md bg-light-surface-bright border border-light-outline-variant flex flex-col gap-2"
              >
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                  {item.phase}
                </span>
                <h3 className="font-headline text-title-md text-slate-dark">{item.title}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Directory Quick Links */}
      <section className="py-section-sm bg-light-surface-bright">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-6">
          <h2 className="font-headline text-headline-md text-slate-dark">Explore AIML Labs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href="/careers"
              onClick={(e) => handleNav(e, '/careers')}
              className="group flex flex-col gap-2 p-6 rounded-md bg-section-grey border border-light-outline-variant hover:border-electric-blue transition-colors duration-150"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-headline text-title-lg text-slate-dark group-hover:text-light-primary">
                  Careers &amp; Internships
                </h3>
                <ArrowUpRight className="w-5 h-5 text-electric-blue shrink-0" aria-hidden="true" />
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Explore engineering roles, internship opportunities, and our studio culture.
              </p>
            </a>

            <a
              href="/news-updates"
              onClick={(e) => handleNav(e, '/news-updates')}
              className="group flex flex-col gap-2 p-6 rounded-md bg-section-grey border border-light-outline-variant hover:border-electric-blue transition-colors duration-150"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-headline text-title-lg text-slate-dark group-hover:text-light-primary">
                  News &amp; Updates
                </h3>
                <ArrowUpRight className="w-5 h-5 text-electric-blue shrink-0" aria-hidden="true" />
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Studio announcements, applied AI insights, and capability updates.
              </p>
            </a>

            <a
              href="/contact-us"
              onClick={(e) => handleNav(e, '/contact-us')}
              className="group flex flex-col gap-2 p-6 rounded-md bg-section-grey border border-light-outline-variant hover:border-electric-blue transition-colors duration-150"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-headline text-title-lg text-slate-dark group-hover:text-light-primary">
                  Contact Our Team
                </h3>
                <ArrowUpRight className="w-5 h-5 text-electric-blue shrink-0" aria-hidden="true" />
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Connect with HR or our company representative directly by email or phone.
              </p>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
