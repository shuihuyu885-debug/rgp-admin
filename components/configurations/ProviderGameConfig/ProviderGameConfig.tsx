'use client';

import { useState, useMemo } from 'react';
import { Search, Plus, Trash2, Save } from 'lucide-react';
import { MOCK_PROVIDER_GAMES, MOCK_PROVIDERS } from '@/data/providers.data';
import type { ProviderGameConfiguration } from '@/types/configuration.types';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface ProviderGameConfigProps {
  initialConfig: ProviderGameConfiguration;
}

export function ProviderGameConfig({ initialConfig }: ProviderGameConfigProps) {
  const [config, setConfig] = useState(initialConfig);
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);

  const providerGames = useMemo(() => {
    return MOCK_PROVIDER_GAMES.filter((g) =>
      g.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const selectedGame = MOCK_PROVIDER_GAMES.find((g) => g.id === config.providerGameId);
  const selectedProvider = MOCK_PROVIDERS.find((p) => p.id === config.providerId);

  const updateParam = (idx: number, key: string, value: string) => {
    const updated = [...config.customParameters];
    updated[idx] = { ...updated[idx], [key]: value };
    setConfig((c) => ({ ...c, customParameters: updated }));
  };

  const addParam = () => {
    setConfig((c) => ({ ...c, customParameters: [...c.customParameters, { key: '', value: '', type: 'string' }] }));
  };

  const removeParam = (idx: number) => {
    setConfig((c) => ({ ...c, customParameters: c.customParameters.filter((_, i) => i !== idx) }));
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => { setSaving(false); toast.success('Provider configuration saved'); }, 800);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Provider Game Configuration</h3>
        <button
          onClick={handleSave}
          disabled={saving}
          className={cn('flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-[rgb(var(--accent))] text-white hover:opacity-90 transition-opacity disabled:opacity-50')}
        >
          <Save className="w-3.5 h-3.5" />
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left: Game search */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold text-[rgb(var(--text-secondary))] uppercase tracking-wider">Select Provider Game</h4>

          {/* Provider selector */}
          <div>
            <label className="text-xs text-[rgb(var(--text-secondary))] mb-1.5 block">Provider</label>
            <select
              value={config.providerId}
              onChange={(e) => setConfig((c) => ({ ...c, providerId: e.target.value, providerGameId: '' }))}
              className={cn('w-full px-3 py-2 rounded-lg text-sm bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] outline-none focus:border-[rgb(var(--accent))] transition-colors')}
            >
              {MOCK_PROVIDERS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>

          {/* Search games */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[rgb(var(--text-muted))]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search games..."
              className={cn('w-full pl-9 pr-4 py-2 rounded-lg text-sm bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] placeholder:text-[rgb(var(--text-muted))] outline-none focus:border-[rgb(var(--accent))] transition-colors')}
            />
          </div>

          {/* Game list */}
          <div className="space-y-1.5 max-h-64 overflow-y-auto">
            {providerGames.map((game) => (
              <button
                key={game.id}
                onClick={() => setConfig((c) => ({
                  ...c,
                  providerGameId: game.id,
                  selectedVersion: game.latestVersion,
                  availableVersions: game.availableVersions,
                }))}
                className={cn(
                  'flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-left transition-colors',
                  config.providerGameId === game.id
                    ? 'bg-[rgb(var(--accent)/0.1)] border border-[rgb(var(--accent)/0.3)] text-[rgb(var(--accent))]'
                    : 'hover:bg-[rgb(var(--surface-elevated))] border border-transparent text-[rgb(var(--text-secondary))]'
                )}
              >
                <img src={game.thumbnail} alt="" className="w-8 h-6 rounded object-cover shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium truncate">{game.name}</p>
                  <p className="text-[10px] text-[rgb(var(--text-muted))] truncate">{game.externalId}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Configuration */}
        <div className="space-y-4">
          <h4 className="text-xs font-semibold text-[rgb(var(--text-secondary))] uppercase tracking-wider">Settings</h4>

          {/* Version selector */}
          <div>
            <label className="text-xs text-[rgb(var(--text-secondary))] mb-1.5 block">Version</label>
            <select
              value={config.selectedVersion}
              onChange={(e) => setConfig((c) => ({ ...c, selectedVersion: e.target.value }))}
              disabled={!selectedGame}
              className={cn('w-full px-3 py-2 rounded-lg text-sm font-mono bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] outline-none focus:border-[rgb(var(--accent))] transition-colors disabled:opacity-50')}
            >
              {config.availableVersions.map((v) => (
                <option key={v} value={v}>{v}{v === config.availableVersions[0] ? ' (latest)' : ''}</option>
              ))}
              {config.availableVersions.length === 0 && <option value="">Select a game first</option>}
            </select>
          </div>

          {/* Mode toggles */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Real Money Mode', key: 'realModeEnabled' as const },
              { label: 'Demo Mode', key: 'demoModeEnabled' as const },
            ].map(({ label, key }) => (
              <div key={key} className="flex items-center justify-between p-3 rounded-lg bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]">
                <span className="text-xs font-medium text-[rgb(var(--text-secondary))]">{label}</span>
                <button
                  onClick={() => setConfig((c) => ({ ...c, [key]: !c[key] }))}
                  className={cn('relative rounded-full transition-colors shrink-0')}
                  style={{ width: 36, height: 20, background: config[key] ? 'rgb(var(--accent))' : 'rgb(var(--border-color))' }}
                >
                  <span
                    className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform"
                    style={{ transform: config[key] ? 'translateX(16px)' : 'translateX(0)' }}
                  />
                </button>
              </div>
            ))}
          </div>

          {/* Custom parameters */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-[rgb(var(--text-secondary))] uppercase tracking-wider">Custom Parameters</label>
              <button onClick={addParam} className="flex items-center gap-1 text-xs text-[rgb(var(--accent))] hover:opacity-80 transition-opacity">
                <Plus className="w-3 h-3" /> Add
              </button>
            </div>
            <div className="space-y-2">
              {config.customParameters.map((param, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    value={param.key}
                    onChange={(e) => updateParam(idx, 'key', e.target.value)}
                    placeholder="key"
                    className={cn('w-1/3 px-2.5 py-1.5 rounded-lg text-xs font-mono bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] outline-none focus:border-[rgb(var(--accent))] transition-colors')}
                  />
                  <input
                    value={param.value}
                    onChange={(e) => updateParam(idx, 'value', e.target.value)}
                    placeholder="value"
                    className={cn('flex-1 px-2.5 py-1.5 rounded-lg text-xs font-mono bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] outline-none focus:border-[rgb(var(--accent))] transition-colors')}
                  />
                  <select
                    value={param.type}
                    onChange={(e) => updateParam(idx, 'type', e.target.value)}
                    className={cn('px-2 py-1.5 rounded-lg text-xs bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] outline-none')}
                  >
                    <option value="string">str</option>
                    <option value="number">num</option>
                    <option value="boolean">bool</option>
                  </select>
                  <button onClick={() => removeParam(idx)} className="p-1.5 rounded hover:bg-rose-400/10 text-[rgb(var(--text-muted))] hover:text-rose-400 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
              {config.customParameters.length === 0 && (
                <p className="text-xs text-[rgb(var(--text-muted))] text-center py-3">No custom parameters</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
