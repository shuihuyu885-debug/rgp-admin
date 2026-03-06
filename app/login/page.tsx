'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Zap, Eye, EyeOff, ArrowRight, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';
import { APP_NAME, APP_VERSION } from '@/lib/constants';
import { toast } from 'sonner';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const e: typeof errors = {};
    if (!email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Enter a valid email';
    if (!password) e.password = 'Password is required';
    else if (password.length < 6) e.password = 'Password must be at least 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    // Simulate auth delay
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    toast.success('Signed in successfully');
    router.push('/dashboard');
  };

  const fillDemo = () => {
    setEmail('admin@rgp.io');
    setPassword('demo1234');
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-[rgb(var(--bg))] flex">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-[520px] xl:w-[600px] flex-col justify-between p-12 bg-[rgb(var(--surface))] border-r border-[rgb(var(--border-color))] relative overflow-hidden shrink-0">
        {/* Background grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgb(var(--accent)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--accent)) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
        {/* Glow */}
        <div className="absolute top-0 left-0 w-80 h-80 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, rgb(var(--accent)) 0%, transparent 70%)' }} />

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-base font-bold text-[rgb(var(--text-primary))]">{APP_NAME}</div>
            <div className="text-xs text-[rgb(var(--text-muted))]">v{APP_VERSION}</div>
          </div>
        </div>

        {/* Center content */}
        <div className="relative space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-[rgb(var(--text-primary))] leading-tight">
              Remote Gaming<br />Platform Admin
            </h2>
            <p className="text-[rgb(var(--text-secondary))] mt-3 text-sm leading-relaxed">
              Manage games, providers, websites, and operators from a single enterprise-grade control plane.
            </p>
          </div>

          {/* Feature list */}
          <div className="space-y-3">
            {[
              { label: 'Game Repository', desc: '40+ games across 8 providers' },
              { label: 'Progressive Jackpots', desc: 'Grand, Major, Minor, Mini tiers' },
              { label: 'Website Management', desc: 'Multi-operator deployment control' },
              { label: 'Role-Based Access', desc: 'Granular permission matrix' },
            ].map(({ label, desc }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[rgb(var(--accent))] shrink-0" />
                <div>
                  <span className="text-sm font-medium text-[rgb(var(--text-primary))]">{label}</span>
                  <span className="text-sm text-[rgb(var(--text-muted))] ml-2">{desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="relative flex items-center gap-2 text-xs text-[rgb(var(--text-muted))]">
          <Shield className="w-3.5 h-3.5" />
          <span>SOC 2 Type II · ISO 27001 · GDPR Compliant</span>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-[400px]">
          {/* Mobile logo */}
          <div className="flex items-center gap-2.5 mb-10 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-[rgb(var(--text-primary))]">{APP_NAME}</span>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">Sign in</h1>
            <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">Access your admin workspace</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Email */}
            <div>
              <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrors((v) => ({ ...v, email: undefined })); }}
                placeholder="admin@rgp.io"
                className={cn(
                  'w-full px-3.5 py-2.5 rounded-xl text-sm bg-[rgb(var(--surface))] border transition-colors outline-none',
                  'text-[rgb(var(--text-primary))] placeholder:text-[rgb(var(--text-muted))]',
                  errors.email
                    ? 'border-rose-400 focus:border-rose-400'
                    : 'border-[rgb(var(--border-color))] focus:border-[rgb(var(--accent))]'
                )}
                autoComplete="email"
              />
              {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium text-[rgb(var(--text-secondary))]">Password</label>
                <button type="button" className="text-xs text-[rgb(var(--accent))] hover:opacity-80 transition-opacity">
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setErrors((v) => ({ ...v, password: undefined })); }}
                  placeholder="••••••••"
                  className={cn(
                    'w-full px-3.5 py-2.5 pr-10 rounded-xl text-sm bg-[rgb(var(--surface))] border transition-colors outline-none',
                    'text-[rgb(var(--text-primary))] placeholder:text-[rgb(var(--text-muted))]',
                    errors.password
                      ? 'border-rose-400 focus:border-rose-400'
                      : 'border-[rgb(var(--border-color))] focus:border-[rgb(var(--accent))]'
                  )}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-secondary))] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-rose-400">{errors.password}</p>}
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setRememberMe((v) => !v)}
                className={cn(
                  'w-4 h-4 rounded border flex items-center justify-center transition-colors shrink-0',
                  rememberMe
                    ? 'bg-[rgb(var(--accent))] border-[rgb(var(--accent))]'
                    : 'border-[rgb(var(--border-color))] bg-[rgb(var(--surface))]'
                )}
              >
                {rememberMe && (
                  <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 10 10" fill="none">
                    <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
              <span className="text-xs text-[rgb(var(--text-secondary))]">Remember me for 30 days</span>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className={cn(
                'w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all',
                'bg-[rgb(var(--accent))] text-white',
                loading ? 'opacity-70 cursor-not-allowed' : 'hover:opacity-90 active:scale-[0.99]'
              )}
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z" />
                  </svg>
                  Signing in...
                </>
              ) : (
                <>Sign in <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-6 p-4 rounded-xl bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] border-dashed">
            <p className="text-xs font-medium text-[rgb(var(--text-secondary))] mb-2">Demo credentials</p>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-xs font-mono text-[rgb(var(--text-primary))]">admin@rgp.io</p>
                <p className="text-xs font-mono text-[rgb(var(--text-primary))]">demo1234</p>
              </div>
              <button
                onClick={fillDemo}
                className="text-xs text-[rgb(var(--accent))] hover:opacity-80 transition-opacity font-medium"
              >
                Use these
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
