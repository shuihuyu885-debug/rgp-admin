'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Check, Settings2, Zap, Plug, Star, Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { GAME_CATEGORIES } from '@/lib/constants';
import { MOCK_GAMES } from '@/data/games.data';
import { MOCK_PROVIDERS } from '@/data/providers.data';

type JackpotTier = 'grand' | 'major' | 'minor' | 'mini';

const TIER_STYLES: Record<JackpotTier, { label: string; color: string; bg: string }> = {
  grand: { label: 'Grand', color: '#f59e0b', bg: '#fef3c720' },
  major: { label: 'Major', color: '#6366f1', bg: '#ede9fe20' },
  minor: { label: 'Minor', color: '#3b82f6', bg: '#dbeafe20' },
  mini: { label: 'Mini', color: '#10b981', bg: '#d1fae520' },
};

interface JackpotRow {
  id: string;
  tier: JackpotTier;
  name: string;
  seedAmount: string;
  contributionType: 'percentage' | 'fixed';
  contributionValue: string;
  maxCap: string;
  isActive: boolean;
}

interface WizardState {
  // Step 1 — Basics
  configName: string;
  description: string;
  gameId: string;
  isDefault: boolean;
  // Step 2 — Jackpots
  jackpots: JackpotRow[];
  // Step 3 — Provider
  providerId: string;
  realMode: boolean;
  demoMode: boolean;
  customParams: Array<{ key: string; value: string }>;
  // Step 4 — Review (no extra data)
}

const STEPS = [
  { id: 1, label: 'Basics', icon: Settings2 },
  { id: 2, label: 'Jackpots', icon: Zap },
  { id: 3, label: 'Provider', icon: Plug },
  { id: 4, label: 'Review', icon: Star },
];

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-0">
      {STEPS.map((step, i) => {
        const done = current > step.id;
        const active = current === step.id;
        const Icon = step.icon;
        return (
          <div key={step.id} className="flex items-center">
            <div className={cn(
              'flex flex-col items-center gap-1.5',
              i < total - 1 ? 'min-w-[80px]' : ''
            )}>
              <div className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all',
                done ? 'bg-[rgb(var(--accent))] border-[rgb(var(--accent))]' :
                  active ? 'border-[rgb(var(--accent))] bg-[rgb(var(--accent)/0.1)]' :
                    'border-[rgb(var(--border-color))] bg-[rgb(var(--surface-elevated))]'
              )}>
                {done ? (
                  <Check className="w-3.5 h-3.5 text-white" />
                ) : (
                  <Icon className={cn('w-3.5 h-3.5', active ? 'text-[rgb(var(--accent))]' : 'text-[rgb(var(--text-muted))]')} />
                )}
              </div>
              <span className={cn(
                'text-[10px] font-medium whitespace-nowrap',
                active ? 'text-[rgb(var(--accent))]' : done ? 'text-[rgb(var(--text-secondary))]' : 'text-[rgb(var(--text-muted))]'
              )}>
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={cn(
                'h-px flex-1 mx-2 mb-5 transition-colors',
                done ? 'bg-[rgb(var(--accent))]' : 'bg-[rgb(var(--border-color))]'
              )} style={{ width: 40 }} />
            )}
          </div>
        );
      })}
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

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      type="button"
      onClick={onChange}
      className="relative rounded-full transition-colors shrink-0"
      style={{ width: 36, height: 20, background: checked ? 'rgb(var(--accent))' : 'rgb(var(--border-color))' }}
    >
      <span
        className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform"
        style={{ transform: checked ? 'translateX(16px)' : 'translateX(0)' }}
      />
    </button>
  );
}

