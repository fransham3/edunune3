import { useEffect, useState } from 'react';

const profile = {
  name: 'Eduardo',
  lastName: 'Núñez Núñez',
  fullName: 'Eduardo Núñez Núñez',
  initials: 'EN',
  role: 'Ingeniero en Informática',
  tagline:
    'Diseño y desarrollo soluciones digitales sólidas, eficientes y centradas en las personas. Transformo ideas en productos tecnológicos que aportan valor real.',
  email: 'eduardo.nunez@email.com',
  phone: '+34 612 345 678',
  location: 'Madrid, España',
  linkedin: 'https://www.linkedin.com/in/eduardonunez',
  linkedinLabel: 'linkedin.com/in/eduardonunez',
  website: 'https://eduardonunez.dev',
  websiteLabel: 'eduardonunez.dev',
  cvPath: 'cv-eduardo-nunez.pdf',
  cvFileName: 'CV-Eduardo-Nunez-Nunez.pdf',
};

const navLinks = [
  { label: 'Perfil', href: '#perfil' },
  { label: 'Educación', href: '#educacion' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Herramientas', href: '#herramientas' },
  { label: 'Cursos', href: '#cursos' },
  { label: 'Contacto', href: '#contacto' },
];

const education = [
  {
    period: '2020 — 2021',
    degree: 'Máster en Desarrollo de Aplicaciones Web',
    institution: 'Universidad Politécnica de Madrid',
    description:
      'Especialización en arquitectura web, desarrollo frontend y backend, y metodologías ágiles aplicadas a proyectos digitales.',
  },
  {
    period: '2014 — 2018',
    degree: 'Grado en Ingeniería Informática',
    institution: 'Universidad Complutense de Madrid',
    description:
      'Formación sólida en fundamentos de programación, estructuras de datos, bases de datos y desarrollo de software.',
  },
];

const experience = [
  {
    period: '2022 — Presente',
    role: 'Ingeniero de Software Senior',
    company: 'NovaTech Solutions',
    description:
      'Lidero el desarrollo de soluciones web y productos SaaS, con foco en rendimiento, escalabilidad y calidad del software.',
    highlights: [
      'Implementación de un sistema de diseño que redujo el tiempo de desarrollo en un 30%.',
      'Mejora del rendimiento web y Core Web Vitals en productos clave.',
      'Coordinación técnica con equipos de producto, diseño y backend.',
    ],
  },
  {
    period: '2019 — 2022',
    role: 'Ingeniero de Software',
    company: 'Estudio Creativo Digital',
    description:
      'Desarrollo de plataformas web corporativas y soluciones digitales para clientes nacionales e internacionales.',
    highlights: [
      'Creación de más de 20 sitios web responsive orientados a conversión.',
      'Colaboración estrecha con equipos de diseño y marketing.',
    ],
  },
  {
    period: '2018 — 2019',
    role: 'Desarrollador Junior',
    company: 'StartupLab',
    description:
      'Primeros pasos profesionales participando en el desarrollo de productos digitales y aplicaciones web.',
    highlights: [
      'Maquetación y desarrollo de interfaces con HTML, CSS y JavaScript.',
      'Mantenimiento y optimización de proyectos existentes.',
    ],
  },
];

const toolGroups = [
  {
    title: 'Desarrollo Frontend',
    description: 'Tecnologías que uso para construir interfaces modernas y eficientes.',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Next.js'],
  },
  {
    title: 'Diseño & Producto',
    description: 'Herramientas para diseñar experiencias centradas en el usuario.',
    items: ['Figma', 'Adobe XD', 'Diseño UI/UX', 'Prototipado', 'Design Systems'],
  },
  {
    title: 'Herramientas & Otros',
    description: 'Tecnologías complementarias para el flujo de trabajo diario.',
    items: ['Git / GitHub', 'Node.js', 'SQL', 'WordPress', 'Metodologías Ágiles'],
  },
];

const courses = [
  {
    year: '2023',
    name: 'Certificación Profesional en UX Design',
    institution: 'Google / Coursera',
    note: 'Investigación de usuarios, wireframing y prototipado.',
  },
  {
    year: '2022',
    name: 'Advanced React Patterns',
    institution: 'Frontend Masters',
    note: 'Patrones avanzados de composición y rendimiento en React.',
  },
  {
    year: '2021',
    name: 'Diseño de Interfaces Web Responsive',
    institution: 'Platzi',
    note: 'Diseño adaptable, accesibilidad y buenas prácticas visuales.',
  },
  {
    year: '2020',
    name: 'Scrum Master Certification',
    institution: 'Scrum Alliance',
    note: 'Gestión ágil de proyectos y trabajo en equipo.',
  },
];

const stats = [
  { value: '6+', label: 'Años de experiencia' },
  { value: '30+', label: 'Proyectos completados' },
  { value: '15+', label: 'Clientes satisfechos' },
];

function DownloadIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="m7 11 5 5 5-5" />
      <path d="M5 19h14" />
    </svg>
  );
}

function MailIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 6h16v12H4z" />
      <path d="m22 7-9.4 6.5a1 1 0 0 1-1.2 0L2 7" />
    </svg>
  );
}

function PhoneIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.17 12.8 19.8 19.8 0 0 1 2.11 4.14 2 2 0 0 1 4.09 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L8.09 10a16 16 0 0 0 5.91 5.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.9Z" />
    </svg>
  );
}

function LocationIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function LinkedInIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.56 20.45h3.56V9H3.56v11.45Z" />
    </svg>
  );
}

function ArrowRightIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function MenuIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}) {
  const center = align === 'center';
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className={`inline-flex items-center gap-3 text-sm font-semibold tracking-[0.22em] uppercase ${light ? 'text-sky-200' : 'text-ocean'}`}>
        <span className={`h-px w-8 ${light ? 'bg-sky-300/70' : 'bg-ocean-light'}`} />
        {eyebrow}
        {center && <span className={`h-px w-8 ${light ? 'bg-sky-300/70' : 'bg-ocean-light'}`} />}
      </p>
      <h2 className={`mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl ${light ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-slate-200/90' : 'text-muted'}`}>
          {description}
        </p>
      )}
    </div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const ids = navLinks.map((l) => l.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Contacto desde portafolio - ${formData.name}`);
    const body = encodeURIComponent(
      `Hola ${profile.name},\n\n${formData.message}\n\n— ${formData.name}\n${formData.email}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setFormSent(true);
    setTimeout(() => setFormSent(false), 5000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-white font-body text-ink">
      {/* NAVBAR */}
      <header
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 shadow-[0_1px_0_rgba(15,42,74,0.08)] backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#inicio');
            }}
            className="group flex items-center gap-3"
          >
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-lg font-display text-lg font-bold transition-colors ${
                scrolled
                  ? 'bg-navy text-white'
                  : 'bg-white/10 text-white ring-1 ring-white/25'
              }`}
            >
              {profile.initials}
            </span>
            <div className="leading-none">
              <p className={`font-display text-lg font-semibold tracking-tight ${scrolled ? 'text-navy' : 'text-white'}`}>
                {profile.name} <span className={scrolled ? 'text-ocean' : 'text-sky-200'}>{profile.lastName}</span>
              </p>
              <p className={`mt-1 text-[10px] font-semibold tracking-[0.2em] uppercase ${scrolled ? 'text-muted' : 'text-slate-300/80'}`}>
                CV Profesional
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                    scrolled
                      ? isActive
                        ? 'text-ocean'
                        : 'text-slate-600 hover:text-navy'
                      : isActive
                        ? 'text-white'
                        : 'text-slate-200/85 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className={`absolute bottom-0 left-3 right-3 h-0.5 rounded-full ${scrolled ? 'bg-ocean' : 'bg-sky-300'}`} />
                  )}
                </a>
              );
            })}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={profile.cvPath}
              download={profile.cvFileName}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                scrolled
                  ? 'bg-ocean text-white shadow-sm shadow-blue-900/10 hover:bg-navy'
                  : 'bg-white/10 text-white ring-1 ring-white/30 hover:bg-white/20'
              }`}
            >
              <DownloadIcon className="h-4 w-4" />
              Descargar CV
            </a>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-lg transition-colors lg:hidden ${
              scrolled
                ? 'text-navy hover:bg-slate-100'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </nav>

        {/* Mobile menu */}
        <div
          className={`overflow-hidden border-t border-slate-200/80 bg-white/98 backdrop-blur-md transition-all duration-300 lg:hidden ${
            mobileOpen ? 'max-h-[480px]' : 'max-h-0 border-transparent'
          }`}
        >
          <div className="space-y-1 px-5 py-5 sm:px-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`block rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                    isActive ? 'bg-sky-50 text-ocean' : 'text-slate-700 hover:bg-slate-50 hover:text-navy'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href={profile.cvPath}
              download={profile.cvFileName}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ocean px-5 py-3 text-sm font-semibold text-white hover:bg-navy"
            >
              <DownloadIcon className="h-4 w-4" />
              Descargar CV en PDF
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section
        id="inicio"
        className="relative overflow-hidden bg-[#0b1f36]"
      >
        {/* Background decorations */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_40%,rgba(31,111,178,0.35),transparent_70%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_10%_80%,rgba(74,159,212,0.18),transparent_70%)]" />
          <div className="absolute top-0 right-0 h-full w-1/2 opacity-[0.07]"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full border border-white/10" />
          <div className="absolute -top-10 -right-10 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute bottom-16 left-[45%] h-40 w-40 rounded-full border border-sky-300/10" />
          <div className="absolute top-1/3 left-10 h-2 w-2 rounded-full bg-sky-300/40" />
          <div className="absolute top-1/2 left-[42%] h-1.5 w-1.5 rounded-full bg-sky-300/30" />
          <div className="absolute bottom-1/3 right-1/4 h-2 w-2 rounded-full bg-sky-300/30" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pt-32 pb-20 sm:px-8 lg:grid-cols-2 lg:gap-8 lg:px-10 lg:pt-40 lg:pb-28">
          <div className="max-w-2xl">
            <p className="animate-fade-up inline-flex items-center gap-3 text-sm font-semibold tracking-[0.25em] text-sky-200/90 uppercase">
              <span className="h-px w-10 bg-sky-300/70" />
              Portafolio profesional
            </p>
            <h1 className="animate-fade-up-delay-1 mt-6 font-display text-5xl leading-[0.95] font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              {profile.name}
              <span className="mt-2 block text-sky-300">{profile.lastName}</span>
            </h1>
            <p className="animate-fade-up-delay-2 mt-7 max-w-xl text-lg leading-relaxed text-slate-200/90 sm:text-xl">
              <span className="font-medium text-white">{profile.role}</span>
              <span className="mt-2 block text-base text-slate-300/90 sm:text-lg">
                {profile.tagline}
              </span>
            </p>

            <div className="animate-fade-up-delay-3 mt-10 flex flex-wrap items-center gap-4">
              <a
                href={profile.cvPath}
                download={profile.cvFileName}
                className="group inline-flex items-center gap-3 rounded-full bg-ocean px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-ocean-light hover:shadow-xl hover:shadow-blue-950/30"
              >
                <DownloadIcon className="h-5 w-5" />
                Descargar CV en PDF
              </a>
              <a
                href="#contacto"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#contacto');
                }}
                className="group inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white/50 hover:bg-white/10"
              >
                Contactarme
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-8">
              <a href={`mailto:${profile.email}`} className="group flex items-center gap-3 text-sm text-slate-300 transition-colors hover:text-white">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/8 text-sky-300 ring-1 ring-white/10 transition-colors group-hover:bg-white/12">
                  <MailIcon className="h-4 w-4" />
                </span>
                <span className="hidden sm:inline">{profile.email}</span>
                <span className="sm:hidden">Email</span>
              </a>
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/8 text-sky-300 ring-1 ring-white/10">
                  <LocationIcon className="h-4 w-4" />
                </span>
                {profile.location}
              </div>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 text-sm text-slate-300 transition-colors hover:text-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/8 text-sky-300 ring-1 ring-white/10 transition-colors group-hover:bg-white/12">
                  <LinkedInIcon className="h-4 w-4" />
                </span>
                LinkedIn
              </a>
            </div>
          </div>

          {/* Monogram / visual (no photo) */}
          <div className="relative mx-auto flex w-full max-w-md items-center justify-center lg:max-w-none">
            <div className="relative">
              {/* outer decorative ring */}
              <div className="absolute -inset-6 rounded-full border border-sky-300/15 sm:-inset-10" />
              <div className="absolute -inset-16 hidden rounded-full border border-sky-300/10 sm:block lg:-inset-20" />
              
              {/* floating badge top-right */}
              <div className="absolute -top-2 -right-4 z-10 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 shadow-lg backdrop-blur-md sm:-right-10 sm:top-4">
                <p className="text-xs font-medium tracking-wide text-sky-200 uppercase">Experiencia</p>
                <p className="mt-1 font-display text-2xl font-semibold text-white">6+ años</p>
              </div>

              {/* floating badge bottom-left */}
              <div className="absolute -bottom-2 -left-4 z-10 rounded-2xl border border-white/10 bg-[#143a5f]/80 px-4 py-3 shadow-lg backdrop-blur-md sm:-left-10 sm:bottom-8">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <p className="text-sm font-medium text-white">Disponible para proyectos</p>
                </div>
              </div>

              {/* main monogram circle */}
              <div className="animate-slow-float relative flex h-64 w-64 items-center justify-center rounded-full bg-gradient-to-br from-[#1a4f7a] to-[#0f3358] p-2 shadow-2xl shadow-blue-950/40 ring-1 ring-white/15 sm:h-80 sm:w-80 lg:h-[22rem] lg:w-[22rem]">
                <div className="absolute inset-3 rounded-full border border-white/10" />
                <div className="absolute inset-8 rounded-full border border-sky-300/10" />
                <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full bg-gradient-to-b from-white/[0.07] to-transparent">
                  <p className="font-display text-7xl font-bold tracking-tight text-white sm:text-8xl lg:text-9xl">
                    {profile.initials}
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <span className="h-px w-8 bg-sky-300/60" />
                    <span className="text-[10px] font-semibold tracking-[0.35em] text-sky-200/80 uppercase sm:text-xs">
                      Portfolio
                    </span>
                    <span className="h-px w-8 bg-sky-300/60" />
                  </div>
                </div>
              </div>

              {/* small decorative dots */}
              <div className="absolute -right-2 top-1/3 h-3 w-3 rounded-full bg-sky-400/50" />
              <div className="absolute -left-1 top-1/4 h-2 w-2 rounded-full bg-sky-300/40" />
              <div className="absolute right-10 -bottom-5 h-2 w-2 rounded-full bg-sky-300/50" />
            </div>
          </div>
        </div>

        {/* bottom wave / divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative block h-[50px] w-full sm:h-[70px]" preserveAspectRatio="none">
            <path d="M0 80L48 74.7C96 69 192 59 288 53.3C384 48 480 48 576 53.3C672 59 768 69 864 69.3C960 69 1056 59 1152 53.3C1248 48 1344 48 1392 48L1440 48V80H1392C1344 80 1248 80 1152 80C1056 80 960 80 864 80C768 80 672 80 576 80C480 80 384 80 288 80C192 80 96 80 48 80H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* PERFIL PROFESIONAL */}
      <section id="perfil" className="scroll-mt-24 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Perfil profesional"
                title="Sobre mí"
                description="Una mirada rápida a mi perfil, mi forma de trabajar y lo que puedo aportar a tu equipo o proyecto."
              />

              <div className="mt-10 rounded-2xl border border-line bg-ice p-7 sm:p-8">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-ocean">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
                <p className="font-display text-xl leading-relaxed text-navy sm:text-2xl">
                  El buen diseño no solo se ve bien: <span className="text-ocean">funciona, comunica y resuelve.</span>
                </p>
                <div className="mt-8 space-y-4 border-t border-line pt-6">
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-white text-ocean shadow-sm ring-1 ring-line">
                      <LocationIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-muted uppercase">Ubicación</p>
                      <p className="mt-1 text-sm font-medium text-navy">{profile.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-white text-ocean shadow-sm ring-1 ring-line">
                      <MailIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-muted uppercase">Email</p>
                      <a href={`mailto:${profile.email}`} className="mt-1 block text-sm font-medium text-navy hover:text-ocean">
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-white text-ocean shadow-sm ring-1 ring-line">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="m9 12 2 2 4-5" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-muted uppercase">Disponibilidad</p>
                      <p className="mt-1 flex items-center gap-2 text-sm font-medium text-navy">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        Abierto a nuevas oportunidades
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 lg:pt-4">
              <div className="space-y-6 text-base leading-relaxed text-muted sm:text-lg">
                <p>
                  Soy <span className="font-semibold text-navy">{profile.fullName}</span>, ingeniero en informática con más de 6 años de experiencia creando soluciones digitales que combinan funcionalidad, rendimiento y claridad.
                </p>
                <p>
                  Mi enfoque parte de entender las necesidades reales de las personas y del negocio para convertirlas en interfaces intuitivas, accesibles y bien construidas. Me gusta trabajar en el punto donde se encuentran el diseño y el código.
                </p>
                <p>
                  A lo largo de mi carrera he participado en proyectos para startups, estudios creativos y empresas tecnológicas, colaborando con equipos multidisciplinares y aportando tanto visión técnica como sensibilidad visual.
                </p>
                <p>
                  Actualmente busco seguir creciendo en proyectos que valoren la calidad, la atención al detalle y la experiencia de usuario.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="group rounded-2xl border border-line bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg hover:shadow-blue-900/5"
                  >
                    <p className="font-display text-4xl font-bold text-ocean">{stat.value}</p>
                    <p className="mt-2 text-sm leading-snug font-medium text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-5">
                <a
                  href={profile.cvPath}
                  download={profile.cvFileName}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ocean transition-colors hover:text-navy"
                >
                  <DownloadIcon className="h-4 w-4" />
                  Descargar mi CV completo
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
                <span className="hidden h-4 w-px bg-line sm:block" />
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-ocean"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  Ver perfil en LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCACIÓN */}
      <section id="educacion" className="scroll-mt-24 bg-ice py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Educación"
              title="Formación académica"
              description="La base de conocimientos que sustenta mi perfil profesional y mi forma de abordar los proyectos."
            />
            <div className="flex items-center gap-3 self-start rounded-full border border-line bg-white px-5 py-3 text-sm text-muted shadow-sm">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mist text-ocean">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 10 12 5 2 10l10 5 10-5Z" />
                  <path d="M6 12v5c0 1.1 2.7 2 6 2s6-.9 6-2v-5" />
                </svg>
              </span>
              <span className="font-medium text-navy">Aprendizaje continuo</span>
            </div>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-12">
            <div className="rounded-2xl bg-navy p-8 text-white">
              <p className="text-sm font-semibold tracking-[0.18em] text-sky-200 uppercase">Mi formación</p>
              <p className="mt-4 font-display text-3xl leading-tight font-semibold">
                Conocimiento técnico con visión creativa.
              </p>
              <p className="mt-5 text-sm leading-relaxed text-slate-300">
                Una combinación de ingeniería y especialización web que me permite diseñar soluciones sólidas y bien ejecutadas.
              </p>
              <div className="mt-8 border-t border-white/15 pt-6">
                <p className="font-display text-4xl font-bold text-sky-300">2</p>
                <p className="mt-1 text-sm text-slate-300">Titulaciones universitarias</p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute top-2 bottom-2 left-[7px] hidden w-px bg-gradient-to-b from-ocean-light via-ocean-light/40 to-transparent sm:block" />
              <div className="space-y-8">
                {education.map((item, index) => (
                  <div key={item.degree} className="relative sm:pl-10">
                    <div className="absolute top-1.5 left-0 hidden h-[15px] w-[15px] rounded-full border-[3px] border-ocean-light bg-ice sm:block" />
                    <div className="group rounded-2xl border border-line bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-900/5">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <span className="inline-flex rounded-full bg-mist px-3 py-1 text-xs font-semibold tracking-wide text-ocean">
                            {item.period}
                          </span>
                          <h3 className="mt-4 font-display text-2xl font-semibold text-navy">
                            {item.degree}
                          </h3>
                          <p className="mt-2 flex items-center gap-2 text-sm font-medium text-ocean">
                            <svg viewBox="0 0 24 24" className="h-4 w-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M3 21h18" />
                              <path d="M6 18V9" />
                              <path d="M10 18V9" />
                              <path d="M14 18V9" />
                              <path d="M18 18V9" />
                              <path d="M3 9l9-6 9 6" />
                            </svg>
                            {item.institution}
                          </p>
                        </div>
                        <span className="hidden font-display text-5xl font-bold text-slate-100 sm:block">
                          0{index + 1}
                        </span>
                      </div>
                      <p className="mt-5 leading-relaxed text-muted">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCIA LABORAL */}
      <section id="experiencia" className="scroll-mt-24 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Experiencia laboral"
              title="Mi trayectoria profesional"
              description="Experiencia construyendo productos digitales, colaborando con equipos y aportando soluciones de valor."
            />
            <a
              href={profile.cvPath}
              download={profile.cvFileName}
              className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-navy shadow-sm transition-all hover:border-ocean/30 hover:text-ocean hover:shadow-md"
            >
              <DownloadIcon className="h-4 w-4 text-ocean" />
              Descargar CV
            </a>
          </div>

          <div className="mt-14 space-y-6">
            {experience.map((item, index) => (
              <article
                key={item.role + item.company}
                className="group relative overflow-hidden rounded-2xl border border-line bg-white p-7 transition-all duration-200 hover:border-sky-200 hover:shadow-xl hover:shadow-blue-900/5 sm:p-8"
              >
                <div className="absolute top-0 left-0 h-full w-1 bg-gradient-to-b from-ocean to-ocean-light opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-mist font-display text-lg font-bold text-ocean">
                        0{index + 1}
                      </span>
                      <span className="inline-flex rounded-full bg-ice px-3 py-1.5 text-xs font-semibold tracking-wide text-muted ring-1 ring-line">
                        {item.period}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold leading-tight text-navy">
                      {item.role}
                    </h3>
                    <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-ocean">
                      <svg viewBox="0 0 24 24" className="h-4 w-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z" />
                        <path d="M8 9V7a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        <path d="M3 13h18" />
                      </svg>
                      {item.company}
                    </p>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="text-base leading-relaxed text-muted">{item.description}</p>
                    <ul className="mt-5 space-y-3">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-3 text-sm leading-relaxed text-muted sm:text-base">
                          <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ocean-light" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HERRAMIENTAS */}
      <section id="herramientas" className="scroll-mt-24 bg-ice py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Herramientas"
            title="Tecnologías y competencias"
            description="Un conjunto de herramientas que utilizo a diario para diseñar, desarrollar y lanzar productos digitales de calidad."
            align="center"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {toolGroups.map((group, groupIndex) => (
              <div
                key={group.title}
                className="rounded-2xl border border-line bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-900/5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-ocean">
                    {groupIndex === 0 && (
                      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="16 18 22 12 16 6" />
                        <polyline points="8 6 2 12 8 18" />
                        <line x1="14" y1="4" x2="10" y2="20" />
                      </svg>
                    )}
                    {groupIndex === 1 && (
                      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 3v6l4 2" />
                        <path d="M7 16l2.5-3" />
                      </svg>
                    )}
                    {groupIndex === 2 && (
                      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
                      </svg>
                    )}
                  </div>
                  <span className="font-display text-sm font-semibold text-slate-300">0{groupIndex + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold text-navy">{group.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{group.description}</p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {group.items.map((tool) => (
                    <span
                      key={tool}
                      className="inline-flex items-center gap-2 rounded-full border border-line bg-ice px-4 py-2 text-sm font-medium text-navy"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-ocean-light" />
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-line bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-navy text-sky-200">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 2v4" />
                    <path d="m6.3 6.3 2.8 2.8" />
                    <path d="M2 12h4" />
                    <path d="m6.3 17.7 2.8-2.8" />
                    <path d="M12 22v-4" />
                    <path d="m17.7 17.7-2.8-2.8" />
                    <path d="M22 12h-4" />
                    <path d="m17.7 6.3-2.8 2.8" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-navy">Siempre aprendiendo</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    Me mantengo al día con nuevas tecnologías y buenas prácticas para ofrecer soluciones modernas y eficientes.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Accesibilidad', 'Performance', 'Responsive Design', 'SEO'].map((tag) => (
                  <span key={tag} className="rounded-full bg-mist px-3 py-1.5 text-xs font-semibold text-ocean">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CURSOS */}
      <section id="cursos" className="scroll-mt-24 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Cursos"
              title="Formación complementaria"
              description="Certificaciones y cursos que han reforzado mis habilidades y ampliado mi visión profesional."
            />
            <p className="max-w-sm self-start text-sm leading-relaxed text-muted lg:text-right">
              La formación continua es parte fundamental de mi desarrollo como profesional digital.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {courses.map((course) => (
              <article
                key={course.name}
                className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-mist text-ocean">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="8" r="5" />
                      <path d="M8.5 13 7 22l5-3 5 3-1.5-9" />
                    </svg>
                  </span>
                  <span className="rounded-full bg-ice px-3 py-1 text-xs font-semibold text-muted ring-1 ring-line">
                    {course.year}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl leading-snug font-semibold text-navy">
                  {course.name}
                </h3>
                <p className="mt-3 text-sm font-semibold text-ocean">{course.institution}</p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{course.note}</p>
                <div className="mt-6 border-t border-line pt-4">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-muted uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Certificado
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="scroll-mt-24 bg-[#0b1f36] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Contacto"
                title="Hablemos"
                description="Si tienes un proyecto en mente, una vacante o simplemente quieres saludar, estaré encantado de leerte."
                light
              />

              <div className="mt-10 space-y-5">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:bg-white/[0.08]"
                >
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-300 ring-1 ring-white/10">
                    <MailIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">Email</p>
                    <p className="mt-1 text-base font-medium text-white group-hover:text-sky-200">{profile.email}</p>
                  </div>
                </a>

                <a
                  href={`tel:${profile.phone.replace(/\s/g, '')}`}
                  className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:bg-white/[0.08]"
                >
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-300 ring-1 ring-white/10">
                    <PhoneIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">Teléfono</p>
                    <p className="mt-1 text-base font-medium text-white group-hover:text-sky-200">{profile.phone}</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-300 ring-1 ring-white/10">
                    <LocationIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">Ubicación</p>
                    <p className="mt-1 text-base font-medium text-white">{profile.location}</p>
                  </div>
                </div>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:bg-white/[0.08]"
                >
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-300 ring-1 ring-white/10">
                    <LinkedInIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">LinkedIn</p>
                    <p className="mt-1 text-base font-medium text-white group-hover:text-sky-200">{profile.linkedinLabel}</p>
                  </div>
                </a>
              </div>

              {/* Download CV card */}
              <div className="mt-8 rounded-2xl border border-sky-300/20 bg-gradient-to-br from-ocean/20 to-transparent p-6 sm:p-7">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-ocean text-white shadow-lg shadow-blue-950/30">
                      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                        <path d="M14 2v6h6" />
                        <path d="M12 18v-6" />
                        <path d="m9 15 3 3 3-3" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-display text-xl font-semibold text-white">¿Prefieres mi CV en PDF?</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-300">
                        Descarga una copia completa con toda mi información profesional.
                      </p>
                    </div>
                  </div>
                  <a
                    href={profile.cvPath}
                    download={profile.cvFileName}
                    className="inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-navy shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-50"
                  >
                    <DownloadIcon className="h-4 w-4 text-ocean" />
                    Descargar CV en PDF
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white p-7 shadow-2xl shadow-blue-950/20 sm:p-8">
              <p className="text-sm font-semibold tracking-[0.18em] text-ocean uppercase">Envíame un mensaje</p>
              <h3 className="mt-3 font-display text-3xl font-semibold text-navy">¿Trabajamos juntos?</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Completa el formulario y te responderé lo antes posible. También puedes escribirme directamente por correo.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-navy">
                    Nombre
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Tu nombre"
                    className="w-full rounded-xl border border-line bg-ice px-4 py-3.5 text-sm text-navy outline-none transition-all placeholder:text-slate-400 focus:border-ocean-light focus:bg-white focus:ring-4 focus:ring-mist"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-navy">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="tu@email.com"
                    className="w-full rounded-xl border border-line bg-ice px-4 py-3.5 text-sm text-navy outline-none transition-all placeholder:text-slate-400 focus:border-ocean-light focus:bg-white focus:ring-4 focus:ring-mist"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-navy">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="Cuéntame sobre tu proyecto o la oportunidad..."
                    className="w-full resize-none rounded-xl border border-line bg-ice px-4 py-3.5 text-sm text-navy outline-none transition-all placeholder:text-slate-400 focus:border-ocean-light focus:bg-white focus:ring-4 focus:ring-mist"
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-ocean px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-900/10 transition-all duration-200 hover:bg-navy"
                >
                  Enviar mensaje
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                {formSent && (
                  <p className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    Se ha abierto tu cliente de correo para enviar el mensaje. ¡Gracias por contactarme!
                  </p>
                )}

                <p className="text-xs leading-relaxed text-muted">
                  Al enviar, se abrirá tu aplicación de correo con el mensaje preparado para {profile.email}.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#08182a] py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 font-display text-lg font-bold text-white ring-1 ring-white/10">
              {profile.initials}
            </span>
            <div>
              <p className="font-display text-lg font-semibold text-white">{profile.fullName}</p>
              <p className="text-sm text-slate-400">{profile.role}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-sm text-slate-400 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-slate-300 ring-1 ring-white/10 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Email"
            >
              <MailIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-slate-300 ring-1 ring-white/10 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="LinkedIn"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-3 border-t border-white/10 px-5 pt-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} {profile.fullName}. Todos los derechos reservados.
          </p>
          <p className="text-sm text-slate-500">
            Diseñado con cuidado en tonos azules.
          </p>
        </div>
      </footer>
    </div>
  );
}