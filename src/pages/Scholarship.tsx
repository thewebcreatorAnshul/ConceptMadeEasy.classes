import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, Award, CheckCircle2, HelpCircle, Lock, Sparkles } from 'lucide-react';
import { ScholarshipSubmission } from '../types';
import { db, doc, setDoc } from '../lib/firebase';
import PageMeta from '../components/PageMeta';

export default function Scholarship() {
  const navigate = useNavigate();
  const [scholarshipFormSubmitted, setScholarshipFormSubmitted] = useState(false);
  const [isCalculatingScholarship, setIsCalculatingScholarship] = useState(false);
  const [estimatedScholarship, setEstimatedScholarship] = useState(20);
  const [formError, setFormError] = useState('');

  const [scholarshipForm, setScholarshipForm] = useState({
    studentName: '',
    parentName: '',
    phone: '',
    email: '',
    studentClass: '10',
    schoolName: '',
    board: 'CBSE',
    previousScore: '90-95',
    familyIncome: '3-6',
    courseOfInterest: 'Classes 6 to 10 (Subject-wise)',
    achievements: '',
  });

  const calculateScholarshipValue = (formData: typeof scholarshipForm) => {
    let scoreBase = 15;
    if (formData.previousScore === 'above-95') scoreBase = 35;
    else if (formData.previousScore === '90-95') scoreBase = 30;
    else if (formData.previousScore === '80-90') scoreBase = 25;
    else if (formData.previousScore === '70-80') scoreBase = 20;

    let incomeAdd = 0;
    if (formData.familyIncome === 'below-3') incomeAdd = 15;
    else if (formData.familyIncome === '3-6') incomeAdd = 10;
    else if (formData.familyIncome === '6-12') incomeAdd = 5;

    const achievementAdd = formData.achievements.trim().length > 0 ? 5 : 0;
    return Math.min(scoreBase + incomeAdd + achievementAdd, 50);
  };

  const handleScholarshipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (
      !scholarshipForm.studentName.trim() ||
      !scholarshipForm.parentName.trim() ||
      !scholarshipForm.phone.trim()
    ) {
      setFormError('Please enter the student name, parent/guardian name, and phone number.');
      return;
    }

    setIsCalculatingScholarship(true);
    setTimeout(async () => {
      const result = calculateScholarshipValue(scholarshipForm);
      setEstimatedScholarship(result);
      setIsCalculatingScholarship(false);

      const schId = 'sch_' + Math.random().toString(36).substr(2, 9);
      const submission: ScholarshipSubmission = {
        id: schId,
        studentName: scholarshipForm.studentName.trim(),
        parentName: scholarshipForm.parentName.trim(),
        phone: scholarshipForm.phone.trim(),
        email: scholarshipForm.email.trim(),
        studentClass: scholarshipForm.studentClass,
        schoolName: scholarshipForm.schoolName.trim(),
        board: scholarshipForm.board,
        previousScore: scholarshipForm.previousScore,
        familyIncome: scholarshipForm.familyIncome,
        courseOfInterest: scholarshipForm.courseOfInterest,
        achievements: scholarshipForm.achievements.trim(),
        calculatedConcession: result,
        submittedAt: new Date().toISOString(),
        status: 'Pending',
      };

      try {
        await setDoc(doc(db, 'scholarships', schId), submission);
      } catch (err) {
        console.error('Error storing scholarship in Firestore:', err);
      }

      try {
        const existing = localStorage.getItem('cme_scholarships');
        const list = existing ? JSON.parse(existing) : [];
        list.unshift(submission);
        localStorage.setItem('cme_scholarships', JSON.stringify(list));
      } catch (err) {
        console.error('Error storing scholarship submission locally:', err);
      }

      setScholarshipFormSubmitted(true);
    }, 900);
  };

  const resetScholarshipForm = () => {
    setScholarshipForm({
      studentName: '',
      parentName: '',
      phone: '',
      email: '',
      studentClass: '10',
      schoolName: '',
      board: 'CBSE',
      previousScore: '90-95',
      familyIncome: '3-6',
      courseOfInterest: 'Classes 6 to 10 (Subject-wise)',
      achievements: '',
    });
    setFormError('');
    setScholarshipFormSubmitted(false);
  };

  const claimSeat = () => {
    const query = `?course=${encodeURIComponent(scholarshipForm.courseOfInterest)}&scholarship=${estimatedScholarship}&student=${encodeURIComponent(scholarshipForm.studentName)}&phone=${encodeURIComponent(scholarshipForm.phone)}`;
    navigate(`/contact${query}`);
  };

  const inputClass =
    'w-full rounded-xl border border-[#061F48]/12 bg-[#FAF8F2] px-3.5 py-2.5 text-xs font-medium text-[#061F48] transition-colors focus:border-[#D09515] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#071834] dark:text-white dark:focus:bg-[#0B2042]';
  const labelClass =
    'block text-[11px] font-bold uppercase tracking-wider text-[#334155] dark:text-slate-300';

  return (
    <div className="bg-[#F8F5ED] text-[#061F48] dark:bg-[#06142B] dark:text-white">
      <PageMeta
        title="Scholarship Concession Estimator"
        description="Calculate a provisional CME tuition fee concession based on academic performance, family income bracket, and achievements (capped at 50%)."
      />

      {/* HEADER */}
      <section className="border-b border-[#061F48]/8 bg-white dark:border-white/10 dark:bg-[#081A38]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A6B0C] dark:text-[#ECC76A]">
            Scholarship &amp; Fee Support
          </p>
          <h1 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            Provisional Scholarship Estimator
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#526075] dark:text-slate-300 sm:text-base">
            Enter your academic profile to view an estimated fee concession of up to <strong>50%</strong>. Final eligibility is verified against supporting mark sheets during counselling.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:px-8">
        {/* LEFT INFO COLUMN */}
        <div className="space-y-5 lg:col-span-5 lg:sticky lg:top-24">
          <div className="rounded-2xl bg-[#061F48] p-7 text-white shadow-lg">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ECC76A]">
              How Estimates Are Calculated
            </p>
            <h2 className="mt-2 font-['Space_Grotesk'] text-xl font-bold">
              Clear merit &amp; need-based criteria
            </h2>

            <ul className="mt-6 space-y-4 text-xs">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#ECC76A]" />
                <div>
                  <h3 className="font-bold text-white">Academic Performance (15%–35%)</h3>
                  <p className="mt-0.5 leading-relaxed text-white/75">
                    Based on the student’s previous term or board exam percentage.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#ECC76A]" />
                <div>
                  <h3 className="font-bold text-white">Family Income Support (Up to 15%)</h3>
                  <p className="mt-0.5 leading-relaxed text-white/75">
                    Additional consideration for low- to middle-income households.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#ECC76A]" />
                <div>
                  <h3 className="font-bold text-white">Co-Curricular Bonus (Flat 5%)</h3>
                  <p className="mt-0.5 leading-relaxed text-white/75">
                    Applied when documented Olympiad, NTSE, or sports achievements are listed.
                  </p>
                </div>
              </li>
            </ul>

            <p className="mt-6 border-t border-white/12 pt-4 text-[11px] leading-relaxed text-white/65">
              Cumulative provisional concessions are capped at 50% of tuition fees.
            </p>
          </div>

          <div className="rounded-2xl border border-[#061F48]/10 bg-white p-6 dark:border-white/10 dark:bg-[#0B2042]">
            <div className="flex items-center gap-2 text-xs font-bold text-[#061F48] dark:text-white">
              <HelpCircle className="h-4 w-4 text-[#9A6B0C] dark:text-[#ECC76A]" />
              <span>Is this estimate a final award?</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#526075] dark:text-slate-300">
              No—this tool provides a <strong>provisional estimate</strong>. To confirm your concession rate, share previous year mark sheets during your counselling call with CME administration.
            </p>
          </div>
        </div>

        {/* RIGHT FORM / RESULT */}
        <div className="rounded-3xl border border-[#061F48]/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0B2042] sm:p-8 lg:col-span-7">
          {!scholarshipFormSubmitted ? (
            <form onSubmit={handleScholarshipSubmit} noValidate className="space-y-5">
              <div className="border-b border-[#061F48]/10 pb-4 dark:border-white/10">
                <h2 className="font-['Space_Grotesk'] text-lg font-bold">Student Profile</h2>
                <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400">
                  Fields marked with * are required.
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
                  <label htmlFor="sch-student-name" className={labelClass}>
                    Student Full Name *
                  </label>
                  <input
                    id="sch-student-name"
                    type="text"
                    required
                    placeholder="Enter student’s full name"
                    value={scholarshipForm.studentName}
                    onChange={(e) =>
                      setScholarshipForm({ ...scholarshipForm, studentName: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="sch-parent-name" className={labelClass}>
                    Parent / Guardian Name *
                  </label>
                  <input
                    id="sch-parent-name"
                    type="text"
                    required
                    placeholder="Enter parent or guardian name"
                    value={scholarshipForm.parentName}
                    onChange={(e) =>
                      setScholarshipForm({ ...scholarshipForm, parentName: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="sch-phone" className={labelClass}>
                    Phone Number *
                  </label>
                  <input
                    id="sch-phone"
                    type="tel"
                    required
                    placeholder="10-digit mobile number"
                    value={scholarshipForm.phone}
                    onChange={(e) => setScholarshipForm({ ...scholarshipForm, phone: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="sch-email" className={labelClass}>
                    Email Address
                  </label>
                  <input
                    id="sch-email"
                    type="email"
                    placeholder="Optional"
                    value={scholarshipForm.email}
                    onChange={(e) => setScholarshipForm({ ...scholarshipForm, email: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <label htmlFor="sch-class" className={labelClass}>
                    Current Class *
                  </label>
                  <select
                    id="sch-class"
                    value={scholarshipForm.studentClass}
                    onChange={(e) =>
                      setScholarshipForm({ ...scholarshipForm, studentClass: e.target.value })
                    }
                    className={inputClass}
                  >
                    {['6', '7', '8', '9', '10', '11', '12'].map((c) => (
                      <option key={c} value={c}>
                        Class {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="sch-school" className={labelClass}>
                    School Name &amp; City
                  </label>
                  <input
                    id="sch-school"
                    type="text"
                    placeholder="Optional"
                    value={scholarshipForm.schoolName}
                    onChange={(e) =>
                      setScholarshipForm({ ...scholarshipForm, schoolName: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="sch-board" className={labelClass}>
                    Board *
                  </label>
                  <select
                    id="sch-board"
                    value={scholarshipForm.board}
                    onChange={(e) => setScholarshipForm({ ...scholarshipForm, board: e.target.value })}
                    className={inputClass}
                  >
                    <option value="CBSE">CBSE</option>
                    <option value="State Board">State Board</option>
                    <option value="ICSE/ISC">ICSE / ISC</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="sch-score" className={labelClass}>
                    Previous Class Score *
                  </label>
                  <select
                    id="sch-score"
                    value={scholarshipForm.previousScore}
                    onChange={(e) =>
                      setScholarshipForm({ ...scholarshipForm, previousScore: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="above-95">Above 95%</option>
                    <option value="90-95">90% – 95%</option>
                    <option value="80-90">80% – 90%</option>
                    <option value="70-80">70% – 80%</option>
                    <option value="below-70">Below 70%</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="sch-income" className={labelClass}>
                    Annual Family Income *
                  </label>
                  <select
                    id="sch-income"
                    value={scholarshipForm.familyIncome}
                    onChange={(e) =>
                      setScholarshipForm({ ...scholarshipForm, familyIncome: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="below-3">Below ₹3 Lakhs</option>
                    <option value="3-6">₹3 Lakhs – ₹6 Lakhs</option>
                    <option value="6-12">₹6 Lakhs – ₹12 Lakhs</option>
                    <option value="above-12">Above ₹12 Lakhs</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="sch-course" className={labelClass}>
                    Program of Interest *
                  </label>
                  <select
                    id="sch-course"
                    value={scholarshipForm.courseOfInterest}
                    onChange={(e) =>
                      setScholarshipForm({ ...scholarshipForm, courseOfInterest: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="Classes 6 to 10 (Subject-wise)">
                      Classes 6 to 10 (Subject-wise) — ₹1,499/mo
                    </option>
                    <option value="Classes 11 & 12 (Per Subject)">
                      Classes 11 &amp; 12 (Per Subject) — ₹3,499/mo
                    </option>
                    <option value="JEE & NEET Preparation">JEE &amp; NEET Preparation</option>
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
                <label htmlFor="sch-achievements" className={labelClass}>
                  Academic / Sports Achievements
                </label>
                <textarea
                  id="sch-achievements"
                  rows={2}
                  value={scholarshipForm.achievements}
                  onChange={(e) =>
                    setScholarshipForm({ ...scholarshipForm, achievements: e.target.value })
                  }
                  placeholder="Optional: Olympiads, NTSE, school awards, or sports distinctions"
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={isCalculatingScholarship}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#061F48] text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#0D326D] disabled:opacity-70 dark:bg-[#D09515] dark:text-[#061F48] cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                {isCalculatingScholarship ? 'Calculating estimate...' : 'Calculate Estimated Concession'}
              </button>
            </form>
          ) : (
            <div className="space-y-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                <Award className="h-7 w-7" />
              </div>
              <div>
                <h2 className="font-['Space_Grotesk'] text-2xl font-bold">
                  Provisional Estimate Ready
                </h2>
                <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                  Subject to mark-sheet verification during counselling.
                </p>
              </div>

              <div className="mx-auto max-w-xl rounded-2xl border-2 border-dashed border-[#D09515]/60 bg-[#FAF8F2] p-6 text-left dark:bg-[#071834] sm:p-7">
                <div className="border-b border-[#061F48]/10 pb-4 text-center dark:border-white/10">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#061F48] dark:text-white">
                    Concept Made Easy Classes
                  </p>
                  <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#9A6B0C] dark:text-[#ECC76A]">
                    Provisional Fee Concession Estimate
                  </p>
                </div>

                <p className="mt-5 text-xs leading-relaxed text-[#334155] dark:text-slate-200">
                  <strong className="text-[#061F48] dark:text-white">
                    {scholarshipForm.studentName}
                  </strong>{' '}
                  (parent/guardian: {scholarshipForm.parentName}), Class{' '}
                  <strong>{scholarshipForm.studentClass}</strong> ({scholarshipForm.board}), is
                  provisionally eligible to request the concession below on{' '}
                  <strong>{scholarshipForm.courseOfInterest}</strong>.
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#061F48]/10 bg-white px-4 py-3.5 dark:border-white/10 dark:bg-[#0B2042]">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                      Estimated Concession
                    </span>
                    <span className="font-['Space_Grotesk'] text-2xl font-bold text-[#9A6B0C] dark:text-[#ECC76A]">
                      {estimatedScholarship}% off tuition
                    </span>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                      Board
                    </span>
                    <span className="text-xs font-bold">{scholarshipForm.board}</span>
                  </div>
                </div>

                <dl className="mt-4 space-y-1.5 text-[11px] text-[#526075] dark:text-slate-300">
                  <div className="flex justify-between">
                    <dt>Academic score factor</dt>
                    <dd className="font-bold text-[#061F48] dark:text-white">
                      {scholarshipForm.previousScore === 'above-95'
                        ? '35%'
                        : scholarshipForm.previousScore === '90-95'
                        ? '30%'
                        : scholarshipForm.previousScore === '80-90'
                        ? '25%'
                        : scholarshipForm.previousScore === '70-80'
                        ? '20%'
                        : '15%'}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Family income consideration</dt>
                    <dd className="font-bold text-[#061F48] dark:text-white">
                      +
                      {scholarshipForm.familyIncome === 'below-3'
                        ? '15%'
                        : scholarshipForm.familyIncome === '3-6'
                        ? '10%'
                        : scholarshipForm.familyIncome === '6-12'
                        ? '5%'
                        : '0%'}
                    </dd>
                  </div>
                  {scholarshipForm.achievements.trim().length > 0 && (
                    <div className="flex justify-between">
                      <dt>Co-curricular / achievement bonus</dt>
                      <dd className="font-bold text-[#061F48] dark:text-white">+5%</dd>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-[#061F48]/10 pt-2 font-bold text-[#061F48] dark:border-white/10 dark:text-white">
                    <dt>Total provisional estimate (max 50%)</dt>
                    <dd className="text-[#9A6B0C] dark:text-[#ECC76A]">{estimatedScholarship}%</dd>
                  </div>
                </dl>
              </div>

              <div className="mx-auto flex max-w-md items-start gap-2 rounded-xl border border-[#061F48]/10 bg-[#FAF8F2] p-3.5 text-left text-[11px] text-[#526075] dark:border-white/10 dark:bg-[#071834] dark:text-slate-300">
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A6B0C] dark:text-[#ECC76A]" />
                <span>
                  Your profile has been saved privately for review by CME administration and is not publicly visible.
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetScholarshipForm}
                  className="rounded-xl border border-[#061F48]/15 px-5 py-3 text-xs font-bold text-[#334155] hover:border-[#061F48] dark:border-white/15 dark:text-slate-200 cursor-pointer"
                >
                  Try Another Profile
                </button>
                <button
                  type="button"
                  onClick={claimSeat}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#061F48] px-6 py-3 text-xs font-bold text-white hover:bg-[#0D326D] dark:bg-[#D09515] dark:text-[#061F48] cursor-pointer"
                >
                  <span>Proceed to Enquiry</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
