import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle2, Clock, FileText, MessageSquare } from 'lucide-react';
import CredentialsSection from '../components/CredentialsSection';
import PageMeta from '../components/PageMeta';

const TEST_SERIES_DATA = [
  {
    id: 'ts1',
    title: 'CBSE Board Exam Class 10 Test Series',
    price: '₹1,999',
    duration: 'Full syllabus access',
    syllabus:
      'Complete Class 10 Science (Physics, Chemistry, Biology), Mathematics, and English grammar/literature aligned to CBSE guidelines.',
    features: [
      '15 full-length mock papers prepared by CME faculty',
      'Line-by-line mentor feedback identifying step-wise mistakes',
      'Model answer sheets illustrating clear exam presentation',
      'Practice for subjective answers and time allocation',
      'Post-test group review sessions',
    ],
    note: 'Built to help Class 10 students practise on board-style papers before final exams.',
    accent: 'navy' as const,
    tag: 'Class 10 Boards',
  },
  {
    id: 'ts2',
    title: 'State Board Exam Class 12 Test Series',
    price: '₹1,999',
    duration: 'Full syllabus access',
    syllabus:
      'Class 12 core streams: Physics, Chemistry, Mathematics (PCM), or Biology (PCB) mapped to updated NCERT and State Board formats.',
    features: [
      '12 comprehensive mock exams per core stream',
      'Aligned to latest board evaluation and marking schemes',
      'Individual scorecard highlighting speed and accuracy gaps',
      'Previous 10 years’ solved board question banks',
      'Dedicated discussion sessions on marking guidelines',
    ],
    note: 'Covers derivations, numerical setups, and long-form descriptive answers.',
    accent: 'gold' as const,
    tag: 'Class 12 Boards',
  },
  {
    id: 'ts3',
    title: 'JEE Test Series',
    price: '₹3,599',
    duration: 'Adaptive prep schedule',
    syllabus:
      'Physics, Chemistry, and Mathematics (PCM) question sets aligned to JEE Main and Advanced syllabus limits.',
    features: [
      'Chapter-wise drills plus full-syllabus mock tests',
      'Online Computer-Based Test (CBT) interface simulation',
      'Performance dashboard tracking speed, accuracy, and negative marks',
      'Detailed solutions for multi-concept questions',
      'Strategy sessions on managing high-weightage sections',
    ],
    note: 'Helps aspirants build stamina and accuracy under timed CBT conditions.',
    accent: 'navy' as const,
    tag: 'JEE Entrance',
  },
  {
    id: 'ts4',
    title: 'NEET Test Series',
    price: '₹3,999',
    duration: 'Adaptive prep schedule',
    syllabus:
      'NCERT-aligned Physics, Chemistry, Botany, and Zoology structured question banks.',
    features: [
      '15 full-length 200-question mock papers matching NEET format',
      'Botany and zoology diagram and taxonomy drills',
      'Instant scoring with granular accuracy statistics',
      'Error logs flagging negative-marking patterns',
      'Post-test query resolution with subject mentors',
    ],
    note: 'Supports steady recall across biological diagrams, reactions, and numericals.',
    accent: 'gold' as const,
    tag: 'NEET Entrance',
  },
];

