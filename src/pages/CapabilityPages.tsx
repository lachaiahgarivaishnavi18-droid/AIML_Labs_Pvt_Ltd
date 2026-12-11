import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Box,
  Code2,
  Cpu,
  GitBranch,
  Layers,
  Lightbulb,
  Network,
  ShieldCheck,
} from 'lucide-react';
import { StudioImage } from '../components/StudioImage';
import type { RoutePath } from '../routes';

interface PageProps {
  onNavigate: (path: RoutePath) => void;
}

export function OurServicesPage({ onNavigate }: PageProps) {
  const handleNav = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      <section className="bg-navy-deep text-light-surface-bright py-section-sm lg:py-20 text-center">
        <div className="max-w-4xl mx-auto px-page-margin flex flex-col items-center gap-5">
          <span className="font-label text-label-md text-dark-primary uppercase tracking-wider">
            Studio Capabilities
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-surface-bright text-balance">
            Our Services
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty">
            Consulting, product engineering, applied AI solutions, and experience design working together from discovery through launch.
          </p>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-light-surface-bright">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-6">
          <article className="lg:col-span-7 p-8 rounded-xl bg-section-grey border border-light-outline-variant flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <Lightbulb className="w-7 h-7 text-electric-blue" aria-hidden="true" />
              <h2 className="font-headline text-headline-md text-slate-dark">
                Consulting &amp; Strategic Framing
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Focused 4–12 week discovery and strategic framing phases with clear ownership, measurable outcomes, and senior oversight.
              </p>
            </div>
            <a
              href="/contact-us"
              onClick={(e) => handleNav(e, '/contact-us')}
              className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue transition-colors whitespace-nowrap"
            >
              <span>Discuss Your Priorities</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </article>

          <article className="lg:col-span-5 p-8 rounded-xl bg-navy-deep text-light-surface-bright flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <Code2 className="w-7 h-7 text-dark-primary" aria-hidden="true" />
              <h2 className="font-headline text-headline-md text-light-surface-bright">
                Product Engineering
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                Dependable engineering, quality assurance, and post-launch managed engineering and capability transfer.
              </p>
            </div>
            <a
              href="/projects-portfolio"
              onClick={(e) => handleNav(e, '/projects-portfolio')}
              className="self-start inline-flex items-center gap-2 font-label text-label-lg text-dark-primary hover:underline whitespace-nowrap"
            >
              <span>View Projects &amp; Portfolio</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </article>

          <article className="lg:col-span-5 p-8 rounded-xl bg-light-surface-bright border border-light-outline-variant flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <Cpu className="w-7 h-7 text-electric-blue" aria-hidden="true" />
              <h2 className="font-headline text-headline-md text-slate-dark">
                AI Solutions &amp; Data Science
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Applied AI research and production-grade intelligent systems alongside structured data science workflows.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="/ai-ml-solutions"
                onClick={(e) => handleNav(e, '/ai-ml-solutions')}
                className="font-label text-label-lg text-light-primary hover:underline whitespace-nowrap"
              >
                AI &amp; ML Solutions
              </a>
              <a
                href="/data-science"
                onClick={(e) => handleNav(e, '/data-science')}
                className="font-label text-label-lg text-light-primary hover:underline whitespace-nowrap"
              >
                Data Science
              </a>
            </div>
          </article>

          <article className="lg:col-span-7 p-8 rounded-xl bg-section-grey border border-light-outline-variant flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <Layers className="w-7 h-7 text-electric-blue" aria-hidden="true" />
              <h2 className="font-headline text-headline-md text-slate-dark">Experience Design</h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Accessible interface systems and solution design that connect user needs with maintainable technical architecture.
              </p>
            </div>
            <a
              href="/about-us"
              onClick={(e) => handleNav(e, '/about-us')}
              className="self-start inline-flex items-center gap-1 font-label text-label-lg text-light-primary hover:underline whitespace-nowrap"
            >
              <span>About AIML Labs Studio</span>
              <ArrowRight className="w-4 h-4 text-electric-blue" aria-hidden="true" />
            </a>
          </article>
        </div>
      </section>
    </>
  );
}