// ─── Step 1: Basics ───────────────────────────────────────────────────
function Step1({ state, onChange }: { state: WizardState; onChange: (k: keyof WizardState, v: unknown) => void }) {
  const games = MOCK_GAMES.slice(0, 40);
  const [search, setSearch] = useState('');
  const filtered = games.filter((g) =>
    !search || g.metadata.title.toLowerCase().includes(search.toLowerCase())
  );
  const selectedGame = games.find((g) => g.id === state.gameId);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5">Configuration Name *</label>
          <Input
            value={state.configName}
            onChange={(e) => onChange('configName', e.target.value)}
            placeholder="e.g. Default Configuration"
          />
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5">Description</label>
          <textarea
            value={state.description}
            onChange={(e) => onChange('description', e.target.value)}
            placeholder="Describe this configuration..."
            rows={2}
            className={cn(
              'w-full px-3 py-2 rounded-lg text-sm bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]',
              'text-[rgb(var(--text-primary))] placeholder:text-[rgb(var(--text-muted))]',
              'outline-none focus:border-[rgb(var(--accent))] transition-colors resize-none'
            )}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5">Target Game *</label>
        <div className="border border-[rgb(var(--border-color))] rounded-xl overflow-hidden">
          <div className="p-2 border-b border-[rgb(var(--border-color))]">
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search games..." className="bg-[rgb(var(--surface))]" />
          </div>
          <div className="max-h-48 overflow-y-auto">
            {filtered.slice(0, 20).map((game) => (
              <button
                key={game.id}
                type="button"
                onClick={() => onChange('gameId', game.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-[rgb(var(--surface-elevated))] transition-colors text-sm',
                  state.gameId === game.id && 'bg-[rgb(var(--accent)/0.08)]'
                )}
              >
                <div
                  className="w-8 h-8 rounded-lg bg-cover bg-center shrink-0"
                  style={{ backgroundImage: `url(https://picsum.photos/seed/${game.id}/80/80)` }}
                />
                <div className="flex-1 min-w-0">
                  <p className={cn('font-medium truncate', state.gameId === game.id ? 'text-[rgb(var(--accent))]' : 'text-[rgb(var(--text-primary))]')}>{game.metadata.title}</p>
                  <p className="text-xs text-[rgb(var(--text-muted))] truncate">{game.provider} · {game.category}</p>
                </div>
                {state.gameId === game.id && <Check className="w-4 h-4 text-[rgb(var(--accent))] shrink-0" />}
              </button>
            ))}
          </div>
        </div>
        {selectedGame && (
          <p className="mt-1.5 text-xs text-[rgb(var(--accent))]">Selected: {selectedGame.metadata.title}</p>
        )}
      </div>

      <div className="flex items-center justify-between p-3 rounded-lg bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]">
        <div>
          <p className="text-sm font-medium text-[rgb(var(--text-primary))]">Set as Default</p>
          <p className="text-xs text-[rgb(var(--text-muted))] mt-0.5">Use this config when no specific config is assigned</p>
        </div>
        <Toggle checked={state.isDefault} onChange={() => onChange('isDefault', !state.isDefault)} />
      </div>
    </div>
  );
}

