'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Globe, Shield, Mail, User, ChevronRight, ChevronLeft, Star, StarOff, Save } from 'lucide-react';
import type { Website } from '@/types/website.types';
import { MOCK_GAMES } from '@/data/games.data';
import { cn, formatNumber, formatCurrency, formatRelative } from '@/lib/utils';
import { toast } from 'sonner';

interface WebsiteDetailProps {
  website: Website;
}

export function WebsiteDetail({ website }: WebsiteDetailProps) {
  const [enabledGames, setEnabledGames] = useState<string[]>(website.enabledGames);
  const [featuredGames, setFeaturedGames] = useState<string[]>(website.featuredGames);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');

  const availableGames = MOCK_GAMES.filter(
    (g) => g.status === 'active' && !enabledGames.includes(g.id) &&
      (search === '' || g.metadata.title.toLowerCase().includes(search.toLowerCase()))
  );

  const activeGames = MOCK_GAMES.filter(
    (g) => enabledGames.includes(g.id) &&
      (search === '' || g.metadata.title.toLowerCase().includes(search.toLowerCase()))
  );

  const enableGame = (id: string) => setEnabledGames((prev) => [...prev, id]);
  const disableGame = (id: string) => {
    setEnabledGames((prev) => prev.filter((g) => g !== id));
    setFeaturedGames((prev) => prev.filter((g) => g !== id));
  };
  const toggleFeatured = (id: string) => {
    setFeaturedGames((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    );
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success('Website configuration saved');
    }, 1000);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/websites" className="flex items-center gap-1.5 text-sm text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))] transition-colors">
          <ArrowLeft className="w-4 h-4" /> Websites
        </Link>
        <span className="text-[rgb(var(--text-muted))]">/</span>
        <span className="text-sm font-medium text-[rgb(var(--text-primary))]">{website.displayName}</span>
      </div>

      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">{website.displayName}</h1>
          <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">{website.domain}</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[rgb(var(--accent))] text-white text-sm font-medium hover:opacity-90 disabled:opacity-50 transition-opacity"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {/* Operator info */}
      <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5">
        <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))] mb-4">Operator Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: Globe, label: 'Company', value: website.operator.name },
            { icon: Shield, label: 'License', value: website.operator.licenseNumber },
            { icon: Globe, label: 'Jurisdiction', value: website.operator.jurisdiction },
            { icon: Mail, label: 'Contact', value: website.operator.contactEmail },
            { icon: User, label: 'Account Manager', value: website.operator.accountManager },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[rgb(var(--surface-elevated))] flex items-center justify-center shrink-0">
                <Icon className="w-3.5 h-3.5 text-[rgb(var(--text-secondary))]" />
              </div>
              <div>
                <p className="text-[10px] text-[rgb(var(--text-muted))]">{label}</p>
                <p className="text-sm text-[rgb(var(--text-primary))] mt-0.5">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Game management — dual list */}
      <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Game Management</h3>
          <div className="text-xs text-[rgb(var(--text-secondary))]">
            {enabledGames.length} enabled · {featuredGames.length} featured
          </div>
        </div>

        {/* Search */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter games..."
          className={cn('w-full px-3 py-2 rounded-lg text-sm bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] placeholder:text-[rgb(var(--text-muted))] outline-none focus:border-[rgb(var(--accent))] transition-colors mb-4')}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Available games */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-semibold text-[rgb(var(--text-secondary))] uppercase tracking-wider">Available</h4>
              <span className="text-xs text-[rgb(var(--text-muted))]">{availableGames.length}</span>
            </div>
            <div className="border border-[rgb(var(--border-color))] rounded-xl overflow-hidden">
              <div className="max-h-72 overflow-y-auto divide-y divide-[rgb(var(--border-color))]">
                {availableGames.map((game) => (
                  <div key={game.id} className="flex items-center gap-3 px-3 py-2.5 hover:bg-[rgb(var(--surface-elevated))] transition-colors group">
                    <img src={game.thumbnail} alt="" className="w-9 h-7 rounded object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[rgb(var(--text-primary))] truncate">{game.metadata.title}</p>
                      <p className="text-[10px] text-[rgb(var(--text-muted))] truncate">{game.provider}</p>
                    </div>
                    <button
                      onClick={() => enableGame(game.id)}
                      className="p-1.5 rounded-lg bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))] hover:bg-[rgb(var(--accent)/0.2)] transition-colors opacity-0 group-hover:opacity-100"
                      title="Enable game"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                {availableGames.length === 0 && (
                  <div className="py-8 text-center text-xs text-[rgb(var(--text-muted))]">All active games are enabled</div>
                )}
              </div>
            </div>
          </div>

          {/* Enabled games */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-semibold text-[rgb(var(--text-secondary))] uppercase tracking-wider">Enabled on Site</h4>
              <span className="text-xs text-[rgb(var(--text-muted))]">{activeGames.length}</span>
            </div>
            <div className="border border-[rgb(var(--border-color))] rounded-xl overflow-hidden">
              <div className="max-h-72 overflow-y-auto divide-y divide-[rgb(var(--border-color))]">
                {activeGames.map((game) => (
                  <div key={game.id} className="flex items-center gap-3 px-3 py-2.5 hover:bg-[rgb(var(--surface-elevated))] transition-colors group">
                    <button
                      onClick={() => disableGame(game.id)}
                      className="p-1.5 rounded-lg text-[rgb(var(--text-muted))] hover:bg-rose-400/10 hover:text-rose-400 transition-colors opacity-0 group-hover:opacity-100"
                      title="Remove from site"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <img src={game.thumbnail} alt="" className="w-9 h-7 rounded object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[rgb(var(--text-primary))] truncate">{game.metadata.title}</p>
                      <p className="text-[10px] text-[rgb(var(--text-muted))] truncate">{game.provider}</p>
                    </div>
                    <button
                      onClick={() => toggleFeatured(game.id)}
                      className={cn('p-1.5 rounded-lg transition-colors', featuredGames.includes(game.id) ? 'text-amber-400' : 'text-[rgb(var(--text-muted))] opacity-0 group-hover:opacity-100 hover:text-amber-400')}
                      title={featuredGames.includes(game.id) ? 'Remove from featured' : 'Feature game'}
                    >
                      {featuredGames.includes(game.id) ? <Star className="w-3.5 h-3.5 fill-current" /> : <Star className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                ))}
                {activeGames.length === 0 && (
                  <div className="py-8 text-center text-xs text-[rgb(var(--text-muted))]">No games enabled</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
