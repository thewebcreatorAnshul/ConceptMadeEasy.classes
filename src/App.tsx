import React, { useEffect, useRef, useState } from 'react';
import {
  HashRouter as Router,
  Routes,
  Route,
  Link,
  NavLink,
  Navigate,
} from 'react-router-dom';
import {
  Menu,
  X,
  Mail,
  Phone,
  Clock,
  MapPin,
  ChevronRight,
  ChevronDown,
  Search,
  GraduationCap,
  Users,
  ShieldCheck,
  LogOut,
  LogIn,
  FileCheck2,
  ArrowUpRight,
} from 'lucide-react';

import ScrollToTop from './components/ScrollToTop';
import { CompactLogo } from './components/Logos';
import { CME_CONTACT, CME_CREDENTIALS } from './data/credentials';

// Page Imports
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import TestSeries from './pages/TestSeries';
import Scholarship from './pages/Scholarship';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import StudentPortal from './pages/StudentPortal';
import TeacherPortal from './pages/TeacherPortal';
import Legal from './pages/Legal';
import Careers from './pages/Careers';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import NotificationBell from './components/NotificationBell';
import FooterNewsletter from './components/FooterNewsletter';
import WhatsAppButton from './components/WhatsAppButton';
import CommandPalette from './components/CommandPalette';
import { FOUNDER_EMAILS } from './lib/portalAuth';
import { ThemeProvider } from './context/ThemeContext';
import ThemeToggle from './components/ThemeToggle';
import NetworkStatusIndicator from './components/NetworkStatusIndicator';
import StartupLoadingScreen from './components/StartupLoadingScreen';

const PRIMARY_NAV = [
  { to: '/about', label: 'About' },
  { to: '/programs', label: 'Programs' },
  { to: '/test-series', label: 'Test Series' },
  { to: '/scholarship', label: 'Scholarship' },
  { to: '/careers', label: 'Careers' },
];

