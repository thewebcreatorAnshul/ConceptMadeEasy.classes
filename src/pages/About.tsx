import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Compass,
  GraduationCap,
  Landmark,
  Lightbulb,
  ShieldCheck,
  UserRound,
  Users,
} from 'lucide-react';
import CredentialVerification from '../components/credentials/CredentialVerification';
import PageMeta from '../components/PageMeta';
import { CME_CONTACT } from '../data/credentials';

type Person = { name: string; role: string };

type Leader = {
  name: string;
  role: string;
  icon: React.ElementType;
  description?: string;
  education?: string[];
};

const LEADERSHIP: Leader[] = [
  {
    name: 'Pranjal Agrawal',
    role: 'Founder',
    icon: Landmark,
    description:
      'Pranjal Agrawal is the Founder of Concept Made Easy Classes (CME) and is currently pursuing a B.Tech in Computer Science and Engineering (CSE), 2nd year, at Chouksey Engineering College. He leads CME’s vision, strategic direction, and organisational development, focusing on building an accessible, student-centric environment that supports conceptual clarity and practical learning.',
  },
  {
    name: 'Chinmay Tiwari',
    role: 'Co-Founder',
    icon: Users,
    education: ['Second-year B.A.', 'University of Lucknow.'],
  },
  {
    name: 'Rounka Bhandari',
    role: 'CEO',
    icon: BriefcaseBusiness,
    education: ['B.Tech, second year.', 'Specialization course in Robotics.'],
  },
];

const TEAM_GROUPS: { title: string; subtitle: string; icon: React.ElementType; people: Person[] }[] = [
  {
    title: 'Core Team',
    subtitle: 'Programme coordination & support',
    icon: Users,
    people: [
      { name: 'Anjani Patel', role: 'Core Team Member' },
    ],
  },
];

const VALUES = [
  {
    icon: Lightbulb,
    title: 'Clarity over shortcuts',
    text: 'We focus on explaining the “why” behind formulas and concepts so students retain what they learn beyond a single exam.',
  },
  {
    icon: Compass,
    title: 'Structured, honest guidance',
    text: 'We share transparent tuition fees, clear policies, and realistic expectations rather than exaggerated guarantees.',
  },
  {
    icon: ShieldCheck,
    title: 'Accountability & trust',
    text: 'Student privacy, fair scholarship evaluation, and documentation-backed compliance details guide how we operate.',
  },
];

