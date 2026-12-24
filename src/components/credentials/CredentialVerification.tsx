import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Award,
  Briefcase,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Copy,
  ExternalLink,
  Globe2,
  Hash,
  Info,
  Mail,
  MapPin,
  Search,
  ShieldCheck,
  Tag,
  X,
} from 'lucide-react';
import {
  CREDENTIAL_LABELS,
  OFFICIAL_CREDENTIALS,
  type OfficialCredential,
} from '../../data/credentials';

type ToastState = {
  message: string;
  tone: 'success' | 'warning';
} | null;

interface DetailField {
  label: string;
  value: string;
  icon: React.ElementType;
  href?: string;
  fullWidth?: boolean;
}

const CREDENTIAL_ICONS: Record<OfficialCredential['kind'], React.ElementType> = {
  msme: Building2,
  iso: Award,
  cpd: Globe2,
};

function getCredentialFields(credential: OfficialCredential): DetailField[] {
  switch (credential.kind) {
    case 'msme':
      return [
        {
          label: 'Issuing Authority',
          value: credential.authority,
          icon: ShieldCheck,
          fullWidth: true,
        },
        {
          label: 'Classification Year',
          value: credential.classificationYear,
          icon: Tag,
        },
        {
          label: 'Enterprise Activity',
          value: credential.activity,
          icon: Briefcase,
        },
        {
          label: 'Date of Incorporation',
          value: credential.incorporationDate,
          icon: CalendarDays,
        },
        {
          label: 'Date of Registration',
          value: credential.registrationDate,
          icon: CalendarDays,
        },
        {
          label: 'Registered Address',
          value: credential.address,
          icon: MapPin,
          fullWidth: true,
        },
        {
          label: 'Official Email',
          value: credential.email,
          icon: Mail,
          href: `mailto:${credential.email}`,
          fullWidth: true,
        },
      ];
    case 'iso':
      return [
        {
          label: 'Issuing Authority',
          value: credential.authority,
          icon: ShieldCheck,
          fullWidth: true,
        },
        {
          label: 'Scope',
          value: credential.scope,
          icon: Briefcase,
        },
        {
          label: 'Certification Date',
          value: credential.certificationDate,
          icon: CalendarDays,
        },
        {
          label: 'Surveillance Dates',
          value: credential.surveillanceDates,
          icon: Clock3,
        },
        {
          label: 'Recertification Due',
          value: credential.recertificationDue,
          icon: CalendarDays,
        },
      ];
    case 'cpd':
      return [
        {
          label: 'Issuing Authority',
          value: credential.authority,
          icon: ShieldCheck,
          fullWidth: true,
        },
        {
          label: 'Issue Date',
          value: credential.issueDate,
          icon: CalendarDays,
        },
      ];
  }
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy fallback below.
    }
  }

  if (typeof document === 'undefined') {
    return false;
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

interface CredentialVerificationProps {
  className?: string;
}

export default function CredentialVerification({ className = '' }: CredentialVerificationProps) {
  const [selectedKind, setSelectedKind] = useState<OfficialCredential['kind']>('msme');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState>(null);

  const toastTimerRef = useRef<number | null>(null);
  const copiedTimerRef = useRef<number | null>(null);
  const tabRefs = useRef<Record<OfficialCredential['kind'], HTMLButtonElement | null>>({
    msme: null,
    iso: null,
    cpd: null,
  });

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
      if (copiedTimerRef.current !== null) window.clearTimeout(copiedTimerRef.current);
    };
  }, []);

  const showToast = (message: string, tone: 'success' | 'warning') => {
    setToast({ message, tone });
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2800);
  };

  const trimmedQuery = searchQuery.trim();
  const matchedCredential = useMemo(() => {
    if (!trimmedQuery) return null;
    const normalized = trimmedQuery.toLowerCase();
    return OFFICIAL_CREDENTIALS.find((cred) => cred.id.toLowerCase() === normalized) ?? null;
  }, [trimmedQuery]);

  const activeCredential = useMemo(() => {
    return (
      OFFICIAL_CREDENTIALS.find((cred) => cred.kind === selectedKind) ?? OFFICIAL_CREDENTIALS[0]
    );
  }, [selectedKind]);

  const isInvalidSearch = trimmedQuery.length > 0 && matchedCredential === null;
  const ActiveIcon = CREDENTIAL_ICONS[activeCredential.kind];
  const detailFields = useMemo(() => getCredentialFields(activeCredential), [activeCredential]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchQuery(value);
    const normalized = value.trim().toLowerCase();
    if (!normalized) return;
    const found = OFFICIAL_CREDENTIALS.find((cred) => cred.id.toLowerCase() === normalized);
    if (found) {
      setSelectedKind(found.kind);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    const lastIndex = OFFICIAL_CREDENTIALS.length - 1;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') {
      nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = currentIndex === 0 ? lastIndex : currentIndex - 1;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = lastIndex;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextKind = OFFICIAL_CREDENTIALS[nextIndex].kind;
      setSelectedKind(nextKind);
      tabRefs.current[nextKind]?.focus();
    }
  };

  const handleCopy = async (id: string, portalContext = false) => {
    const succeeded = await copyTextToClipboard(id);
    if (succeeded) {
      setCopiedId(id);
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
      copiedTimerRef.current = window.setTimeout(() => {
        setCopiedId(null);
        copiedTimerRef.current = null;
      }, 2400);
      showToast(
        portalContext ? 'Copied! Opening official portal in a new tab.' : 'Copied!',
        'success',
      );
    } else {
      showToast(
        portalContext
          ? 'Could not copy ID automatically. The official portal is opening in a new tab.'
          : 'Could not copy automatically. Please select and copy the ID manually.',
        'warning',
      );
    }
  };

  const isCopied = copiedId === activeCredential.id;

  return (
    <section
      aria-labelledby="credential-verification-heading"
      className={`relative rounded-3xl border border-[#061F48]/12 bg-white p-5 shadow-[0_12px_40px_rgba(6,31,72,0.05)] dark:border-white/10 dark:bg-[#0B2042] sm:p-8 lg:p-10 ${className}`}
    >
      {/* Header Section */}
      <div className="border-b border-[#061F48]/10 pb-6 dark:border-white/10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A6B0C] dark:text-[#ECC76A]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Official Credentials &amp; Registrations
            </p>
            <h2
              id="credential-verification-heading"
              className="mt-2 font-['Space_Grotesk'] text-2xl font-bold tracking-[-0.025em] text-[#061F48] dark:text-white sm:text-3xl"
            >
              Verify &amp; Lookup Official Credentials
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#526075] dark:text-slate-300">
              Explore the official registration and accreditation details of Concept Made Easy
              Classes. Search using a credential ID or select a certification to view its
              registration information and official verification portal.
            </p>
          </div>

          <ul
            aria-label="Registered credential categories"
            className="flex flex-wrap gap-2 lg:justify-end"
          >
            {OFFICIAL_CREDENTIALS.map((credential) => {
              const Icon = CREDENTIAL_ICONS[credential.kind];
              return (
                <li
                  key={credential.kind}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#061F48]/10 bg-[#F8F5ED] px-3 py-1.5 text-[11px] font-semibold text-[#061F48] dark:border-white/12 dark:bg-white/5 dark:text-slate-200"
                >
                  <Icon
                    className="h-3.5 w-3.5 shrink-0 text-[#9A6B0C] dark:text-[#ECC76A]"
                    aria-hidden="true"
                  />
                  <span>{CREDENTIAL_LABELS[credential.kind].indicator}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Quick ID Search & Synchronized Selector */}
      <div className="mt-6 grid gap-4 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <label
            htmlFor="credential-id-search"
            className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#526075] dark:text-slate-300"
          >
            Quick ID Search
          </label>
          <div className="relative mt-2">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B] dark:text-slate-400"
              aria-hidden="true"
            />
            <input
              id="credential-id-search"
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Enter or paste your Credential ID..."
              autoComplete="off"
              spellCheck={false}
              aria-invalid={isInvalidSearch}
              aria-describedby="credential-search-status"
              className={`h-11 w-full rounded-xl border bg-[#FAF8F2] pl-10 pr-10 font-mono text-xs text-[#061F48] placeholder:font-sans placeholder:text-[#64748B] transition-colors focus:bg-white focus:outline-none focus:ring-2 dark:bg-[#071834] dark:text-white dark:placeholder:text-slate-400 dark:focus:bg-[#0A2044] sm:text-sm ${
                isInvalidSearch
                  ? 'border-amber-500/70 focus:border-amber-600 focus:ring-amber-500/20 dark:border-amber-400/60'
                  : matchedCredential
                    ? 'border-[#D09515]/70 focus:border-[#D09515] focus:ring-[#D09515]/20'
                    : 'border-[#061F48]/15 focus:border-[#061F48]/40 focus:ring-[#061F48]/10 dark:border-white/15 dark:focus:border-[#ECC76A]/60 dark:focus:ring-[#ECC76A]/15'
              }`}
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={handleClearSearch}
                aria-label="Clear credential ID search"
                className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-[#061F48]/8 hover:text-[#061F48] dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <div id="credential-search-status" aria-live="polite" className="mt-2 min-h-[1.25rem]">
            {matchedCredential && (
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#061F48] dark:text-[#ECC76A]">
                <CheckCircle2
                  className="h-3.5 w-3.5 shrink-0 text-[#9A6B0C] dark:text-[#ECC76A]"
                  aria-hidden="true"
                />
                <span>
                  Record located: {CREDENTIAL_LABELS[matchedCredential.kind].tabLabel}. Review
                  details below or open the official portal.
                </span>
              </p>
            )}
            {isInvalidSearch && (
              <p className="inline-flex items-start gap-1.5 text-xs font-medium text-amber-800 dark:text-amber-300">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  No matching credential ID found. Enter one of CME’s three official IDs or pick a
                  certification from the selector.
                </span>
              </p>
            )}
          </div>
        </div>

        {/* Synchronized Dropdown Control */}
        <div className="lg:col-span-5">
          <label
            htmlFor="credential-select"
            className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#526075] dark:text-slate-300"
          >
            Select Certification
          </label>
          <select
            id="credential-select"
            value={selectedKind}
            onChange={(event) => setSelectedKind(event.target.value as OfficialCredential['kind'])}
            className="mt-2 h-11 w-full cursor-pointer rounded-xl border border-[#061F48]/15 bg-[#FAF8F2] px-3.5 text-sm font-semibold text-[#061F48] transition-colors focus:border-[#061F48]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#061F48]/10 dark:border-white/15 dark:bg-[#071834] dark:text-white dark:focus:border-[#ECC76A]/60 dark:focus:bg-[#0A2044] dark:focus:ring-[#ECC76A]/15"
          >
            {OFFICIAL_CREDENTIALS.map((credential) => (
              <option key={credential.kind} value={credential.kind}>
                {CREDENTIAL_LABELS[credential.kind].tabLabel}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Synchronized Tabs */}
      <div
        role="tablist"
        aria-label="Official credential records"
        className="mt-5 flex gap-2 overflow-x-auto pb-1"
      >
        {OFFICIAL_CREDENTIALS.map((credential, index) => {
          const Icon = CREDENTIAL_ICONS[credential.kind];
          const isSelected = credential.kind === selectedKind;
          return (
            <button
              key={credential.kind}
              ref={(node) => {
                tabRefs.current[credential.kind] = node;
              }}
              id={`credential-tab-${credential.kind}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`credential-panel-${credential.kind}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelectedKind(credential.kind)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-xl border px-4 text-xs font-bold whitespace-nowrap transition-colors focus:outline-none focus:ring-2 focus:ring-[#D09515]/40 sm:text-[13px] ${
                isSelected
                  ? 'border-[#061F48] bg-[#061F48] text-white dark:border-[#D09515] dark:bg-[#D09515] dark:text-[#061F48]'
                  : 'border-[#061F48]/12 bg-[#FAF8F2] text-[#334155] hover:border-[#D09515]/50 hover:text-[#061F48] dark:border-white/12 dark:bg-[#071834] dark:text-slate-300 dark:hover:border-[#ECC76A]/45 dark:hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{CREDENTIAL_LABELS[credential.kind].tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Detail Card */}
      <div
        id={`credential-panel-${activeCredential.kind}`}
        role="tabpanel"
        aria-labelledby={`credential-tab-${activeCredential.kind}`}
        className="mt-5 overflow-hidden rounded-2xl border border-[#061F48]/12 bg-[#FAF8F2] dark:border-white/12 dark:bg-[#071834]"
      >
        {/* Top Record Header */}
        <div className="border-b border-[#061F48]/10 bg-white/80 p-5 dark:border-white/10 dark:bg-[#0A2044] sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex min-w-0 items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D09515]/30 bg-[#F7EED3] text-[#8F650D] dark:border-[#D09515]/35 dark:bg-[#D09515]/15 dark:text-[#ECC76A]">
                <ActiveIcon className="h-5.5 w-5.5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A6B0C] dark:text-[#ECC76A]">
                  {CREDENTIAL_LABELS[activeCredential.kind].tabLabel}
                </p>
                <h3 className="mt-1 break-words font-['Space_Grotesk'] text-xl font-bold leading-snug text-[#061F48] dark:text-white">
                  {activeCredential.name}
                </h3>
                <p className="mt-1 break-words text-sm text-[#526075] dark:text-slate-300">
                  {activeCredential.type}
                </p>
              </div>
            </div>

            <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#061F48]/12 bg-[#F8F5ED] px-3 py-1 text-[11px] font-semibold text-[#061F48] dark:border-white/15 dark:bg-white/5 dark:text-slate-200">
              <ShieldCheck
                className="h-3.5 w-3.5 text-[#9A6B0C] dark:text-[#ECC76A]"
                aria-hidden="true"
              />
              {CREDENTIAL_LABELS[activeCredential.kind].indicator}
            </span>
          </div>

          {/* Emphasized Credential ID Bar */}
          <div className="mt-5 flex flex-col gap-3 rounded-xl border border-[#D09515]/30 bg-[#F8F5ED] p-4 dark:border-[#D09515]/30 dark:bg-[#06142B] sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#64748B] dark:text-slate-400">
                <Hash className="h-3.5 w-3.5 text-[#9A6B0C] dark:text-[#ECC76A]" aria-hidden="true" />
                Registration / Certificate ID
              </p>
              <p className="mt-1 break-all font-mono text-base font-bold tracking-[0.04em] text-[#061F48] dark:text-[#F2CE74] sm:text-lg">
                {activeCredential.id}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void handleCopy(activeCredential.id)}
              aria-label={`Copy credential ID ${activeCredential.id}`}
              className={`inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border px-3.5 text-xs font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-[#D09515]/40 ${
                isCopied
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-500/15 dark:text-emerald-300'
                  : 'border-[#061F48]/15 bg-white text-[#061F48] hover:border-[#D09515]/60 dark:border-white/15 dark:bg-[#0B2042] dark:text-white dark:hover:border-[#ECC76A]/50'
              }`}
            >
              {isCopied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Structured Details Grid */}
        <dl className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
          {detailFields.map((field) => {
            const FieldIcon = field.icon;
            return (
              <div
                key={field.label}
                className={`min-w-0 rounded-xl border border-[#061F48]/8 bg-white p-4 dark:border-white/8 dark:bg-[#0B2042] ${
                  field.fullWidth ? 'sm:col-span-2' : ''
                }`}
              >
                <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#64748B] dark:text-slate-400">
                  <FieldIcon
                    className="h-3.5 w-3.5 shrink-0 text-[#9A6B0C] dark:text-[#ECC76A]"
                    aria-hidden="true"
                  />
                  <span>{field.label}</span>
                </dt>
                <dd className="mt-1.5 break-words text-sm font-semibold leading-relaxed text-[#061F48] dark:text-white">
                  {field.href ? (
                    <a
                      href={field.href}
                      className="break-all underline decoration-[#D09515]/50 underline-offset-4 transition-colors hover:text-[#9A6B0C] dark:hover:text-[#ECC76A]"
                    >
                      {field.value}
                    </a>
                  ) : (
                    field.value
                  )}
                </dd>
              </div>
            );
          })}
        </dl>

        {/* Actions Footer */}
        <div className="border-t border-[#061F48]/10 bg-white/70 px-5 py-4 dark:border-white/10 dark:bg-[#0A2044]/70 sm:px-6 sm:py-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => void handleCopy(activeCredential.id)}
                className={`inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-5 text-xs font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-[#D09515]/40 sm:w-auto ${
                  isCopied
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-500/15 dark:text-emerald-300'
                    : 'border-[#061F48]/15 bg-white text-[#061F48] hover:border-[#D09515]/60 hover:bg-[#F8F5ED] dark:border-white/15 dark:bg-[#0B2042] dark:text-white dark:hover:border-[#ECC76A]/50'
                }`}
              >
                {isCopied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy ID</span>
                  </>
                )}
              </button>

              <a
                href={activeCredential.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  void handleCopy(activeCredential.id, true);
                }}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#061F48] px-5 text-xs font-bold text-white transition-colors hover:bg-[#0D326D] focus:outline-none focus:ring-2 focus:ring-[#D09515]/50 dark:bg-[#D09515] dark:text-[#061F48] dark:hover:bg-[#E4AD2E] sm:w-auto"
              >
                <span>Verify Officially</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p className="truncate text-[11px] font-medium text-[#64748B] dark:text-slate-400">
              Official portal:{' '}
              <span className="font-mono text-[#061F48] dark:text-slate-200">
                {activeCredential.verifyUrl.replace(/^https?:\/\//, '')}
              </span>
            </p>
          </div>

          <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-[#64748B] dark:text-slate-400">
            <Info
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A6B0C] dark:text-[#ECC76A]"
              aria-hidden="true"
            />
            <span>
              Clicking “Verify Officially” copies the ID to your clipboard and opens the external
              portal so you can independently look up this record. Opening the portal does not
              automatically verify the credential.
            </span>
          </p>
        </div>
      </div>

      {/* Transient Accessible Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 left-1/2 z-[120] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-semibold shadow-xl ${
            toast.tone === 'success'
              ? 'border-[#061F48]/15 bg-[#061F48] text-white dark:border-[#D09515]/40 dark:bg-[#0B2042]'
              : 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-400/40 dark:bg-amber-950 dark:text-amber-100'
          }`}
        >
          {toast.tone === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#ECC76A]" aria-hidden="true" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-300" aria-hidden="true" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </section>
  );
}