function AppContent() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portalMenuOpen, setPortalMenuOpen] = useState(false);
  const portalMenuRef = useRef<HTMLDivElement>(null);
  const { userProfile, logout, loginWithGoogle } = useAuth();
  const [isStudentLoggedIn, setIsStudentLoggedIn] = useState(false);

  useEffect(() => {
    const checkStudentStatus = () => {
      const isStudentRole = userProfile?.role === 'student';
      const isLocalStudent = sessionStorage.getItem('cme_student_logged_in') === 'true';
      setIsStudentLoggedIn(isStudentRole || isLocalStudent);
    };

    checkStudentStatus();
    window.addEventListener('storage', checkStudentStatus);
    const interval = setInterval(checkStudentStatus, 500);

    return () => {
      window.removeEventListener('storage', checkStudentStatus);
      clearInterval(interval);
    };
  }, [userProfile]);

  useEffect(() => {
    const handleNav = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        window.location.hash = '#' + customEvent.detail;
      }
    };
    window.addEventListener('cme_navigate_portal', handleNav);
    return () => window.removeEventListener('cme_navigate_portal', handleNav);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (portalMenuRef.current && !portalMenuRef.current.contains(e.target as Node)) {
        setPortalMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (isStudentLoggedIn) {
    return (
      <div className="min-h-screen bg-[#F8F5ED] dark:bg-[#06142B] text-[#061F48] dark:text-[#F8F5ED] flex flex-col font-sans overflow-x-clip transition-colors duration-300">
        <StartupLoadingScreen />
        <main className="flex-grow bg-[#F8F5ED] dark:bg-[#06142B] p-4 md:p-8">
          <StudentPortal />
        </main>
        <NetworkStatusIndicator />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F5ED] dark:bg-[#06142B] text-[#061F48] dark:text-[#F8F5ED] selection:bg-[#D09515] selection:text-white flex flex-col font-sans overflow-x-clip transition-colors duration-300">
      <StartupLoadingScreen />

      {/* Skip to main content for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#061F48] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      {/* STICKY HEADER */}
      <header className="sticky top-0 z-50 border-b border-[#061F48]/10 bg-[#F8F5ED]/92 backdrop-blur-md dark:border-white/10 dark:bg-[#06142B]/92 transition-colors duration-300">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center transition-opacity hover:opacity-90"
            aria-label="Concept Made Easy Classes home"
          >
            <CompactLogo />
          </Link>

          {/* Desktop Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-[#061F48]/[0.06] text-[#061F48] dark:bg-white/10 dark:text-[#F2CE74]'
                      : 'text-[#334155] hover:bg-[#061F48]/[0.04] hover:text-[#061F48] dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Utility & Action Cluster */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('cme_open_command_palette'))}
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#061F48]/10 bg-white px-2.5 text-xs font-medium text-[#526075] transition-colors hover:border-[#D09515]/50 hover:text-[#061F48] dark:border-white/10 dark:bg-[#0B2042] dark:text-slate-300 dark:hover:border-[#D09515]/50 dark:hover:text-white cursor-pointer"
              title="Search site (Ctrl+K / Cmd+K)"
              aria-label="Open search command palette"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="rounded bg-[#F8F5ED] px-1.5 py-0.5 font-mono text-[10px] text-[#64748B] dark:bg-white/10 dark:text-slate-300">
                ⌘K
              </kbd>
            </button>

            <ThemeToggle />
            <NotificationBell />

            {/* Consolidated Portals & Account Menu */}
            <div className="relative" ref={portalMenuRef}>
              <button
                type="button"
                onClick={() => setPortalMenuOpen((prev) => !prev)}
                aria-expanded={portalMenuOpen}
                aria-haspopup="menu"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#061F48]/12 bg-white px-3 text-xs font-semibold text-[#061F48] transition-colors hover:border-[#D09515]/50 dark:border-white/15 dark:bg-[#0B2042] dark:text-white cursor-pointer"
              >
                {userProfile ? (
                  <>
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#061F48] text-[10px] font-bold text-[#F2CE74] dark:bg-[#D09515] dark:text-[#061F48]">
                      {(userProfile.displayName || 'U').charAt(0).toUpperCase()}
                    </span>
                    <span className="max-w-[90px] truncate">
                      {userProfile.displayName?.split(' ')[0] || 'Account'}
                    </span>
                  </>
                ) : (
                  <span>Portals</span>
                )}
                <ChevronDown className={`h-3.5 w-3.5 opacity-70 transition-transform ${portalMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {portalMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-60 overflow-hidden rounded-xl border border-[#061F48]/10 bg-white p-1.5 shadow-xl dark:border-white/10 dark:bg-[#0B2042]"
                >
                  <Link
                    to="/student-portal"
                    onClick={() => setPortalMenuOpen(false)}
                    role="menuitem"
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs font-semibold text-[#061F48] transition-colors hover:bg-[#F8F5ED] dark:text-white dark:hover:bg-white/5"
                  >
                    <GraduationCap className="h-4 w-4 text-[#9A6B0C] dark:text-[#ECC76A]" />
                    <span>Student Portal</span>
                  </Link>
                  <Link
                    to="/teacher-portal"
                    onClick={() => setPortalMenuOpen(false)}
                    role="menuitem"
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs font-semibold text-[#061F48] transition-colors hover:bg-[#F8F5ED] dark:text-white dark:hover:bg-white/5"
                  >
                    <Users className="h-4 w-4 text-[#9A6B0C] dark:text-[#ECC76A]" />
                    <span>Teacher Portal</span>
                  </Link>
                  {(userProfile?.role === 'admin' || FOUNDER_EMAILS.includes((userProfile?.email || '').toLowerCase())) && (
                    <Link
                      to="/admin"
                      onClick={() => setPortalMenuOpen(false)}
                      role="menuitem"
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs font-semibold text-[#061F48] transition-colors hover:bg-[#F8F5ED] dark:text-white dark:hover:bg-white/5"
                    >
                      <ShieldCheck className="h-4 w-4 text-[#9A6B0C] dark:text-[#ECC76A]" />
                      <span>Admin Dashboard</span>
                    </Link>
                  )}

                  <div className="my-1.5 border-t border-[#061F48]/10 dark:border-white/10" />

                  {userProfile ? (
                    <button
                      type="button"
                      onClick={() => {
                        setPortalMenuOpen(false);
                        logout();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10 cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Sign Out</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setPortalMenuOpen(false);
                        loginWithGoogle('student');
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs font-semibold text-[#061F48] transition-colors hover:bg-[#F8F5ED] dark:text-white dark:hover:bg-white/5 cursor-pointer"
                    >
                      <LogIn className="h-4 w-4 text-[#9A6B0C] dark:text-[#ECC76A]" />
                      <span>Sign in with Google</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            <Link
              to="/contact"
              className="inline-flex h-9 items-center justify-center rounded-lg bg-[#061F48] px-4 text-xs font-bold tracking-wide text-white shadow-sm transition-colors hover:bg-[#0D326D] dark:bg-[#D09515] dark:text-[#061F48] dark:hover:bg-[#E4AD2E]"
            >
              Enquire Now
            </Link>
          </div>

          {/* Mobile Action Buttons */}
          <div className="flex lg:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('cme_open_command_palette'))}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#061F48]/10 bg-white text-[#061F48] dark:border-white/10 dark:bg-[#0B2042] dark:text-white"
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </button>
            <ThemeToggle />
            <NotificationBell />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#061F48]/10 bg-white text-[#061F48] dark:border-white/10 dark:bg-[#0B2042] dark:text-white"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-[#061F48]/10 bg-[#F8F5ED] px-4 pb-6 pt-3 shadow-xl dark:border-white/10 dark:bg-[#081A38]">
            <nav aria-label="Mobile navigation" className="space-y-1">
              <NavLink
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-3.5 py-2.5 text-sm font-semibold ${
                    isActive
                      ? 'bg-[#061F48] text-white dark:bg-[#D09515] dark:text-[#061F48]'
                      : 'text-[#061F48] hover:bg-[#061F48]/5 dark:text-slate-100 dark:hover:bg-white/5'
                  }`
                }
              >
                Home
              </NavLink>
              {PRIMARY_NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-3.5 py-2.5 text-sm font-semibold ${
                      isActive
                        ? 'bg-[#061F48] text-white dark:bg-[#D09515] dark:text-[#061F48]'
                        : 'text-[#061F48] hover:bg-[#061F48]/5 dark:text-slate-100 dark:hover:bg-white/5'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#061F48]/10 pt-4 dark:border-white/10">
              <Link
                to="/student-portal"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-[#061F48]/12 bg-white px-3 py-2.5 text-xs font-bold text-[#061F48] dark:border-white/10 dark:bg-[#0B2042] dark:text-white"
              >
                <GraduationCap className="h-4 w-4 text-[#9A6B0C] dark:text-[#ECC76A]" />
                Student Portal
              </Link>
              <Link
                to="/teacher-portal"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-[#061F48]/12 bg-white px-3 py-2.5 text-xs font-bold text-[#061F48] dark:border-white/10 dark:bg-[#0B2042] dark:text-white"
              >
                <Users className="h-4 w-4 text-[#9A6B0C] dark:text-[#ECC76A]" />
                Teacher Portal
              </Link>
            </div>

            {userProfile ? (
              <div className="mt-3 flex items-center justify-between rounded-xl border border-[#061F48]/10 bg-white px-3.5 py-2.5 dark:border-white/10 dark:bg-[#0B2042]">
                <span className="truncate text-xs font-semibold text-[#061F48] dark:text-white">
                  {userProfile.displayName || userProfile.email}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-xs font-bold text-red-600 dark:text-red-400"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  loginWithGoogle('student');
                }}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#061F48]/12 bg-white py-2.5 text-xs font-bold text-[#061F48] dark:border-white/10 dark:bg-[#0B2042] dark:text-white"
              >
                <LogIn className="h-4 w-4 text-[#9A6B0C] dark:text-[#ECC76A]" />
                Sign in with Google
              </button>
            )}

            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 block rounded-xl bg-[#061F48] py-3 text-center text-xs font-bold uppercase tracking-wider text-white dark:bg-[#D09515] dark:text-[#061F48]"
            >
              Enquire Now
            </Link>
          </div>
        )}
      </header>

      {/* PRIMARY VIEWPORT ROUTER */}
      <main id="main-content" className="flex-grow bg-[#F8F5ED] dark:bg-[#06142B]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/test-series" element={<TestSeries />} />
          <Route path="/scholarship" element={<Scholarship />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<ProtectedAdminRoute />} />
          <Route path="/cme-admin-control" element={<Admin />} />
          <Route path="/student-portal" element={<StudentPortal />} />
          <Route path="/teacher-portal" element={<TeacherPortal />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/careers" element={<Careers />} />
        </Routes>
      </main>

      {/* COMPREHENSIVE FOOTER */}
      <footer className="mt-auto border-t border-white/10 bg-[#061F48] text-white">
        <div className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8">
          <FooterNewsletter />

          <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="space-y-4 lg:col-span-4">
              <CompactLogo inverted={true} />
              <p className="max-w-sm text-xs leading-relaxed text-white/70">
                Concept-led online tuition, structured practice, and evaluated test preparation for Classes 6–12, CBSE and State Boards, JEE, and NEET.
              </p>

              {/* Credentials Quick Summary */}
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#ECC76A]">
                  <FileCheck2 className="h-3.5 w-3.5" />
                  <span>Credentials Status</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {CME_CREDENTIALS.map((cred) => (
                    <span
                      key={cred.key}
                      className="inline-flex items-center gap-1 rounded border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-white/85"
                    >
                      <span>{cred.shortLabel}</span>
                      <span className="text-white/40">·</span>
                      <span className={cred.isVerified ? 'text-emerald-300' : 'text-white/60'}>
                        {cred.isVerified ? 'Verified' : 'Pending'}
                      </span>
                    </span>
                  ))}
                </div>
                <Link
                  to="/about#credentials"
                  className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-white/75 underline underline-offset-2 transition-colors hover:text-[#ECC76A]"
                >
                  View compliance status <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            {/* Organisation Links */}
            <div className="space-y-3 lg:col-span-2">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#ECC76A]">
                Organisation
              </h3>
              <ul className="space-y-2.5 text-xs text-white/75">
                {[
                  { to: '/', label: 'Home' },
                  { to: '/about', label: 'About & Team' },
                  { to: '/careers', label: 'Careers' },
                  { to: '/scholarship', label: 'Scholarship Estimator' },
                  { to: '/contact', label: 'Contact & Enquiries' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="inline-flex items-center gap-1 transition-colors hover:text-white">
                      <ChevronRight className="h-3 w-3 text-white/40" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Offerings */}
            <div className="space-y-3 lg:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#ECC76A]">
                Learning Offerings
              </h3>
              <ul className="space-y-2.5 text-xs text-white/75">
                <li>
                  <Link to="/programs" className="hover:text-white transition-colors">
                    Classes 6–10 Subject Tuition
                  </Link>
                </li>
                <li>
                  <Link to="/programs" className="hover:text-white transition-colors">
                    Classes 11–12 Board Preparation
                  </Link>
                </li>
                <li>
                  <Link to="/test-series" className="hover:text-white transition-colors">
                    CBSE &amp; State Board Test Series
                  </Link>
                </li>
                <li>
                  <Link to="/test-series" className="hover:text-white transition-colors">
                    JEE &amp; NEET Mock Test Series
                  </Link>
                </li>
                <li>
                  <a
                    href={CME_CONTACT.internshipPortalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    Internship &amp; Training Portal <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact & Policies */}
            <div className="space-y-3 lg:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#ECC76A]">
                Contact
              </h3>
              <ul className="space-y-2.5 text-xs text-white/80">
                <li className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#ECC76A]" />
                  <a href={CME_CONTACT.primaryPhoneHref} className="hover:text-white transition-colors">
                    {CME_CONTACT.primaryPhoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#ECC76A]" />
                  <a href={CME_CONTACT.secondaryPhoneHref} className="hover:text-white transition-colors">
                    {CME_CONTACT.secondaryPhoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#ECC76A]" />
                  <a
                    href={`mailto:${CME_CONTACT.email}`}
                    className="break-all hover:text-white transition-colors"
                  >
                    {CME_CONTACT.email}
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ECC76A]" />
                  <span className="text-white/70">{CME_CONTACT.registeredAddress}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ECC76A]" />
                  <span className="text-white/70">{CME_CONTACT.hoursSummary}</span>
                </li>
              </ul>

              <div className="pt-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/50">
                  Policies
                </p>
                <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-white/70">
                  <Link to="/legal?tab=terms" className="hover:text-white">Terms</Link>
                  <Link to="/legal?tab=privacy" className="hover:text-white">Privacy</Link>
                  <Link to="/legal?tab=refund" className="hover:text-white">Refunds</Link>
                  <Link to="/legal?tab=transfer" className="hover:text-white">Transfers</Link>
                  <Link to="/legal?tab=grievance" className="hover:text-white">Grievance Desk</Link>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 pt-6 text-[11px] text-white/60 sm:flex-row">
            <p>© {new Date().getFullYear()} Concept Made Easy Classes. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Link to="/student-portal" className="hover:text-white transition-colors">
                Student Portal
              </Link>
              <Link to="/teacher-portal" className="hover:text-white transition-colors">
                Teacher Portal
              </Link>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('cme_trigger_startup_screen'))}
                className="text-white/55 hover:text-[#ECC76A] transition-colors cursor-pointer"
              >
                Replay intro
              </button>
            </div>
          </div>
        </div>
      </footer>

      <WhatsAppButton />
      <CommandPalette />
      <NetworkStatusIndicator />
    </div>
  );
}

function ProtectedAdminRoute() {
  const { user, userProfile, loading } = useAuth();
  if (loading) return null;
  const email = (user?.email || '').toLowerCase();
  const authorized = FOUNDER_EMAILS.includes(email) || userProfile?.role === 'admin';
  return authorized ? <Admin /> : <Navigate to="/" replace />;
}

export default function App() {
  useEffect(() => {
    const migrationKey = 'cme_recordings_v11_migrated';
    if (!localStorage.getItem(migrationKey)) {
      localStorage.removeItem('cme_recorded_sessions');
      localStorage.setItem(migrationKey, 'true');
    }
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <NotificationProvider>
              <AppContent />
            </NotificationProvider>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </Router>
  );
}
