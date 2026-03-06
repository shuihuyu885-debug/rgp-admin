'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, Globe, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const TIMEZONES = ['UTC', 'Europe/London', 'Europe/Berlin', 'Europe/Malta', 'America/New_York', 'Asia/Singapore'];
const CURRENCIES = ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'SEK', 'NOK'];
const LOCALES = ['en', 'de', 'fr', 'es', 'it', 'pt', 'sv', 'no'];
const JURISDICTIONS = ['Malta', 'United Kingdom', 'Curaçao', 'Gibraltar', 'Isle of Man', 'Kahnawake', 'Alderney'];

interface FormData {
  displayName: string;
  domain: string;
  status: string;
  theme: string;
  currency: string;
  locale: string;
  timezone: string;
  operatorName: string;
  operatorLicense: string;
  operatorJurisdiction: string;
  operatorEmail: string;
  accountManager: string;
}

const INITIAL: FormData = {
  displayName: '', domain: '', status: 'staging', theme: 'dark',
  currency: 'USD', locale: 'en', timezone: 'UTC',
  operatorName: '', operatorLicense: '', operatorJurisdiction: 'Malta',
  operatorEmail: '', accountManager: '',
};

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-rose-400">{error}</p>}
    </div>
  );
}

function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'w-full px-3 py-2 rounded-lg text-sm bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]',
        'text-[rgb(var(--text-primary))] placeholder:text-[rgb(var(--text-muted))]',
        'outline-none focus:border-[rgb(var(--accent))] transition-colors',
        className
      )}
      {...props}
    />
  );
}

function Select({ className, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        'w-full px-3 py-2 rounded-lg text-sm bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]',
        'text-[rgb(var(--text-primary))] outline-none focus:border-[rgb(var(--accent))] transition-colors',
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}

export default function NewWebsitePage() {
  const router = useRouter();
  const [form, setForm] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [loading, setLoading] = useState(false);

  const set = (key: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((v) => ({ ...v, [key]: undefined }));
  };

  const validate = () => {
    const e: typeof errors = {};
    if (!form.displayName.trim()) e.displayName = 'Display name is required';
    if (!form.domain.trim()) e.domain = 'Domain is required';
    else if (!/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(form.domain)) e.domain = 'Enter a valid domain (e.g. casino.com)';
    if (!form.operatorName.trim()) e.operatorName = 'Operator name is required';
    if (!form.operatorLicense.trim()) e.operatorLicense = 'License number is required';
    if (!form.operatorEmail.trim()) e.operatorEmail = 'Contact email is required';
    else if (!/\S+@\S+\.\S+/.test(form.operatorEmail)) e.operatorEmail = 'Enter a valid email';
    if (!form.accountManager.trim()) e.accountManager = 'Account manager is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    toast.success(`${form.displayName} created successfully`);
    router.push('/websites');
  };

  return (
    <div className="max-w-2xl space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/websites"
          className="inline-flex items-center gap-1.5 text-sm text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-secondary))] transition-colors mb-4"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Websites
        </Link>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[rgb(var(--accent)/0.1)] flex items-center justify-center">
            <Globe className="w-5 h-5 text-[rgb(var(--accent))]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">Add Website</h1>
            <p className="text-sm text-[rgb(var(--text-secondary))] mt-0.5">Register a new operator website</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {/* Section: Website Details */}
        <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Website Details</h3>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Display Name" error={errors.displayName}>
              <Input value={form.displayName} onChange={set('displayName')} placeholder="Royal Vegas Casino" />
            </Field>
            <Field label="Domain" error={errors.domain}>
              <Input value={form.domain} onChange={set('domain')} placeholder="royalvegas.com" />
            </Field>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <Field label="Initial Status">
              <Select value={form.status} onChange={set('status')}>
                <option value="staging">Staging</option>
                <option value="live">Live</option>
                <option value="maintenance">Maintenance</option>
                <option value="offline">Offline</option>
              </Select>
            </Field>
            <Field label="Theme">
              <Select value={form.theme} onChange={set('theme')}>
                <option value="dark">Dark</option>
                <option value="light">Light</option>
                <option value="custom">Custom</option>
              </Select>
            </Field>
            <Field label="Timezone">
              <Select value={form.timezone} onChange={set('timezone')}>
                {TIMEZONES.map((tz) => <option key={tz} value={tz}>{tz}</option>)}
              </Select>
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Currency">
              <Select value={form.currency} onChange={set('currency')}>
                {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </Select>
            </Field>
            <Field label="Locale">
              <Select value={form.locale} onChange={set('locale')}>
                {LOCALES.map((l) => <option key={l} value={l}>{l}</option>)}
              </Select>
            </Field>
          </div>
        </div>

        {/* Section: Operator Information */}
        <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Operator Information</h3>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Operator Name" error={errors.operatorName}>
              <Input value={form.operatorName} onChange={set('operatorName')} placeholder="Royal Entertainment Ltd" />
            </Field>
            <Field label="License Number" error={errors.operatorLicense}>
              <Input value={form.operatorLicense} onChange={set('operatorLicense')} placeholder="MGA/B2C/123/2020" />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Jurisdiction">
              <Select value={form.operatorJurisdiction} onChange={set('operatorJurisdiction')}>
                {JURISDICTIONS.map((j) => <option key={j} value={j}>{j}</option>)}
              </Select>
            </Field>
            <Field label="Contact Email" error={errors.operatorEmail}>
              <Input type="email" value={form.operatorEmail} onChange={set('operatorEmail')} placeholder="ops@casino.com" />
            </Field>
          </div>

          <Field label="Account Manager" error={errors.accountManager}>
            <Input value={form.accountManager} onChange={set('accountManager')} placeholder="e.g. Sarah Mitchell" />
          </Field>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-1">
          <Link
            href="/websites"
            className="px-4 py-2 rounded-lg text-sm text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading}
            className={cn(
              'flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold bg-[rgb(var(--accent))] text-white transition-all',
              loading ? 'opacity-70 cursor-not-allowed' : 'hover:opacity-90'
            )}
          >
            {loading ? (
              <>
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z" />
                </svg>
                Creating...
              </>
            ) : (
              <><Check className="w-4 h-4" /> Create Website</>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
