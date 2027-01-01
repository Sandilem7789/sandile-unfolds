import { Link } from "react-router-dom";
import {
  ArrowRight,
  Briefcase,
  Code2,
  Github,
  GraduationCap,
  Languages as LanguagesIcon,
  Linkedin,
  Mail,
  Sprout,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type ExperienceEntry = {
  company: string;
  role?: string | null;
  context?: string;
  dates: string;
  points?: string[];
};

type EducationEntry = {
  title: string;
  institution?: string;
  year?: string;
  detail?: string;
};

type LanguageEntry = {
  name: string;
  level: string;
};

type ContactLink = {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
  external: boolean;
  ariaLabel: string;
};

const experience: ExperienceEntry[] = [
  {
    company: "Alinta",
    role: null, // TODO(Sandile): add Alinta role title
    dates: "February 2026 to September 2026",
  },
  {
    company: "Wild Impact",
    role: null, // TODO(Sandile): add Wild Impact 2026 role title
    dates: "May 2026 to September 2026",
  },
  {
    company: "Wild Impact",
    role: "Facilitator",
    context: "Hustle Economy programme, rural Maputaland",
    dates: "2022 to 2024",
    points: [
      "Ran 10 week capacity building workshops in financial literacy and business skills for groups of about 30 micro-entrepreneurs.",
      "Tracked their progress and access to funding.",
    ],
  },
  {
    company: "Khonology",
    role: "KYC Analyst Trainee",
    dates: "2017",
    points: ["AML, CDD and FATCA."],
  },
  {
    company: "KZN Department of Education",
    role: "Examination Assistant",
    dates: "2014 to 2015",
  },
];

const education: EducationEntry[] = [
  {
    title: "BSc in Computer Science and Physics",
    institution: "University of Zululand",
  },
  {
    title: "FNB App Academy bootcamp",
    year: "2025",
    detail: "Frontend, backend, UX and business.",
  },
  {
    title: "HKUST Full Stack Web Development specialization",
    year: "2021",
    detail: "React, Node.js, Express and MongoDB.",
  },
];

const techStack: string[] = [
  "Java 21",
  "Spring Boot 3",
  "Angular 18",
  "React",
  "TypeScript",
  "Tailwind",
  "Django",
  "Django REST Framework",
  "PostgreSQL",
  "Docker",
  "GitHub Actions CI/CD",
  "VPS deployment behind Traefik",
  "PayFast integration",
];

const languages: LanguageEntry[] = [
  { name: "English", level: "professional" },
  { name: "isiZulu", level: "native" },
];

const contactLinks: ContactLink[] = [
  {
    label: "Email",
    value: "sandilem7789@gmail.com",
    href: "mailto:sandilem7789@gmail.com",
    icon: Mail,
    external: false,
    ariaLabel: "Email sandilem7789@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "View my profile",
    href: "https://www.linkedin.com/in/sandile-mathenjwa-869140144/",
    icon: Linkedin,
    external: true,
    ariaLabel: "LinkedIn, view my profile (opens in a new tab)",
  },
  {
    label: "GitHub",
    value: "Sandilem7789",
    href: "https://github.com/Sandilem7789",
    icon: Github,
    external: true,
    ariaLabel: "GitHub, Sandilem7789 (opens in a new tab)",
  },
];

// Written out in full so Tailwind keeps these classes. Only stagger-1 to stagger-5 are used.
const staggerClasses = ["stagger-1", "stagger-2", "stagger-3", "stagger-4", "stagger-5"];
const stagger = (index: number) => staggerClasses[Math.min(index, staggerClasses.length - 1)];

const cardClass =
  "bg-card/80 backdrop-blur-md rounded-xl p-6 sm:p-8 shadow-soft hover:shadow-strong transition-all duration-300 border border-border hover:border-primary/30";

const CardHeading = ({ icon: Icon, title }: { icon: LucideIcon; title: string }) => (
  <div className="flex items-center gap-3 mb-6">
    <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-full shrink-0">
      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" aria-hidden="true" />
    </div>
    <h3 className="text-xl sm:text-2xl font-bold text-card-foreground">{title}</h3>
  </div>
);

const About = () => {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading and intro */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            About Me
          </h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-base sm:text-lg text-foreground mb-6 leading-relaxed">
              I'm a full stack developer based in Mkhuze, KwaZulu-Natal, South Africa.
            </p>
            <div className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-3 bg-card/80 backdrop-blur-md rounded-xl sm:rounded-full px-5 py-3 shadow-soft border border-border text-sm sm:text-base">
              <span className="inline-flex items-center gap-2 font-semibold text-card-foreground">
                <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                I'm available now for fully remote roles and contract work.
              </span>
              <span className="text-muted-foreground">My recent contracts ended in September 2026.</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-start">
          {/* Experience */}
          <div className={`${cardClass} animate-fade-in-up ${stagger(0)}`}>
            <CardHeading icon={Briefcase} title="Experience" />
            <ol className="space-y-6">
              {experience.map((entry, index) => {
                const hasRole = Boolean(entry.role);
                const hasPoints = Boolean(entry.points && entry.points.length > 0);
                return (
                  <li
                    key={`${entry.company}-${entry.dates}`}
                    className={index > 0 ? "pt-6 border-t border-border" : undefined}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                      <h4 className="text-base sm:text-lg font-semibold text-card-foreground">
                        {hasRole ? entry.role : entry.company}
                      </h4>
                      <p className="text-sm text-muted-foreground sm:whitespace-nowrap">{entry.dates}</p>
                    </div>
                    {(hasRole || entry.context) && (
                      <p className="text-sm sm:text-base text-muted-foreground mt-1">
                        {hasRole ? entry.company : null}
                        {hasRole && entry.context ? ", " : null}
                        {entry.context}
                      </p>
                    )}
                    {hasPoints && (
                      <ul className="mt-3 list-disc pl-5 space-y-1 text-sm sm:text-base text-muted-foreground">
                        {entry.points?.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:gap-8">
            {/* Education */}
            <div className={`${cardClass} animate-fade-in-up ${stagger(1)}`}>
              <CardHeading icon={GraduationCap} title="Education" />
              <ul className="space-y-5">
                {education.map((item) => (
                  <li key={item.title}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                      <h4 className="text-base sm:text-lg font-semibold text-card-foreground">{item.title}</h4>
                      {item.year && <p className="text-sm text-muted-foreground">{item.year}</p>}
                    </div>
                    {item.institution && (
                      <p className="text-sm sm:text-base text-muted-foreground mt-1">{item.institution}</p>
                    )}
                    {item.detail && (
                      <p className="text-sm sm:text-base text-muted-foreground mt-1">{item.detail}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech stack */}
            <div className={`${cardClass} animate-fade-in-up ${stagger(2)}`}>
              <CardHeading icon={Code2} title="Tech stack" />
              <ul className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <li
                    key={tech}
                    className="max-w-full break-words px-3 py-1 rounded-full text-sm text-foreground bg-primary/10 border border-primary/20"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {/* Current project: thenga */}
            <div className={`${cardClass} animate-fade-in-up ${stagger(3)}`}>
              <CardHeading icon={Sprout} title="Current project: thenga" />
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
                I'm building thenga (Hustle Economy), a marketplace and business platform for rural
                hustlers. It's in active development and grew directly out of my facilitator work on the
                Hustle Economy programme.
              </p>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 min-h-[44px] py-2 text-sm sm:text-base font-semibold text-primary hover:underline"
              >
                See it on my projects page
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Languages */}
            <div className={`${cardClass} animate-fade-in-up ${stagger(4)}`}>
              <CardHeading icon={LanguagesIcon} title="Languages" />
              <ul className="space-y-2">
                {languages.map((language) => (
                  <li key={language.name} className="text-sm sm:text-base text-card-foreground">
                    <span className="font-semibold">{language.name}</span>{" "}
                    <span className="text-muted-foreground">({language.level})</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Get in touch */}
        <div className={`${cardClass} mt-6 sm:mt-8 animate-fade-in-up ${stagger(4)}`}>
          <CardHeading icon={Mail} title="Get in touch" />
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {contactLinks.map((link) => {
              const Icon = link.icon;
              return (
                <li key={link.label} className="min-w-0">
                  <a
                    href={link.href}
                    aria-label={link.ariaLabel}
                    {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center gap-3 rounded-lg p-3 border border-border hover:border-primary/30 hover:bg-primary/5 transition-colors"
                  >
                    <Icon className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-card-foreground">{link.label}</span>
                      <span className="block text-sm text-muted-foreground break-all">{link.value}</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
