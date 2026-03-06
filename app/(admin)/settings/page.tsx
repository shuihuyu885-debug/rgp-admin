'use client';

import { useState } from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun, Monitor, Bell, Shield, Globe, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { APP_NAME, APP_VERSION } from '@/lib/constants';
import { toast } from 'sonner';

const SECTIONS = [
  { id: 'appearance', label: 'Appearance', icon: Sun },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'platform', label: 'Platform', icon: Globe },
];

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('appearance');
  const [notifications, setNotifications] = useState({ deployments: true, gamePublished: true, configChanges: false, userActivity: true });

  return (
    <div className="space-y-5 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">Settings</h1>
        <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">Manage your platform preferences and configuration</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-5">
        {/* Nav */}
        <div className="flex flex-row lg:flex-col gap-1">
          {SECTIONS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveSection(id)}
              className={cn(
                'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left',
                activeSection === id
                  ? 'bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]'
                  : 'text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] hover:text-[rgb(var(--text-primary))]'
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap">{label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5 space-y-5">
          {activeSection === 'appearance' && (
            <>
              <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Appearance</h3>
              <div>
                <label className="text-xs font-medium text-[rgb(var(--text-secondary))] mb-3 block">Theme</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: 'light', label: 'Light', icon: Sun },
                    { value: 'dark', label: 'Dark', icon: Moon },
                    { value: 'system', label: 'System', icon: Monitor },
                  ].map(({ value, label, icon: Icon }) => (
                    <button
                      key={value}
                      onClick={() => setTheme(value)}
                      className={cn(
                        'flex flex-col items-center gap-2 p-4 rounded-xl border transition-colors',
                        theme === value
                          ? 'border-[rgb(var(--accent))] bg-[rgb(var(--accent)/0.08)] text-[rgb(var(--accent))]'
                          : 'border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:border-[rgb(var(--text-muted))]'
                      )}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-xs font-medium">{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeSection === 'notifications' && (
            <>
              <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Notification Preferences</h3>
              <div className="divide-y divide-[rgb(var(--border-color))]">
                {Object.entries({
                  deployments: 'Website Deployments',
                  gamePublished: 'Game Published',
                  configChanges: 'Configuration Changes',
                  userActivity: 'User Activity',
                }).map(([key, label]) => (
                  <div key={key} className="flex items-center justify-between py-3">
                    <span className="text-sm text-[rgb(var(--text-primary))]">{label}</span>
                    <button
                      onClick={() => setNotifications((n) => ({ ...n, [key]: !n[key as keyof typeof n] }))}
                      className={cn('relative rounded-full transition-colors')}
                      style={{ width: 40, height: 22, background: notifications[key as keyof typeof notifications] ? 'rgb(var(--accent))' : 'rgb(var(--border-color))' }}
                    >
                      <span
                        className="absolute top-0.5 left-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm transition-transform"
                        style={{ transform: notifications[key as keyof typeof notifications] ? 'translateX(18px)' : 'translateX(0)' }}
                      />
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={() => toast.success('Notification preferences saved')}
                className="px-4 py-2 rounded-lg text-sm bg-[rgb(var(--accent))] text-white hover:opacity-90 transition-opacity"
              >
                Save Preferences
              </button>
            </>
          )}

          {activeSection === 'security' && (
            <>
              <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Security</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 rounded-xl bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]">
                  <div>
                    <p className="text-sm font-medium text-[rgb(var(--text-primary))]">Two-Factor Authentication</p>
                    <p className="text-xs text-[rgb(var(--text-secondary))] mt-0.5">Add an extra layer of security to your account</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-400/10 text-emerald-400">Enabled</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]">
                  <div>
                    <p className="text-sm font-medium text-[rgb(var(--text-primary))]">Session Timeout</p>
                    <p className="text-xs text-[rgb(var(--text-secondary))] mt-0.5">Automatically log out after inactivity</p>
                  </div>
                  <select className="text-xs bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-lg px-2 py-1 text-[rgb(var(--text-primary))] outline-none">
                    <option>30 minutes</option>
                    <option>1 hour</option>
                    <option>4 hours</option>
                    <option>Never</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {activeSection === 'platform' && (
            <>
              <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Platform Information</h3>
              <div className="space-y-3">
                {[
                  { label: 'Platform Name', value: APP_NAME },
                  { label: 'Version', value: `v${APP_VERSION}` },
                  { label: 'Environment', value: 'Production' },
                  { label: 'Region', value: 'EU-West-1' },
                  { label: 'API Endpoint', value: 'https://api.rgp.io/v2' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between p-3 rounded-lg bg-[rgb(var(--surface-elevated))]">
                    <span className="text-xs text-[rgb(var(--text-secondary))]">{label}</span>
                    <span className="text-xs font-mono text-[rgb(var(--text-primary))]">{value}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
