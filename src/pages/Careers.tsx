import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  CreditCard,
  FileCheck,
  GraduationCap,
  History,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
  Upload,
  User,
  Video,
  X,
} from 'lucide-react';
import { addDoc, collection, db } from '../lib/firebase';
import { CME_CONTACT } from '../data/credentials';
import PageMeta from '../components/PageMeta';

interface Position {
  id: string;
  title: string;
  subject: string;
  grades: string;
  type: string;
  compensation: string;
  experience: string;
  description: string;
  requirements: string[];
}

const AVAILABLE_POSITIONS: Position[] = [
  {
    id: 'jee-phys-mentor',
    title: 'Senior JEE Physics Mentor',
    subject: 'Physics',
    grades: 'Classes 11–12 (JEE / NEET)',
    type: 'Remote / Online (Part-time or Full-time)',
    compensation: 'Discussed during interview',
    experience: '5+ years teaching JEE aspirants',
    description:
      'Lead live concept-focused sessions covering mechanics, electrodynamics, and modern physics, and help prepare practice problem sets and test papers.',
    requirements: [
      'B.Tech/M.Tech or M.Sc./Ph.D. in Physics or a closely related field.',
      'Experience guiding students for JEE Main/Advanced level problem solving.',
      'Reliable internet connection and a digital pen tablet setup.',
    ],
  },
  {
    id: 'neet-bio-specialist',
    title: 'NEET Biology Concept Mentor',
    subject: 'Biology',
    grades: 'Classes 11–12 (NEET / Boards)',
    type: 'Remote / Online (Part-time or Full-time)',
    compensation: 'Discussed during interview',
    experience: '3+ years teaching Biology',
    description:
      'Help NEET and board students build strong NCERT recall in botany, zoology, genetics, and diagrams through clear visual notes and interactive sessions.',
    requirements: [
      'M.Sc. in Botany/Zoology, MBBS, or equivalent life-sciences qualification.',
      'Clear spoken English/Hindi explanation style and structured lesson planning.',
      'Comfort using digital whiteboards for diagrams and flowcharts.',
    ],
  },
  {
    id: 'hs-math-educator',
    title: 'High-School Mathematics Educator',
    subject: 'Mathematics',
    grades: 'Classes 9–10 (CBSE / State / ICSE)',
    type: 'Remote / Online (Full-time)',
    compensation: 'Discussed during interview',
    experience: '3+ years teaching secondary classes',
    description:
      'Guide students from basic arithmetic fluency into confident algebraic, geometric, and trigonometric reasoning using step-wise proofs and practice sheets.',
    requirements: [
      'B.Sc. or M.Sc. in Mathematics (B.Ed. is an advantage).',
      'Familiarity with CBSE, ICSE, or State Board exam patterns.',
      'Patient, encouraging teaching style that welcomes student questions.',
    ],
  },
  {
    id: 'ms-science-coach',
    title: 'Middle-School Science Educator',
    subject: 'General Science',
    grades: 'Classes 6–8 (CBSE / ICSE)',
    type: 'Remote / Online (Part-time)',
    compensation: 'Discussed during interview',
    experience: '2+ years teaching middle school',
    description:
      'Build curiosity and core scientific understanding across physics, chemistry, and biology using relatable everyday examples and interactive activities.',
    requirements: [
      'B.Sc. in Physics, Chemistry, Biology, or equivalent.',
      'Ability to explain concepts clearly to younger learners.',
      'Experience teaching live online batches.',
    ],
  },
  {
    id: 'doubt-expert-all',
    title: 'Doubt Resolution Mentors',
    subject: 'Physics, Chemistry, Maths or Biology',
    grades: 'Classes 6–12',
    type: 'Flexible Hours / Remote',
    compensation: 'Discussed during interview',
    experience: '1+ year solving board or entrance doubts',
    description:
      'Provide clear step-by-step written and short live explanations for student questions submitted in our doubt queue.',
    requirements: [
      'Strong fundamentals in at least one core subject.',
      'Availability during peak evening study hours (4 PM – 11 PM IST).',
      'Clear, legible digital handwriting.',
    ],
  },
];

interface FileState {
  name: string;
  size: string;
  type: string;
  base64?: string;
}