export function AiMlSolutionsPage({ onNavigate }: PageProps) {
  const handleNav = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      <section className="py-section-sm lg:py-section-lg bg-navy-deep text-light-surface-bright">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-5">
            <span className="font-label text-label-md text-dark-primary uppercase tracking-wider">
              Applied AI &amp; ML Stack
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-surface-bright text-balance">
              AI &amp; Machine Learning Solutions
            </h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Applied AI research and production-grade intelligent systems engineered for dependability, observability, and measurable outcomes.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="/data-science"
                onClick={(e) => handleNav(e, '/data-science')}
                className="px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue transition-colors whitespace-nowrap"
              >
                Explore Data Science
              </a>
              <a
                href="/contact-us"
                onClick={(e) => handleNav(e, '/contact-us')}
                className="px-6 py-3 rounded border border-dark-outline-variant bg-dark-surface-container text-light-surface-bright font-label text-label-lg hover:bg-dark-surface-container-high transition-colors whitespace-nowrap"
              >
                Consult an Engineer
              </a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="h-full rounded-xl overflow-hidden border border-dark-outline-variant bg-dark-surface-container">
              <StudioImage
                src="/src/assets/images/ml_neural_pipeline_1796985181856.jpg"
                alt="Machine learning pipeline architecture"
                className="w-full h-72 md:h-96 lg:h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-light-surface-bright">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="p-6 rounded-lg bg-section-grey border border-light-outline-variant flex flex-col gap-3">
            <Network className="w-6 h-6 text-electric-blue" aria-hidden="true" />
            <h2 className="font-headline text-title-lg text-slate-dark">Applied AI Research</h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Structured experimentation and model evaluation focused on solving real operational problems.
            </p>
          </article>
          <article className="p-6 rounded-lg bg-section-grey border border-light-outline-variant flex flex-col gap-3">
            <Box className="w-6 h-6 text-electric-blue" aria-hidden="true" />
            <h2 className="font-headline text-title-lg text-slate-dark">Production Integration</h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Clean APIs, quality assurance, and dependable integration into existing software systems.
            </p>
          </article>
          <article className="p-6 rounded-lg bg-section-grey border border-light-outline-variant flex flex-col gap-3">
            <ShieldCheck className="w-6 h-6 text-electric-blue" aria-hidden="true" />
            <h2 className="font-headline text-title-lg text-slate-dark">Capability Transfer</h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Post-launch optimization, managed engineering, and full documentation for internal teams.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}