// ─── Step 2: Jackpots ─────────────────────────────────────────────────
function Step2({ state, onChange }: { state: WizardState; onChange: (k: keyof WizardState, v: unknown) => void }) {
  const addRow = () => {
    const newRow: JackpotRow = {
      id: `jp-${Date.now()}`,
      tier: 'minor',
      name: '',
      seedAmount: '10000',
      contributionType: 'percentage',
      contributionValue: '0.01',
      maxCap: '',
      isActive: true,
    };
    onChange('jackpots', [...state.jackpots, newRow]);
  };

  const updateRow = (id: string, key: keyof JackpotRow, value: unknown) => {
    onChange('jackpots', state.jackpots.map((r) => r.id === id ? { ...r, [key]: value } : r));
  };

  const removeRow = (id: string) => {
    onChange('jackpots', state.jackpots.filter((r) => r.id !== id));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-xs text-[rgb(var(--text-secondary))]">
          {state.jackpots.length === 0 ? 'No progressive jackpots configured (optional)' : `${state.jackpots.length} progressive row${state.jackpots.length !== 1 ? 's' : ''}`}
        </p>
        <button
          type="button"
          onClick={addRow}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))] hover:bg-[rgb(var(--accent)/0.15)] transition-colors"
        >
          <Plus className="w-3.5 h-3.5" /> Add Progressive
        </button>
      </div>

      {state.jackpots.length === 0 && (
        <div className="text-center py-10 text-[rgb(var(--text-muted))] text-sm border border-dashed border-[rgb(var(--border-color))] rounded-xl">
          Click "Add Progressive" to configure jackpot tiers
        </div>
      )}

      <div className="space-y-3">
        {state.jackpots.map((row) => {
          const style = TIER_STYLES[row.tier];
          return (
            <div key={row.id} className="border border-[rgb(var(--border-color))] rounded-xl p-4 space-y-3" style={{ borderLeftColor: style.color, borderLeftWidth: 3 }}>
              <div className="flex items-center gap-3">
                <Select
                  value={row.tier}
                  onChange={(e) => updateRow(row.id, 'tier', e.target.value)}
                  className="w-32"
                >
                  {(Object.keys(TIER_STYLES) as JackpotTier[]).map((t) => (
                    <option key={t} value={t}>{TIER_STYLES[t].label}</option>
                  ))}
                </Select>
                <Input
                  value={row.name}
                  onChange={(e) => updateRow(row.id, 'name', e.target.value)}
                  placeholder="Jackpot name"
                  className="flex-1"
                />
                <Toggle checked={row.isActive} onChange={() => updateRow(row.id, 'isActive', !row.isActive)} />
                <button type="button" onClick={() => removeRow(row.id)} className="p-1.5 rounded-lg hover:bg-rose-400/10 text-[rgb(var(--text-muted))] hover:text-rose-400 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-4 gap-3">
                <div>
                  <label className="block text-[10px] text-[rgb(var(--text-muted))] mb-1">Seed Amount</label>
                  <Input value={row.seedAmount} onChange={(e) => updateRow(row.id, 'seedAmount', e.target.value)} placeholder="10000" />
                </div>
                <div>
                  <label className="block text-[10px] text-[rgb(var(--text-muted))] mb-1">Contribution Type</label>
                  <Select value={row.contributionType} onChange={(e) => updateRow(row.id, 'contributionType', e.target.value)}>
                    <option value="percentage">%</option>
                    <option value="fixed">Fixed</option>
                  </Select>
                </div>
                <div>
                  <label className="block text-[10px] text-[rgb(var(--text-muted))] mb-1">Value</label>
                  <Input value={row.contributionValue} onChange={(e) => updateRow(row.id, 'contributionValue', e.target.value)} placeholder="0.01" />
                </div>
                <div>
                  <label className="block text-[10px] text-[rgb(var(--text-muted))] mb-1">Max Cap</label>
                  <Input value={row.maxCap} onChange={(e) => updateRow(row.id, 'maxCap', e.target.value)} placeholder="Optional" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Step 3: Provider ─────────────────────────────────────────────────
function Step3({ state, onChange }: { state: WizardState; onChange: (k: keyof WizardState, v: unknown) => void }) {
  const addParam = () => onChange('customParams', [...state.customParams, { key: '', value: '' }]);
  const updateParam = (i: number, k: 'key' | 'value', v: string) => {
    const next = [...state.customParams];
    next[i] = { ...next[i], [k]: v };
    onChange('customParams', next);
  };
  const removeParam = (i: number) => onChange('customParams', state.customParams.filter((_, j) => j !== i));

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5">Provider</label>
        <Select value={state.providerId} onChange={(e) => onChange('providerId', e.target.value)}>
          <option value="">Select provider...</option>
          {MOCK_PROVIDERS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </Select>
      </div>

      <div className="space-y-2">
        {[
          { key: 'realMode' as const, label: 'Real Money Mode', desc: 'Enable real money wagering' },
          { key: 'demoMode' as const, label: 'Demo Mode', desc: 'Allow play-for-fun without wagering' },
        ].map(({ key, label, desc }) => (
          <div key={key} className="flex items-center justify-between p-3 rounded-lg bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]">
            <div>
              <p className="text-sm font-medium text-[rgb(var(--text-primary))]">{label}</p>
              <p className="text-xs text-[rgb(var(--text-muted))] mt-0.5">{desc}</p>
            </div>
            <Toggle checked={state[key]} onChange={() => onChange(key, !state[key])} />
          </div>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-medium text-[rgb(var(--text-secondary))]">Custom Parameters</label>
          <button type="button" onClick={addParam} className="flex items-center gap-1 text-xs text-[rgb(var(--accent))] hover:opacity-80 transition-opacity">
            <Plus className="w-3 h-3" /> Add
          </button>
        </div>
        {state.customParams.length === 0 ? (
          <p className="text-xs text-[rgb(var(--text-muted))] py-3 text-center border border-dashed border-[rgb(var(--border-color))] rounded-lg">No custom parameters</p>
        ) : (
          <div className="space-y-2">
            {state.customParams.map((param, i) => (
              <div key={i} className="flex items-center gap-2">
                <Input value={param.key} onChange={(e) => updateParam(i, 'key', e.target.value)} placeholder="Key" className="w-2/5" />
                <Input value={param.value} onChange={(e) => updateParam(i, 'value', e.target.value)} placeholder="Value" className="flex-1" />
                <button type="button" onClick={() => removeParam(i)} className="p-1.5 rounded-lg hover:bg-rose-400/10 text-[rgb(var(--text-muted))] hover:text-rose-400 transition-colors shrink-0">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Step 4: Review ───────────────────────────────────────────────────
function Step4({ state }: { state: WizardState }) {
  const game = MOCK_GAMES.find((g) => g.id === state.gameId);
  const provider = MOCK_PROVIDERS.find((p) => p.id === state.providerId);

  const Row = ({ label, value }: { label: string; value: string }) => (
    <div className="flex items-center justify-between py-2 border-b border-[rgb(var(--border-color))] last:border-0">
      <span className="text-xs text-[rgb(var(--text-muted))]">{label}</span>
      <span className="text-xs font-medium text-[rgb(var(--text-primary))]">{value || '—'}</span>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="bg-[rgb(var(--surface-elevated))] rounded-xl p-4">
        <p className="text-xs font-semibold text-[rgb(var(--text-secondary))] uppercase tracking-wide mb-3">Configuration</p>
        <Row label="Name" value={state.configName} />
        <Row label="Game" value={game?.metadata.title || 'Not selected'} />
        <Row label="Default" value={state.isDefault ? 'Yes' : 'No'} />
        {state.description && <Row label="Description" value={state.description} />}
      </div>

      <div className="bg-[rgb(var(--surface-elevated))] rounded-xl p-4">
        <p className="text-xs font-semibold text-[rgb(var(--text-secondary))] uppercase tracking-wide mb-3">Jackpots</p>
        {state.jackpots.length === 0 ? (
          <p className="text-xs text-[rgb(var(--text-muted))]">No progressive jackpots configured</p>
        ) : (
          state.jackpots.map((jp) => (
            <div key={jp.id} className="flex items-center gap-2 py-1.5">
              <span className="text-xs font-medium" style={{ color: TIER_STYLES[jp.tier].color }}>
                {TIER_STYLES[jp.tier].label}
              </span>
              <span className="text-xs text-[rgb(var(--text-primary))]">{jp.name || '(unnamed)'}</span>
              <span className="text-xs text-[rgb(var(--text-muted))] ml-auto">
                {jp.contributionValue}{jp.contributionType === 'percentage' ? '%' : ' fixed'} · seed ${Number(jp.seedAmount).toLocaleString()}
              </span>
            </div>
          ))
        )}
      </div>

      <div className="bg-[rgb(var(--surface-elevated))] rounded-xl p-4">
        <p className="text-xs font-semibold text-[rgb(var(--text-secondary))] uppercase tracking-wide mb-3">Provider</p>
        <Row label="Provider" value={provider?.name || 'Not selected'} />
        <Row label="Real Mode" value={state.realMode ? 'Enabled' : 'Disabled'} />
        <Row label="Demo Mode" value={state.demoMode ? 'Enabled' : 'Disabled'} />
        <Row label="Custom Params" value={state.customParams.length > 0 ? `${state.customParams.length} params` : 'None'} />
      </div>
    </div>
  );
}

// ─── Main Wizard ──────────────────────────────────────────────────────
export default function NewConfigPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [state, setState] = useState<WizardState>({
    configName: '',
    description: '',
    gameId: '',
    isDefault: false,
    jackpots: [],
    providerId: '',
    realMode: true,
    demoMode: true,
    customParams: [],
  });

  const onChange = (key: keyof WizardState, value: unknown) => {
    setState((s) => ({ ...s, [key]: value }));
  };

  const canNext = () => {
    if (step === 1) return state.configName.trim().length > 0 && state.gameId.length > 0;
    return true;
  };

  const handleNext = () => {
    if (step < 4) setStep((s) => s + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep((s) => s - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    toast.success(`"${state.configName}" created successfully`);
    router.push('/configurations');
  };

  return (
    <div className="max-w-2xl space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/configurations"
          className="inline-flex items-center gap-1.5 text-sm text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-secondary))] transition-colors mb-4"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Configurations
        </Link>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[rgb(var(--accent)/0.1)] flex items-center justify-center">
            <Settings2 className="w-5 h-5 text-[rgb(var(--accent))]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">New Configuration</h1>
            <p className="text-sm text-[rgb(var(--text-secondary))] mt-0.5">Set up game configuration in 4 steps</p>
          </div>
        </div>
      </div>

      {/* Step indicator */}
      <div className="flex justify-center">
        <StepIndicator current={step} total={STEPS.length} />
      </div>

      {/* Step content */}
      <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5">
        <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))] mb-4">
          Step {step}: {STEPS[step - 1].label}
        </h3>
        {step === 1 && <Step1 state={state} onChange={onChange} />}
        {step === 2 && <Step2 state={state} onChange={onChange} />}
        {step === 3 && <Step3 state={state} onChange={onChange} />}
        {step === 4 && <Step4 state={state} />}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={handleBack}
          disabled={step === 1}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors',
            step === 1
              ? 'text-[rgb(var(--text-muted))] cursor-not-allowed'
              : 'text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))]'
          )}
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </button>

        <div className="flex items-center gap-1">
          {STEPS.map((s) => (
            <div
              key={s.id}
              className={cn(
                'rounded-full transition-all',
                s.id === step ? 'w-5 h-1.5 bg-[rgb(var(--accent))]' : s.id < step ? 'w-1.5 h-1.5 bg-[rgb(var(--accent)/0.5)]' : 'w-1.5 h-1.5 bg-[rgb(var(--border-color))]'
              )}
            />
          ))}
        </div>

        {step < 4 ? (
          <button
            type="button"
            onClick={handleNext}
            disabled={!canNext()}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
              canNext()
                ? 'bg-[rgb(var(--accent))] text-white hover:opacity-90'
                : 'bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-muted))] cursor-not-allowed'
            )}
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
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
              <><Check className="w-4 h-4" /> Create Configuration</>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
