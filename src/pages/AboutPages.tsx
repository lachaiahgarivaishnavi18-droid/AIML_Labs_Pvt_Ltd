import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Eye,
  Flag,
  Network,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { StudioImage } from '../components/StudioImage';
import type { RoutePath } from '../routes';

interface PageProps {
  onNavigate: (path: RoutePath) => void;
}

export function AboutUsPage({ onNavigate }: PageProps) {
  const handleNav = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      <section className="bg-navy-deep text-light-surface-bright py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-5">
            <div className="h-full rounded-xl overflow-hidden border border-dark-outline-variant bg-dark-surface-container">
              <StudioImage
                src="/src/assets/images/about_studio_collaboration_1796985181831.jpg"
                alt="AIML Labs studio collaboration space"
                className="w-full h-72 md:h-96 lg:h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-center gap-6">
            <span className="font-label text-label-md text-dark-primary uppercase tracking-wider">
              About AIML Labs Studio
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-surface-bright text-balance">
              Strategy, experience design, and dependable engineering in one model
            </h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              AIML Labs Private Limited connects business context, user needs, and technical reality so teams move from ambition to dependable delivery.
            </p>
          </div>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-section-grey border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-light-outline-variant pb-6">
            <h2 className="font-headline text-headline-lg text-slate-dark">How we create value</h2>
            <span className="font-mono text-mono-sm text-light-primary tabular-nums">
              4–12 Week Focused Delivery Phases
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            <article className="p-8 rounded-lg bg-light-surface-bright border border-light-outline-variant flex flex-col gap-3">
              <Eye className="w-6 h-6 text-electric-blue" aria-hidden="true" />
              <h3 className="font-headline text-headline-sm text-slate-dark">Clarity</h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Shared priorities, evidence, and a practical plan before engineering begins.
              </p>
            </article>

            <article className="p-8 rounded-lg bg-light-surface-bright border border-light-outline-variant flex flex-col gap-3">
              <ShieldCheck className="w-6 h-6 text-electric-blue" aria-hidden="true" />
              <h3 className="font-headline text-headline-sm text-slate-dark">Quality</h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Accessible design and maintainable engineering with senior cross-functional oversight.
              </p>
            </article>

            <article className="p-8 rounded-lg bg-light-surface-bright border border-light-outline-variant flex flex-col gap-3">
              <TrendingUp className="w-6 h-6 text-electric-blue" aria-hidden="true" />
              <h3 className="font-headline text-headline-sm text-slate-dark">Momentum</h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Frequent progress with lower delivery risk and structured post-launch capability transfer.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-section-sm bg-light-surface-bright">
        <div className="max-w-7xl mx-auto px-page-margin">
          <div className="flex flex-wrap items-center justify-between gap-6 p-8 rounded-xl bg-section-grey border border-light-outline-variant">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-sm text-slate-dark">
                Explore our vision, mission &amp; leadership
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Discover our technology expertise or connect with our studio team.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="/company-profile"
                onClick={(e) => handleNav(e, '/company-profile')}
                className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue transition-colors whitespace-nowrap"
              >
                Company Profile
              </a>
              <a
                href="/our-team"
                onClick={(e) => handleNav(e, '/our-team')}
                className="px-5 py-2.5 rounded border border-light-outline-variant bg-light-surface-bright text-light-primary font-label text-label-lg hover:bg-section-grey transition-colors whitespace-nowrap"
              >
                Our Team
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function CompanyProfilePage({ onNavigate }: PageProps) {
  const handleNav = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      <section className="bg-navy-deep text-light-surface-bright py-16">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-md text-dark-primary uppercase tracking-wider">
              Applied AI &amp; Engineering Studio
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-surface-bright">
              Company Profile
            </h1>
          </div>
          <div className="p-4 rounded-md bg-dark-surface-container border border-dark-outline-variant text-light-surface-bright flex items-center gap-4">
            <Network className="w-6 h-6 text-dark-primary shrink-0" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="font-label text-label-md text-dark-on-surface-variant">Core Focus</span>
              <span className="font-title text-title-md text-light-surface-bright">
                AI, ML &amp; Data Science
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-section-grey">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="p-8 rounded-lg bg-light-surface-bright border border-light-outline-variant flex flex-col gap-4">
              <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
                Company Introduction
              </span>
              <h2 className="font-headline text-headline-sm text-slate-dark">
                AIML Labs Private Limited
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                AIML Labs Private Limited is an applied AI research and product engineering studio combining strategy, experience design, and dependable engineering. We connect business context, user needs, and technical reality in one coherent delivery model.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <article className="p-6 rounded-lg bg-light-surface-bright border border-light-outline-variant flex flex-col gap-3">
                <Eye className="w-6 h-6 text-electric-blue" aria-hidden="true" />
                <h3 className="font-headline text-title-lg text-slate-dark">Our Vision</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  To bridge applied AI research with production-grade software so organizations turn complex data into reliable, human-centered systems.
                </p>
              </article>
              <article className="p-6 rounded-lg bg-light-surface-bright border border-light-outline-variant flex flex-col gap-3">
                <Flag className="w-6 h-6 text-electric-blue" aria-hidden="true" />
                <h3 className="font-headline text-title-lg text-slate-dark">Our Mission</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Deliver measurable outcomes through structured discovery, transparent architecture, rigorous quality assurance, and lasting capability transfer.
                </p>
              </article>
            </div>

            <div className="p-8 rounded-lg bg-light-surface-bright border border-light-outline-variant flex flex-col gap-4">
              <h3 className="font-headline text-title-lg text-slate-dark">Technology Expertise</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded bg-section-grey border border-light-outline-variant">
                  <span className="font-title text-title-md text-slate-dark block mb-1">
                    Applied AI &amp; ML
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Production models, evaluation, and clean API integration.
                  </span>
                </div>
                <div className="p-4 rounded bg-section-grey border border-light-outline-variant">
                  <span className="font-title text-title-md text-slate-dark block mb-1">
                    Data Science
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Statistical modeling, analytics, and measurement frameworks.
                  </span>
                </div>
                <div className="p-4 rounded bg-section-grey border border-light-outline-variant">
                  <span className="font-title text-title-md text-slate-dark block mb-1">
                    Product Engineering
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Maintainable architecture, QA, and post-launch support.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 flex flex-col gap-4">
            <div className="p-6 rounded-lg bg-navy-deep text-light-surface-bright flex flex-col gap-4">
              <h3 className="font-headline text-title-lg text-light-surface-bright">
                Explore Capabilities
              </h3>
              <a
                href="/ai-ml-solutions"
                onClick={(e) => handleNav(e, '/ai-ml-solutions')}
                className="p-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg flex items-center justify-between hover:bg-electric-blue transition-colors"
              >
                <span>AI &amp; ML Solutions</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/data-science"
                onClick={(e) => handleNav(e, '/data-science')}
                className="p-3 rounded border border-dark-outline-variant text-light-surface-bright font-label text-label-lg flex items-center justify-between hover:bg-dark-surface-container transition-colors"
              >
                <span>Data Science</span>
                <ArrowRight className="w-4 h-4 text-dark-primary" aria-hidden="true" />
              </a>
              <a
                href="/projects-portfolio"
                onClick={(e) => handleNav(e, '/projects-portfolio')}
                className="p-3 rounded border border-dark-outline-variant text-light-surface-bright font-label text-label-lg flex items-center justify-between hover:bg-dark-surface-container transition-colors"
              >
                <span>Projects &amp; Portfolio</span>
                <ArrowRight className="w-4 h-4 text-dark-primary" aria-hidden="true" />
              </a>
              <div className="pt-3 border-t border-dark-outline-variant flex flex-col gap-2 font-body text-body-sm text-dark-on-surface-variant">
                <a
                  href="/contact-us"
                  onClick={(e) => handleNav(e, '/contact-us')}
                  className="text-dark-primary hover:underline inline-flex items-center gap-1"
                >
                  <span>Get in Touch</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export function OurTeamPage() {
  return (
    <>
      <section className="bg-navy-deep text-light-surface-bright py-16">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-4">
          <span className="font-label text-label-md text-dark-primary uppercase tracking-wider">
            Cross-Functional Studio
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-surface-bright">
            Our Team
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty">
            Strategy, design, and engineering working together from the start with clear ownership and senior oversight.
          </p>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-light-surface-bright">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="p-8 rounded-xl bg-section-grey border border-light-outline-variant flex flex-col gap-3">
              <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
                Company Representative
              </span>
              <h2 className="font-headline text-headline-sm text-slate-dark">Bharath</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Primary corporate representative for business inquiries, partnerships, and project engagements.
              </p>
              <div className="flex flex-wrap gap-4 pt-2 font-body text-body-sm">
                <a href="mailto:bharath@ai-mllabs.com" className="text-light-primary hover:underline">
                  bharath@ai-mllabs.com
                </a>
                <a href="tel:+917338339898" className="text-light-primary hover:underline tabular-nums">
                  +91 7338339898
                </a>
              </div>
            </article>

            <article className="p-8 rounded-xl bg-section-grey border border-light-outline-variant flex flex-col gap-3">
              <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
                Human Resources
              </span>
              <h2 className="font-headline text-headline-sm text-slate-dark">
                HR &amp; Talent Operations
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Recruitment, internship coordination, and candidate inquiries.
              </p>
              <div className="flex flex-wrap gap-4 pt-2 font-body text-body-sm">
                <a href="mailto:hr@ai-mllabs.com" className="text-light-primary hover:underline">
                  hr@ai-mllabs.com
                </a>
                <a href="tel:+917760309798" className="text-light-primary hover:underline tabular-nums">
                  +91 7760309798
                </a>
              </div>
            </article>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-section-grey border border-light-outline-variant flex flex-col gap-2">
              <h3 className="font-headline text-title-lg text-slate-dark">Applied AI &amp; Research</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Machine learning engineers and data scientists focused on production-grade intelligent systems.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-section-grey border border-light-outline-variant flex flex-col gap-2">
              <h3 className="font-headline text-title-lg text-slate-dark">Product Engineering</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Full-stack engineers and QA specialists delivering maintainable, scalable software.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-section-grey border border-light-outline-variant flex flex-col gap-2">
              <h3 className="font-headline text-title-lg text-slate-dark">Experience Design</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Product strategists and designers shaping accessible interfaces and clear user journeys.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function NewsUpdatesPage() {
  return (
    <>
      <section className="bg-navy-deep text-light-surface-bright py-16">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-4">
          <span className="font-label text-label-md text-dark-primary uppercase tracking-wider">
            Studio Announcements &amp; Insights
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-surface-bright">
            News &amp; Updates
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty">
            Updates on our applied AI engineering practice, capabilities, and studio initiatives from AIML Labs Private Limited.
          </p>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-section-grey">
        <div className="max-w-5xl mx-auto px-page-margin flex flex-col gap-6">
          <article className="p-8 rounded-xl bg-light-surface-bright border border-light-outline-variant flex flex-col gap-3">
            <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
              AI &amp; ML Engineering
            </span>
            <h2 className="font-headline text-headline-sm text-slate-dark">
              Applied AI &amp; Production Systems Practice
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              AIML Labs Private Limited continues to expand its applied AI research and production engineering capabilities, helping teams move from exploratory prototypes to dependable, observable intelligent systems.
            </p>
          </article>

          <article className="p-8 rounded-xl bg-light-surface-bright border border-light-outline-variant flex flex-col gap-3">
            <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
              Studio Model
            </span>
            <h2 className="font-headline text-headline-sm text-slate-dark">
              Coherent Delivery Across Strategy, Design &amp; Engineering
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Our four-phase delivery model pairs strategic framing and experience design with data science, rigorous quality assurance, and post-launch capability transfer.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}

const FAQ_ITEMS = [
  {
    question: 'How does an engagement begin?',
    answer:
      'We start with a focused conversation and a short discovery phase to align business priorities, user needs, and technical feasibility.',
  },
  {
    question: 'Can AIML Labs work with our existing team?',
    answer:
      'Yes. We can lead a dedicated workstream or integrate directly with internal product and engineering teams.',
  },
  {
    question: 'Do you support products after launch?',
    answer:
      'Yes. We offer post-launch optimization, managed engineering, and structured capability transfer.',
  },
  {
    question: 'What AI and technology domains does AIML Labs specialize in?',
    answer:
      'AIML Labs Private Limited specializes in applied AI & machine learning systems, data science & statistical modeling, product engineering, and experience design.',
  },
];

export function FaqPage({ onNavigate }: PageProps) {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleItem = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  return (
    <>
      <section className="bg-navy-deep text-light-surface-bright py-16">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-4">
          <span className="font-label text-label-md text-dark-primary uppercase tracking-wider">
            Frequently Asked Questions
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-surface-bright">
            FAQ
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty">
            Clear answers on how engagements begin, team collaboration, post-launch support, and corporate details.
          </p>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-light-surface-bright">
        <div className="max-w-4xl mx-auto px-page-margin flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndices.includes(idx);
              return (
                <div
                  key={item.question}
                  className="rounded-xl border border-light-outline-variant bg-section-grey overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-light-surface-container-high/40 transition-colors cursor-pointer"
                  >
                    <span className="font-title text-title-md text-slate-dark">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-electric-blue shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-3 border-t border-light-outline-variant bg-light-surface-bright">
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="p-6 rounded-xl bg-section-grey border border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
            <p className="font-body text-body-md text-slate-dark">
              Have a question not covered here?
            </p>
            <a
              href="/contact-us"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact-us');
              }}
              className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue transition-colors whitespace-nowrap"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export function PrivacyLegalPage({ onNavigate }: PageProps) {
  return (
    <>
      <section className="bg-navy-deep text-light-surface-bright py-16">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-4">
          <span className="font-label text-label-md text-dark-primary uppercase tracking-wider">
            Legal &amp; Governance
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-surface-bright">
            Privacy Policy &amp; Legal
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty">
            Data handling practices, legal notices, and corporate entity disclosures for AIML Labs Private Limited.
          </p>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-section-grey">
        <div className="max-w-4xl mx-auto px-page-margin flex flex-col gap-6">
          <article className="p-8 rounded-xl bg-light-surface-bright border border-light-outline-variant flex flex-col gap-4">
            <h2 className="font-headline text-headline-sm text-slate-dark">1. Corporate Entity</h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              This website is operated by AIML Labs Private Limited. For corporate or legal inquiries, please reach out through our{' '}
              <a
                href="/contact-us"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact-us');
                }}
                className="text-light-primary hover:underline"
              >
                Contact Us
              </a>{' '}
              page.
            </p>
          </article>

          <article className="p-8 rounded-xl bg-light-surface-bright border border-light-outline-variant flex flex-col gap-4">
            <h2 className="font-headline text-headline-sm text-slate-dark">
              2. Information We Collect
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              When you submit an inquiry via our contact form or communicate with us via email or telephone, we collect only the contact details and message content you provide so our team can respond to your request.
            </p>
          </article>

          <article className="p-8 rounded-xl bg-light-surface-bright border border-light-outline-variant flex flex-col gap-4">
            <h2 className="font-headline text-headline-sm text-slate-dark">
              3. Legal &amp; Privacy Contact
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              For privacy, compliance, or legal notices, contact{' '}
              <a href="mailto:hr@ai-mllabs.com" className="text-light-primary hover:underline">
                hr@ai-mllabs.com
              </a>{' '}
              or our representative at{' '}
              <a href="mailto:bharath@ai-mllabs.com" className="text-light-primary hover:underline">
                bharath@ai-mllabs.com
              </a>
              .
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
