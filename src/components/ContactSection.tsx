import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Moon, Send, Sun } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface ContactSectionProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function ContactSection({ theme, onToggleTheme }: ContactSectionProps) {
  const { contact, profile, footer } = portfolioData;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!subject.trim() || subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(subject.trim());
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    return `mailto:${contact.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitted(true);
    window.location.href = buildMailtoHref();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCopyDraft = async () => {
    const draftText = `To: ${contact.email}\nSubject: ${subject.trim()}\nFrom: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(draftText);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="no-print bg-[#F5F7FA] py-16 sm:py-20 dark:bg-[#0F1E33]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Contact Links */}
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#315E91] dark:text-[#A9C9EC]">
                Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142B4A] text-balance sm:text-4xl dark:text-white"
              >
                {contact.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#252B35] dark:text-slate-200">
                {contact.subtitle}
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-colors duration-150 hover:border-[#A9C9EC] dark:border-slate-800 dark:bg-[#11223A] dark:hover:border-[#315E91]">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#A9C9EC]/70 bg-[#F5F7FA] text-[#315E91] dark:border-slate-700 dark:bg-[#0B1626] dark:text-[#A9C9EC]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${contact.email}`}
                        className="mt-0.5 block truncate text-sm font-semibold text-[#142B4A] hover:text-[#315E91] dark:text-white dark:hover:text-[#A9C9EC]"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F5F7FA] px-3 py-1.5 text-xs font-medium text-[#142B4A] hover:border-[#315E91] dark:border-slate-700 dark:bg-[#0B1626] dark:text-slate-100 dark:hover:border-[#A9C9EC] transition-colors"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-colors duration-150 hover:border-[#A9C9EC] dark:border-slate-800 dark:bg-[#11223A] dark:hover:border-[#315E91]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#A9C9EC]/70 bg-[#F5F7FA] text-[#315E91] dark:border-slate-700 dark:bg-[#0B1626] dark:text-[#A9C9EC]">
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        LinkedIn
                      </p>
                      <p className="truncate text-sm font-semibold text-[#142B4A] dark:text-white">
                        {contact.linkedinLabel}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                </a>

                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-colors duration-150 hover:border-[#A9C9EC] dark:border-slate-800 dark:bg-[#11223A] dark:hover:border-[#315E91]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#A9C9EC]/70 bg-[#F5F7FA] text-[#315E91] dark:border-slate-700 dark:bg-[#0B1626] dark:text-[#A9C9EC]">
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        GitHub
                      </p>
                      <p className="truncate text-sm font-semibold text-[#142B4A] dark:text-white">
                        {contact.githubLabel}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Validated Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Send a message to Sushritha Pippara"
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#11223A]"
              >
                <h3 className="font-display text-lg font-bold text-[#142B4A] dark:text-white">
                  Send a Message
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Validates your message and opens an email draft addressed to {contact.email}.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#252B35] dark:text-slate-200"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Recruiter or collaborator name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#252B35] placeholder:text-slate-400 focus:border-[#315E91] focus:outline-none dark:border-slate-700 dark:bg-[#0B1626] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#A9C9EC]"
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#252B35] dark:text-slate-200"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="name@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#252B35] placeholder:text-slate-400 focus:border-[#315E91] focus:outline-none dark:border-slate-700 dark:bg-[#0B1626] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#A9C9EC]"
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[#252B35] dark:text-slate-200"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                    }}
                    placeholder="Internship Opportunity / Hackathon Collaboration"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#252B35] placeholder:text-slate-400 focus:border-[#315E91] focus:outline-none dark:border-slate-700 dark:bg-[#0B1626] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#A9C9EC]"
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#252B35] dark:text-slate-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share details about the opportunity, project, or inquiry..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#252B35] placeholder:text-slate-400 focus:border-[#315E91] focus:outline-none dark:border-slate-700 dark:bg-[#0B1626] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#A9C9EC]"
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#142B4A] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#315E91] dark:bg-[#315E91] dark:hover:bg-[#A9C9EC] dark:hover:text-[#142B4A] transition-colors"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </button>

                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#315E91] hover:text-[#142B4A] dark:text-[#A9C9EC] dark:hover:text-white"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Or email directly</span>
                  </a>
                </div>

                {submitted && (
                  <div
                    role="status"
                    className="mt-5 rounded-xl border border-[#A9C9EC] bg-[#F5F7FA] p-4 text-xs text-[#142B4A] dark:border-[#315E91] dark:bg-[#0B1626] dark:text-slate-100"
                  >
                    <p className="font-semibold">Your message draft is ready.</p>
                    <p className="mt-1 text-[#252B35] dark:text-slate-300">
                      If your email app did not open automatically, copy the formatted draft below and send it to {contact.email}.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-[#A9C9EC] bg-white px-3 py-1.5 text-xs font-medium text-[#142B4A] hover:bg-[#F5F7FA] dark:border-slate-700 dark:bg-[#11223A] dark:text-white"
                      >
                        {copiedDraft ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />
                            <span>Draft Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />
                            <span>Copy Draft</span>
                          </>
                        )}
                      </button>
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-md bg-[#142B4A] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#315E91] dark:bg-[#315E91]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Launch Email App</span>
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="no-print border-t border-slate-200 bg-[#142B4A] text-white dark:border-slate-800 dark:bg-[#070F1B]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-base font-bold tracking-tight text-white">
              {profile.name}
            </p>
            <p className="mt-1 text-xs font-medium text-[#A9C9EC]">
              {footer.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer links"
            className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-200"
          >
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#A9C9EC] transition-colors"
            >
              GitHub
            </a>
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#A9C9EC] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="hover:text-[#A9C9EC] transition-colors"
            >
              Email
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-2.5 py-1 text-xs font-medium text-slate-100 hover:border-[#A9C9EC] hover:text-[#A9C9EC] transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>
          </nav>

          <p className="font-mono-tabular text-xs text-slate-300">
            © {new Date().getFullYear()} {profile.displayName}
          </p>
        </div>
      </footer>
    </>
  );
}
