import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  Mail,
  MessageSquare,
  Phone,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import { ConceptLogo } from '../components/Logos';
import CredentialsSection from '../components/CredentialsSection';
import PageMeta from '../components/PageMeta';
import { CME_CONTACT } from '../data/credentials';

const OFFERINGS = [
  {
    eyebrow: 'School Foundation',
    title: 'Classes 6 to 10',
    priceNote: 'From ₹1,499 / subject / month',
    description:
      'Subject-wise live classes that focus on understanding core concepts in Mathematics, Science, and school subjects—so homework and exams feel manageable.',
    points: ['Capped 10-student micro-batches', 'Chapter concept maps & formula notes', 'Regular topic tests'],
    href: '/programs',
    icon: BookOpen,
    featured: false,
  },
  {
    eyebrow: 'Senior Secondary',
    title: 'Classes 11 & 12',
    priceNote: 'From ₹3,499 / subject / month',
    description:
      'Structured support for Physics, Chemistry, Mathematics, and Biology with step-by-step NCERT derivations, board-pattern practice, and parent updates.',
    points: ['CBSE & State Board alignment', 'Subjective answer review', 'Planned revision cycles'],
    href: '/programs',
    icon: GraduationCap,
    featured: true,
  },
  {
    eyebrow: 'Entrance & Mock Prep',
    title: 'JEE, NEET & Test Series',
    priceNote: 'Test series from ₹1,999',
    description:
      'Focused preparation and evaluated mock tests for board and entrance exams, including written feedback for subjective papers and CBT-style drills.',
    points: ['Board & entrance test series', 'Error-log & weak-area tracking', 'Post-test discussion sessions'],
    href: '/test-series',
    icon: Target,
    featured: false,
  },
];

const WHY_CME = [
  {
    icon: Lightbulb,
    title: 'Concept before memorisation',
    description:
      'Every topic starts with the underlying logic so students can handle unfamiliar exam questions instead of relying only on rote steps.',
  },
  {
    icon: Users,
    title: 'Small 10-student batches',
    description:
      'Live school and competitive batches are capped at 10 students so mentors can actually check comprehension and answer questions in class.',
  },
  {
    icon: ClipboardCheck,
    title: 'Evaluated practice, not just quizzes',
    description:
      'Students receive step-wise feedback on subjective answers, derivations, and diagrams alongside structured revision plans.',
  },
  {
    icon: HeartHandshake,
    title: 'Honest, accessible support',
    description:
      'Clear published fees, scholarship concessions up to 50% subject to verification, and direct coordinator access for parents.',
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Share your learning goals',
    description: 'Submit a quick enquiry or reach out on WhatsApp with the student’s class, board, and subjects.',
  },
  {
    number: '02',
    title: 'Counselling & batch fit',
    description: 'A coordinator helps choose the right subject track, timing slot, and checks scholarship eligibility if applicable.',
  },
  {
    number: '03',
    title: 'Start live concept classes',
    description: 'Join capped online batches with structured notes, regular homework review, and guided doubt support.',
  },
  {
    number: '04',
    title: 'Test, review & improve',
    description: 'Periodic assessments and feedback highlight which chapters are solid and where more practice is needed.',
  },
];

