import { useState } from 'react';
import { Mail, Phone, Linkedin, Github, Send } from 'lucide-react';
import { SectionHeading, FadeUp } from '@/components/SectionReveal';
import { profile } from '@/data/profile';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const cards = [
    {
      icon: Mail,
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, '')}`,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'in/tasneem-momin',
      href: profile.linkedin,
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'tasneemmomin',
      href: profile.github,
    },
  ];

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-content px-6">
        <SectionHeading eyebrow="Contact" title="Let's work together" />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            {cards.map((c, i) => (
              <FadeUp key={c.label} delay={i * 0.07}>
                <a
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="glass-card glow-ring flex items-center gap-4 rounded-2xl p-5 transition hover:border-cyan-300/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
                >
                  <span className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 p-3 text-cyan-300">
                    <c.icon size={18} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-slate-500">{c.label}</span>
                    <span className="block truncate text-sm font-medium text-slate-200">{c.value}</span>
                  </span>
                </a>
              </FadeUp>
            ))}
            <FadeUp delay={0.3}>
              <div className="glass-card flex items-center gap-3 rounded-2xl p-5 text-sm text-slate-400">
                <Send size={18} className="shrink-0 text-cyan-300" aria-hidden="true" />
                Open to on-site, hybrid and remote roles.
              </div>
            </FadeUp>
          </div>

          <FadeUp delay={0.1}>
            <div className="glass-card rounded-2xl p-8">
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString();
                  fetch('/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body,
                  })
                    .then(() => setSent(true))
                    .catch(() => setSent(false));
                }}
              >
                <input type="hidden" name="form-name" value="contact" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
                      Name
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      autoComplete="name"
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-300/60 focus:outline-none"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
                      Email
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-300/60 focus:outline-none"
                      placeholder="you@example.com"
                    />
                  </label>
                </div>
                <label className="mt-4 block">
                  <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
                    Message
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-300/60 focus:outline-none"
                    placeholder="Tell me about the role or project..."
                  />
                </label>
                <button
                  type="submit"
                  className="shimmer-btn mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
                >
                  <Send size={15} aria-hidden="true" />
                  Send Message
                </button>
                {sent && (
                  <p className="mt-4 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300" role="status">
                    Thanks for reaching out — I&apos;ll get back to you soon.
                  </p>
                )}
              </form>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
