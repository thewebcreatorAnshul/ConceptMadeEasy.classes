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
  isVerified: boolean;
  statusLabel: string;
  officialName: string;
  referenceNumber: string;
  issuingBody: string;
  validityOrCycle: string;
  verificationUrl: string;
  documentImage: string | null;
  description: string;
}

export const CME_CREDENTIALS: CredentialItem[] = [
  {
    key: 'msme',
    shortLabel: 'MSME',
    title: 'MSME Registration',
    category: 'Business Registration',
    isVerified: true,
    statusLabel: 'Verified / Registered',
    officialName: 'Concept Made Easy Classes (CME)',
    referenceNumber: 'UDYAM-CG-02-0075684',
    issuingBody: 'Ministry of MSME, Govt. of India (DIC Bilaspur / MSME-DFO Raipur)',
    validityOrCycle: 'Micro Enterprise (FY 2026–27) | Registered: 02 Oct 2026 (Incorporated: 31 Aug 2026)',
    verificationUrl: 'https://udyamregistration.gov.in',
    documentImage: null,
    description: 'Academic tutoring services (NIC 85491 – Education).',
  },
  {
    key: 'iso',
    shortLabel: 'ISO',
    title: 'ISO Management Standard',
    category: 'Quality & Process Standard',
    isVerified: true,
    statusLabel: 'Verified / Certified',
    officialName: 'Concept Made Easy Classes',
    referenceNumber: 'QVAUSA11463010202026',
    issuingBody: 'QVA Certification (Accredited by GAAFS.US)',
    validityOrCycle: 'Issued 30 Oct 2026 | Re-certification due 29 Oct 2029 (Surveillance: 29 Oct 2027 & 29 Oct 2028)',
    verificationUrl: 'https://www.gaafs.us',
    documentImage: null,
    description: 'ISO 9001:2015 (Quality Management System). Scope: Education, Technical Training.',
  },
  {
    key: 'cdp',
    shortLabel: 'CPD',
    title: 'The CPD Group Accreditation',
    category: 'Continuing Professional Development',
    isVerified: true,
    statusLabel: 'Verified / Approved',
    officialName: 'Concept Made Easy Classes',
    referenceNumber: '#791481',
    issuingBody: 'The CPD Group (UK)',
    validityOrCycle: 'Issued 12 Nov 2026',
    verificationUrl: 'https://thecpdregister.com',
    documentImage: null,
    description: 'Continuing Professional Development — Approved CPD Provider.',
  },
];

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
  registeredAddress: 'Flat 205, Vastu Shikhar, Sakari, Bilaspur, Chhattisgarh – 495003',
  hqNote: 'Flat 205, Vastu Shikhar, Sakari, Bilaspur, Chhattisgarh – 495003',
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
    type: 'Continuing Professional Development — Approved CPD Provider',
    issueDate: '12/11/2026',
    authority: 'The CPD Group (UK)',
    verifyUrl: 'https://thecpdregister.com',
  },
] as const;

export const CREDENTIAL_LABELS: Record<OfficialCredential['kind'], { tabLabel: string; indicator: string }> = {
  msme: { tabLabel: 'MSME / Udyam', indicator: 'MSME Registered' },
  iso: { tabLabel: 'ISO 9001:2015', indicator: 'ISO Certified' },
  cpd: { tabLabel: 'CPD', indicator: 'Approved CPD Provider' },
};
