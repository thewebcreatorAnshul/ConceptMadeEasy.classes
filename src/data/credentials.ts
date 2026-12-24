/**
 * OFFICIAL CREDENTIALS & COMPLIANCE CONFIGURATION
 * ---------------------------------------------------------------------------
 * Single source of truth for Concept Made Easy Classes (CME) registrations,
 * standards, and disclosures.
 *
 * IMPORTANT VERIFICATION NOTICE:
 * No MSME/Udyam certificate, ISO certificate, or CDP disclosure document was
 * found in the repository during the website audit. All unverified fields are
 * intentionally set to `null` and `isVerified: false`.
 *
 * Before publishing verified claims, the owner should supply the official
 * details below (and place scanned certificate images in `/public/credentials/`
 * if displaying them publicly).
 */

export type CredentialKey = 'msme' | 'iso' | 'cdp';

export interface CredentialItem {
  key: CredentialKey;
  shortLabel: string;
  title: string;
  category: string;
  /** Only set to `true` once backed by official documentation. */
  isVerified: boolean;
  /** Human-readable status badge shown publicly. */
  statusLabel: string;
  /** Official standard or scheme name, e.g. "Udyam Registration (MSME)" or "ISO 9001:2015". */
  officialName: string | null;
  /** Official registration / certificate / disclosure ID. Leave `null` until verified. */
  referenceNumber: string | null;
  /** Issuing body or ministry (e.g. Ministry of Micro, Small and Medium Enterprises). */
  issuingBody: string | null;
  /** Certificate or disclosure validity / reporting year (e.g. "Valid until …" or "2026 Disclosure"). */
  validityOrCycle: string | null;
  /** Optional public URL to verify the credential. */
  verificationUrl: string | null;
  /** Optional path under `/public` to an authentic certificate image. */
  documentImage: string | null;
  /** Plain-language explanation of what this credential category means. */
  description: string;
  /** Guidance note displayed when details are still awaiting owner confirmation. */
  pendingNote: string;
}

export const CME_CREDENTIALS: CredentialItem[] = [
  {
    key: 'msme',
    shortLabel: 'MSME',
    title: 'MSME Registration',
    category: 'Business Registration',
    isVerified: false,
    statusLabel: 'Details awaiting verification',
    officialName: null, // Owner: e.g. 'Udyam Registration — Ministry of MSME, Government of India'
    referenceNumber: null, // Owner: e.g. 'UDYAM-XX-00-0000000'
    issuingBody: null, // Owner: e.g. 'Ministry of Micro, Small and Medium Enterprises'
    validityOrCycle: null, // Owner: e.g. 'Registered on DD MMM YYYY'
    verificationUrl: null, // Owner: official verification link if applicable
    documentImage: null, // Owner: e.g. '/credentials/msme-udyam.pdf'
    description:
      'Formal registration under India’s Ministry of Micro, Small and Medium Enterprises establishes a recognised business identity for small and growing enterprises.',
    pendingNote:
      'Official Udyam registration number, enterprise category, and issue date can be added in src/data/credentials.ts once documentation is confirmed.',
  },
  {
    key: 'iso',
    shortLabel: 'ISO',
    title: 'ISO Management Standard',
    category: 'Quality & Process Standard',
    isVerified: false,
    statusLabel: 'Details awaiting verification',
    officialName: null, // Owner: exact ISO standard, e.g. 'ISO 9001:2015'
    referenceNumber: null, // Owner: certificate number
    issuingBody: null, // Owner: issuing certification body
    validityOrCycle: null, // Owner: issue & expiry date
    verificationUrl: null,
    documentImage: null, // Owner: e.g. '/credentials/iso-certificate.jpg'
    description:
      'ISO certification demonstrates that an organisation’s documented processes are audited against a specific international management standard by an accredited certification body.',
    pendingNote:
      'Exact ISO standard, certificate number, issuing body, and validity dates can be published in src/data/credentials.ts after verifying the certificate copy.',
  },
  {
    key: 'cdp',
    shortLabel: 'CDP',
    title: 'CDP Disclosure & Status',
    category: 'Environmental Disclosure',
    isVerified: false,
    statusLabel: 'Details awaiting verification',
    officialName: null, // Owner: official CDP programme / disclosure name (CDP is a disclosure platform, not automatically a certification)
    referenceNumber: null, // Owner: disclosure or participant reference, if any
    issuingBody: null, // Owner: e.g. 'CDP' (confirm exact entity / programme context)
    validityOrCycle: null, // Owner: reporting year or participation cycle
    verificationUrl: null,
    documentImage: null,
    description:
      'CDP refers to an international disclosure or programme status rather than an automatic certification. We list the exact official name and participation status only once verified.',
    pendingNote:
      'Confirm the exact official name of the CDP status, participation, disclosure, or recognition—and the applicable cycle—in src/data/credentials.ts.',
  },
];

