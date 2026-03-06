'use client';

import Link from 'next/link';
import { Plus, Settings2, ArrowRight, Clock } from 'lucide-react';
import { MOCK_CONFIGURATIONS } from '@/data/configurations.data';
import { MOCK_GAMES } from '@/data/games.data';
import { cn, formatRelative } from '@/lib/utils';

export function ConfigurationsList() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">Configurations</h1>
          <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">{MOCK_CONFIGURATIONS.length} game configurations</p>
        </div>
        <Link
          href="/configurations/new"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[rgb(var(--accent))] text-white text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <Plus className="w-4 h-4" /> New Configuration
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {MOCK_CONFIGURATIONS.map((config) => {
          const game = MOCK_GAMES.find((g) => g.id === config.gameId);
          return (
            <Link
              key={config.id}
              href={`/configurations/${config.id}`}
              className="group bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5 hover:border-[rgb(var(--accent)/0.4)] transition-all card-hover"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  {game && (
                    <img src={game.thumbnail} alt="" className="w-12 h-9 rounded object-cover shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))] group-hover:text-[rgb(var(--accent))] transition-colors">
                        {config.name}
                      </h3>
                      {config.isDefault && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))] border border-[rgb(var(--accent)/0.2)]">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[rgb(var(--text-secondary))] mt-0.5">{config.gameName}</p>
                    <p className="text-xs text-[rgb(var(--text-muted))] mt-1">{config.description}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[rgb(var(--text-muted))] group-hover:text-[rgb(var(--accent))] transition-colors shrink-0 mt-1" />
              </div>

              <div className="flex items-center gap-4 mt-4 pt-3 border-t border-[rgb(var(--border-color))]">
                <div className="flex items-center gap-1.5 text-xs text-[rgb(var(--text-secondary))]">
                  <Settings2 className="w-3.5 h-3.5" />
                  {config.progressiveJackpots.length} progressive{config.progressiveJackpots.length !== 1 ? 's' : ''}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[rgb(var(--text-secondary))]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[rgb(var(--accent-emerald))]" />
                  {config.providerConfig.realModeEnabled ? 'Real' : ''}{config.providerConfig.realModeEnabled && config.providerConfig.demoModeEnabled ? ' + ' : ''}{config.providerConfig.demoModeEnabled ? 'Demo' : ''}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[rgb(var(--text-muted))] ml-auto">
                  <Clock className="w-3 h-3" />
                  {formatRelative(config.updatedAt)}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