export default function Careers() {
  const [selectedPosition, setSelectedPosition] = useState('jee-phys-mentor');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: 'Physics',
    grades: 'Classes 11-12',
    experience: '',
    demoVideoLink: '',
    aadhaarNumber: '',
    coverLetter: '',
  });

  const [resumeFile, setResumeFile] = useState<FileState | null>(null);
  const [demoVideoFile, setDemoVideoFile] = useState<FileState | null>(null);
  const [aadhaarFile, setAadhaarFile] = useState<FileState | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedApplications, setSubmittedApplications] = useState<any[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('cme_careers_submissions');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setSubmittedApplications(parsed);
      }
    } catch (e) {
      console.error('Error loading submissions history:', e);
    }
  }, []);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setFile: React.Dispatch<React.SetStateAction<FileState | null>>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);
    if (file.size < 1500000) {
      const reader = new FileReader();
      reader.onload = () => {
        setFile({
          name: file.name,
          size: `${sizeInMB} MB`,
          type: file.type,
          base64: typeof reader.result === 'string' ? reader.result : undefined,
        });
      };
      reader.readAsDataURL(file);
    } else {
      setFile({
        name: file.name,
        size: `${sizeInMB} MB`,
        type: file.type,
      });
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(false);

    if (!resumeFile) {
      setError('Please upload your resume / CV to submit your application.');
      setSubmitting(false);
      return;
    }

    if (!aadhaarFile) {
      setError('Please upload an Aadhaar card scan or copy for identity verification.');
      setSubmitting(false);
      return;
    }

    const matchedPosition = AVAILABLE_POSITIONS.find((p) => p.id === selectedPosition);

    const submissionPayload = {
      positionId: selectedPosition,
      positionTitle: matchedPosition?.title || 'General Faculty Application',
      ...formData,
      resume: resumeFile,
      demoVideo:
        demoVideoFile ||
        (formData.demoVideoLink ? { name: 'Linked Video', url: formData.demoVideoLink } : null),
      aadhaar: aadhaarFile,
      submittedAt: new Date().toISOString(),
      status: 'Pending HR Review',
      referenceId: `CME-APP-${Math.floor(100000 + Math.random() * 900000)}`,
    };

    try {
      const docRef = await addDoc(collection(db, 'career_applications'), submissionPayload);
      const finalSubmission = { ...submissionPayload, dbId: docRef.id };
      const updatedLogs = [finalSubmission, ...submittedApplications];
      setSubmittedApplications(updatedLogs);
      localStorage.setItem('cme_careers_submissions', JSON.stringify(updatedLogs));

      setSuccess(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        subject: 'Physics',
        grades: 'Classes 11-12',
        experience: '',
        demoVideoLink: '',
        aadhaarNumber: '',
        coverLetter: '',
      });
      setResumeFile(null);
      setDemoVideoFile(null);
      setAadhaarFile(null);
    } catch (err: any) {
      console.error('Careers Submission Error:', err);
      setError(
        err.message ||
          'Unable to submit your application right now. Please check your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const activePosObj =
    AVAILABLE_POSITIONS.find((p) => p.id === selectedPosition) || AVAILABLE_POSITIONS[0];

  const inputClass =
    'w-full rounded-xl border border-[#061F48]/12 bg-[#FAF8F2] py-2.5 pl-10 pr-3.5 text-xs font-medium text-[#061F48] transition-colors focus:border-[#D09515] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#071834] dark:text-white dark:focus:bg-[#0B2042]';
  const labelClass =
    'mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[#334155] dark:text-slate-300';

  return (
    <div className="bg-[#F8F5ED] text-[#061F48] dark:bg-[#06142B] dark:text-white">
      <PageMeta
        title="Careers & Faculty Openings"
        description="Apply to teach online at Concept Made Easy Classes across Physics, Chemistry, Mathematics, Biology, and General Science."
      />

      {/* HEADER */}
      <section className="border-b border-[#061F48]/8 bg-[#061F48] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#ECC76A]">
              Careers at CME
            </p>
            <h1 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-[-0.03em] sm:text-5xl">
              Teach with clarity. Work remotely across India.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
              We welcome thoughtful educators who enjoy explaining the reasoning behind topics in small, interactive online classes for Classes 6–12, Boards, JEE, and NEET.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold">
              <span className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2">
                <Clock className="h-4 w-4 text-[#ECC76A]" /> Remote / flexible schedules
              </span>
              <span className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2">
                <MapPin className="h-4 w-4 text-[#ECC76A]" /> Open across India
              </span>
              {submittedApplications.length > 0 && (
                <a
                  href="#my-applications"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#D09515] px-3.5 py-2 font-bold text-[#061F48]"
                >
                  <History className="h-4 w-4" /> My Applications ({submittedApplications.length})
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* LEFT: OPEN ROLES */}
          <div id="vacancies" className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-[#061F48]/10 bg-white p-6 dark:border-white/10 dark:bg-[#0B2042]">
              <div className="flex items-center gap-2.5 border-b border-[#061F48]/10 pb-4 dark:border-white/10">
                <Briefcase className="h-5 w-5 text-[#9A6B0C] dark:text-[#ECC76A]" />
                <div>
                  <h2 className="font-['Space_Grotesk'] text-lg font-bold">Open Positions</h2>
                  <p className="text-xs text-[#64748B] dark:text-slate-400">
                    Select a role to view details and apply
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                {AVAILABLE_POSITIONS.map((pos) => {
                  const active = selectedPosition === pos.id;
                  return (
                    <button
                      key={pos.id}
                      type="button"
                      onClick={() => {
                        setSelectedPosition(pos.id);
                        const validSubjects = [
                          'Physics',
                          'Chemistry',
                          'Biology',
                          'Mathematics',
                          'General Science',
                          'Social Science',
                          'English',
                        ];
                        if (validSubjects.includes(pos.subject)) {
                          setFormData((prev) => ({ ...prev, subject: pos.subject }));
                        }
                      }}
                      className={`w-full rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#061F48] bg-[#061F48] text-white dark:border-[#D09515] dark:bg-[#0E2A58]'
                          : 'border-[#061F48]/10 bg-[#FAF8F2] hover:border-[#D09515]/50 dark:border-white/10 dark:bg-[#071834]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            active
                              ? 'bg-[#D09515] text-[#061F48]'
                              : 'bg-white text-[#061F48] dark:bg-white/10 dark:text-white'
                          }`}
                        >
                          {pos.subject}
                        </span>
                        <span className={`text-[10px] ${active ? 'text-white/75' : 'text-[#64748B] dark:text-slate-400'}`}>
                          {pos.grades}
                        </span>
                      </div>
                      <h3 className="mt-2 font-['Space_Grotesk'] text-sm font-bold">{pos.title}</h3>
                      <p className={`mt-1 text-[11px] ${active ? 'text-white/75' : 'text-[#64748B] dark:text-slate-400'}`}>
                        {pos.experience}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* HR CONTACT */}
            <div className="rounded-2xl border border-[#061F48]/10 bg-white p-6 dark:border-white/10 dark:bg-[#0B2042]">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#9A6B0C] dark:text-[#ECC76A]">
                <Mail className="h-4 w-4" /> Recruitment Contact
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#526075] dark:text-slate-300">
                For roles not listed above, you may email your CV directly to our recruitment mailbox:
              </p>
              <div className="mt-4 space-y-2">
                <a
                  href={`mailto:${CME_CONTACT.careersEmail}`}
                  className="flex items-center justify-between rounded-xl border border-[#061F48]/10 bg-[#FAF8F2] p-3 text-xs font-bold hover:border-[#D09515] dark:border-white/10 dark:bg-[#071834]"
                >
                  <span>{CME_CONTACT.careersEmail}</span>
                  <ChevronRight className="h-4 w-4 text-[#9A6B0C] dark:text-[#ECC76A]" />
                </a>
                <a
                  href={`mailto:${CME_CONTACT.email}`}
                  className="flex items-center justify-between rounded-xl border border-[#061F48]/10 bg-[#FAF8F2] p-3 text-xs font-bold hover:border-[#D09515] dark:border-white/10 dark:bg-[#071834]"
                >
                  <span className="truncate">{CME_CONTACT.email}</span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#9A6B0C] dark:text-[#ECC76A]" />
                </a>
              </div>
              <p className="mt-4 flex items-start gap-2 rounded-xl bg-[#F7EED3]/60 p-3 text-[11px] leading-relaxed text-[#475569] dark:bg-white/5 dark:text-slate-300">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A6B0C] dark:text-[#ECC76A]" />
                Shortlisted candidates are invited for a brief demo class on our online whiteboard.
              </p>
            </div>
          </div>

          {/* RIGHT: ROLE SUMMARY & APPLICATION FORM */}
          <div id="apply-form" className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-[#061F48]/10 bg-white p-6 dark:border-white/10 dark:bg-[#0B2042] sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#061F48]/10 pb-4 dark:border-white/10">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A6B0C] dark:text-[#ECC76A]">
                    {activePosObj.type}
                  </p>
                  <h2 className="mt-1 font-['Space_Grotesk'] text-xl font-bold">
                    {activePosObj.title}
                  </h2>
                </div>
                <span className="rounded-lg bg-[#F8F5ED] px-3 py-1 text-[11px] font-semibold text-[#526075] dark:bg-white/10 dark:text-slate-200">
                  {activePosObj.compensation}
                </span>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#526075] dark:text-slate-300 sm:text-sm">
                {activePosObj.description}
              </p>
              <h3 className="mt-5 text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                Key Requirements
              </h3>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-[#334155] dark:text-slate-200">
                {activePosObj.requirements.map((req) => (
                  <li key={req}>{req}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#061F48]/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0B2042] sm:p-8">
              <div className="border-b border-[#061F48]/10 pb-4 dark:border-white/10">
                <h2 className="font-['Space_Grotesk'] text-lg font-bold">
                  Faculty Application Form
                </h2>
                <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400">
                  Applying for: <strong>{activePosObj.title}</strong>
                </p>
              </div>

              {success && (
                <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200">
                  <div className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />
                    Application submitted successfully
                  </div>
                  <p className="mt-1.5 leading-relaxed">
                    Your profile has been saved for HR review. You can view your submitted reference below.
                  </p>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-semibold text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="car-name" className={labelClass}>
                      Full Legal Name *
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#64748B]" />
                      <input
                        id="car-name"
                        type="text"
                        required
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="As on ID document"
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="car-email" className={labelClass}>
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#64748B]" />
                      <input
                        id="car-email"
                        type="email"
                        required
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="car-phone" className={labelClass}>
                      Phone / WhatsApp *
                    </label>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#64748B]" />
                      <input
                        id="car-phone"
                        type="tel"
                        required
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 98765 43210"
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="car-exp" className={labelClass}>
                      Experience (Years) *
                    </label>
                    <div className="relative">
                      <Calendar className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#64748B]" />
                      <input
                        id="car-exp"
                        type="number"
                        required
                        min="0"
                        max="40"
                        name="experience"
                        value={formData.experience}
                        onChange={handleInputChange}
                        placeholder="e.g. 3"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="car-subject" className={labelClass}>
                      Primary Subject
                    </label>
                    <div className="relative">
                      <BookOpen className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#64748B]" />
                      <select
                        id="car-subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className={inputClass}
                      >
                        <option value="Physics">Physics</option>
                        <option value="Chemistry">Chemistry</option>
                        <option value="Biology">Biology</option>
                        <option value="Mathematics">Mathematics</option>
                        <option value="General Science">General Science</option>
                        <option value="Social Science">Social Science</option>
                        <option value="English">English</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="car-grades" className={labelClass}>
                      Target Grades
                    </label>
                    <div className="relative">
                      <GraduationCap className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#64748B]" />
                      <select
                        id="car-grades"
                        name="grades"
                        value={formData.grades}
                        onChange={handleInputChange}
                        className={inputClass}
                      >
                        <option value="Classes 6-8">Middle School (Classes 6–8)</option>
                        <option value="Classes 9-10">High School (Classes 9–10)</option>
                        <option value="Classes 11-12">Senior Secondary (Classes 11–12 / JEE / NEET)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="car-aadhaar" className={labelClass}>
                    12-Digit Aadhaar Number *
                  </label>
                  <div className="relative">
                    <CreditCard className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#64748B]" />
                    <input
                      id="car-aadhaar"
                      type="text"
                      required
                      maxLength={12}
                      pattern="\d{12}"
                      name="aadhaarNumber"
                      value={formData.aadhaarNumber}
                      onChange={handleInputChange}
                      placeholder="12-digit Aadhaar number"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* RESUME */}
                <div>
                  <span className={labelClass}>CV / Resume (PDF, DOCX) *</span>
                  {!resumeFile ? (
                    <label className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-[#061F48]/15 bg-[#FAF8F2] p-5 text-center transition-colors hover:border-[#D09515] dark:border-white/15 dark:bg-[#071834]">
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => handleFileChange(e, setResumeFile)}
                        className="sr-only"
                      />
                      <Upload className="h-5 w-5 text-[#9A6B0C] dark:text-[#ECC76A]" />
                      <span className="mt-2 text-xs font-bold">Click to upload resume</span>
                      <span className="mt-0.5 text-[10px] text-[#64748B] dark:text-slate-400">
                        Max 2 MB recommended
                      </span>
                    </label>
                  ) : (
                    <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-500/30 dark:bg-emerald-500/10">
                      <div className="flex min-w-0 items-center gap-2">
                        <FileCheck className="h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold">{resumeFile.name}</p>
                          <p className="text-[10px] text-[#64748B] dark:text-slate-400">{resumeFile.size}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setResumeFile(null)}
                        aria-label="Remove resume"
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-100 dark:text-red-400 dark:hover:bg-red-500/15 cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* DEMO VIDEO */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="car-video-link" className={labelClass}>
                      Demo Lecture Link (optional)
                    </label>
                    <div className="relative">
                      <Video className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#64748B]" />
                      <input
                        id="car-video-link"
                        type="url"
                        name="demoVideoLink"
                        value={formData.demoVideoLink}
                        onChange={handleInputChange}
                        placeholder="YouTube, Drive, or Loom URL"
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <span className={labelClass}>Or Upload Video File</span>
                    {!demoVideoFile ? (
                      <label className="flex h-[40px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#061F48]/20 bg-[#FAF8F2] text-xs font-semibold hover:border-[#D09515] dark:border-white/20 dark:bg-[#071834]">
                        <input
                          type="file"
                          accept="video/*"
                          onChange={(e) => handleFileChange(e, setDemoVideoFile)}
                          className="sr-only"
                        />
                        <Upload className="h-3.5 w-3.5 text-[#9A6B0C] dark:text-[#ECC76A]" />
                        <span>Upload MP4 / MOV</span>
                      </label>
                    ) : (
                      <div className="flex h-[40px] items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 text-xs dark:border-emerald-500/30 dark:bg-emerald-500/10">
                        <span className="truncate font-bold">{demoVideoFile.name}</span>
                        <button
                          type="button"
                          onClick={() => setDemoVideoFile(null)}
                          aria-label="Remove video"
                          className="text-red-600 cursor-pointer"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* AADHAAR FILE */}
                <div>
                  <span className={labelClass}>Aadhaar Scan / Copy (JPG, PNG, PDF) *</span>
                  {!aadhaarFile ? (
                    <label className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-[#061F48]/15 bg-[#FAF8F2] p-5 text-center transition-colors hover:border-[#D09515] dark:border-white/15 dark:bg-[#071834]">
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => handleFileChange(e, setAadhaarFile)}
                        className="sr-only"
                      />
                      <CreditCard className="h-5 w-5 text-[#9A6B0C] dark:text-[#ECC76A]" />
                      <span className="mt-2 text-xs font-bold">Click to upload ID copy</span>
                      <span className="mt-0.5 text-[10px] text-[#64748B] dark:text-slate-400">
                        Used only for applicant identity verification
                      </span>
                    </label>
                  ) : (
                    <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-500/30 dark:bg-emerald-500/10">
                      <div className="flex min-w-0 items-center gap-2">
                        <FileCheck className="h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold">{aadhaarFile.name}</p>
                          <p className="text-[10px] text-[#64748B] dark:text-slate-400">{aadhaarFile.size}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAadhaarFile(null)}
                        aria-label="Remove Aadhaar file"
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-100 dark:text-red-400 dark:hover:bg-red-500/15 cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label htmlFor="car-cover" className={labelClass}>
                    Teaching Approach / Brief Note
                  </label>
                  <textarea
                    id="car-cover"
                    name="coverLetter"
                    value={formData.coverLetter}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Briefly describe your teaching approach and how you help students build conceptual clarity."
                    className="w-full rounded-xl border border-[#061F48]/12 bg-[#FAF8F2] p-3.5 text-xs font-medium text-[#061F48] focus:border-[#D09515] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#071834] dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#061F48] text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#0D326D] disabled:opacity-60 dark:bg-[#D09515] dark:text-[#061F48] cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? 'Submitting...' : `Submit Application for ${activePosObj.title}`}</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* SUBMITTED APPLICATIONS LOG */}
        {submittedApplications.length > 0 && (
          <section
            id="my-applications"
            className="mt-14 rounded-2xl border border-[#061F48]/10 bg-white p-6 dark:border-white/10 dark:bg-[#0B2042] sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#061F48]/10 pb-4 dark:border-white/10">
              <div className="flex items-center gap-2">
                <History className="h-5 w-5 text-[#9A6B0C] dark:text-[#ECC76A]" />
                <h2 className="font-['Space_Grotesk'] text-lg font-bold">
                  My Submitted Applications
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmittedApplications([]);
                  localStorage.removeItem('cme_careers_submissions');
                }}
                className="text-xs font-bold text-red-600 hover:underline dark:text-red-400 cursor-pointer"
              >
                Clear Local Log
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {submittedApplications.map((app, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#061F48]/10 bg-[#FAF8F2] p-4 dark:border-white/10 dark:bg-[#071834]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="inline-block rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                        Ref: {app.referenceId}
                      </span>
                      <h3 className="mt-1.5 text-sm font-bold">
                        {app.positionTitle} — {app.fullName}
                      </h3>
                      <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                        Submitted: {new Date(app.submittedAt).toLocaleString()}
                      </p>
                    </div>
                    <span className="rounded-full bg-[#F7EED3] px-3 py-1 text-[10px] font-bold text-[#8F650D] dark:bg-[#D09515]/20 dark:text-[#ECC76A]">
                      {app.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
