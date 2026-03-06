'use client';

import { useState } from 'react';
import { Copy, Check, RefreshCw, ChevronDown, ChevronRight } from 'lucide-react';
import type { Game } from '@/types/game.types';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface DebugTabProps {
  game: Game;
}

function JsonValue({ value, depth = 0 }: { value: unknown; depth?: number }) {
  const [expanded, setExpanded] = useState(depth < 2);

  if (value === null) return <span className="json-null">null</span>;
  if (typeof value === 'boolean') return <span className="json-boolean">{value.toString()}</span>;
  if (typeof value === 'number') return <span className="json-number">{value}</span>;
  if (typeof value === 'string') return <span className="json-string">"{value}"</span>;

  if (Array.isArray(value)) {
    if (value.length === 0) return <span className="text-[rgb(var(--text-muted))]">[]</span>;
    return (
      <span>
        <button onClick={() => setExpanded(!expanded)} className="text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-secondary))]">
          {expanded ? <ChevronDown className="w-3 h-3 inline" /> : <ChevronRight className="w-3 h-3 inline" />}
        </button>
        {expanded ? (
          <span>
            {' ['}
            <div style={{ marginLeft: (depth + 1) * 16 }}>
              {(value as unknown[]).map((item, i) => (
                <div key={i}>
                  <JsonValue value={item} depth={depth + 1} />
                  {i < value.length - 1 ? ',' : ''}
                </div>
              ))}
            </div>
            {']'}
          </span>
        ) : (
          <span className="text-[rgb(var(--text-muted))]"> [{value.length} items]</span>
        )}
      </span>
    );
  }

  if (typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>);
    if (entries.length === 0) return <span className="text-[rgb(var(--text-muted))]">{'{}'}</span>;
    return (
      <span>
        <button onClick={() => setExpanded(!expanded)} className="text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-secondary))]">
          {expanded ? <ChevronDown className="w-3 h-3 inline" /> : <ChevronRight className="w-3 h-3 inline" />}
        </button>
        {expanded ? (
          <span>
            {' {'}
            <div style={{ marginLeft: (depth + 1) * 16 }}>
              {entries.map(([key, val], i) => (
                <div key={key}>
                  <span className="json-key">"{key}"</span>
                  <span className="text-[rgb(var(--text-muted))]">: </span>
                  <JsonValue value={val} depth={depth + 1} />
                  {i < entries.length - 1 ? ',' : ''}
                </div>
              ))}
            </div>
            {'}'}
          </span>
        ) : (
          <span className="text-[rgb(var(--text-muted))]"> {'{'}...{'}'}</span>
        )}
      </span>
    );
  }

  return <span>{String(value)}</span>;
}

export function DebugTab({ game }: DebugTabProps) {
  const [refreshing, setRefreshing] = useState(false);
  const [copied, setCopied] = useState(false);

  const debugData = {
    id: game.id,
    slug: game.slug,
    status: game.status,
    artifact: game.artifact,
    consoleBridge: game.consoleBridge,
    properties: game.properties,
    metadata: {
      title: game.metadata.title,
      category: game.category,
      provider: game.provider,
      rtp: game.metadata.rtp,
      volatility: game.metadata.volatility,
      languages: game.metadata.languages,
      currencies: game.metadata.currencies,
    },
    _debug: {
      timestamp: new Date().toISOString(),
      environment: 'production',
      schemaVersion: '2.4.0',
    },
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(debugData, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
    toast.success('JSON copied to clipboard');
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Debug Output</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={handleRefresh}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] transition-colors"
          >
            <RefreshCw className={cn('w-3.5 h-3.5', refreshing && 'animate-spin')} />
            Reload
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            Copy JSON
          </button>
        </div>
      </div>

      <div className="bg-[rgb(var(--bg))] border border-[rgb(var(--border-color))] rounded-xl p-4 overflow-auto max-h-[500px]">
        <pre className="json-editor text-[rgb(var(--text-primary))] leading-6">
          <JsonValue value={debugData} depth={0} />
        </pre>
      </div>
    </div>
  );
}
