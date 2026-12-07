import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { CONTACT_EMAIL } from '../data/portfolioData';

interface ContactProps {
  prefilledMessage: string;
  prefillVersion: number;
}

export function Contact({ prefilledMessage, prefillVersion }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefillVersion > 0 && prefilledMessage) {
      setMessage(prefilledMessage);
      setSubmitted(false);
      setError(false);
    }
  }, [prefilledMessage, prefillVersion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; mailto link remains available
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !emailValid || !trimmedMessage) {
      setError(true);
      setSubmitted(false);
      return;
    }

    setError(false);
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="max-w-[1120px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column */}
        <div className="lg:col-span-5 space-y-6">
          <h2 className="font-display-heading text-[26px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.015em] font-bold text-primary dark:text-surface [text-wrap:balance]">
            Let&apos;s Create Better Customer Experiences.
          </h2>
          <p className="text-[16px] leading-[26px] font-normal text-on-surface-variant dark:text-on-primary-container">
            Have questions about my Virtual Assistant services? I&apos;d be happy to connect and
            learn more about the support you need.
          </p>
          <div className="p-4 sm:p-5 rounded-xl bg-surface-container-low dark:bg-primary border border-outline-variant dark:border-outline inline-flex flex-wrap items-center gap-3 max-w-full">
            <Mail
              className="w-[22px] h-[22px] text-secondary dark:text-secondary-fixed shrink-0"
              aria-hidden="true"
            />
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-[16px] leading-6 font-semibold text-primary dark:text-surface hover:text-secondary dark:hover:text-secondary-fixed transition-colors break-all"
            >
              {CONTACT_EMAIL}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={copied ? 'Email address copied' : 'Copy email address'}
              className="ml-1 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-outline-variant dark:border-outline text-[12px] font-medium text-on-surface-variant dark:text-on-primary-container hover:border-secondary hover:text-secondary dark:hover:border-secondary-fixed dark:hover:text-secondary-fixed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7 bg-surface-container-lowest dark:bg-primary border border-outline-variant dark:border-outline rounded-xl p-6 md:p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-[14px] leading-5 tracking-[0.02em] font-semibold text-primary dark:text-surface mb-2"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError(false);
                }}
                placeholder="Your name"
                className="w-full rounded-lg border border-outline-variant dark:border-outline bg-surface dark:bg-primary-container text-on-surface dark:text-surface placeholder:text-outline px-4 py-3 text-[16px] leading-[26px] focus:border-secondary dark:focus:border-secondary-fixed focus:ring-2 focus:ring-secondary/20 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-[14px] leading-5 tracking-[0.02em] font-semibold text-primary dark:text-surface mb-2"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(false);
                }}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-outline-variant dark:border-outline bg-surface dark:bg-primary-container text-on-surface dark:text-surface placeholder:text-outline px-4 py-3 text-[16px] leading-[26px] focus:border-secondary dark:focus:border-secondary-fixed focus:ring-2 focus:ring-secondary/20 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[14px] leading-5 tracking-[0.02em] font-semibold text-primary dark:text-surface mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (error) setError(false);
                }}
                placeholder="Tell me about the support you are looking for..."
                className="w-full rounded-lg border border-outline-variant dark:border-outline bg-surface dark:bg-primary-container text-on-surface dark:text-surface placeholder:text-outline px-4 py-3 text-[16px] leading-[26px] focus:border-secondary dark:focus:border-secondary-fixed focus:ring-2 focus:ring-secondary/20 focus:outline-none transition-colors"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-error-container text-on-error-container text-[14px] leading-5 font-semibold"
              >
                Please fill in all fields with a valid email address.
              </div>
            )}

            {submitted && (
              <div
                role="status"
                className="p-4 rounded-lg bg-secondary-container/40 dark:bg-secondary/20 border border-secondary dark:border-secondary-fixed text-primary dark:text-surface text-[16px] leading-[26px]"
              >
                Thank you for your interest! This is a portfolio demo form. No information has been
                sent or stored. Please contact me directly at{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-semibold underline text-secondary dark:text-secondary-fixed"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </div>
            )}

            <button
              type="submit"
              className="inline-flex items-center justify-center bg-secondary text-on-secondary text-[14px] leading-5 tracking-[0.02em] font-semibold px-6 py-3 rounded-lg hover:bg-on-secondary-container transition-colors duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
