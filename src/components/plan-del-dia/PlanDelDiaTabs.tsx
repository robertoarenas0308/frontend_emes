'use client';

import { cn } from '@/lib/utils';
import { PlanDelDiaTab } from '@/types';

interface PlanDelDiaTabsProps {
  tabActivo: PlanDelDiaTab;
  onCambiarTab: (tab: PlanDelDiaTab) => void;
}

export function PlanDelDiaTabs({
  tabActivo,
  onCambiarTab,
}: PlanDelDiaTabsProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onCambiarTab('hoy')}
          className={cn(
            'rounded-lg border px-4 py-1.5 text-xs sm:text-sm font-semibold transition-colors',
            tabActivo === 'hoy'
              ? 'border-nav-active-border bg-nav-active text-nav-active-foreground'
              : 'border-border bg-secondary text-secondary-foreground hover:bg-muted hover:text-foreground',
          )}
        >
          Hoy
        </button>

        <button
          type="button"
          onClick={() => onCambiarTab('manana')}
          className={cn(
            'rounded-lg border px-4 py-1.5 text-xs sm:text-sm font-semibold transition-colors',
            tabActivo === 'manana'
              ? 'border-nav-active-border bg-nav-active text-nav-active-foreground'
              : 'border-border bg-secondary text-secondary-foreground hover:bg-muted hover:text-foreground',
          )}
        >
          Mañana
        </button>
      </div>

      <p className="text-xs sm:text-sm text-muted-foreground">
        Lo que no se alcance a hacer y no sea urgente, muévelo a mañana con ↩.
      </p>
    </div>
  );
}
