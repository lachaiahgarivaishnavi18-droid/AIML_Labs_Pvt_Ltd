import { useState } from 'react';
import { ArrowRight, Mail, Phone, Send } from 'lucide-react';
import { StudioImage } from '../components/StudioImage';
import type { RoutePath } from '../routes';

interface PageProps {
  onNavigate: (path: RoutePath) => void;
}

export function CareersPage({ onNavigate }: PageProps) {
  const handleNav = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      <section className="bg-navy-deep text-light-surface-bright py-section-sm lg:py-16">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-5">
            <span className="font-label text-label-md text-dark-primary uppercase tracking-wider">
              Join AIML Labs
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-surface-bright">
              Careers
            </h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Build applied AI systems and dependable software with a cross-functional engineering studio.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="mailto:hr@ai-mllabs.com?subject=Career%20Application%20-%20AIML%20Labs"
                className="px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue transition-colors whitespace-nowrap"
              >
                Apply via HR Email
              </a>
              <a
                href="/internship-opportunities"
                onClick={(e) => handleNav(e, '/internship-opportunities')}
                className="px-6 py-3 rounded border border-dark-outline-variant bg-dark-surface-container text-light-surface-bright font-label text-label-lg hover:bg-dark-surface-container-high transition-colors whitespace-nowrap"
              >
                Internship Opportunities
              </a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="h-full rounded-xl overflow-hidden border border-dark-outline-variant bg-dark-surface-container">
              <StudioImage
                src="/src/assets/images/careers_innovation_workspace_1796985183585.jpg"
                alt="Modern software engineering workspace at AIML Labs"
                className="w-full h-72 md:h-80 lg:h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-section-grey">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-xl bg-light-surface-bright border border-light-outline-variant flex flex-col gap-4">
            <h2 className="font-headline text-headline-sm text-slate-dark">Direct HR Contact</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Send your resume and area of interest directly to our HR desk:
            </p>
            <div className="flex flex-wrap gap-4 font-body text-body-md">
              <a href="mailto:hr@ai-mllabs.com" className="text-light-primary hover:underline">
                hr@ai-mllabs.com
              </a>
              <a href="tel:+917760309798" className="text-light-primary hover:underline tabular-nums">
                +91 7760309798
              </a>
            </div>
          </div>

          <div className="p-8 rounded-xl bg-navy-deep text-light-surface-bright flex flex-col gap-4">
            <h2 className="font-headline text-headline-sm text-light-surface-bright">
              Engineering Culture &amp; Mentorship
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Work alongside applied AI researchers, product engineers, and designers in focused cross-functional teams with senior oversight.
            </p>
            <a
              href="/our-team"
              onClick={(e) => handleNav(e, '/our-team')}
              className="self-start font-label text-label-lg text-dark-primary hover:underline"
            >
              Meet Our Team &amp; Culture
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export function InternshipOpportunitiesPage({ onNavigate }: PageProps) {
  const handleNav = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      <section className="bg-navy-deep text-light-surface-bright py-16">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-4">
          <span className="font-label text-label-md text-dark-primary uppercase tracking-wider">
            Early Career &amp; Innovation Lab
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-surface-bright">
            Internship Opportunities
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty">
            Structured mentorship alongside senior engineers and researchers on applied AI and product engineering workstreams.
          </p>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-section-grey">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 p-8 rounded-xl bg-light-surface-bright border border-light-outline-variant flex flex-col gap-6">
            <h2 className="font-headline text-headline-lg text-slate-dark">How to Apply</h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Students and recent graduates interested in applied AI, data science, product engineering, or experience design can submit their academic profile and portfolio directly to our HR team.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:hr@ai-mllabs.com?subject=Internship%20Application%20-%20AIML%20Labs"
                className="px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue transition-colors whitespace-nowrap"
              >
                Email hr@ai-mllabs.com
              </a>
              <a
                href="tel:+917760309798"
                className="px-6 py-3 rounded bg-section-grey border border-light-outline-variant text-light-primary font-label text-label-lg tabular-nums hover:bg-light-surface-bright transition-colors whitespace-nowrap"
              >
                Call +91 7760309798
              </a>
            </div>
          </div>

          <aside className="lg:col-span-5 p-8 rounded-xl bg-navy-deep text-light-surface-bright flex flex-col gap-4">
            <h3 className="font-headline text-title-lg text-light-surface-bright">Related Pages</h3>
            <a
              href="/careers"
              onClick={(e) => handleNav(e, '/careers')}
              className="p-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg flex items-center justify-between hover:bg-electric-blue transition-colors"
            >
              <span>Full-Time Careers</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="/our-team"
              onClick={(e) => handleNav(e, '/our-team')}
              className="p-3 rounded border border-dark-outline-variant text-light-surface-bright font-label text-label-lg flex items-center justify-between hover:bg-dark-surface-container transition-colors"
            >
              <span>Our Team &amp; Culture</span>
              <ArrowRight className="w-4 h-4 text-dark-primary" aria-hidden="true" />
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}

export function HrEmployeeInfoPage() {
  return (
    <>
      <section className="bg-navy-deep text-light-surface-bright py-16">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-4">
          <span className="font-label text-label-md text-dark-primary uppercase tracking-wider">
            Talent &amp; Candidate Support
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-surface-bright">
            Recruitment &amp; HR Desk
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty">
            Public hiring channels, interview process overview, and direct HR contact for prospective engineers, researchers, and interns.
          </p>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-light-surface-bright">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-xl bg-section-grey border border-light-outline-variant flex flex-col gap-5">
            <h2 className="font-headline text-headline-sm text-slate-dark">
              Hiring &amp; Studio Culture
            </h2>
            <dl className="flex flex-col gap-4">
              <div className="flex flex-col gap-1 pb-3 border-b border-light-outline-variant">
                <dt className="font-label text-label-md text-light-on-surface-variant">Company</dt>
                <dd className="font-body text-body-md text-slate-dark">AIML Labs Private Limited</dd>
              </div>
              <div className="flex flex-col gap-1 pb-3 border-b border-light-outline-variant">
                <dt className="font-label text-label-md text-light-on-surface-variant">
                  Focus Areas
                </dt>
                <dd className="font-body text-body-md text-slate-dark">
                  Applied AI, Machine Learning, Data Science &amp; Product Engineering
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-label text-label-md text-light-on-surface-variant">
                  Candidate Pathways
                </dt>
                <dd className="font-body text-body-md text-slate-dark">
                  Full-Time Engineering Roles &amp; Mentored Internships
                </dd>
              </div>
            </dl>
          </div>

          <div className="p-8 rounded-xl bg-navy-deep text-light-surface-bright flex flex-col gap-5">
            <h2 className="font-headline text-headline-sm text-light-surface-bright">
              Candidate Inquiries &amp; Support
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              For career applications, internship inquiries, or interview coordination, reach our recruitment desk directly.
            </p>
            <div className="flex flex-col gap-3 pt-2">
              <a
                href="mailto:hr@ai-mllabs.com"
                className="inline-flex items-center gap-3 p-4 rounded bg-light-surface-bright text-slate-dark hover:bg-section-grey transition-colors"
              >
                <Mail className="w-5 h-5 text-electric-blue shrink-0" aria-hidden="true" />
                <span className="font-body text-body-md">hr@ai-mllabs.com</span>
              </a>
              <a
                href="tel:+917760309798"
                className="inline-flex items-center gap-3 p-4 rounded bg-light-surface-bright text-slate-dark hover:bg-section-grey transition-colors"
              >
                <Phone className="w-5 h-5 text-electric-blue shrink-0" aria-hidden="true" />
                <span className="font-body text-body-md tabular-nums">+91 7760309798</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

interface InquiryErrors {
  fullName?: string;
  email?: string;
  topic?: string;
  message?: string;
}

interface SubmittedInquiry {
  fullName: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'aiml_labs_last_inquiry';

export function ContactUsPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as SubmittedInquiry) : null;
    } catch {
      return null;
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: InquiryErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!topic) {
      nextErrors.topic = 'Please select an inquiry topic.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      const record: SubmittedInquiry = {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        topic,
        message: message.trim(),
        submittedAt: new Date().toLocaleString(),
      };
      setSubmitted(record);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
      } catch {
        // Ignore storage restrictions
      }
      setFullName('');
      setEmail('');
      setPhone('');
      setTopic('');
      setMessage('');
    }
  };

  return (
    <>
      <section className="bg-navy-deep text-light-surface-bright py-16">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-4">
          <span className="font-label text-label-md text-dark-primary uppercase tracking-wider">
            Get in Touch
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-surface-bright">
            Contact Us
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty">
            Reach our HR team or company representative directly by email, phone, or the inquiry form below.
          </p>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-section-grey">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="p-6 rounded-xl bg-light-surface-bright border border-light-outline-variant flex flex-col gap-3">
              <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
                Human Resources
              </span>
              <h2 className="font-headline text-title-lg text-slate-dark">
                HR &amp; Recruitment Desk
              </h2>
              <a
                href="mailto:hr@ai-mllabs.com"
                className="font-body text-body-md text-light-primary hover:underline inline-flex items-center gap-2"
              >
                <Mail className="w-4 h-4 text-electric-blue shrink-0" aria-hidden="true" />
                <span>hr@ai-mllabs.com</span>
              </a>
              <a
                href="tel:+917760309798"
                className="font-body text-body-md text-light-primary hover:underline inline-flex items-center gap-2 tabular-nums"
              >
                <Phone className="w-4 h-4 text-electric-blue shrink-0" aria-hidden="true" />
                <span>+91 7760309798</span>
              </a>
            </div>

            <div className="p-6 rounded-xl bg-light-surface-bright border border-light-outline-variant flex flex-col gap-3">
              <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
                Company Representative
              </span>
              <h2 className="font-headline text-title-lg text-slate-dark">
                Bharath — Business &amp; Projects
              </h2>
              <a
                href="mailto:bharath@ai-mllabs.com"
                className="font-body text-body-md text-light-primary hover:underline inline-flex items-center gap-2"
              >
                <Mail className="w-4 h-4 text-electric-blue shrink-0" aria-hidden="true" />
                <span>bharath@ai-mllabs.com</span>
              </a>
              <a
                href="tel:+917338339898"
                className="font-body text-body-md text-light-primary hover:underline inline-flex items-center gap-2 tabular-nums"
              >
                <Phone className="w-4 h-4 text-electric-blue shrink-0" aria-hidden="true" />
                <span>+91 7338339898</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 p-8 rounded-xl bg-light-surface-bright border border-light-outline-variant">
            <h2 className="font-headline text-headline-sm text-slate-dark mb-2">Send an Inquiry</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant mb-6">
              All fields marked with * are required.
            </p>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5 w-full">
                  <span className="font-label text-label-md text-slate-dark">Full Name *</span>
                  <input
                    id="full-name"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-2.5 rounded border border-light-outline-variant bg-light-surface-bright text-slate-dark font-body text-body-md focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20 focus:outline-none"
                  />
                  {errors.fullName && (
                    <span role="alert" className="font-body text-body-sm text-light-error">
                      {errors.fullName}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5 w-full">
                  <span className="font-label text-label-md text-slate-dark">Email Address *</span>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2.5 rounded border border-light-outline-variant bg-light-surface-bright text-slate-dark font-body text-body-md focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20 focus:outline-none"
                  />
                  {errors.email && (
                    <span role="alert" className="font-body text-body-sm text-light-error">
                      {errors.email}
                    </span>
                  )}
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5 w-full">
                  <span className="font-label text-label-md text-slate-dark">Phone Number</span>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 rounded border border-light-outline-variant bg-light-surface-bright text-slate-dark font-body text-body-md focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5 w-full">
                  <span className="font-label text-label-md text-slate-dark">Inquiry Topic *</span>
                  <select
                    id="topic"
                    name="topic"
                    required
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    aria-invalid={Boolean(errors.topic)}
                    className="w-full px-4 py-2.5 rounded border border-light-outline-variant bg-light-surface-bright text-slate-dark font-body text-body-md focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20 focus:outline-none"
                  >
                    <option value="">Select a topic</option>
                    <option value="project">AI / Software Project Inquiry</option>
                    <option value="careers">Careers &amp; Internships (HR)</option>
                    <option value="partnership">Technology &amp; AI Partnership</option>
                    <option value="general">General Corporate Inquiry</option>
                  </select>
                  {errors.topic && (
                    <span role="alert" className="font-body text-body-sm text-light-error">
                      {errors.topic}
                    </span>
                  )}
                </label>
              </div>

              <label className="flex flex-col gap-1.5 w-full">
                <span className="font-label text-label-md text-slate-dark">Message *</span>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Tell us about your priorities, timeline, or question..."
                  className="w-full px-4 py-2.5 rounded border border-light-outline-variant bg-light-surface-bright text-slate-dark font-body text-body-md focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20 focus:outline-none"
                />
                {errors.message && (
                  <span role="alert" className="font-body text-body-sm text-light-error">
                    {errors.message}
                  </span>
                )}
              </label>

              {submitted && (
                <div
                  role="status"
                  className="p-4 rounded bg-section-grey border border-success text-success font-body text-body-md flex flex-col gap-2"
                >
                  <p>
                    Thank you, {submitted.fullName}. Your inquiry has been validated and prepared for our team.
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-body-sm text-slate-dark">
                    <a
                      href={`mailto:${
                        submitted.topic === 'careers' ? 'hr@ai-mllabs.com' : 'bharath@ai-mllabs.com'
                      }?subject=${encodeURIComponent(
                        `AIML Labs Inquiry (${submitted.topic}) - ${submitted.fullName}`
                      )}&body=${encodeURIComponent(
                        `Name: ${submitted.fullName}\nEmail: ${submitted.email}\nPhone: ${submitted.phone || 'N/A'}\n\n${submitted.message}`
                      )}`}
                      className="text-light-primary hover:underline font-label text-label-lg"
                    >
                      Open in Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(null);
                        try {
                          window.localStorage.removeItem(STORAGE_KEY);
                        } catch {
                          // Ignore storage restrictions
                        }
                      }}
                      className="text-light-on-surface-variant hover:text-slate-dark underline cursor-pointer"
                    >
                      Dismiss Confirmation
                    </button>
                  </div>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-electric-blue transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Inquiry</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