export function DataSciencePage() {
  return (
    <>
      <section className="bg-navy-deep text-light-surface-bright py-section-sm lg:py-16">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-5">
            <span className="font-label text-label-md text-dark-primary uppercase tracking-wider">
              Analytical Engineering
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-surface-bright">
              Data Science
            </h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Evidence-based data modeling, structured analytics, and measurement frameworks that support product and operational decisions.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="h-full rounded-xl overflow-hidden border border-dark-outline-variant bg-dark-surface-container">
              <StudioImage
                src="/src/assets/images/data_science_analytics_1796985184227.jpg"
                alt="Structured data matrices and analytics visualization"
                className="w-full h-72 md:h-80 lg:h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-light-surface-bright">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="p-8 rounded-xl bg-section-grey border border-light-outline-variant flex flex-col gap-3">
            <GitBranch className="w-6 h-6 text-electric-blue" aria-hidden="true" />
            <h2 className="font-headline text-title-lg text-slate-dark">
              Data Discovery &amp; Framing
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Auditing available data sources, quality constraints, and analytical priorities before model development begins.
            </p>
          </article>
          <article className="p-8 rounded-xl bg-section-grey border border-light-outline-variant flex flex-col gap-3">
            <BarChart3 className="w-6 h-6 text-electric-blue" aria-hidden="true" />
            <h2 className="font-headline text-title-lg text-slate-dark">Statistical Modeling</h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Transparent, reproducible models evaluated against clear baselines and real-world business metrics.
            </p>
          </article>
          <article className="p-8 rounded-xl bg-section-grey border border-light-outline-variant flex flex-col gap-3">
            <Activity className="w-6 h-6 text-electric-blue" aria-hidden="true" />
            <h2 className="font-headline text-title-lg text-slate-dark">
              Measurement &amp; Improvement
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Continuous post-launch tracking and iterative refinement to sustain model accuracy over time.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}

type TrackFilter = 'all' | 'ai' | 'studio';

export function ProjectsPortfolioPage({ onNavigate }: PageProps) {
  const [filter, setFilter] = useState<TrackFilter>('all');

  const handleNav = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      <section className="bg-navy-deep text-light-surface-bright py-section-sm lg:py-20">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-5">
          <span className="font-label text-label-md text-dark-primary uppercase tracking-wider">
            Delivery &amp; Innovation Lab
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-surface-bright max-w-3xl">
            Projects &amp; Portfolio
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty">
            Representative engagement tracks across our product studio and Innovation Lab. Client-specific case studies are shared privately upon request.
          </p>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-section-grey">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter engagement tracks"
              className="inline-flex items-center gap-1 p-1 bg-light-surface-dim rounded-lg"
            >
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`px-3.5 py-1.5 font-label text-label-lg rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  filter === 'all'
                    ? 'bg-light-surface-bright text-slate-dark shadow-sm'
                    : 'text-light-on-surface-variant hover:text-slate-dark'
                }`}
              >
                All Tracks
              </button>
              <button
                type="button"
                onClick={() => setFilter('ai')}
                className={`px-3.5 py-1.5 font-label text-label-lg rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  filter === 'ai'
                    ? 'bg-light-surface-bright text-slate-dark shadow-sm'
                    : 'text-light-on-surface-variant hover:text-slate-dark'
                }`}
              >
                AI Solutions
              </button>
              <button
                type="button"
                onClick={() => setFilter('studio')}
                className={`px-3.5 py-1.5 font-label text-label-lg rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  filter === 'studio'
                    ? 'bg-light-surface-bright text-slate-dark shadow-sm'
                    : 'text-light-on-surface-variant hover:text-slate-dark'
                }`}
              >
                Product Studio
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {(filter === 'all' || filter === 'ai') && (
              <article className="p-8 rounded-xl bg-light-surface-bright border border-light-outline-variant flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                    Track 01 · AI Solutions
                  </span>
                  <h2 className="font-headline text-headline-sm text-slate-dark">
                    Production Intelligent Systems
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    End-to-end delivery from discovery and strategic framing through engineering, quality assurance, and post-launch optimization.
                  </p>
                </div>
                <a
                  href="/ai-ml-solutions"
                  onClick={(e) => handleNav(e, '/ai-ml-solutions')}
                  className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue transition-colors whitespace-nowrap"
                >
                  <span>View AI &amp; ML Solutions</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </article>
            )}

            {(filter === 'all' || filter === 'studio') && (
              <article className="p-8 rounded-xl bg-navy-deep text-light-surface-bright flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-mono-sm text-dark-primary tabular-nums">
                    Track 02 · Product Studio
                  </span>
                  <h2 className="font-headline text-headline-sm text-light-surface-bright">
                    Co-Engineered Digital Products
                  </h2>
                  <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                    Cross-functional 4–12 week delivery phases integrating with internal product and engineering teams, followed by capability transfer.
                  </p>
                </div>
                <a
                  href="/contact-us"
                  onClick={(e) => handleNav(e, '/contact-us')}
                  className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded border border-dark-outline-variant bg-dark-surface-container text-light-surface-bright font-label text-label-lg hover:bg-dark-surface-container-high transition-colors whitespace-nowrap"
                >
                  <span>Request Portfolio Walkthrough</span>
                  <ArrowRight className="w-4 h-4 text-dark-primary" aria-hidden="true" />
                </a>
              </article>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
