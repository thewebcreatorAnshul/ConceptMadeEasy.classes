import React from 'react';
import { Award, Building2, CheckCircle2, Clock3, ExternalLink, FileCheck2, Globe2, Info } from 'lucide-react';
import { CME_CREDENTIALS, type CredentialItem } from '../data/credentials';

const iconMap: Record<CredentialItem['key'], React.ElementType> = {
  msme: Building2,
  iso: Award,
  cdp: Globe2,
};

interface CredentialsSectionProps {
  /** 'full' renders the dedicated card section; 'compact' renders a calm trust strip. */
  variant?: 'full' | 'compact';
  heading?: string;
  subheading?: string;
  className?: string;
}

export default function CredentialsSection({
  variant = 'full',
  heading = 'Registrations, Standards & Disclosures',
  subheading = 'Transparency matters when families choose an education partner. Below is the current verification status of CME’s MSME, ISO, and CDP records.',
  className = '',
}: CredentialsSectionProps) {
  const anyVerified = CME_CREDENTIALS.some((c) => c.isVerified);

  if (variant === 'compact') {
    return (
      <div
        className={`rounded-2xl border border-[#061F48]/10 bg-white px-5 py-4 dark:border-white/10 dark:bg-[#0B2042] ${className}`}
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F7EED3] text-[#8F650D] dark:bg-[#D09515]/15 dark:text-[#ECC76A]">
              <FileCheck2 className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#061F48] dark:text-white">
                Compliance &amp; Credentials
              </p>
              <p className="mt-0.5 text-xs text-[#526075] dark:text-slate-300">
                {anyVerified
                  ? 'Verified organisational records published alongside official documentation.'
                  : 'MSME, ISO, and CDP reference details are published only after document verification.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CME_CREDENTIALS.map((item) => {
              const Icon = iconMap[item.key];
              return (
                <div
                  key={item.key}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#061F48]/10 bg-[#F8F5ED] px-3 py-2 text-xs dark:border-white/10 dark:bg-white/5"
                >
                  <Icon className="h-3.5 w-3.5 text-[#9A6B0C] dark:text-[#ECC76A]" />
                  <span className="font-bold text-[#061F48] dark:text-white">{item.shortLabel}</span>
                  <span className="h-1 w-1 rounded-full bg-[#061F48]/25 dark:bg-white/30" />
                  <span
                    className={`text-[11px] font-semibold ${
                      item.isVerified
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-[#64748B] dark:text-slate-400'
                    }`}
                  >
                    {item.isVerified ? 'Verified' : 'Pending details'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <section
      aria-labelledby="credentials-heading"
      className={`rounded-3xl border border-[#061F48]/10 bg-white p-6 shadow-[0_12px_40px_rgba(6,31,72,0.04)] dark:border-white/10 dark:bg-[#0B2042] sm:p-8 lg:p-10 ${className}`}
    >
      <div className="flex flex-col gap-4 border-b border-[#061F48]/10 pb-6 dark:border-white/10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A6B0C] dark:text-[#ECC76A]">
            Credentials &amp; Transparency
          </p>
          <h2
            id="credentials-heading"
            className="mt-2 font-['Space_Grotesk'] text-2xl font-bold tracking-[-0.025em] text-[#061F48] dark:text-white sm:text-3xl"
          >
            {heading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#526075] dark:text-slate-300">
            {subheading}
          </p>
        </div>

        <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#061F48]/10 bg-[#F8F5ED] px-3.5 py-1.5 text-[11px] font-semibold text-[#061F48] dark:border-white/15 dark:bg-white/5 dark:text-slate-200 md:self-auto">
          {anyVerified ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Documentation-backed records</span>
            </>
          ) : (
            <>
              <Info className="h-3.5 w-3.5 text-[#9A6B0C] dark:text-[#ECC76A]" />
              <span>No unverified claims published</span>
            </>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {CME_CREDENTIALS.map((item) => {
          const Icon = iconMap[item.key];
          return (
            <article
              key={item.key}
              className="flex h-full flex-col rounded-2xl border border-[#061F48]/10 bg-[#FAF8F2] p-5 transition-colors hover:border-[#D09515]/45 dark:border-white/10 dark:bg-[#071834] sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D09515]/25 bg-white text-[#9A6B0C] shadow-sm dark:border-[#D09515]/30 dark:bg-[#0E264D] dark:text-[#ECC76A]">
                  <Icon className="h-5 w-5" />
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide ${
                    item.isVerified
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/20'
                      : 'bg-white text-[#526075] border border-[#061F48]/10 dark:bg-white/5 dark:text-slate-300 dark:border-white/10'
                  }`}
                >
                  {item.isVerified ? (
                    <CheckCircle2 className="h-3 w-3" />
                  ) : (
                    <Clock3 className="h-3 w-3" />
                  )}
                  {item.statusLabel}
                </span>
              </div>

              <div className="mt-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A6B0C] dark:text-[#ECC76A]">
                  {item.category}
                </p>
                <h3 className="mt-1 font-['Space_Grotesk'] text-lg font-bold tracking-tight text-[#061F48] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#526075] dark:text-slate-300">
                  {item.description}
                </p>
              </div>

              <dl className="mt-5 space-y-2 border-t border-[#061F48]/10 pt-4 text-xs dark:border-white/10">
                <div className="flex justify-between gap-2">
                  <dt className="text-[#64748B] dark:text-slate-400">Official name</dt>
                  <dd className="text-right font-semibold text-[#061F48] dark:text-white">
                    {item.officialName ?? 'To be confirmed'}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#64748B] dark:text-slate-400">Reference ID</dt>
                  <dd className="text-right font-mono text-[11px] font-semibold text-[#061F48] dark:text-white">
                    {item.referenceNumber ?? 'Not yet added'}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#64748B] dark:text-slate-400">Issuing body</dt>
                  <dd className="text-right font-semibold text-[#061F48] dark:text-white">
                    {item.issuingBody ?? 'To be confirmed'}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#64748B] dark:text-slate-400">Validity / cycle</dt>
                  <dd className="text-right font-semibold text-[#061F48] dark:text-white">
                    {item.validityOrCycle ?? 'To be confirmed'}
                  </dd>
                </div>
              </dl>

              <div className="mt-auto pt-4">
                {item.isVerified && item.verificationUrl ? (
                  <a
                    href={item.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#061F48] underline underline-offset-4 hover:text-[#9A6B0C] dark:text-[#ECC76A]"
                  >
                    Verify record <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : item.isVerified && item.documentImage ? (
                  <a
                    href={item.documentImage}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#061F48] underline underline-offset-4 hover:text-[#9A6B0C] dark:text-[#ECC76A]"
                  >
                    View certificate copy <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <p className="rounded-xl border border-dashed border-[#061F48]/15 bg-white/80 px-3 py-2 text-[11px] leading-relaxed text-[#64748B] dark:border-white/15 dark:bg-white/[0.03] dark:text-slate-400">
                    {item.pendingNote}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {!anyVerified && (
        <p className="mt-5 flex items-start gap-2 text-[11px] leading-relaxed text-[#64748B] dark:text-slate-400">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A6B0C] dark:text-[#ECC76A]" />
          <span>
            Note for prospective students and parents: We intentionally leave registration IDs, standards, and certificate logos blank until official documentation is attached for public verification. For confirmation of any registration or compliance record, please contact{' '}
            <a
              href="mailto:conceptmadeeasyclasses@gmail.com"
              className="font-semibold text-[#061F48] underline underline-offset-2 hover:text-[#9A6B0C] dark:text-[#ECC76A]"
            >
              conceptmadeeasyclasses@gmail.com
            </a>
            .
          </span>
        </p>
      )}
    </section>
  );
}
