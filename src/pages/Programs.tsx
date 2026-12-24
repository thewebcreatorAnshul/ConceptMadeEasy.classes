import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Download, ShieldCheck, Users, Clock, Award } from 'lucide-react';
import UPIQRCodePayment from '../components/UPIQRCodePayment';
import CredentialsSection from '../components/CredentialsSection';
import PageMeta from '../components/PageMeta';
import { generatePaymentReceiptPDF } from '../lib/receiptGenerator';

interface ProgramItem {
  id: string;
  title: string;
  category: 'school' | 'competitive' | 'resources' | 'test-series';
  audience: string;
  subtitle: string;
  price: string;
  duration: string;
  features: string[];
  tag: string;
  accent: 'navy' | 'gold';
}

const PROGRAMS_DATA: ProgramItem[] = [
  {
    id: 'p1',
    title: 'Classes 6 to 10 (Subject-wise)',
    category: 'school',
    audience: 'For CBSE, ICSE & State Board middle and high-school learners',
    subtitle: 'Foundation Building & School Assessment Prep',
    price: '₹1,499',
    duration: 'per subject / month',
    features: [
      'Choose one or multiple subjects (Maths, Science, English, and more)',
      'Interactive micro-batches capped at 10 students',
      'Chapter concept maps and formula sheets included',
      'Regular topic tests and term evaluations',
      'Direct doubt-clearing support with subject mentors',
    ],
    tag: 'Classes 6–10',
    accent: 'navy',
  },
  {
    id: 'p2',
    title: 'Classes 11 & 12 (Per Subject)',
    category: 'school',
    audience: 'For senior secondary Science & Maths students',
    subtitle: 'Subject Specialisation & Board Preparation',
    price: '₹3,499',
    duration: 'per subject / month',
    features: [
      'Dedicated classes for Physics, Chemistry, Mathematics, or Biology',
      'Detailed NCERT walkthroughs, derivations, and step-wise proofs',
      'Weekly study plans and subjective assignment review',
      'Periodic parent-teacher progress discussions',
      'Board-pattern mock exams with model solutions',
    ],
    tag: 'Classes 11–12',
    accent: 'gold',
  },
  {
    id: 'p3',
    title: 'JEE Preparation',
    category: 'competitive',
    audience: 'For Class 11–12 engineering aspirants',
    subtitle: 'Structured PCM Problem Solving & Test Drills',
    price: '₹9,499',
    duration: 'per month',
    features: [
      'Concept-first Physics, Chemistry, and Mathematics problem-solving classes',
      'Online Computer-Based Test (CBT) simulation drills',
      'Focused modules on mechanics, calculus, and organic mechanisms',
      'Topic-wise accuracy and progress tracking',
      'Daily Practice Papers (DPP) with guided explanations',
    ],
    tag: 'JEE Track',
    accent: 'navy',
  },
  {
    id: 'p4',
    title: 'NEET Preparation',
    category: 'competitive',
    audience: 'For Class 11–12 medical entrance aspirants',
    subtitle: 'NCERT-Aligned Biology, Physics & Chemistry Prep',
    price: '₹9,499',
    duration: 'per month',
    features: [
      'NCERT-centred biology maps and physical chemistry practice',
      'Structured zoology and botany diagram walkthroughs',
      'Concise taxonomy revision notes and practice banks',
      'Regular scorecards with accuracy and negative-marking review',
      'Personalised error logs to focus on weaker chapters',
    ],
    tag: 'NEET Track',
    accent: 'gold',
  },
  {
    id: 'p5',
    title: 'Guided Doubt Support Sessions',
    category: 'resources',
    audience: 'For students who want regular mentor Q&A alongside self-study',
    subtitle: 'Dedicated 1:1 Academic Doubt Assistance',
    price: '₹2,499',
    duration: 'per month',
    features: [
      'Submit textbook or homework questions for step-wise explanations',
      '1:1 mentor guidance on tricky numericals and concepts',
      'Short live audio/video walkthroughs for complex problems',
      'Saved digital whiteboard notes for revision',
      'Handled by CME academic team members',
    ],
    tag: 'Doubt Support',
    accent: 'navy',
  },
  {
    id: 'p6',
    title: 'Class 10 & 12 Board Revision Notes',
    category: 'resources',
    audience: 'For board students looking for structured revision packs',
    subtitle: 'Formula Summaries & Solved Past Papers',
    price: '₹1,499',
    duration: 'one-time purchase',
    features: [
      'Solved previous 10 years’ board question banks',
      'Printable PDF summary booklets organised by chapter',
      'Step-by-step visual derivation cards',
      'Key high-weightage questions highlighted for CBSE & State Boards',
      'Instant digital download access after verification',
    ],
    tag: 'Revision Pack',
    accent: 'gold',
  },
  {
    id: 'p7',
    title: 'CBSE Board Exam Class 10 Test Series',
    category: 'test-series',
    audience: 'For Class 10 CBSE board candidates',
    subtitle: 'Evaluated Board-Pattern Practice Papers',
    price: '₹1,999',
    duration: 'full syllabus',
    features: [
      '15 full-length mock tests aligned with the CBSE pattern',
      'Detailed mentor grading with step-wise feedback',
      'Questions curated from past 10 years’ board papers',
      'Model subjective solutions demonstrating presentation',
      'Time management guidance sessions',
    ],
    tag: 'Class 10 Series',
    accent: 'navy',
  },
  {
    id: 'p8',
    title: 'State Board Exam Class 12 Test Series',
    category: 'test-series',
    audience: 'For Class 12 PCM, PCB & Commerce board candidates',
    subtitle: 'Stream-Specific Board Mock Practice',
    price: '₹1,999',
    duration: 'full syllabus',
    features: [
      'PCM, PCB, and Commerce mock board assessments',
      'Aligned to latest CBSE and State Board marking schemes',
      'Written evaluation reports with error analysis',
      'Solved previous years’ board question sets',
      'Live post-test discussion classes',
    ],
    tag: 'Class 12 Series',
    accent: 'gold',
  },
  {
    id: 'p9',
    title: 'JEE Test Series',
    category: 'test-series',
    audience: 'For JEE Main & Advanced aspirants',
    subtitle: 'CBT Mock Drills & Performance Analysis',
    price: '₹3,599',
    duration: 'adaptive schedule',
    features: [
      'Computer-Based Test (CBT) online simulation interface',
      'Physics, Chemistry, and Mathematics mock analysis',
      'Chapter-wise and full-syllabus practice sets',
      'Performance dashboards tracking speed and accuracy',
      'Detailed explanations for multi-concept problems',
    ],
    tag: 'JEE Series',
    accent: 'navy',
  },
  {
    id: 'p10',
    title: 'NEET Test Series',
    category: 'test-series',
    audience: 'For medical entrance aspirants',
    subtitle: 'NCERT-Centric Full-Length Mock Papers',
    price: '₹3,999',
    duration: 'adaptive schedule',
    features: [
      'Question sets mapped closely to NCERT chapters',
      'Full-length 180- and 200-question practice papers',
      'Instant scoring and topic-wise accuracy breakdown',
      'Botany and zoology diagram-focused question sets',
      'Post-test doubt-clearing sessions with faculty',
    ],
    tag: 'NEET Series',
    accent: 'gold',
  },
];

