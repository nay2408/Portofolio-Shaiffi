import { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  ArrowUpRight,
  Bug,
  CheckCircle2,
  Code2,
  Copy,
  Download,
  FileText,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import LanguageSwitcher from '../Components/LanguageSwitcher';
import { useLanguage } from '../i18n/LanguageContext';

const EMAILJS_SERVICE_ID = 'service_v9acyg9';
const EMAILJS_TEMPLATE_ID = 'template_bgc3w0c';
const EMAILJS_PUBLIC_KEY = 'oEr--0Ipt5fYwXVl7';
const CONTACT_EMAIL = 'shaiffinay07@gmail.com';

const NAV_ITEMS = ['home', 'about', 'skills', 'projets', 'experience', 'contact'];

const PROJECT_CARDS = [
  { key: 'manual', visual: '/projects/practice-software-testing.webp', done: true, accent: 'text-accent', chip: 'bg-accent/10', dot: 'bg-accent' },
  { key: 'api', visual: '/projects/restful-booker.webp', done: true, accent: 'text-accent', chip: 'bg-accent/10', dot: 'bg-accent' },
  { key: 'automation', visual: '/projects/saucedemo-cypress.webp', done: true, accent: 'text-accent', chip: 'bg-accent/10', dot: 'bg-accent' },
];

const AUTOMATION_SKILLS = [
  { name: 'Playwright', level: 75, bar: 'bg-accent' },
  { name: 'Postman', level: 60, bar: 'bg-accent' },
  { name: 'SQL', level: 50, bar: 'bg-accent' },
];

const TOOLS = [
  'Playwright',
  'Postman',
  'Git',
  'GitHub',
  'SQL',
  'JavaScript',
  'React',
  'ViteJS',
  'HTML/CSS',
  'Tailwind',
  'Figma',
  'Excel',
];

const VALUES = [
  { icon: ShieldCheck, key: 'rigorous' },
  { icon: Sparkles, key: 'automation' },
  { icon: Bug, key: 'reports' },
];

function SectionHeader({ index, title, description, tone = 'dark' }) {
  const light = tone === 'light';
  return (
    <div
      className={`mb-14 flex flex-col gap-6 border-b pb-8 md:flex-row md:items-end md:justify-between ${
        light ? 'border-paper-ink/15' : 'border-white/10'
      }`}
    >
      <div className="flex items-baseline gap-4">
        <span className={`font-display text-lg ${light ? 'text-accent' : 'text-accent'}`}>{index}</span>
        <h2
          className={`text-balance font-display text-3xl tracking-tight md:text-4xl ${
            light ? 'text-paper-ink' : 'text-white'
          }`}
        >
          {title}
        </h2>
      </div>
      {description && (
        <p
          className={`max-w-md text-balance text-sm leading-relaxed md:text-right ${
            light ? 'text-paper-muted' : 'text-white/70'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function ContactSection() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    sujet: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [copyStatus, setCopyStatus] = useState(null);
  const copyTimer = useRef(null);

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    []
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = CONTACT_EMAIL;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const succeeded = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (!succeeded) throw new Error('copy failed');
      }
      setCopyStatus('copied');
    } catch (error) {
      console.error("Erreur lors de la copie de l'email:", error);
      setCopyStatus('error');
    }

    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopyStatus(null), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setIsError(false);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.nom,
          from_email: formData.email,
          subject: formData.sujet,
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY
      );

      setIsSubmitted(true);

      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ nom: '', email: '', sujet: '', message: '' });
      }, 5000);
    } catch (error) {
      console.error("Erreur lors de l'envoi:", error);
      setIsError(true);

      setTimeout(() => {
        setIsError(false);
      }, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const copyLabel =
    copyStatus === 'copied'
      ? t.contact.copied
      : copyStatus === 'error'
        ? t.contact.copyError
        : t.contact.copyEmail;

  return (
    <section id="contact" className="theme-dark relative bg-surface-section py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader index="05" title={t.contact.title} description={t.contact.description} />

        <div className="reveal grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="space-y-8">
            <div className="rounded-xl border border-white/10 bg-surface-card p-6 md:p-8">
              <p className="mb-5 font-display text-lg text-white">{t.contact.details}</p>

              <div className="space-y-1">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="group flex min-h-[44px] items-center gap-4 rounded-lg px-3 py-3 transition hover:bg-surface-raised"
                >
                  <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
                    <Mail size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-white/60">{t.contact.email}</span>
                    <span className="block text-sm text-white">{CONTACT_EMAIL}</span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="ml-auto flex-shrink-0 text-white/45 transition group-hover:text-accent"
                  />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`group flex min-h-[44px] w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition hover:bg-surface-raised ${
                    copyStatus === 'error'
                      ? 'text-white'
                      : copyStatus === 'copied'
                        ? 'text-accent'
                        : 'text-white/70 hover:text-white'
                  }`}
                >
                  <Copy size={16} className="flex-shrink-0 text-accent" />
                  <span aria-live="polite">{copyLabel}</span>
                </button>

                <a
                  href="tel:+261349634974"
                  className="group flex min-h-[44px] items-center gap-4 rounded-lg px-3 py-3 transition hover:bg-surface-raised"
                >
                  <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-lg bg-accent/20 text-accent-soft">
                    <Phone size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-white/60">{t.contact.phone}</span>
                    <span className="block text-sm text-white">+261 34 96 349 74</span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="ml-auto flex-shrink-0 text-white/45 transition group-hover:text-accent"
                  />
                </a>

                <div className="flex min-h-[44px] items-center gap-4 px-3 py-3">
                  <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-lg bg-accent/20 text-accent-soft">
                    <MapPin size={18} />
                  </span>
                  <span>
                    <span className="block text-sm text-white/60">{t.contact.location}</span>
                    <span className="block text-sm text-white">Antananarivo, Madagascar</span>
                  </span>
                </div>

                <a
                  href="/CV-Nay-Shaiffi-2026.pdf"
                  download
                  className="mt-4 flex min-h-[44px] items-center gap-4 rounded-lg border border-accent/70 bg-accent/15 px-4 py-3.5 transition hover:bg-accent/25"
                >
                  <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-lg bg-accent text-on-accent">
                    <FileText size={18} />
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-white">{t.contact.downloadCV}</span>
                    <span className="block text-sm text-white/60">{t.contact.pdf}</span>
                  </span>
                  <Download size={16} className="ml-auto flex-shrink-0 text-accent" />
                </a>
              </div>
            </div>

            <div>
              <p className="mb-3 font-display text-lg text-white">{t.contact.social}</p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://github.com/nay2408"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center gap-3 rounded-lg border border-white/10 px-4 py-3 text-sm text-white/70 transition hover:border-white/20 hover:bg-surface-raised hover:text-white"
                >
                  <Github size={18} />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/shaiffi-nay-747870399"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center gap-3 rounded-lg border border-white/10 px-4 py-3 text-sm text-white/70 transition hover:border-white/20 hover:bg-surface-raised hover:text-white"
                >
                  <Linkedin size={18} />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-surface-card p-6 md:p-8">
            <h3 className="font-display text-2xl text-white">{t.contact.sendTitle}</h3>
            <p className="mt-2 text-balance text-sm text-white/65">{t.contact.reply}</p>

            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="grid h-14 w-14 place-items-center rounded-full border border-accent/30 bg-accent/10 text-accent">
                  <CheckCircle2 size={26} />
                </div>
                <h4 className="mt-5 font-display text-xl text-white">{t.contact.sent}</h4>
                <p className="mt-2 text-balance text-sm text-white/65">{t.contact.sentDesc}</p>
              </div>
            ) : isError ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="grid h-14 w-14 place-items-center rounded-full border border-white/30 bg-white/10 text-white">
                  <AlertCircle size={26} />
                </div>
                <h4 className="mt-5 font-display text-xl text-white">{t.contact.error}</h4>
                <p className="mt-2 text-balance text-sm text-white/65">{t.contact.errorDesc}</p>
                <button
                  onClick={() => setIsError(false)}
                  className="mt-4 inline-flex min-h-[44px] items-center text-sm font-medium text-accent underline underline-offset-4 transition hover:text-white"
                >
                  {t.contact.back}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="nom" className="mb-2 block text-sm font-medium text-white/75">
                      {t.contact.form.name}
                    </label>
                    <input
                      type="text"
                      id="nom"
                      name="nom"
                      value={formData.nom}
                      onChange={handleChange}
                      required
                      placeholder={t.contact.form.namePlaceholder}
                      className="min-h-[44px] w-full rounded-lg border border-white/10 bg-surface-raised px-4 py-3 text-sm text-white placeholder:text-white/60 transition focus:border-accent/60"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-white/75">
                      {t.contact.form.email}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="vous@email.com"
                      className="min-h-[44px] w-full rounded-lg border border-white/10 bg-surface-raised px-4 py-3 text-sm text-white placeholder:text-white/60 transition focus:border-accent/60"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="sujet" className="mb-2 block text-sm font-medium text-white/75">
                    {t.contact.form.subject}
                  </label>
                  <input
                    type="text"
                    id="sujet"
                    name="sujet"
                    value={formData.sujet}
                    onChange={handleChange}
                    required
                    placeholder={t.contact.form.subjectPlaceholder}
                    className="min-h-[44px] w-full rounded-lg border border-white/10 bg-surface-raised px-4 py-3 text-sm text-white placeholder:text-white/60 transition focus:border-accent/60"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-white/75">
                    {t.contact.form.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder={t.contact.form.messagePlaceholder}
                    className="min-h-[44px] w-full resize-none rounded-lg border border-white/10 bg-surface-raised px-4 py-3 text-sm text-white placeholder:text-white/60 transition focus:border-accent/60"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="group flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-on-accent transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isLoading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      {t.contact.form.sending}
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      {t.contact.form.send}
                    </>
                  )}
                </button>

                <p className="text-balance text-sm leading-relaxed text-white/60">
                  {t.contact.privacy}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [showLegalModal, setShowLegalModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (!elements.length) return undefined;

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (typeof IntersectionObserver === 'undefined' || reducedMotion) {
      elements.forEach((element) => {
        element.classList.remove('reveal-pending');
        element.classList.add('is-visible');
      });
      return undefined;
    }

    elements.forEach((element) => {
      if (!element.classList.contains('is-visible')) {
        element.classList.add('reveal-pending');
      }
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending');
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((element) => revealObserver.observe(element));
    return () => revealObserver.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = showLegalModal ? 'hidden' : '';
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setShowLegalModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [showLegalModal]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const reducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      element.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      setActiveSection(sectionId);
      setMenuOpen(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-surface-page font-sans text-white antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-accent"
      >
        {t.nav.skipToContent}
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled || menuOpen
            ? 'border-b border-white/10 bg-surface-page/90 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <button
            onClick={() => scrollToSection('home')}
            className="flex min-h-[44px] items-center gap-2.5"
          >
              <span className="grid h-8 w-8 place-items-center rounded-lg border border-accent bg-accent font-display text-sm text-on-accent">
                NS
              </span>
            <span className="font-display text-base tracking-wide text-white">nay shaiffi</span>
          </button>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`relative inline-flex min-h-[44px] items-center rounded-full px-4 text-sm transition-colors ${
                  activeSection === item ? 'text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                {item === 'projets' ? t.nav.projects : t.nav[item]}
                {activeSection === item && (
                  <span className="absolute inset-x-4 bottom-1 h-px bg-accent" />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <button
              onClick={() => scrollToSection('contact')}
              className="hidden min-h-[44px] items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/80 transition hover:border-white/30 hover:text-white lg:inline-flex"
            >
              {t.nav.cta}
              <ArrowUpRight size={15} className="text-white/60" />
            </button>
            <button
              onClick={() => setMenuOpen((open) => !open)}
              className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 text-white/70 transition hover:border-white/20 hover:text-white lg:hidden"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-surface-page/95 px-6 py-4 lg:hidden">
            <div className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`flex min-h-[44px] items-center justify-between border-b border-white/5 py-3 text-left text-sm last:border-0 ${
                    activeSection === item ? 'text-accent' : 'text-white/75'
                  }`}
                >
                  {item === 'projets' ? t.nav.projects : t.nav[item]}
                  <ArrowUpRight size={15} className="text-white/45" />
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <main id="main-content" className="relative z-10">
        <section id="home" className="flex min-h-screen items-center pt-16">
          <div className="mx-auto w-full max-w-6xl px-6 py-8 sm:py-16 lg:py-20">
            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
              <div className="animate-fade-up">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-status/30 bg-status/10 px-4 py-2">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-status" />
                  <span className="text-sm font-medium text-status">
                    {t.hero.availability}
                  </span>
                </div>

                <p className="mt-6 text-base font-semibold text-accent-soft sm:mt-8">
                  {t.hero.role}
                </p>

                <h1 className="mt-3 font-display text-[2.75rem] leading-[0.95] sm:mt-4 sm:text-6xl lg:text-7xl">
                  NAY
                  <br />
                  <span className="text-white">Shaiffi.</span>
                </h1>

                <p className="mt-5 max-w-xl text-balance text-base leading-relaxed text-white/70 sm:mt-7 sm:text-lg">
                  {t.hero.introLead}
                  <span className="text-white">{t.hero.introHighlight}</span>
                  {t.hero.introMiddle}
                  <span className="text-accent">{t.hero.introTool}</span>
                  {t.hero.introTail}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9">
                  <button
                    onClick={() => scrollToSection('projets')}
                    className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-on-accent transition hover:bg-accent-hover"
                  >
                    {t.hero.viewProjects}
                    <ArrowUpRight
                      size={16}
                      className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </button>
                  <a
                    href="/CV-Nay-Shaiffi-2026.pdf"
                    download
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-accent/35 px-6 py-3.5 text-sm font-medium text-accent-soft transition hover:border-accent/60 hover:text-white"
                  >
                    <Download size={15} />
                    {t.contact.downloadCV}
                  </a>
                </div>

                <div className="mt-6 flex items-center gap-2 sm:mt-9">
                  <a
                    href="https://github.com/nay2408"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="grid h-11 w-11 place-items-center rounded-full text-white/55 transition hover:text-white"
                  >
                    <Github size={19} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/shaiffi-nay-747870399"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="grid h-11 w-11 place-items-center rounded-full text-white/55 transition hover:text-white"
                  >
                    <Linkedin size={19} />
                  </a>
                </div>
              </div>

              <div
                className="mx-auto w-full max-w-sm animate-fade-up lg:mx-0 lg:ml-auto"
                style={{ animationDelay: '120ms' }}
              >
                <div className="rounded-2xl border border-accent/70 bg-surface-card p-2">
                  <img
                    src="/portrait-affiche.webp"
                    srcSet="/portrait-affiche-360.webp 360w, /portrait-affiche.webp 602w"
                    sizes="(min-width: 1024px) 368px, calc(100vw - 48px)"
                    alt="NAY Shaiffi"
                    width="602"
                    height="752"
                    fetchPriority="high"
                    decoding="async"
                    className="aspect-[4/5] w-full rounded-xl object-cover"
                  />
                </div>
              </div>
            </div>

          </div>
        </section>

        <section id="about" className="bg-paper py-24 text-paper-ink md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader
              index="01"
              title={t.about.title}
              description={t.about.description}
              tone="light"
            />

            <div className="reveal grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
              <div className="space-y-5 text-base leading-relaxed text-paper-muted md:text-base">
                <p className="text-balance">
                  {t.about.p1Lead}
                  <span className="font-semibold text-paper-ink">{t.about.p1Highlight}</span>
                  {t.about.p1Tail}
                </p>
                <p className="text-balance">{t.about.p2}</p>
                <p className="text-balance">
                  {t.about.p3Lead}
                  <span className="font-semibold text-paper-ink">{t.about.p3Highlight}</span>
                  {t.about.p3Tail}
                </p>
              </div>

              <div className="rounded-xl border border-paper-ink/10 bg-paper-card p-6">
                <p className="font-display text-lg text-paper-ink">{t.about.profile}</p>
                <dl className="mt-5 divide-y divide-paper-ink/10">
                  {t.about.rows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-start justify-between gap-6 py-3 first:pt-0 last:pb-0"
                    >
                      <dt className="text-sm text-paper-muted">{row.label}</dt>
                      <dd className="text-right text-sm font-medium text-paper-ink">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="reveal mt-12 grid gap-8 sm:grid-cols-3 sm:gap-6">
              {VALUES.map((item) => {
                const value = t.about.values[item.key];
                return (
                  <div key={item.key} className="border-t border-paper-ink/15 pt-5">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-paper-ink/[0.05] text-accent">
                      <item.icon size={18} />
                    </span>
                    <h3 className="mt-4 font-display text-lg text-paper-ink">{value.title}</h3>
                    <p className="mt-2 text-balance text-sm leading-relaxed text-paper-muted">
                      {value.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="reveal mt-14 border-t border-paper-ink/15 pt-10">
              <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
                <div>
                  <h3 className="text-balance font-display text-2xl text-paper-ink md:text-3xl">
                    {t.method.title}
                  </h3>
                  <p className="mt-3 text-balance text-sm leading-relaxed text-paper-muted">
                    {t.method.lead}
                  </p>
                </div>
                <div>
                  <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                    {t.method.items.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-paper-muted">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                        <span className="text-balance">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 border-l-2 border-accent/60 pl-4 text-balance text-sm font-medium leading-relaxed text-paper-ink">
                    {t.method.closing}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="theme-dark bg-surface-section py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader
              index="02"
              title={t.skills.title}
              description={t.skills.description}
            />

            <div className="reveal grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/10">
              <div className="md:pr-8">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent">
                    <CheckCircle2 size={18} />
                  </span>
                  <h3 className="font-display text-xl text-white">{t.skills.manual}</h3>
                </div>
                <ul className="mt-6 space-y-3">
                  {t.skills.manualItems.map((skill) => (
                    <li key={skill} className="flex items-start gap-3 text-sm text-white/70">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:px-8">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent">
                    <Layers size={18} />
                  </span>
                  <h3 className="font-display text-xl text-white">{t.skills.automation}</h3>
                </div>
                <div className="mt-6 space-y-5">
                  {AUTOMATION_SKILLS.map((tool) => (
                    <div key={tool.name}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="text-white/75">{tool.name}</span>
                        <span className="font-semibold text-white/60">{tool.level}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full ${tool.bar}`}
                          style={{ width: `${tool.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:pl-8">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent">
                    <Code2 size={18} />
                  </span>
                  <h3 className="font-display text-xl text-white">{t.skills.tools}</h3>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {TOOLS.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-surface-raised px-3 py-1.5 text-xs text-white/70 transition hover:text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projets" className="bg-surface-page py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader
              index="03"
              title={t.projects.title}
              description={t.projects.description}
            />

            <div className="reveal grid gap-5 md:grid-cols-3">
              {PROJECT_CARDS.map((item) => {
                const card = t.projects.cards[item.key];
                return (
                  <article
                    key={item.key}
                    className="flex flex-col rounded-xl border border-white/10 bg-surface-card p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${item.chip} ${item.accent}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${item.dot}`} />
                        {card.category}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
                          item.done
                            ? 'border-accent/30 bg-accent/10 text-accent-soft'
                            : 'border-white/15 bg-white/5 text-white/65'
                        }`}
                      >
                        {item.done ? t.projects.resultBadge : t.projects.badgeTodo}
                      </span>
                    </div>

                    <div className="relative mt-5 overflow-hidden rounded-lg border border-white/10 bg-surface-raised">
                      <img
                        src={item.visual}
                        alt={`${card.title} — ${item.done ? t.projects.resultBadge : t.projects.visualTodo}`}
                        width="1200"
                        height="750"
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover"
                      />
                      {!item.done && (
                        <span className="absolute inset-0 flex items-center justify-center">
                          <span className="rounded-full border border-white/15 bg-surface-page/75 px-3 py-1.5 text-xs font-medium text-white/75 backdrop-blur-sm">
                            {t.projects.badgeTodo}
                          </span>
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 font-display text-xl text-white">{card.title}</h3>
                    <p className="mt-2 text-balance text-sm leading-relaxed text-white/65">
                      {card.summary}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="experience" className="theme-dark bg-surface-accent py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader
              index="04"
              title={t.experience.title}
              description={t.experience.description}
            />

            <div className="reveal relative">
              <span
                aria-hidden="true"
                className="absolute bottom-2 left-0 top-2 w-px bg-accent/25"
              />
              {t.experience.items.map((exp) => (
                <article
                  key={`${exp.company}-${exp.period}`}
                  className="relative grid gap-3 pb-12 pl-6 last:pb-0 md:grid-cols-[190px_1fr] md:gap-10 md:pl-10"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-[-5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-surface-accent"
                  />

                  <div className="flex items-start justify-between gap-3 md:flex-col md:justify-start">
                    <span className="text-sm font-medium text-accent">{exp.period}</span>
                    {exp.current && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-status px-2.5 py-1 text-xs font-medium text-on-status">
                        <span className="h-1.5 w-1.5 rounded-full bg-on-status" />
                        {t.experience.current}
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                      <div>
                        <h3 className="font-display text-2xl text-white">{exp.role}</h3>
                        <p className="mt-1 text-sm font-medium text-accent-soft">{exp.company}</p>
                      </div>
                      {exp.location && (
                        <span className="text-sm text-white/65 md:pt-1.5">{exp.location}</span>
                      )}
                    </div>

                    <p className="mt-4 max-w-2xl text-balance text-sm leading-relaxed text-white/70">
                      {exp.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-surface-accent-raised px-3 py-1 text-xs text-white/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <footer className="border-t border-white/10 bg-surface-page py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="font-display text-xl text-white">NAY Shaiffi</p>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 text-sm text-white/70">
              <span>{t.hero.role}</span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex min-h-[44px] items-center text-accent-soft underline-offset-4 transition hover:text-accent hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
            <p className="mt-1 text-sm text-white/60">
              © {currentYear} NAY Shaiffi · {t.footer.rights}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <a
              href="https://github.com/nay2408"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 text-white/65 transition hover:border-accent/50 hover:text-accent"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/shaiffi-nay-747870399"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 text-white/65 transition hover:border-accent/50 hover:text-accent"
            >
              <Linkedin size={18} />
            </a>
            <button
              onClick={() => setShowLegalModal(true)}
              className="inline-flex min-h-[44px] items-center rounded-full px-4 text-sm text-white/65 transition hover:text-accent-soft"
            >
              {t.footer.legal}
            </button>
            <button
              onClick={() => scrollToSection('home')}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-accent/30 px-4 text-sm text-accent-soft transition hover:border-accent/60 hover:text-white"
            >
              {t.footer.backToTop}
              <ArrowUpRight size={14} className="-rotate-45" />
            </button>
          </div>
        </div>
      </footer>

      {showLegalModal && (
        <div
          className="fixed inset-0 z-[100] flex animate-fade-in items-center justify-center bg-surface-page/90 p-4 backdrop-blur-md"
          onClick={() => setShowLegalModal(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-title"
        >
          <div
            className="relative w-full max-w-lg rounded-xl border border-white/10 bg-surface-card p-6 shadow-2xl md:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 id="legal-title" className="font-display text-2xl text-white">
                {t.footer.legalTitle}
              </h3>
              <button
                onClick={() => setShowLegalModal(false)}
                className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-lg border border-white/10 text-white/65 transition hover:border-white/20 hover:text-white"
                aria-label={t.footer.close}
              >
                <X size={18} />
              </button>
            </div>
            <p className="mt-4 text-balance text-sm leading-relaxed text-white/70">
              {t.footer.legalBody}
            </p>
            <button
              onClick={() => setShowLegalModal(false)}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/80 transition hover:border-white/30 hover:text-white"
            >
              {t.footer.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Portfolio;
