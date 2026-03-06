'use client';

import { useState } from 'react';
import { Copy, Check, Wifi, WifiOff, Eye, EyeOff, RefreshCw } from 'lucide-react';
import type { Game } from '@/types/game.types';
import { cn, formatRelative } from '@/lib/utils';
import { toast } from 'sonner';

interface ConsoleBridgeTabProps {
  game: Game;
}

export function ConsoleBridgeTab({ game }: ConsoleBridgeTabProps) {
  const [showToken, setShowToken] = useState(false);
  const [testing, setTesting] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'testing' | 'connected' | 'failed'>('idle');
  const bridge = game.consoleBridge;

  const handleTest = () => {
    setTesting(true);
    setConnectionStatus('testing');
    setTimeout(() => {
      setTesting(false);
      setConnectionStatus(bridge.enabled ? 'connected' : 'failed');
    }, 2000);
  };

  const maskedToken = bridge.authToken.slice(0, 8) + '••••••••••••••••' + bridge.authToken.slice(-4);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Console Bridge Configuration</h3>
        <div className="flex items-center gap-2">
          {connectionStatus === 'connected' && <span className="flex items-center gap-1.5 text-xs text-emerald-400"><Wifi className="w-3.5 h-3.5" /> Connected</span>}
          {connectionStatus === 'failed' && <span className="flex items-center gap-1.5 text-xs text-rose-400"><WifiOff className="w-3.5 h-3.5" /> Failed</span>}
          <button
            onClick={handleTest}
            disabled={testing}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] transition-colors disabled:opacity-50"
          >
            <RefreshCw className={cn('w-3.5 h-3.5', testing && 'animate-spin')} />
            {testing ? 'Testing...' : 'Test Connection'}
          </button>
        </div>
      </div>

      {/* Status banner */}
      <div className={cn(
        'flex items-center gap-3 p-3 rounded-xl border',
        bridge.enabled
          ? 'bg-emerald-400/5 border-emerald-400/20'
          : 'bg-slate-400/5 border-slate-400/20'
      )}>
        <span className={cn('w-2 h-2 rounded-full shrink-0', bridge.enabled ? 'bg-emerald-400' : 'bg-slate-400')} />
        <div>
          <p className={cn('text-sm font-medium', bridge.enabled ? 'text-emerald-400' : 'text-slate-400')}>
            Console Bridge {bridge.enabled ? 'Enabled' : 'Disabled'}
          </p>
          {bridge.lastConnected && (
            <p className="text-xs text-[rgb(var(--text-muted))] mt-0.5">Last connected {formatRelative(bridge.lastConnected)}</p>
          )}
        </div>
      </div>

      {/* Config fields */}
      <div className="space-y-4">
        <div>
          <label className="text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5 block">WebSocket Endpoint</label>
          <div className="flex items-center gap-2">
            <div className="flex-1 px-3 py-2 rounded-lg text-xs font-mono bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] truncate">
              {bridge.endpoint}
            </div>
            <button onClick={() => { navigator.clipboard.writeText(bridge.endpoint); toast.success('Copied'); }}
              className="p-2 rounded-lg border border-[rgb(var(--border-color))] text-[rgb(var(--text-muted))] hover:bg-[rgb(var(--surface-elevated))] transition-colors">
              <Copy className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5 block">Auth Token</label>
          <div className="flex items-center gap-2">
            <div className="flex-1 px-3 py-2 rounded-lg text-xs font-mono bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] truncate">
              {showToken ? bridge.authToken : maskedToken}
            </div>
            <button onClick={() => setShowToken(!showToken)}
              className="p-2 rounded-lg border border-[rgb(var(--border-color))] text-[rgb(var(--text-muted))] hover:bg-[rgb(var(--surface-elevated))] transition-colors">
              {showToken ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5 block">Heartbeat Interval</label>
            <div className="px-3 py-2 rounded-lg text-sm bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))]">
              {bridge.heartbeatInterval}s
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5 block">Reconnect Attempts</label>
            <div className="px-3 py-2 rounded-lg text-sm bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))]">
              {bridge.reconnectAttempts}
            </div>
          </div>
        </div>

        {/* Feature flags */}
        <div>
          <label className="text-xs font-medium text-[rgb(var(--text-secondary))] mb-2 block">Enabled Features</label>
          <div className="flex flex-wrap gap-2">
            {['analytics', 'debug-mode', 'live-config', 'session-replay', 'error-tracking'].map((f) => (
              <span
                key={f}
                className={cn(
                  'px-2.5 py-1 rounded-lg text-xs font-medium border',
                  bridge.features.includes(f)
                    ? 'bg-[rgb(var(--accent)/0.1)] border-[rgb(var(--accent)/0.3)] text-[rgb(var(--accent))]'
                    : 'bg-[rgb(var(--surface-elevated))] border-[rgb(var(--border-color))] text-[rgb(var(--text-muted))]'
                )}
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