const TABS = [
  { id: 'all', label: 'All Offerings' },
  { id: 'school', label: 'School Tuition (6–12)' },
  { id: 'competitive', label: 'JEE & NEET' },
  { id: 'test-series', label: 'Mock Test Series' },
  { id: 'resources', label: 'Doubts & Notes' },
] as const;

export default function Programs() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]['id']>('all');

  const [localProfile] = useState<any>(() => {
    try {
      const saved = localStorage.getItem('cme_student_profile');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [purchasedIds, setPurchasedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('cme_purchased_programs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [checkoutProgram, setCheckoutProgram] = useState<ProgramItem | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [purchasedProgramDetail, setPurchasedProgramDetail] = useState<ProgramItem | null>(null);
  const [purchasePaymentReference, setPurchasePaymentReference] = useState('');

  const isPurchased = (programId: string) => purchasedIds.includes(programId);

  const handlePaymentSuccess = async (paymentReference: string) => {
    if (!checkoutProgram) return;
    const newPurchasedIds = [...purchasedIds, checkoutProgram.id];
    setPurchasedIds(newPurchasedIds);
    localStorage.setItem('cme_purchased_programs', JSON.stringify(newPurchasedIds));
    setPurchasedProgramDetail(checkoutProgram);
    setPurchasePaymentReference(paymentReference);
    setCheckoutProgram(null);
    setShowSuccessModal(true);
  };

  const handleDownloadReceipt = (programTitle: string, price: string) => {
    const studentName = localProfile?.name || 'Guest Learner';
    const studentClass = localProfile?.studentClass || '10';
    const rollNumber = localProfile?.rollNumber || 'CME-2026-PENDING';
    const dateStr = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
    const receiptNo = `CME-R-${Date.now().toString().slice(-6)}`;
    const transactionId =
      purchasePaymentReference || `UPI_${Math.random().toString(36).substring(2, 10).toUpperCase()}`;

    generatePaymentReceiptPDF({
      receiptNo,
      date: dateStr,
      studentName,
      studentClass,
      rollNumber,
      courseTitle: programTitle,
      amount: price,
      paymentMethod: 'Direct UPI QR',
      transactionId,
    });
  };

  const filteredPrograms = PROGRAMS_DATA.filter((prog) =>
    activeTab === 'all' ? true : prog.category === activeTab
  );

  const handleEnquire = (courseTitle: string) => {
    navigate(`/contact?course=${encodeURIComponent(courseTitle)}`);
  };

  return (
    <div className="bg-[#F8F5ED] text-[#061F48] dark:bg-[#06142B] dark:text-white">
      <PageMeta
        title="Programs & Tuition Fees"
        description="Explore transparent fees for Classes 6–12 subject-wise tuition, JEE & NEET preparation, doubt support, revision notes, and evaluated mock test series at CME."
      />

      {/* HEADER */}
      <section className="border-b border-[#061F48]/8 bg-white dark:border-white/10 dark:bg-[#081A38]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A6B0C] dark:text-[#ECC76A]">
            Tuition &amp; Resources
          </p>
          <h1 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            Clear programs with published fees
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#526075] dark:text-slate-300 sm:text-base">
            Pick the subjects, test series, or study support that fit your current academic stage. No hidden admission charges—eligible families can also check provisional scholarship concessions up to 50%.
          </p>

          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter programs">
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-lg px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#061F48] text-white dark:bg-[#D09515] dark:text-[#061F48]'
                      : 'border border-[#061F48]/12 bg-[#F8F5ED] text-[#334155] hover:border-[#D09515]/60 dark:border-white/12 dark:bg-white/5 dark:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* GRID */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPrograms.map((prog) => (
            <article
              key={prog.id}
              className="flex h-full flex-col rounded-2xl border border-[#061F48]/10 bg-white p-6 transition-all hover:border-[#D09515]/45 hover:shadow-md dark:border-white/10 dark:bg-[#0B2042]"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                    prog.accent === 'navy'
                      ? 'bg-[#061F48] text-white dark:bg-white/15'
                      : 'bg-[#F7EED3] text-[#8F650D] dark:bg-[#D09515]/20 dark:text-[#ECC76A]'
                  }`}
                >
                  {prog.tag}
                </span>
                <span className="text-[11px] font-medium text-[#64748B] dark:text-slate-400">
                  {prog.category === 'school'
                    ? 'School Tuition'
                    : prog.category === 'competitive'
                    ? 'Competitive Prep'
                    : prog.category === 'test-series'
                    ? 'Test Series'
                    : 'Study Resource'}
                </span>
              </div>

              <h2 className="mt-4 font-['Space_Grotesk'] text-xl font-bold leading-snug text-[#061F48] dark:text-white">
                {prog.title}
              </h2>
              <p className="mt-1 text-xs font-medium text-[#9A6B0C] dark:text-[#ECC76A]">
                {prog.subtitle}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#64748B] dark:text-slate-400">
                {prog.audience}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-[#061F48]/8 pt-4 text-xs text-[#334155] dark:border-white/10 dark:text-slate-200">
                {prog.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A6B0C] dark:text-[#ECC76A]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto border-t border-[#061F48]/8 pt-5 dark:border-white/10">
                <div className="mb-4 flex items-baseline gap-1.5">
                  <span className="font-['Space_Grotesk'] text-2xl font-bold tabular-nums text-[#061F48] dark:text-white">
                    {prog.price}
                  </span>
                  <span className="text-[11px] font-medium text-[#64748B] dark:text-slate-400">
                    {prog.duration}
                  </span>
                </div>

                {isPurchased(prog.id) ? (
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                      <Check className="h-3.5 w-3.5 stroke-[3]" /> Enrolled
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDownloadReceipt(prog.title, prog.price)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#061F48]/12 px-3 py-2 text-[11px] font-bold text-[#061F48] hover:border-[#D09515] dark:border-white/15 dark:text-white cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" /> Receipt PDF
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleEnquire(prog.title)}
                      className="flex-1 rounded-xl border border-[#061F48]/15 px-3 py-2.5 text-xs font-bold text-[#061F48] transition-colors hover:border-[#D09515] hover:bg-[#F8F5ED] dark:border-white/15 dark:text-white dark:hover:bg-white/5 cursor-pointer"
                    >
                      Enquire
                    </button>
                    <button
                      type="button"
                      onClick={() => setCheckoutProgram(prog)}
                      className="flex-[1.2] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#061F48] px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#0D326D] dark:bg-[#D09515] dark:text-[#061F48] dark:hover:bg-[#E4AD2E] cursor-pointer"
                    >
                      <span>Subscribe</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* VALUE HIGHLIGHTS */}
        <section className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Award,
              title: 'Scholarship Concessions',
              text: 'Merit and need-based concessions are available up to 50%, confirmed after document verification.',
              link: { to: '/scholarship', label: 'Estimate concession' },
            },
            {
              icon: Users,
              title: 'Capped 10-Student Batches',
              text: 'Live school and competitive batches are intentionally kept small so every student can ask questions.',
            },
            {
              icon: Clock,
              title: 'Online Convenience',
              text: 'Learn safely from home without commute fatigue, leaving more time for calm revision and practice.',
            },
          ].map((box) => {
            const Icon = box.icon;
            return (
              <div
                key={box.title}
                className="rounded-2xl border border-[#061F48]/10 bg-white p-6 dark:border-white/10 dark:bg-[#0B2042]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7EED3] text-[#8F650D] dark:bg-[#D09515]/15 dark:text-[#ECC76A]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-['Space_Grotesk'] text-base font-bold">{box.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#526075] dark:text-slate-300">
                  {box.text}
                </p>
                {box.link && (
                  <Link
                    to={box.link.to}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#061F48] underline underline-offset-4 hover:text-[#9A6B0C] dark:text-[#ECC76A]"
                  >
                    {box.link.label} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            );
          })}
        </section>

        {/* COMPLIANCE STRIP */}
        <CredentialsSection variant="compact" />

        <p className="flex items-start gap-2 text-xs text-[#64748B] dark:text-slate-400">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6B0C] dark:text-[#ECC76A]" />
          <span>
            Payments are made directly via the official CME UPI QR shown at checkout. Please retain your UTR/transaction reference for reconciliation. Review our{' '}
            <Link to="/legal?tab=refund" className="font-semibold underline underline-offset-2">
              Refund Policy
            </Link>{' '}
            and{' '}
            <Link to="/legal?tab=pricing" className="font-semibold underline underline-offset-2">
              Fee Structure Policy
            </Link>{' '}
            before enrolling.
          </span>
        </p>
      </div>

      {/* DIRECT UPI QR PAYMENT */}
      {checkoutProgram && (
        <UPIQRCodePayment
          profileName={localProfile?.name || 'Guest Student'}
          title={checkoutProgram.title}
          amount={checkoutProgram.price}
          onComplete={handlePaymentSuccess}
          onCancel={() => setCheckoutProgram(null)}
        />
      )}

      {/* PAYMENT REFERENCE SUBMITTED MODAL */}
      {showSuccessModal && purchasedProgramDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#061F48]/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-[#061F48]/10 bg-white p-7 text-center shadow-2xl dark:border-white/10 dark:bg-[#0B2042]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
              <Check className="h-7 w-7 stroke-[2.5]" />
            </div>

            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-400">
              Payment Reference Submitted
            </p>
            <h3 className="mt-1 font-['Space_Grotesk'] text-xl font-bold text-[#061F48] dark:text-white">
              Thank you — awaiting verification
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#526075] dark:text-slate-300">
              Your UPI payment reference for <strong>{purchasedProgramDetail.title}</strong> has been logged for manual reconciliation by the CME administration team.
            </p>

            <dl className="mt-5 space-y-2 rounded-2xl border border-[#061F48]/10 bg-[#FAF8F2] p-4 text-left text-xs dark:border-white/10 dark:bg-[#071834]">
              <div className="flex justify-between gap-2">
                <dt className="text-[#64748B] dark:text-slate-400">Program</dt>
                <dd className="text-right font-bold">{purchasedProgramDetail.title}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#64748B] dark:text-slate-400">Amount</dt>
                <dd className="font-bold text-[#9A6B0C] dark:text-[#ECC76A]">
                  {purchasedProgramDetail.price}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#64748B] dark:text-slate-400">Status</dt>
                <dd className="font-semibold text-amber-700 dark:text-amber-300">Awaiting verification</dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() =>
                  handleDownloadReceipt(purchasedProgramDetail.title, purchasedProgramDetail.price)
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#061F48]/15 py-3 text-xs font-bold text-[#061F48] hover:border-[#D09515] dark:border-white/15 dark:text-white cursor-pointer"
              >
                <Download className="h-4 w-4 text-[#9A6B0C] dark:text-[#ECC76A]" />
                Download Receipt (PDF)
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowSuccessModal(false);
                  setPurchasedProgramDetail(null);
                }}
                className="w-full rounded-xl bg-[#061F48] py-3 text-xs font-bold text-white hover:bg-[#0D326D] dark:bg-[#D09515] dark:text-[#061F48] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
