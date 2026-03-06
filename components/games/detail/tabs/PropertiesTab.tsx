'use client';

import { useState } from 'react';
import { Check, X, Edit } from 'lucide-react';
import type { Game } from '@/types/game.types';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface PropertiesTabProps {
  game: Game;
}

function ToggleRow({ label, description, value, onChange, disabled }: { label: string; description?: string; value: boolean; onChange: (v: boolean) => void; disabled?: boolean }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-[rgb(var(--border-color))] last:border-0">
      <div>
        <p className="text-sm font-medium text-[rgb(var(--text-primary))]">{label}</p>
        {description && <p className="text-xs text-[rgb(var(--text-secondary))] mt-0.5">{description}</p>}
      </div>
      <button
        disabled={disabled}
        onClick={() => onChange(!value)}
        className={cn(
          'relative w-10 h-5.5 rounded-full transition-colors shrink-0',
          value ? 'bg-[rgb(var(--accent))]' : 'bg-[rgb(var(--border-color))]',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
        style={{ height: '22px', width: '40px' }}
      >
        <span className={cn('absolute top-0.5 left-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-sm transition-transform', value ? 'translate-x-[18px]' : 'translate-x-0')}
          style={{ width: '18px', height: '18px' }} />
      </button>
    </div>
  );
}

export function PropertiesTab({ game }: PropertiesTabProps) {
  const [editing, setEditing] = useState(false);
  const [props, setProps] = useState({ ...game.properties });

  const toggle = (key: keyof typeof props) => {
    if (typeof props[key] === 'boolean') {
      setProps((p) => ({ ...p, [key]: !p[key] }));
    }
  };

  const handleSave = () => {
    setEditing(false);
    toast.success('Properties saved successfully');
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Game Properties</h3>
        {!editing ? (
          <button onClick={() => setEditing(true)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] transition-colors">
            <Edit className="w-3.5 h-3.5" /> Edit
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button onClick={() => { setProps({ ...game.properties }); setEditing(false); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] transition-colors">
              <X className="w-3.5 h-3.5" /> Cancel
            </button>
            <button onClick={handleSave} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[rgb(var(--accent))] text-white hover:opacity-90 transition-opacity">
              <Check className="w-3.5 h-3.5" /> Save
            </button>
          </div>
        )}
      </div>

      <div className="bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] rounded-xl px-4 divide-y divide-[rgb(var(--border-color))]">
        <ToggleRow label="Bonus Game" description="Game includes a bonus round" value={props.hasBonus} onChange={() => toggle('hasBonus')} disabled={!editing} />
        <ToggleRow label="Free Spins" description="Free spins feature available" value={props.hasFreeSpins} onChange={() => toggle('hasFreeSpins')} disabled={!editing} />
        <ToggleRow label="Megaways" description="Dynamic Megaways mechanic" value={props.hasMegaways} onChange={() => toggle('hasMegaways')} disabled={!editing} />
        <ToggleRow label="Buy Feature" description="Players can purchase bonus entry" value={props.hasBuyFeature} onChange={() => toggle('hasBuyFeature')} disabled={!editing} />
        <ToggleRow label="Autoplay" description="Autoplay mode supported" value={props.hasAutoplay} onChange={() => toggle('hasAutoplay')} disabled={!editing} />
        <ToggleRow label="Turbo Mode" description="Fast-spin turbo mode" value={props.hasTurboMode} onChange={() => toggle('hasTurboMode')} disabled={!editing} />
        <ToggleRow label="Mobile Optimized" description="Responsive mobile layout" value={props.mobileOptimized} onChange={() => toggle('mobileOptimized')} disabled={!editing} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {[
          { label: 'Max Multiplier', value: `${props.maxMultiplier.toLocaleString()}x` },
          { label: 'Min Coins', value: props.minCoins.toString() },
          { label: 'Max Coins', value: props.maxCoins.toString() },
        ].map(({ label, value }) => (
          <div key={label} className="p-3 rounded-lg bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]">
            <p className="text-[10px] text-[rgb(var(--text-muted))]">{label}</p>
            <p className="text-lg font-bold text-[rgb(var(--text-primary))] mt-0.5">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
