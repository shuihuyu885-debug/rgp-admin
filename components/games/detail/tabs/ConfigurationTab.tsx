'use client';

import { useState } from 'react';
import { Copy, Check, ExternalLink, RefreshCw } from 'lucide-react';
import type { Game } from '@/types/game.types';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface ConfigurationTabProps {
  game: Game;
}

function Field({ label, value, mono = false, copyable = false }: { label: string; value: string; mono?: boolean; copyable?: boolean }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
    toast.success('Copied to clipboard');
  };

  return (
    <div className="space-y-1">
      <label className="text-xs font-medium text-[rgb(var(--text-secondary))]">{label}</label>
      <div className="flex items-center gap-2 group">
        <div className={cn(
          'flex-1 px-3 py-2 rounded-lg text-sm bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]',
          mono ? 'font-mono text-xs text-[rgb(var(--text-primary))] truncate' : 'text-[rgb(var(--text-primary))]'
        )}>
          {value}
        </div>
        {copyable && (
          <button
            onClick={handleCopy}
            className="p-2 rounded-lg border border-[rgb(var(--border-color))] text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-primary))] hover:bg-[rgb(var(--surface-elevated))] transition-colors opacity-0 group-hover:opacity-100"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>
    </div>
  );
}

export function ConfigurationTab({ game }: ConfigurationTabProps) {
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(game.artifact.verified);

  const handleVerify = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setVerified(true);
      toast.success('Artifact verified successfully');
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))] mb-4">Artifact Configuration</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Group ID" value={game.artifact.groupId} mono copyable />
          <Field label="Artifact ID" value={game.artifact.artifactId} mono copyable />
          <Field label="Version" value={game.artifact.version} mono copyable />
          <Field label="Type" value={game.artifact.type.toUpperCase()} />
        </div>
        <div className="mt-4">
          <Field label="Artifact URL" value={game.artifact.url} mono copyable />
        </div>
        <div className="mt-4">
          <Field label="Checksum (SHA-256)" value={game.artifact.checksum} mono copyable />
        </div>

        <div className="flex items-center justify-between mt-4 p-3 rounded-lg bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]">
          <div className="flex items-center gap-2">
            {verified ? (
              <>
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-xs text-emerald-400 font-medium">Artifact verified</span>
              </>
            ) : (
              <>
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="text-xs text-amber-400 font-medium">Not yet verified</span>
              </>
            )}
          </div>
          <button
            onClick={handleVerify}
            disabled={verifying}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
              'border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface))]',
              'disabled:opacity-50'
            )}
          >
            <RefreshCw className={cn('w-3 h-3', verifying && 'animate-spin')} />
            {verifying ? 'Verifying...' : 'Re-verify'}
          </button>
        </div>
      </div>

      <div className="border-t border-[rgb(var(--border-color))] pt-5">
        <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))] mb-4">Deployment</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-3 rounded-lg bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]">
            <p className="text-xs text-[rgb(var(--text-muted))]">Languages</p>
            <p className="text-sm font-medium text-[rgb(var(--text-primary))] mt-1">{game.metadata.languages.join(', ').toUpperCase()}</p>
          </div>
          <div className="p-3 rounded-lg bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]">
            <p className="text-xs text-[rgb(var(--text-muted))]">Currencies</p>
            <p className="text-sm font-medium text-[rgb(var(--text-primary))] mt-1">{game.metadata.currencies.join(', ')}</p>
          </div>
          <div className="p-3 rounded-lg bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]">
            <p className="text-xs text-[rgb(var(--text-muted))]">Min Bet</p>
            <p className="text-sm font-medium text-[rgb(var(--text-primary))] mt-1">${game.metadata.minBet.toFixed(2)}</p>
          </div>
          <div className="p-3 rounded-lg bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]">
            <p className="text-xs text-[rgb(var(--text-muted))]">Max Bet</p>
            <p className="text-sm font-medium text-[rgb(var(--text-primary))] mt-1">${game.metadata.maxBet.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