export default function About() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#credentials') {
      const target = document.getElementById('credentials');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [hash]);

  return (
    <div className="bg-[#F8F5ED] text-[#061F48] dark:bg-[#06142B] dark:text-white">
      <PageMeta
        title="About Concept Made Easy Classes"
        description="Learn about Concept Made Easy Classes (CME), our teaching approach, leadership, team, and current MSME, ISO, and CDP compliance status."
      />

      {/* HEADER */}
      <section className="border-b border-[#061F48]/8 bg-white dark:border-white/10 dark:bg-[#081A38]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A6B0C] dark:text-[#ECC76A]">
                About CME
              </p>
              <h1 className="mt-3 font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-[-0.03em] text-[#061F48] dark:text-white sm:text-5xl">
                Built around clear explanations, steady practice, and honest education.
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#526075] dark:text-slate-300 sm:text-base">
                Concept Made Easy Classes (CME) is an online-first education initiative supporting students across Classes 6–12, board preparation, and competitive exams. We combine capped small-group classes with structured notes, regular tests, and approachable mentorship.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link
                to="/programs"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#061F48] px-5 text-xs font-bold text-white transition-colors hover:bg-[#0D326D] dark:bg-[#D09515] dark:text-[#061F48]"
              >
                View Programs <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={CME_CONTACT.internshipPortalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#061F48]/15 bg-[#F8F5ED] px-5 text-xs font-bold text-[#061F48] transition-colors hover:border-[#D09515] dark:border-white/15 dark:bg-white/5 dark:text-white"
              >
                Internship Portal <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        {/* VALUES */}
        <section>
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A6B0C] dark:text-[#ECC76A]">
              How We Think
            </p>
            <h2 className="mt-2 font-['Space_Grotesk'] text-2xl font-bold tracking-[-0.025em] sm:text-3xl">
              Principles that shape our classes
            </h2>
          </div>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <article
                  key={val.title}
                  className="rounded-2xl border border-[#061F48]/10 bg-white p-6 dark:border-white/10 dark:bg-[#0B2042]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7EED3] text-[#8F650D] dark:bg-[#D09515]/15 dark:text-[#ECC76A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-['Space_Grotesk'] text-lg font-bold">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526075] dark:text-slate-300">
                    {val.text}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* LEADERSHIP */}
        <section>
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A6B0C] dark:text-[#ECC76A]">
              Leadership
            </p>
            <h2 className="mt-2 font-['Space_Grotesk'] text-2xl font-bold tracking-[-0.025em] sm:text-3xl">
              Founder, Co-Founder &amp; CEO
            </h2>
          </div>
          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {LEADERSHIP.map((leader) => {
              const Icon = leader.icon;
              return (
                <article
                  key={`${leader.role}-${leader.name}`}
                  className="rounded-2xl border border-[#061F48]/10 bg-white p-6 dark:border-white/10 dark:bg-[#0B2042] sm:p-8"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#061F48] text-[#ECC76A] dark:bg-[#D09515]/15">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A6B0C] dark:text-[#ECC76A]">
                        {leader.role}
                      </p>
                      <h3 className="font-['Space_Grotesk'] text-xl font-bold">{leader.name}</h3>
                    </div>
                  </div>
                  {leader.description && (
                    <p className="mt-5 text-sm leading-relaxed text-[#526075] dark:text-slate-300">
                      {leader.description}
                    </p>
                  )}
                  {leader.education && leader.education.length > 0 && (
                    <div className="mt-5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A6B0C] dark:text-[#ECC76A]">
                        Education
                      </p>
                      <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#526075] dark:text-slate-300">
                        {leader.education.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6B0C] dark:text-[#ECC76A]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* TEAM DIRECTORY */}
        <section>
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A6B0C] dark:text-[#ECC76A]">
              Team Directory
            </p>
            <h2 className="mt-2 font-['Space_Grotesk'] text-2xl font-bold tracking-[-0.025em] sm:text-3xl">
              The people supporting students every week
            </h2>
          </div>

          <div className="mt-7 grid gap-5 max-w-xl">
            {TEAM_GROUPS.map((group) => {
              const Icon = group.icon;
              return (
                <article
                  key={group.title}
                  className="rounded-2xl border border-[#061F48]/10 bg-white p-6 dark:border-white/10 dark:bg-[#0B2042]"
                >
                  <div className="flex items-center gap-3 border-b border-[#061F48]/10 pb-4 dark:border-white/10">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7EED3] text-[#8F650D] dark:bg-[#D09515]/15 dark:text-[#ECC76A]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-['Space_Grotesk'] text-base font-bold">{group.title}</h3>
                      <p className="text-xs text-[#64748B] dark:text-slate-400">{group.subtitle}</p>
                    </div>
                  </div>
                  <ul className="mt-2 divide-y divide-[#061F48]/8 dark:divide-white/8">
                    {group.people.map((person) => (
                      <li key={person.name} className="flex items-center gap-3 py-3">
                        <span
                          aria-hidden="true"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F8F5ED] text-[#64748B] dark:bg-white/5 dark:text-slate-300"
                        >
                          <UserRound className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold leading-snug text-[#061F48] dark:text-white">
                            {person.name}
                          </span>
                          <span className="block text-xs text-[#64748B] dark:text-slate-400">
                            {person.role}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* CREDENTIALS & COMPLIANCE */}
        <div id="credentials" className="scroll-mt-24">
          <CredentialVerification />
        </div>

        {/* INTERNSHIP & TRAINING PORTAL CTA */}
        <section className="flex flex-col gap-5 rounded-2xl border border-[#061F48]/10 bg-[#061F48] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#ECC76A]">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-['Space_Grotesk'] text-xl font-bold">Internship &amp; Training Portal</h2>
              <p className="mt-1 max-w-xl text-sm text-white/75">
                Explore CME’s dedicated portal for internship and training initiatives.
              </p>
            </div>
          </div>
          <a
            href={CME_CONTACT.internshipPortalUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#D09515] px-5 text-xs font-bold text-[#061F48] transition-colors hover:bg-white"
          >
            Open Portal <ArrowUpRight className="h-4 w-4" />
          </a>
        </section>
      </div>
    </div>
  );
}