export default function TestSeries() {
  const navigate = useNavigate();

  const handleEnroll = (seriesTitle: string) => {
    navigate(`/contact?course=${encodeURIComponent(seriesTitle)}`);
  };

  return (
    <div className="bg-[#F8F5ED] text-[#061F48] dark:bg-[#06142B] dark:text-white">
      <PageMeta
        title="Board & Entrance Test Series"
        description="Evaluated mock test series for CBSE Class 10, State Board Class 12, JEE, and NEET with written subjective feedback and post-test discussions."
      />

      {/* HEADER */}
      <section className="border-b border-[#061F48]/8 bg-[#061F48] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 sm:py-18 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#ECC76A]">
              Evaluated Practice Series
            </p>
            <h1 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-[-0.03em] sm:text-5xl">
              Board &amp; Entrance Test Series
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
              Good test practice goes beyond automated answer keys. CME pairs board-style papers and CBT simulations with written step-wise feedback and post-test discussions so students know exactly where to improve.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <button
              type="button"
              onClick={() => handleEnroll('All Series Package')}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#D09515] px-6 text-sm font-bold text-[#061F48] transition-colors hover:bg-white cursor-pointer"
            >
              Request Demo Test
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* TEST SERIES CARDS */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {TEST_SERIES_DATA.map((ts) => (
            <article
              key={ts.id}
              className="flex h-full flex-col rounded-2xl border border-[#061F48]/10 bg-white p-6 transition-all hover:border-[#D09515]/45 hover:shadow-md dark:border-white/10 dark:bg-[#0B2042] sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#061F48]/8 pb-4 dark:border-white/10">
                <span
                  className={`rounded-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                    ts.accent === 'navy'
                      ? 'bg-[#061F48] text-white dark:bg-white/15'
                      : 'bg-[#F7EED3] text-[#8F650D] dark:bg-[#D09515]/20 dark:text-[#ECC76A]'
                  }`}
                >
                  {ts.tag}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-slate-400">
                  <Clock className="h-3.5 w-3.5" />
                  {ts.duration}
                </span>
              </div>

              <h2 className="mt-5 font-['Space_Grotesk'] text-2xl font-bold tracking-tight">
                {ts.title}
              </h2>

              <p className="mt-3 rounded-xl border border-[#061F48]/8 bg-[#FAF8F2] p-4 text-xs leading-relaxed text-[#475569] dark:border-white/10 dark:bg-[#071834] dark:text-slate-300">
                <strong className="text-[#061F48] dark:text-white">Syllabus scope:</strong> {ts.syllabus}
              </p>

              <div className="mt-5">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#64748B] dark:text-slate-400">
                  What is included
                </h3>
                <ul className="mt-3 space-y-2.5 text-xs text-[#334155] dark:text-slate-200">
                  {ts.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6B0C] dark:text-[#ECC76A]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 text-xs italic text-[#64748B] dark:text-slate-400">{ts.note}</p>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[#061F48]/8 pt-5 dark:border-white/10">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                    Full access fee
                  </span>
                  <span className="font-['Space_Grotesk'] text-3xl font-bold tabular-nums text-[#061F48] dark:text-white">
                    {ts.price}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleEnroll(ts.title)}
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#061F48] px-5 text-xs font-bold text-white transition-colors hover:bg-[#0D326D] dark:bg-[#D09515] dark:text-[#061F48] dark:hover:bg-[#E4AD2E] cursor-pointer"
                >
                  <span>Enrol in Series</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* EVALUATION DIFFERENCE */}
        <section className="rounded-3xl border border-[#061F48]/10 bg-white p-6 dark:border-white/10 dark:bg-[#0B2042] sm:p-8 lg:p-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A6B0C] dark:text-[#ECC76A]">
              <Award className="h-4 w-4" />
              How We Evaluate Papers
            </div>
            <h2 className="mt-2 font-['Space_Grotesk'] text-2xl font-bold tracking-tight sm:text-3xl">
              Feedback students can act on before exam day
            </h2>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-[#061F48]/8 bg-[#FAF8F2] p-6 dark:border-white/10 dark:bg-[#071834]">
              <h3 className="flex items-center gap-2 font-['Space_Grotesk'] text-base font-bold">
                <FileText className="h-4.5 w-4.5 text-[#9A6B0C] dark:text-[#ECC76A]" />
                Subjective Answer Evaluation
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#526075] dark:text-slate-300">
                Submit photos of written derivations, numerical solutions, or biology diagrams. Mentors review them line by line to note where step marks are gained or lost.
              </p>
            </div>
            <div className="rounded-2xl border border-[#061F48]/8 bg-[#FAF8F2] p-6 dark:border-white/10 dark:bg-[#071834]">
              <h3 className="flex items-center gap-2 font-['Space_Grotesk'] text-base font-bold">
                <MessageSquare className="h-4.5 w-4.5 text-[#9A6B0C] dark:text-[#ECC76A]" />
                Live Post-Test Reviews
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#526075] dark:text-slate-300">
                Instead of leaving students with only a printed key, faculty walk through tricky questions in live group reviews to explain the underlying reasoning.
              </p>
            </div>
          </div>
        </section>

        <CredentialsSection variant="compact" />
      </div>
    </div>
  );
}
