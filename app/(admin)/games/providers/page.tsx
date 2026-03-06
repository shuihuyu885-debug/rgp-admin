'use client';

import { MOCK_PROVIDERS } from '@/data/providers.data';
import { cn, formatDate } from '@/lib/utils';
import type { Provider } from '@/types/provider.types';

const STATUS_STYLES: Record<string, string> = {
  active: 'bg-emerald-400/10 text-emerald-400',
  inactive: 'bg-slate-400/10 text-slate-400',
  maintenance: 'bg-amber-400/10 text-amber-400',
};

export default function ProvidersPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">Game Providers</h1>
        <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">{MOCK_PROVIDERS.length} providers integrated</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {MOCK_PROVIDERS.map((provider) => (
          <div key={provider.id} className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5 card-hover">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">{provider.name}</h3>
                <p className="text-xs text-[rgb(var(--text-muted))] font-mono mt-0.5">{provider.apiEndpoint}</p>
              </div>
              <span className={cn('px-2.5 py-1 rounded-full text-[10px] font-semibold capitalize', STATUS_STYLES[provider.status])}>
                {provider.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="p-2.5 rounded-lg bg-[rgb(var(--surface-elevated))]">
                <p className="text-[10px] text-[rgb(var(--text-muted))]">Active Games</p>
                <p className="text-lg font-bold text-[rgb(var(--text-primary))] mt-0.5">{provider.activeGames}</p>
              </div>
              <div className="p-2.5 rounded-lg bg-[rgb(var(--surface-elevated))]">
                <p className="text-[10px] text-[rgb(var(--text-muted))]">Total Games</p>
                <p className="text-lg font-bold text-[rgb(var(--text-primary))] mt-0.5">{provider.totalGames}</p>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[rgb(var(--text-muted))]">Currencies</span>
                <span className="text-[rgb(var(--text-primary))]">{provider.supportedCurrencies.slice(0, 3).join(', ')}{provider.supportedCurrencies.length > 3 ? ` +${provider.supportedCurrencies.length - 3}` : ''}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[rgb(var(--text-muted))]">Integrated</span>
                <span className="text-[rgb(var(--text-primary))]">{formatDate(provider.integrationDate)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[rgb(var(--text-muted))]">Contact</span>
                <a href={`mailto:${provider.contact}`} className="text-[rgb(var(--accent))] hover:opacity-80 transition-opacity truncate max-w-[160px]">{provider.contact}</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