/**
 * Helper used to check whether all credentials are verified or still pending owner data.
 */
export function hasAnyVerifiedCredential(): boolean {
  return CME_CREDENTIALS.some((item) => item.isVerified);
}

/**
 * Verified organisational contact details already present in the repository.
 */
export const CME_CONTACT = {
  brandName: 'Concept Made Easy Classes',
  shortName: 'CME',
  tagline: 'Understand. Learn. Succeed.',
  email: 'conceptmadeeasyclasses@gmail.com',
  careersEmail: 'careers@conceptmadeeasy.in',
  primaryPhoneDisplay: '+91 81037 23533',
  primaryPhoneHref: 'tel:+918103723533',
  primaryPhoneOwner: 'Pranjal Agrawal',
  secondaryPhoneDisplay: '+91 83185 52287',
  secondaryPhoneHref: 'tel:+918318552287',
  secondaryPhoneOwner: 'Gauri Gupta',
  whatsappNumber: '918103723533',
  internshipPortalUrl: 'https://cme-internship-portal.vercel.app',
  hoursSummary: '9:00 AM – 12:00 PM IST (flexible batch slots available)',
  deliveryMode: 'Live online classes across India',
  hqNote: 'Online-first organisation operating from Bengaluru, Karnataka, with faculty coordinating across India.',
} as const;

/**
 * OFFICIAL CREDENTIALS FOR INTERACTIVE LOOKUP & EXTERNAL VERIFICATION
 * ---------------------------------------------------------------------------
 * Single source of truth for the "Verify & Lookup Official Credentials"
 * component. Field names and values are preserved verbatim.
 */
interface BaseOfficialCredential {
  id: string;
  name: string;
  type: string;
  authority: string;
  verifyUrl: string;
}

export interface MsmeCredential extends BaseOfficialCredential {
  kind: 'msme';
  classificationYear: string;
  incorporationDate: string;
  registrationDate: string;
  activity: string;
  address: string;
  email: string;
}

export interface IsoCredential extends BaseOfficialCredential {
  kind: 'iso';
  scope: string;
  certificationDate: string;
  surveillanceDates: string;
  recertificationDue: string;
}

export interface CpdCredential extends BaseOfficialCredential {
  kind: 'cpd';
  issueDate: string;
}

export type OfficialCredential = MsmeCredential | IsoCredential | CpdCredential;

export const OFFICIAL_CREDENTIALS: readonly OfficialCredential[] = [
  {
    kind: 'msme',
    id: 'UDYAM-CG-02-0075684',
    name: 'Concept Made Easy Classes (CME)',
    type: 'MSME (Udyam) Registered Enterprise - Micro',
    classificationYear: '2026-27',
    incorporationDate: '31/08/2026',
    registrationDate: '02/10/2026',
    activity: '85491 - Academic tutoring services (Services)',
    authority: 'Ministry of MSME, Govt. of India (DIC Bilaspur / MSME-DFO Raipur)',
    address: 'Flat 205, Vastu Shikhar, Sakari, Bilaspur, Chhattisgarh - 495003',
    email: 'conceptmadeeasyclasses@gmail.com',
    verifyUrl: 'https://udyamregistration.gov.in',
  },
  {
    kind: 'iso',
    id: 'QVAUSA11463010202026',
    name: 'Concept Made Easy Classes',
    type: 'ISO 9001:2015 (Quality Management System)',
    scope: 'Education, Technical Training',
    certificationDate: '30/10/2026',
    surveillanceDates: '1st: 29/10/2027 | 2nd: 29/10/2028',
    recertificationDue: '29/10/2029',
    authority: 'QVA Certification (Accredited by GAAFS.US)',
    verifyUrl: 'https://www.gaafs.us',
  },
  {
    kind: 'cpd',
    id: '791481',
    name: 'Concept Made Easy Classes',
    type: 'Approved CPD Provider',
    issueDate: '12/11/2026',
    authority: 'The CPD Group (UK)',
    verifyUrl: 'https://thecpdregister.com',
  },
] as const;

export const CREDENTIAL_LABELS: Record<OfficialCredential['kind'], { tabLabel: string; indicator: string }> = {
  msme: { tabLabel: 'MSME / Udyam', indicator: 'MSME Registered' },
  iso: { tabLabel: 'ISO 9001:2015', indicator: 'ISO 9001:2015' },
  cpd: { tabLabel: 'The CPD Group', indicator: 'Approved CPD Provider' },
};
