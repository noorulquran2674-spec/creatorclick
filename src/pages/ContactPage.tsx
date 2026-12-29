import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, MessageSquare } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SITE_CONFIG } from '../data/siteConfig';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Tool Feedback');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  const baseUrl = SITE_CONFIG.getBaseUrl();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setMailtoHref(null);

    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim() || message.trim().length < 10) {
      setError('Please include a short message (at least 10 characters).');
      return;
    }

    const encodedSubject = encodeURIComponent(`[CreatorClick] ${subject} — ${name.trim()}`);
    const encodedBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${subject}\n\n${message.trim()}`,
    );
    setMailtoHref(`mailto:${SITE_CONFIG.contactEmail}?subject=${encodedSubject}&body=${encodedBody}`);
  };

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact CreatorClick',
      url: `${baseUrl}/contact`,
      description: 'Get in touch with CreatorClick to report bugs, suggest YouTube creator tools, or ask general questions.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: `${baseUrl}/contact` },
      ],
    },
  ];

  return (
    <>
      <SEO
        title="Contact Us – CreatorClick"
        description="Have feedback, found a bug, or want to suggest a new YouTube creator tool? Reach out to CreatorClick."
        path="/contact"
        structuredData={structuredData}
      />

      <section className="hero-navy-bg py-14 text-white sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} inverted />
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Contact CreatorClick
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Share feedback, report a display issue on any browser, or suggest another practical tool for YouTube creators.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="space-y-5 md:col-span-5">
            <div className="rounded-2xl border border-[#071B46]/8 bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF3FE] text-[#4388E8]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#071B46]">Direct Email</h2>
              <p className="mt-1.5 text-sm text-[#071B46]/70">
                Prefer your own email client? Write directly to:
              </p>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="mt-2 inline-block font-mono text-sm font-semibold text-[#4388E8] hover:underline"
              >
                {SITE_CONFIG.contactEmail}
              </a>
            </div>

            <div className="rounded-2xl border border-[#071B46]/8 bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEECEC] text-[#F5222D]">
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#071B46]">What to include</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#071B46]/70">
                If you are reporting an issue with one of our browser tools, please mention your device type, browser name, and the file format you tested. Please do not attach private or copyrighted images unnecessarily.
              </p>
            </div>
          </div>

          <div className="md:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-2xl border border-[#071B46]/8 bg-white p-6 sm:p-8"
            >
              <h2 className="font-display text-xl font-bold text-[#071B46]">Prepare a Message</h2>
              <p className="text-xs leading-relaxed text-[#071B46]/65">
                CreatorClick runs as a static site without a backend mail server. Submitting this form validates your note and generates a ready-to-send email draft in your email app.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#071B46]/80">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Lee"
                    className="mt-1.5 w-full rounded-xl border border-[#071B46]/15 bg-[#F5F7FC] px-3.5 py-2.5 text-sm text-[#071B46] focus:border-[#4388E8] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#071B46]/80">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#071B46]/15 bg-[#F5F7FC] px-3.5 py-2.5 text-sm text-[#071B46] focus:border-[#4388E8] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#071B46]/80">
                  Topic
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#071B46]/15 bg-[#F5F7FC] px-3.5 py-2.5 text-sm text-[#071B46] focus:border-[#4388E8] focus:bg-white focus:outline-none"
                >
                  <option value="Tool Feedback">Tool Feedback</option>
                  <option value="Bug Report">Bug Report</option>
                  <option value="Feature Suggestion">Feature Suggestion</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#071B46]/80">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how we can help..."
                  className="mt-1.5 w-full rounded-xl border border-[#071B46]/15 bg-[#F5F7FC] px-3.5 py-2.5 text-sm text-[#071B46] focus:border-[#4388E8] focus:bg-white focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="rounded-xl border border-[#F5222D]/25 bg-[#F5222D]/8 px-4 py-2.5 text-sm font-medium text-[#B8111B]">
                  {error}
                </p>
              )}

              {mailtoHref && (
                <div role="status" className="space-y-3 rounded-xl border border-[#4388E8]/25 bg-[#EBF3FE] p-4 text-sm text-[#071B46]">
                  <p className="flex items-center gap-2 font-semibold">
                    <CheckCircle2 className="h-4 w-4 text-[#4388E8]" aria-hidden="true" />
                    Your message draft is ready to send.
                  </p>
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#071B46] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102B66]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Open in Email App
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#F5222D] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#D4131E]"
              >
                Create Email Draft
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
