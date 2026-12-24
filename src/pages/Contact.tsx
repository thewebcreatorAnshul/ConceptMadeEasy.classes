import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Sparkles,
} from 'lucide-react';
import { Enquiry } from '../types';
import { db, doc, setDoc } from '../lib/firebase';
import { CME_CONTACT } from '../data/credentials';
import CredentialsSection from '../components/CredentialsSection';
import PageMeta from '../components/PageMeta';

export default function Contact() {
  const location = useLocation();

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    studentClass: '10',
    course: 'Boards Prep',
    message: '',
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const courseParam = params.get('course');
    const scholarshipParam = params.get('scholarship');
    const studentParam = params.get('student');
    const phoneParam = params.get('phone');

    if (courseParam || scholarshipParam || studentParam || phoneParam) {
      let matchedCourseValue = 'Boards Prep';
      if (courseParam) {
        const decoded = decodeURIComponent(courseParam);
        if (decoded.includes('JEE Test Series')) matchedCourseValue = 'JEE Test Series';
        else if (decoded.includes('NEET Test Series')) matchedCourseValue = 'NEET Test Series';
        else if (decoded.includes('Class 10 Test Series'))
          matchedCourseValue = 'CBSE Board Exam Class 10 Test Series';
        else if (decoded.includes('Class 12 Test Series'))
          matchedCourseValue = 'State Board Exam Class 12 Test Series';
        else if (decoded.includes('JEE')) matchedCourseValue = 'JEE Prep';
        else if (decoded.includes('NEET')) matchedCourseValue = 'NEET Prep';
        else if (decoded.includes('Doubt')) matchedCourseValue = 'Doubt sessions';
        else if (decoded.includes('Notes') || decoded.includes('Revision'))
          matchedCourseValue = 'Study Notes';
        else matchedCourseValue = decoded;
      }

      setFormData((prev) => ({
        ...prev,
        name: studentParam ? decodeURIComponent(studentParam) : prev.name,
        phone: phoneParam ? decodeURIComponent(phoneParam) : prev.phone,
        course: matchedCourseValue,
        message: scholarshipParam
          ? `Provisional scholarship estimate: ${scholarshipParam}%. I would like to verify details and discuss batch availability.`
          : prev.message,
      }));
    }
  }, [location]);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!formData.name.trim() || !formData.phone.trim()) {
      setFormError('Please provide both the student’s name and a reachable phone or WhatsApp number.');
      return;
    }

    setSubmitting(true);
    const enquiryId = 'enq_' + Math.random().toString(36).substr(2, 9);
    const newEnquiry: Enquiry = {
      id: enquiryId,
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      studentClass: formData.studentClass,
      course: formData.course,
      message: formData.message.trim(),
      submittedAt: new Date().toISOString(),
      status: 'Pending',
    };

    try {
      await setDoc(doc(db, 'enquiries', enquiryId), newEnquiry);
    } catch (err) {
      console.error('Error storing enquiry in Firestore:', err);
    }

    try {
      const existing = localStorage.getItem('cme_enquiries');
      const list = existing ? JSON.parse(existing) : [];
      list.unshift(newEnquiry);
      localStorage.setItem('cme_enquiries', JSON.stringify(list));
    } catch (err) {
      console.error('Error storing enquiry locally:', err);
    }

    setSubmitting(false);
    setFormSubmitted(true);
  };

  // Interactive Doubt solver preview state
  const [doubtText, setDoubtText] = useState('');
  const [isSolving, setIsSolving] = useState(false);
  const [solvedStep, setSolvedStep] = useState(0);
  const [solverResult, setSolverResult] = useState<null | {
    teacher: string;
    response: string;
    stepDetail: string[];
  }>(null);

  const handleSolveDoubt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!doubtText.trim()) return;

    setIsSolving(true);
    setSolvedStep(1);
    setSolverResult(null);

    setTimeout(() => {
      setSolvedStep(2);
      setTimeout(() => {
        setSolvedStep(3);
        setTimeout(() => {
          setSolverResult({
            teacher: 'CME Faculty Mentor (Concept Support)',
            response: `Here is how our mentors typically break down a question like: "${doubtText.trim()}"`,
            stepDetail: [
              'Identify the knowns: List the given quantities, governing law, or definition before jumping to a formula.',
              'Deconstruct the reasoning: Work through each derivation step in plain language rather than skipping to shortcuts.',
              'Visualise the concept: Connect equations to a diagram, graph, or everyday example to strengthen recall.',
              'Verify and reflect: Check units, edge cases, and presentation expectations for board or entrance marking schemes.',
            ],
          });
          setIsSolving(false);
        }, 700);
      }, 650);
    }, 600);
  };

  const inputClass =
    'w-full rounded-xl border border-[#061F48]/12 bg-[#FAF8F2] px-3.5 py-3 text-xs font-medium text-[#061F48] transition-colors focus:border-[#D09515] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#071834] dark:text-white dark:focus:bg-[#0B2042]';
  const labelClass =
    'block text-[11px] font-bold uppercase tracking-wider text-[#334155] dark:text-slate-300';

  return (
    <div className="bg-[#F8F5ED] text-[#061F48] dark:bg-[#06142B] dark:text-white">
      <PageMeta
        title="Contact & Admissions Enquiries"
        description="Contact Concept Made Easy Classes for batch schedules, fee enquiries, scholarship verification, and counselling support."
      />

      {/* HEADER */}
      <section className="border-b border-[#061F48]/8 bg-white dark:border-white/10 dark:bg-[#081A38]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A6B0C] dark:text-[#ECC76A]">
            Contact &amp; Enquiries
          </p>
          <h1 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            Speak with our academic coordinators
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#526075] dark:text-slate-300 sm:text-base">
            Have a question about subject-wise batches, mock test schedules, fees, or compliance records? Submit an enquiry or reach out using the direct channels below.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* MAIN GRID */}
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* LEFT CONTACT INFO */}
          <div className="space-y-4 lg:col-span-5">
            <h2 className="font-['Space_Grotesk'] text-xl font-bold">Direct Support Channels</h2>

            <div className="flex items-start gap-4 rounded-2xl border border-[#061F48]/10 bg-white p-5 dark:border-white/10 dark:bg-[#0B2042]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7EED3] text-[#8F650D] dark:bg-[#D09515]/15 dark:text-[#ECC76A]">
                <Phone className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                  Phone / Coordinators
                </p>
                <a
                  href={CME_CONTACT.primaryPhoneHref}
                  className="block text-sm font-bold hover:text-[#9A6B0C] dark:hover:text-[#ECC76A]"
                >
                  {CME_CONTACT.primaryPhoneDisplay} ({CME_CONTACT.primaryPhoneOwner})
                </a>
                <a
                  href={CME_CONTACT.secondaryPhoneHref}
                  className="block text-sm font-semibold text-[#334155] hover:text-[#9A6B0C] dark:text-slate-200 dark:hover:text-[#ECC76A]"
                >
                  {CME_CONTACT.secondaryPhoneDisplay} ({CME_CONTACT.secondaryPhoneOwner})
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-[#061F48]/10 bg-white p-5 dark:border-white/10 dark:bg-[#0B2042]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7EED3] text-[#8F650D] dark:bg-[#D09515]/15 dark:text-[#ECC76A]">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                  Official Email
                </p>
                <a
                  href={`mailto:${CME_CONTACT.email}`}
                  className="mt-0.5 block break-all text-sm font-bold hover:text-[#9A6B0C] dark:hover:text-[#ECC76A]"
                >
                  {CME_CONTACT.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-[#061F48]/10 bg-white p-5 dark:border-white/10 dark:bg-[#0B2042]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7EED3] text-[#8F650D] dark:bg-[#D09515]/15 dark:text-[#ECC76A]">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                  Timings
                </p>
                <p className="mt-0.5 text-sm font-bold">{CME_CONTACT.hoursSummary}</p>
                <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                  Dynamic batch timings arranged around student school schedules.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-[#061F48]/10 bg-white p-5 dark:border-white/10 dark:bg-[#0B2042]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7EED3] text-[#8F650D] dark:bg-[#D09515]/15 dark:text-[#ECC76A]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                  Delivery Mode
                </p>
                <p className="mt-0.5 text-sm font-bold">{CME_CONTACT.deliveryMode}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B] dark:text-slate-400">
                  {CME_CONTACT.hqNote}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="rounded-3xl border border-[#061F48]/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0B2042] sm:p-8 lg:col-span-7">
            {!formSubmitted ? (
              <form onSubmit={handleFormSubmit} noValidate className="space-y-5">
                <div className="border-b border-[#061F48]/10 pb-4 dark:border-white/10">
                  <h2 className="font-['Space_Grotesk'] text-xl font-bold">Send an Admission Enquiry</h2>
                  <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                    Fields marked with * are required. Enquiries are stored securely for our coordinator team.
                  </p>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-semibold text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="form-name" className={labelClass}>
                      Student Full Name *
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Full name"
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="form-phone" className={labelClass}>
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      id="form-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="form-class" className={labelClass}>
                      Student Class *
                    </label>
                    <select
                      id="form-class"
                      value={formData.studentClass}
                      onChange={(e) => setFormData({ ...formData, studentClass: e.target.value })}
                      className={inputClass}
                    >
                      {['6', '7', '8', '9', '10', '11', '12'].map((c) => (
                        <option key={c} value={c}>
                          Class {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="form-course" className={labelClass}>
                      Program of Interest *
                    </label>
                    <select
                      id="form-course"
                      value={formData.course}
                      onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                      className={inputClass}
                    >
                      <option value="Boards Prep">Board Tuition Prep (Classes 6–12)</option>
                      <option value="JEE Prep">JEE Preparation</option>
                      <option value="NEET Prep">NEET Preparation</option>
                      <option value="Doubt sessions">Guided Doubt Support Sessions</option>
                      <option value="Study Notes">Revision Notes &amp; Study Packs</option>
                      <option value="CBSE Board Exam Class 10 Test Series">
                        CBSE Board Exam Class 10 Test Series
                      </option>
                      <option value="State Board Exam Class 12 Test Series">
                        State Board Exam Class 12 Test Series
                      </option>
                      <option value="JEE Test Series">JEE Test Series</option>
                      <option value="NEET Test Series">NEET Test Series</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="form-message" className={labelClass}>
                    Subjects, Preferred Timings or Notes
                  </label>
                  <textarea
                    id="form-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share preferred timing slots, subjects needed, or any scholarship estimate notes."
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="h-12 w-full rounded-xl bg-[#061F48] text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#0D326D] disabled:opacity-65 dark:bg-[#D09515] dark:text-[#061F48] cursor-pointer"
                >
                  {submitting ? 'Submitting...' : 'Submit Enquiry'}
                </button>
              </form>
            ) : (
              <div className="space-y-5 py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="font-['Space_Grotesk'] text-2xl font-bold">Enquiry Received</h2>
                <p className="mx-auto max-w-md text-xs leading-relaxed text-[#526075] dark:text-slate-300 sm:text-sm">
                  Thank you, <strong className="text-[#061F48] dark:text-white">{formData.name}</strong>.
                  Your enquiry for <strong>{formData.course}</strong> has been saved. Our coordination team will contact you on{' '}
                  <strong className="text-[#061F48] dark:text-white">{formData.phone}</strong>.
                </p>

                <div className="mx-auto flex max-w-md items-start gap-2 rounded-xl border border-[#061F48]/10 bg-[#FAF8F2] p-3.5 text-left text-[11px] text-[#526075] dark:border-white/10 dark:bg-[#071834] dark:text-slate-300">
                  <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A6B0C] dark:text-[#ECC76A]" />
                  <span>
                    Enquiries are accessible only to authorised CME administration staff—never publicly displayed.
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormData({
                      name: '',
                      phone: '',
                      studentClass: '10',
                      course: 'Boards Prep',
                      message: '',
                    });
                  }}
                  className="text-xs font-bold text-[#9A6B0C] underline underline-offset-4 hover:text-[#061F48] dark:text-[#ECC76A] cursor-pointer"
                >
                  Submit another enquiry
                </button>
              </div>
            )}
          </div>
        </div>

        {/* COMPLIANCE STRIP */}
        <CredentialsSection variant="compact" />

        {/* INTERACTIVE DOUBT APPROACH PREVIEW */}
        <section className="rounded-3xl border border-[#061F48]/10 bg-white p-6 dark:border-white/10 dark:bg-[#0B2042] sm:p-10">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A6B0C] dark:text-[#ECC76A]">
              Teaching Method Preview
            </p>
            <h2 className="mt-2 font-['Space_Grotesk'] text-2xl font-bold tracking-tight sm:text-3xl">
              How we break down a doubt step by step
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#526075] dark:text-slate-300 sm:text-sm">
              Enter a sample question below to preview the structured reasoning checklist our mentors use. (For live AI-powered doubt solving, sign in to the Student Portal.)
            </p>
          </div>

          <form onSubmit={handleSolveDoubt} className="mt-6 flex max-w-3xl flex-col gap-3 sm:flex-row">
            <label htmlFor="doubt-preview-input" className="sr-only">
              Sample academic question
            </label>
            <input
              id="doubt-preview-input"
              type="text"
              required
              placeholder="e.g., Why is a water molecule bent? or solve x² - 5x + 6 = 0"
              value={doubtText}
              onChange={(e) => setDoubtText(e.target.value)}
              className="flex-1 rounded-xl border border-[#061F48]/12 bg-[#FAF8F2] px-4 py-3 text-xs font-medium text-[#061F48] focus:border-[#D09515] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#071834] dark:text-white"
            />
            <button
              type="submit"
              disabled={isSolving}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#061F48] px-5 text-xs font-bold text-white transition-colors hover:bg-[#0D326D] disabled:opacity-60 dark:bg-[#D09515] dark:text-[#061F48] cursor-pointer"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Preview Approach</span>
            </button>
          </form>

          {isSolving && (
            <div className="mt-6 max-w-2xl space-y-3 rounded-2xl border border-[#061F48]/10 bg-[#FAF8F2] p-5 dark:border-white/10 dark:bg-[#071834]">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <Sparkles className="h-4 w-4 animate-spin text-[#9A6B0C] dark:text-[#ECC76A]" />
                <span>
                  {solvedStep === 1
                    ? 'Identifying key concepts...'
                    : solvedStep === 2
                    ? 'Structuring reasoning steps...'
                    : 'Preparing approach summary...'}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#061F48]/10 dark:bg-white/10">
                <div
                  className="h-full bg-[#D09515] transition-all duration-500"
                  style={{ width: solvedStep === 1 ? '33%' : solvedStep === 2 ? '68%' : '92%' }}
                />
              </div>
            </div>
          )}

          {solverResult && (
            <div className="mt-6 max-w-3xl space-y-4 rounded-2xl border border-[#D09515]/30 bg-[#FAF8F2] p-6 dark:bg-[#071834]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#061F48]/10 pb-3 dark:border-white/10">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9A6B0C] dark:text-[#ECC76A]">
                    Mentor Framework
                  </span>
                  <span className="text-sm font-bold">{solverResult.teacher}</span>
                </div>
                <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-[#061F48] border border-[#061F48]/10 dark:bg-white/10 dark:text-white dark:border-white/10">
                  Preview
                </span>
              </div>

              <p className="rounded-xl bg-white p-4 text-xs font-semibold leading-relaxed dark:bg-[#0B2042]">
                {solverResult.response}
              </p>

              <ol className="space-y-2.5 pl-1">
                {solverResult.stepDetail.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs leading-relaxed text-[#475569] dark:text-slate-300">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#061F48] text-[10px] font-bold text-white dark:bg-[#D09515] dark:text-[#061F48]">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
