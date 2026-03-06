'use client';

import { useState } from 'react';
import { Plus, Trash2, ChevronDown, Save, AlertTriangle } from 'lucide-react';
import type { JackpotProgressive, JackpotTier } from '@/types/configuration.types';
import { cn, formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';

const TIER_STYLES: Record<JackpotTier, { label: string; color: string; bg: string; darkBg: string }> = {
  grand: { label: 'Grand', color: '#f59e0b', bg: '#fef3c7', darkBg: 'rgba(245,158,11,0.12)' },
  major: { label: 'Major', color: '#6366f1', bg: '#ede9fe', darkBg: 'rgba(99,102,241,0.12)' },
  minor: { label: 'Minor', color: '#3b82f6', bg: '#dbeafe', darkBg: 'rgba(59,130,246,0.12)' },
  mini: { label: 'Mini', color: '#10b981', bg: '#d1fae5', darkBg: 'rgba(16,185,129,0.12)' },
};

const TIERS: JackpotTier[] = ['grand', 'major', 'minor', 'mini'];

function newProgressive(): JackpotProgressive {
  return {
    id: `jp-${Math.random().toString(36).slice(2, 8)}`,
    tier: 'minor',
    name: '',
    referenceId: '',
    externalGameKey: '',
    seedAmount: 1000,
    currentAmount: 1000,
    contributionType: 'percentage',
    contributionValue: 0.01,
    resetOnWin: true,
    isActive: true,
  };
}

interface ProgressiveJackpotConfigProps {
  initialProgressives: JackpotProgressive[];
  configId: string;
}

export function ProgressiveJackpotConfig({ initialProgressives, configId }: ProgressiveJackpotConfigProps) {
  const [progressives, setProgressives] = useState<JackpotProgressive[]>(initialProgressives);
  const [saving, setSaving] = useState(false);

  const totalContribution = progressives
    .filter((p) => p.contributionType === 'percentage' && p.isActive)
    .reduce((sum, p) => sum + p.contributionValue * 100, 0);

  const addRow = () => setProgressives((prev) => [...prev, newProgressive()]);

  const removeRow = (id: string) => setProgressives((prev) => prev.filter((p) => p.id !== id));

  const updateRow = (id: string, key: keyof JackpotProgressive, value: unknown) => {
    setProgressives((prev) => prev.map((p) => p.id === id ? { ...p, [key]: value } : p));
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success('Progressive jackpot configuration saved');
    }, 1000);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Progressive Jackpots</h3>
          <p className="text-xs text-[rgb(var(--text-secondary))] mt-0.5">{progressives.length} progressive{progressives.length !== 1 ? 's' : ''} configured</p>
        </div>
        <div className="flex items-center gap-2">
          {totalContribution > 0 && (
            <span className={cn('text-xs font-medium', totalContribution > 10 ? 'text-rose-400' : 'text-emerald-400')}>
              Total: {totalContribution.toFixed(2)}%
            </span>
          )}
          <button onClick={addRow} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add Progressive
          </button>
        </div>
      </div>

      {totalContribution > 10 && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-400/10 border border-amber-400/20">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <p className="text-xs text-amber-400">Total contribution ({totalContribution.toFixed(2)}%) seems high. Verify with your math model.</p>
        </div>
      )}

      {progressives.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-[rgb(var(--border-color))] rounded-xl">
          <p className="text-sm text-[rgb(var(--text-muted))]">No progressive jackpots configured</p>
          <button onClick={addRow} className="mt-3 flex items-center gap-1.5 text-xs text-[rgb(var(--accent))] hover:opacity-80 transition-opacity">
            <Plus className="w-3.5 h-3.5" /> Add first progressive
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {progressives.map((p, idx) => {
            const tierStyle = TIER_STYLES[p.tier];
            return (
              <div
                key={p.id}
                className="bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] rounded-xl p-4"
                style={{ borderLeftColor: tierStyle.color, borderLeftWidth: 3 }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[rgb(var(--text-muted))]">#{idx + 1}</span>
                    {/* Tier selector */}
                    <div className="relative">
                      <select
                        value={p.tier}
                        onChange={(e) => updateRow(p.id, 'tier', e.target.value as JackpotTier)}
                        className={cn(
                          'appearance-none pl-2.5 pr-6 py-1 rounded-lg text-xs font-semibold cursor-pointer',
                          'border outline-none transition-colors'
                        )}
                        style={{
                          background: tierStyle.darkBg,
                          color: tierStyle.color,
                          borderColor: tierStyle.color + '40',
                        }}
                      >
                        {TIERS.map((t) => (
                          <option key={t} value={t}>{TIER_STYLES[t].label}</option>
                        ))}
                      </select>
                    </div>
                    {/* Active toggle */}
                    <button
                      onClick={() => updateRow(p.id, 'isActive', !p.isActive)}
                      className={cn(
                        'relative shrink-0 rounded-full transition-colors',
                        p.isActive ? 'bg-emerald-500' : 'bg-[rgb(var(--border-color))]'
                      )}
                      style={{ width: 36, height: 20 }}
                    >
                      <span
                        className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform"
                        style={{ transform: p.isActive ? 'translateX(16px)' : 'translateX(0)' }}
                      />
                    </button>
                    <span className="text-xs text-[rgb(var(--text-muted))]">{p.isActive ? 'Active' : 'Inactive'}</span>
                  </div>
                  <button onClick={() => removeRow(p.id)} className="p-1.5 rounded-lg hover:bg-rose-400/10 text-[rgb(var(--text-muted))] hover:text-rose-400 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[10px] font-medium text-[rgb(var(--text-muted))] mb-1 block">Name</label>
                    <input
                      value={p.name}
                      onChange={(e) => updateRow(p.id, 'name', e.target.value)}
                      placeholder="e.g. Grand Jackpot"
                      className={cn('w-full px-2.5 py-1.5 rounded-lg text-xs bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] outline-none focus:border-[rgb(var(--accent))] transition-colors')}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-medium text-[rgb(var(--text-muted))] mb-1 block">Reference ID</label>
                    <input
                      value={p.referenceId}
                      onChange={(e) => updateRow(p.id, 'referenceId', e.target.value)}
                      placeholder="GAME-TIER-001"
                      className={cn('w-full px-2.5 py-1.5 rounded-lg text-xs font-mono bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] outline-none focus:border-[rgb(var(--accent))] transition-colors')}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-medium text-[rgb(var(--text-muted))] mb-1 block">External Game Key</label>
                    <input
                      value={p.externalGameKey}
                      onChange={(e) => updateRow(p.id, 'externalGameKey', e.target.value)}
                      placeholder="game_name_tier"
                      className={cn('w-full px-2.5 py-1.5 rounded-lg text-xs font-mono bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] outline-none focus:border-[rgb(var(--accent))] transition-colors')}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-medium text-[rgb(var(--text-muted))] mb-1 block">Seed Amount ($)</label>
                    <input
                      type="number"
                      value={p.seedAmount}
                      onChange={(e) => updateRow(p.id, 'seedAmount', Number(e.target.value))}
                      className={cn('w-full px-2.5 py-1.5 rounded-lg text-xs font-mono bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] outline-none focus:border-[rgb(var(--accent))] transition-colors')}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-medium text-[rgb(var(--text-muted))] mb-1 block">Contribution</label>
                    <div className="flex items-center gap-1">
                      <select
                        value={p.contributionType}
                        onChange={(e) => updateRow(p.id, 'contributionType', e.target.value)}
                        className={cn('px-2 py-1.5 rounded-lg text-xs bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] outline-none')}
                      >
                        <option value="percentage">%</option>
                        <option value="fixed">Fixed</option>
                      </select>
                      <input
                        type="number"
                        step="0.001"
                        value={p.contributionValue}
                        onChange={(e) => updateRow(p.id, 'contributionValue', Number(e.target.value))}
                        className={cn('flex-1 px-2.5 py-1.5 rounded-lg text-xs font-mono bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] outline-none focus:border-[rgb(var(--accent))] transition-colors')}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-medium text-[rgb(var(--text-muted))] mb-1 block">Max Cap ($) <span className="text-[rgb(var(--text-muted))]">(optional)</span></label>
                    <input
                      type="number"
                      value={p.maxCap ?? ''}
                      onChange={(e) => updateRow(p.id, 'maxCap', e.target.value ? Number(e.target.value) : undefined)}
                      placeholder="No cap"
                      className={cn('w-full px-2.5 py-1.5 rounded-lg text-xs font-mono bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] outline-none focus:border-[rgb(var(--accent))] transition-colors')}
                    />
                  </div>
                </div>

                {/* Current amount display */}
                <div className="mt-3 pt-3 border-t border-[rgb(var(--border-color))] flex items-center justify-between">
                  <span className="text-[10px] text-[rgb(var(--text-muted))]">Current pool</span>
                  <span className="text-sm font-bold" style={{ color: tierStyle.color }}>
                    {formatCurrency(p.currentAmount)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {progressives.length > 0 && (
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving}
            className={cn(
              'flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[rgb(var(--accent))] text-white hover:opacity-90 transition-opacity',
              'disabled:opacity-50'
            )}
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Configuration'}
          </button>
        </div>
      )}
    </div>
  );
}
