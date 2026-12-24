import React, { useState } from 'react';
import { Mail, Check, Loader2 } from 'lucide-react';
import { db, doc, setDoc } from '../lib/firebase';
import { useToast } from '../context/ToastContext';

export default function FooterNewsletter() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [inlineError, setInlineError] = useState('');
  const { addToast } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setInlineError('');

    const trimmed = email.trim();
    if (!trimmed) {
      setInlineError('Please enter an email address.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) {
      setInlineError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);

    try {
      const id = 'news_' + Math.random().toString(36).substring(2, 11) + '_' + Date.now();
      await setDoc(doc(db, 'newsletters', id), {
        id,
        email: trimmed.toLowerCase(),
        subscribedAt: new Date().toISOString(),
        source: 'footer_signup',
      });

      setSubscribed(true);
      setEmail('');
      addToast({
        title: 'Subscribed',
        description: 'You will receive batch updates and academic resources by email.',
        type: 'success',
      });
    } catch (err: any) {
      console.error('Newsletter subscription error:', err);
      setInlineError('Could not save your subscription right now. Please try again.');
      addToast({
        title: 'Subscription failed',
        description: err.message || 'There was an issue saving your request.',
        type: 'error',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mb-12 rounded-2xl border border-white/12 bg-white/[0.04] p-6 sm:p-8">
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        <div className="space-y-1.5 lg:col-span-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#ECC76A]">
            Academic Updates
          </p>
          <h2 className="font-['Space_Grotesk'] text-xl font-bold tracking-tight text-white sm:text-2xl">
            Receive batch announcements and study notes
          </h2>
          <p className="max-w-xl text-xs leading-relaxed text-white/70 sm:text-sm">
            Occasional updates on upcoming batches, board exam schedules, and revision resources. No spam.
          </p>
        </div>

        <div className="w-full lg:col-span-5">
          {subscribed ? (
            <div className="flex items-center gap-3 rounded-xl border border-[#D09515]/35 bg-[#D09515]/12 p-4 text-left">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D09515] text-[#061F48]">
                <Check className="h-4 w-4 stroke-[3]" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#ECC76A]">Subscription saved</p>
                <p className="mt-0.5 text-[11px] text-white/80">
                  Thank you for subscribing to CME academic updates.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} noValidate className="space-y-2">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <div className="relative flex-grow">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (inlineError) setInlineError('');
                    }}
                    placeholder="Parent or student email"
                    required
                    disabled={submitting}
                    className="w-full rounded-xl border border-white/15 bg-white/10 py-3 pl-10 pr-4 text-xs font-medium text-white placeholder-white/50 transition-colors focus:border-[#D09515] focus:bg-white/15 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#D09515] px-5 py-3 text-xs font-bold text-[#061F48] transition-colors hover:bg-white disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Saving</span>
                    </>
                  ) : (
                    <span>Subscribe</span>
                  )}
                </button>
              </div>
              {inlineError && (
                <p className="text-[11px] font-medium text-amber-300" role="alert">
                  {inlineError}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
