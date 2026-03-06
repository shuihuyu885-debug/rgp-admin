'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import type { Game } from '@/types/game.types';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { MOCK_PROVIDERS } from '@/data/providers.data';

const CATEGORIES = ['slots', 'table', 'live', 'crash', 'virtual', 'lottery'];
const VOLATILITIES = ['low', 'medium', 'high'];
const ARTIFACT_TYPES = ['html5', 'native', 'server-side'];

interface GameFormProps {
  game?: Game;
  mode: 'create' | 'edit';
}

export function GameForm({ game, mode }: GameFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [artifactValid, setArtifactValid] = useState<boolean | null>(game?.artifact.verified ?? null);

  const [form, setForm] = useState({
    title: game?.metadata.title ?? '',
    category: game?.category ?? 'slots',
    provider: game?.providerId ?? 'pp',
    description: game?.metadata.description ?? '',
    shortDescription: game?.metadata.shortDescription ?? '',
    volatility: game?.metadata.volatility ?? 'medium',
    rtp: game?.metadata.rtp.toString() ?? '96.0',
    minBet: game?.metadata.minBet.toString() ?? '0.20',
    maxBet: game?.metadata.maxBet.toString() ?? '100',
    // Artifact
    groupId: game?.artifact.groupId ?? 'com.pp.games',
    artifactId: game?.artifact.artifactId ?? '',
    version: game?.artifact.version ?? '1.0.0',
    artifactType: game?.artifact.type ?? 'html5',
  });

  const updateField = (key: string, val: string) => setForm((f) => ({ ...f, [key]: val }));

  const handleVerifyArtifact = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setArtifactValid(true);
      toast.success('Artifact verified successfully');
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.artifactId) {
      toast.error('Please fill in all required fields');
      return;
    }
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success(mode === 'create' ? 'Game created successfully' : 'Game updated successfully');
      router.push('/games/repository');
    }, 1200);
  };

  function Field({
    label, id, value, onChange, required, placeholder, type = 'text', help, mono: _mono,
  }: {
    label: string; id: string; value: string; onChange: (v: string) => void;
    required?: boolean; placeholder?: string; type?: string; help?: string; mono?: boolean;
  }) {
    return (
      <div>
        <label htmlFor={id} className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5">
          {label}{required && <span className="text-rose-400 ml-0.5">*</span>}
        </label>
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className={cn(
            'w-full px-3 py-2 rounded-lg text-sm',
            'bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]',
            'text-[rgb(var(--text-primary))] placeholder:text-[rgb(var(--text-muted))] outline-none',
            'focus:border-[rgb(var(--accent))] transition-colors'
          )}
        />
        {help && <p className="text-[10px] text-[rgb(var(--text-muted))] mt-1">{help}</p>}
      </div>
    );
  }

  function Select({ label, id, value, onChange, options }: { label: string; id: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
    return (
      <div>
        <label htmlFor={id} className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5">{label}</label>
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            'w-full px-3 py-2 rounded-lg text-sm',
            'bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]',
            'text-[rgb(var(--text-primary))] outline-none focus:border-[rgb(var(--accent))] transition-colors'
          )}
        >
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-3xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/games/repository" className="flex items-center gap-1.5 text-sm text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))] transition-colors">
            <ArrowLeft className="w-4 h-4" /> Repository
          </Link>
          <span className="text-[rgb(var(--text-muted))]">/</span>
          <span className="text-sm font-medium text-[rgb(var(--text-primary))]">
            {mode === 'create' ? 'New Game' : `Edit: ${game?.metadata.title}`}
          </span>
        </div>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">
          {mode === 'create' ? 'Create New Game' : 'Edit Game'}
        </h1>
        <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">
          {mode === 'create' ? 'Add a new game to the repository' : 'Update game configuration and metadata'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5">
          <h2 className="text-sm font-semibold text-[rgb(var(--text-primary))] mb-4">Basic Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <Field label="Game Name" id="title" value={form.title} onChange={(v) => updateField('title', v)} required placeholder="e.g. Wild Fortune" />
            </div>
            <Select label="Category" id="category" value={form.category} onChange={(v) => updateField('category', v)}
              options={CATEGORIES.map((c) => ({ value: c, label: c.charAt(0).toUpperCase() + c.slice(1) }))} />
            <Select label="Provider" id="provider" value={form.provider} onChange={(v) => updateField('provider', v)}
              options={MOCK_PROVIDERS.map((p) => ({ value: p.id, label: p.name }))} />
            <Select label="Volatility" id="volatility" value={form.volatility} onChange={(v) => updateField('volatility', v)}
              options={VOLATILITIES.map((v) => ({ value: v, label: v.charAt(0).toUpperCase() + v.slice(1) }))} />
            <Field label="RTP (%)" id="rtp" value={form.rtp} onChange={(v) => updateField('rtp', v)} type="number" placeholder="96.5" />
            <Field label="Min Bet ($)" id="minBet" value={form.minBet} onChange={(v) => updateField('minBet', v)} type="number" placeholder="0.20" />
            <Field label="Max Bet ($)" id="maxBet" value={form.maxBet} onChange={(v) => updateField('maxBet', v)} type="number" placeholder="100" />
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5">Short Description</label>
              <input
                value={form.shortDescription}
                onChange={(e) => updateField('shortDescription', e.target.value)}
                placeholder="Brief game description for cards and listings"
                className={cn('w-full px-3 py-2 rounded-lg text-sm bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] placeholder:text-[rgb(var(--text-muted))] outline-none focus:border-[rgb(var(--accent))] transition-colors')}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5">Full Description</label>
              <textarea
                value={form.description}
                onChange={(e) => updateField('description', e.target.value)}
                placeholder="Detailed description of the game, its features and mechanics..."
                rows={3}
                className={cn('w-full px-3 py-2 rounded-lg text-sm bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] placeholder:text-[rgb(var(--text-muted))] outline-none focus:border-[rgb(var(--accent))] transition-colors resize-none')}
              />
            </div>
          </div>
        </div>

        {/* Artifact Configuration */}
        <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Artifact Configuration</h2>
            {artifactValid !== null && (
              <span className={cn('flex items-center gap-1.5 text-xs font-medium', artifactValid ? 'text-emerald-400' : 'text-rose-400')}>
                {artifactValid ? <CheckCircle className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                {artifactValid ? 'Verified' : 'Invalid'}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Group ID" id="groupId" value={form.groupId} onChange={(v) => updateField('groupId', v)} placeholder="com.provider.games" mono />
            <Field label="Artifact ID" id="artifactId" value={form.artifactId} onChange={(v) => updateField('artifactId', v)} required placeholder="game-slug" />
            <Field label="Version" id="version" value={form.version} onChange={(v) => updateField('version', v)} placeholder="1.0.0" />
            <Select label="Artifact Type" id="artifactType" value={form.artifactType} onChange={(v) => updateField('artifactType', v)}
              options={ARTIFACT_TYPES.map((t) => ({ value: t, label: t.toUpperCase() }))} />
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={handleVerifyArtifact}
              disabled={verifying || !form.artifactId}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                'border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))]',
                'disabled:opacity-50 disabled:cursor-not-allowed'
              )}
            >
              <RefreshCw className={cn('w-3.5 h-3.5', verifying && 'animate-spin')} />
              {verifying ? 'Verifying Artifact...' : 'Verify Artifact'}
            </button>
          </div>
        </div>

        {/* Form actions */}
        <div className="flex items-center justify-between pt-2">
          <Link href="/games/repository" className="px-4 py-2 rounded-lg text-sm text-[rgb(var(--text-secondary))] border border-[rgb(var(--border-color))] hover:bg-[rgb(var(--surface-elevated))] transition-colors">
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className={cn(
              'flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors',
              'bg-[rgb(var(--accent))] text-white hover:opacity-90',
              'disabled:opacity-50 disabled:cursor-not-allowed'
            )}
          >
            <Save className={cn('w-4 h-4', saving && 'animate-spin')} />
            {saving ? 'Saving...' : mode === 'create' ? 'Create Game' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}