const FAQS = [
  {
    q: 'Are classes conducted online or in person?',
    a: 'CME operates online-first, delivering live interactive classes directly to students from their desks across India—removing daily commute time while keeping batches small.',
  },
  {
    q: 'How large are the live batches?',
    a: 'Core live tuition batches are capped at 10 students so teachers can address individual questions and keep sessions interactive.',
  },
  {
    q: 'How do scholarship fee concessions work?',
    a: 'You can use the online Scholarship Estimator for a provisional estimate (capped at 50%). Final concessions are confirmed only after reviewing academic records during counselling.',
  },
  {
    q: 'Can I enrol in just one subject or a standalone test series?',
    a: 'Yes. Classes 6–12 tuition is offered subject-wise, and Board, JEE, and NEET test series can be taken independently.',
  },
  {
    q: 'How are fees paid?',
    a: 'Fees are paid directly using the official CME UPI QR shown inside the payment flow. Keep your UPI transaction reference (UTR) for verification and receipt generation.',
  },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[#F8F5ED] text-[#061F48] dark:bg-[#06142B] dark:text-white">
      <PageMeta
        title="Concept Made Easy Classes | Understand. Learn. Succeed."
        description="Concept Made Easy Classes (CME) offers concept-led online tuition, capped 10-student batches, and evaluated test series for Classes 6–12, Boards, JEE, and NEET."
      />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#061F48]/8 dark:border-white/8">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-24 lg:pt-20">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#D09515]/30 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8F650D] dark:border-[#D09515]/35 dark:bg-[#0B2042] dark:text-[#ECC76A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D09515]" />
              Online Concept-Based Education
            </p>

            <h1 className="mt-6 font-['Space_Grotesk'] text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[#061F48] dark:text-white sm:text-5xl lg:text-[3.5rem]">
              Clear concepts build lasting academic confidence.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475569] dark:text-slate-300 sm:text-lg">
              Concept Made Easy Classes helps students in Classes 6–12 understand subjects from the ground up—through small live batches, purposeful practice, and evaluated test series for Boards, JEE, and NEET.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/programs"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#061F48] px-6 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0D326D] dark:bg-[#D09515] dark:text-[#061F48] dark:hover:bg-[#E4AD2E]"
              >
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#061F48]/15 bg-white px-6 text-sm font-bold text-[#061F48] transition-colors hover:border-[#D09515] hover:bg-[#FAF8F2] dark:border-white/15 dark:bg-[#0B2042] dark:text-white dark:hover:bg-white/10"
              >
                <span>Book Free Counselling</span>
              </Link>
            </div>

            <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-[#061F48]/10 pt-6 dark:border-white/10">
              <div>
                <dt className="text-[11px] font-semibold text-[#64748B] dark:text-slate-400">Batch Size</dt>
                <dd className="mt-0.5 font-['Space_Grotesk'] text-lg font-bold text-[#061F48] dark:text-white">Max 10</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold text-[#64748B] dark:text-slate-400">Grades Covered</dt>
                <dd className="mt-0.5 font-['Space_Grotesk'] text-lg font-bold text-[#061F48] dark:text-white">Classes 6–12</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold text-[#64748B] dark:text-slate-400">Scholarship Cap</dt>
                <dd className="mt-0.5 font-['Space_Grotesk'] text-lg font-bold text-[#061F48] dark:text-white">Up to 50%</dd>
              </div>
            </dl>
          </div>

          {/* Right Brand Card */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md rounded-3xl border border-[#061F48]/10 bg-white p-6 shadow-[0_20px_50px_rgba(6,31,72,0.08)] dark:border-white/10 dark:bg-[#0B2042] sm:p-7">
              <div className="flex items-center justify-between border-b border-[#061F48]/10 pb-4 dark:border-white/10">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A6B0C] dark:text-[#ECC76A]">
                    Our Guiding Motto
                  </p>
                  <p className="mt-0.5 font-['Space_Grotesk'] text-base font-bold text-[#061F48] dark:text-white">
                    Understand. Learn. Succeed.
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7EED3] text-[#8F650D] dark:bg-[#D09515]/15 dark:text-[#ECC76A]">
                  <Sparkles className="h-5 w-5" />
                </div>
              </div>

              <div className="flex items-center justify-center py-4">
                <ConceptLogo className="h-auto max-h-[250px] w-full max-w-[260px] dark:hidden" />
                <ConceptLogo inverted className="hidden h-auto max-h-[250px] w-full max-w-[260px] dark:block" />
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { n: '01', label: 'Understand', sub: 'Core reasoning' },
                  { n: '02', label: 'Practise', sub: 'Guided drills' },
                  { n: '03', label: 'Review', sub: 'Clear feedback' },
                ].map((step) => (
                  <div
                    key={step.n}
                    className="rounded-xl border border-[#061F48]/8 bg-[#F8F5ED] p-3 text-left dark:border-white/10 dark:bg-[#071834]"
                  >
                    <span className="font-mono text-[10px] font-bold text-[#9A6B0C] dark:text-[#ECC76A]">
                      {step.n}
                    </span>
                    <p className="mt-0.5 text-xs font-bold text-[#061F48] dark:text-white">{step.label}</p>
                    <p className="text-[10px] text-[#64748B] dark:text-slate-400">{step.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BRIEF INTRO & CREDENTIALS STRIP */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <CredentialsSection variant="compact" />
      </section>

      {/* KEY OFFERINGS */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 sm:pb-20 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A6B0C] dark:text-[#ECC76A]">
              What We Offer
            </p>
            <h2 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold tracking-[-0.025em] text-[#061F48] dark:text-white sm:text-4xl">
              Programs structured around each academic stage
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#526075] dark:text-slate-300 sm:text-base">
              Choose subject-wise tuition for steady school performance, or evaluated mock test series for Boards, JEE, and NEET.
            </p>
          </div>
          <Link
            to="/programs"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#061F48] hover:text-[#9A6B0C] dark:text-[#ECC76A]"
          >
            View all programs &amp; fees <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {OFFERINGS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className={`flex h-full flex-col rounded-2xl border p-6 transition-all sm:p-7 ${
                  item.featured
                    ? 'border-[#061F48] bg-[#061F48] text-white shadow-lg dark:border-[#D09515]/50 dark:bg-[#0D2752]'
                    : 'border-[#061F48]/10 bg-white text-[#061F48] hover:border-[#D09515]/45 hover:shadow-md dark:border-white/10 dark:bg-[#0B2042] dark:text-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                      item.featured
                        ? 'bg-white/10 text-[#ECC76A]'
                        : 'bg-[#F7EED3] text-[#8F650D] dark:bg-[#D09515]/15 dark:text-[#ECC76A]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-[0.14em] ${
                      item.featured ? 'text-[#ECC76A]' : 'text-[#64748B] dark:text-slate-400'
                    }`}
                  >
                    {item.eyebrow}
                  </span>
                </div>

                <h3 className="mt-6 font-['Space_Grotesk'] text-2xl font-bold tracking-tight">
                  {item.title}
                </h3>
                <p
                  className={`mt-1 text-xs font-semibold ${
                    item.featured ? 'text-[#ECC76A]' : 'text-[#9A6B0C] dark:text-[#ECC76A]'
                  }`}
                >
                  {item.priceNote}
                </p>
                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    item.featured ? 'text-white/80' : 'text-[#526075] dark:text-slate-300'
                  }`}
                >
                  {item.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t pt-5 text-xs font-medium border-current/10">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 ${
                          item.featured ? 'text-[#ECC76A]' : 'text-[#9A6B0C] dark:text-[#ECC76A]'
                        }`}
                      />
                      <span className={item.featured ? 'text-white/90' : 'text-[#334155] dark:text-slate-200'}>
                        {pt}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={item.href}
                  className={`mt-auto pt-6 inline-flex items-center gap-2 text-sm font-bold transition-all hover:gap-3 ${
                    item.featured ? 'text-[#ECC76A]' : 'text-[#061F48] dark:text-[#ECC76A]'
                  }`}
                >
                  Explore details <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* WHY CHOOSE CME */}
      <section className="border-y border-[#061F48]/8 bg-white py-16 dark:border-white/10 dark:bg-[#081A38] sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A6B0C] dark:text-[#ECC76A]">
              Why Choose CME
            </p>
            <h2 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-[-0.025em] text-[#061F48] dark:text-white sm:text-4xl">
              Practical teaching built for real students—not crowded webinars.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#526075] dark:text-slate-300 sm:text-base">
              Most students don’t struggle because they lack effort; they struggle when doubts go unanswered or topics move too fast. We keep class sizes small and explanations grounded so learning stays consistent.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-[#061F48] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#0D326D] dark:bg-[#D09515] dark:text-[#061F48]"
              >
                Meet our team <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/scholarship"
                className="inline-flex items-center gap-2 rounded-xl border border-[#061F48]/15 px-5 py-3 text-xs font-bold text-[#061F48] transition-colors hover:border-[#D09515] dark:border-white/15 dark:text-white"
              >
                Estimate scholarship
              </Link>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {WHY_CME.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#061F48]/10 bg-[#FAF8F2] p-5 dark:border-white/10 dark:bg-[#0B2042] sm:p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#9A6B0C] shadow-sm dark:bg-[#071834] dark:text-[#ECC76A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-['Space_Grotesk'] text-base font-bold text-[#061F48] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#526075] dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A6B0C] dark:text-[#ECC76A]">
            How It Works
          </p>
          <h2 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold tracking-[-0.025em] text-[#061F48] dark:text-white sm:text-4xl">
            A straightforward path to getting started
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-[#061F48]/10 bg-white p-6 dark:border-white/10 dark:bg-[#0B2042]"
            >
              <span className="font-mono text-xs font-bold tracking-widest text-[#9A6B0C] dark:text-[#ECC76A]">
                STEP {step.number}
              </span>
              <h3 className="mt-3 font-['Space_Grotesk'] text-lg font-bold text-[#061F48] dark:text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#526075] dark:text-slate-300">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* MSME, ISO & CDP CREDENTIALS */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <CredentialsSection />
      </section>

      {/* FAQ */}
      <section className="border-t border-[#061F48]/8 bg-white py-16 dark:border-white/10 dark:bg-[#081A38] sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A6B0C] dark:text-[#ECC76A]">
              FAQ
            </p>
            <h2 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold tracking-[-0.025em] text-[#061F48] dark:text-white">
              Common questions from parents &amp; students
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#526075] dark:text-slate-300">
              Still unsure about batch timings, subject selection, or fees? Speak with our coordinators directly.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#061F48] underline underline-offset-4 hover:text-[#9A6B0C] dark:text-[#ECC76A]"
            >
              Ask a question <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-xl border border-[#061F48]/10 bg-[#FAF8F2] dark:border-white/10 dark:bg-[#0B2042]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#061F48] dark:text-white cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#9A6B0C] transition-transform dark:text-[#ECC76A] ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#061F48]/8 px-5 py-4 text-sm leading-relaxed text-[#526075] dark:border-white/10 dark:text-slate-300">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLOSING CONVERSION BAND */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="rounded-3xl bg-[#061F48] px-6 py-10 text-white shadow-xl sm:px-10 sm:py-14 lg:px-14">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#ECC76A]">
                Admissions &amp; Enquiries
              </p>
              <h2 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
                Ready to discuss the right learning plan?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                Tell us your class, board, and preferred subjects. Our team will share available batch slots, fee details, and scholarship steps with no obligation.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/80">
                <a href={CME_CONTACT.primaryPhoneHref} className="inline-flex items-center gap-1.5 hover:text-[#ECC76A]">
                  <Phone className="h-3.5 w-3.5 text-[#ECC76A]" />
                  {CME_CONTACT.primaryPhoneDisplay}
                </a>
                <a href={`mailto:${CME_CONTACT.email}`} className="inline-flex items-center gap-1.5 hover:text-[#ECC76A]">
                  <Mail className="h-3.5 w-3.5 text-[#ECC76A]" />
                  {CME_CONTACT.email}
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <Link
                to="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#D09515] px-6 text-sm font-bold text-[#061F48] transition-colors hover:bg-white"
              >
                <MessageSquare className="h-4 w-4" />
                Submit Enquiry
              </Link>
              <Link
                to="/scholarship"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-white/25 px-6 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                Scholarship Check
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
