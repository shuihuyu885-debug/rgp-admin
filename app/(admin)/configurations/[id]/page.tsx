import { notFound } from 'next/navigation';
import { getConfigById } from '@/data/configurations.data';
import { getGameById } from '@/data/games.data';
import { ProgressiveJackpotConfig } from '@/components/configurations/ProgressiveJackpot/ProgressiveJackpotConfig';
import { ProviderGameConfig } from '@/components/configurations/ProviderGameConfig/ProviderGameConfig';
import Link from 'next/link';
import { ArrowLeft, Clock } from 'lucide-react';
import { formatRelative } from '@/lib/utils';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ConfigDetailPage({ params }: Props) {
  const { id } = await params;
  const config = getConfigById(id);
  if (!config) notFound();

  const game = getGameById(config.gameId);

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/configurations" className="flex items-center gap-1.5 text-sm text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))] transition-colors">
          <ArrowLeft className="w-4 h-4" /> Configurations
        </Link>
        <span className="text-[rgb(var(--text-muted))]">/</span>
        <span className="text-sm font-medium text-[rgb(var(--text-primary))]">{config.name}</span>
      </div>

      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">{config.name}</h1>
          <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">{config.gameName}</p>
          <p className="text-xs text-[rgb(var(--text-muted))] mt-1 flex items-center gap-1.5">
            <Clock className="w-3 h-3" />
            Last updated {formatRelative(config.updatedAt)} by {config.updatedBy}
          </p>
        </div>
        {config.isDefault && (
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))] border border-[rgb(var(--accent)/0.2)]">
            Default
          </span>
        )}
      </div>

      {/* Preview */}
      {game && (
        <div className="flex items-center gap-4 p-4 bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl">
          <img src={game.thumbnail} alt="" className="w-16 h-12 rounded-lg object-cover" />
          <div>
            <p className="text-sm font-semibold text-[rgb(var(--text-primary))]">{game.metadata.title}</p>
            <p className="text-xs text-[rgb(var(--text-secondary))]">{game.provider} · {game.category}</p>
          </div>
          <Link href={`/games/repository/${game.id}`} className="ml-auto text-xs text-[rgb(var(--accent))] hover:opacity-80 transition-opacity">
            View game →
          </Link>
        </div>
      )}

      {/* Progressive Jackpots */}
      <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5">
        <ProgressiveJackpotConfig
          initialProgressives={config.progressiveJackpots}
          configId={config.id}
        />
      </div>

      {/* Provider Game Configuration */}
      <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5">
        <ProviderGameConfig initialConfig={config.providerConfig} />
      </div>
    </div>
  );
}
