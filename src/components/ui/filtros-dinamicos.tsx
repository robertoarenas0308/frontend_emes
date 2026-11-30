'use client';

import React from 'react';
import { FilterField } from '@/types';
import { Input } from './input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './select';
import { RotateCcw, FileSpreadsheet } from 'lucide-react';
import { Button } from './button';

export type DynamicTableFiltersProps = {
  fields: FilterField[];
  values: Record<string, any>;
  onChange: (newValues: Record<string, any>) => void;
  onReset: () => void;
  onClick?: () => void;
  compact?: boolean;
};

export default function FiltrosDinamicos({
  fields,
  values,
  onChange,
  onReset,
  onClick,
  compact = false,
}: DynamicTableFiltersProps) {
  const hasActiveFilters = Object.values(values).some(
    (val) => val !== undefined && val !== '' && val !== null,
  );

  return (
    <div
      className={
        compact
          ? 'flex items-center gap-2 w-full'
          : 'flex p-3 rounded-lg border border-card-border text-xs bg-[#191715] w-full flex-wrap items-center justify-between gap-3'
      }
    >
      <div
        className={
          compact
            ? 'flex items-center gap-2 flex-1 min-w-0'
            : 'flex flex-wrap items-center gap-2.5 flex-1'
        }
      >
        {fields.map((field) => {
          const currentValue = values[field.key] ?? '';

          if (field.type === 'text') {
            return (
              <Input
                key={field.key}
                placeholder={field.placeholder || field.label}
                value={currentValue}
                autoComplete="off"
                onChange={(e) =>
                  onChange({ [field.key]: e.target.value || undefined })
                }
                className={
                  compact
                    ? 'flex-1 min-w-0 h-8 text-xs bg-[#141210] border-card-border placeholder:text-pics-dim text-white'
                    : 'w-full sm:w-[220px] h-8 text-xs bg-[#141210] border-card-border placeholder:text-pics-dim text-white'
                }
              />
            );
          }

          if (field.type === 'select') {
            const allLabel =
              field.placeholder ||
              (compact ? 'Todos' : `Todos (${field.label})`);

            return (
              <Select
                key={field.key}
                value={
                  currentValue === undefined || currentValue === ''
                    ? 'ALL'
                    : String(currentValue)
                }
                onValueChange={(val) =>
                  onChange({ [field.key]: val === 'ALL' ? undefined : val })
                }
              >
                <SelectTrigger
                  className={
                    compact
                      ? 'w-[130px] sm:w-[140px] shrink-0 h-8 text-xs bg-[#141210] border-card-border text-white'
                      : 'w-full sm:w-[180px] h-8 text-xs bg-[#141210] border-card-border text-white'
                  }
                >
                  <SelectValue placeholder={allLabel} />
                </SelectTrigger>
                <SelectContent className="bg-[#191715] border-card-border text-white">
                  <SelectItem value="ALL">{allLabel}</SelectItem>
                  {field.options?.map((opt) => (
                    <SelectItem
                      key={String(opt.value)}
                      value={String(opt.value)}
                    >
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            );
          }

          if (field.type === 'date') {
            return (
              <div key={field.key} className="flex items-center gap-1.5">
                <span className="text-[11px] text-pics-dim font-medium">
                  {field.label}:
                </span>
                <Input
                  type="date"
                  value={currentValue}
                  autoComplete="off"
                  onChange={(e) =>
                    onChange({ [field.key]: e.target.value || undefined })
                  }
                  className={
                    compact
                      ? 'w-[120px] h-8 text-xs bg-[#141210] border-card-border text-white'
                      : 'w-full sm:w-[140px] h-8 text-xs bg-[#141210] border-card-border text-white'
                  }
                />
              </div>
            );
          }

          return null;
        })}

        {hasActiveFilters &&
          (compact ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onReset}
              className="h-8 w-8 shrink-0 text-pics-dim hover:text-white hover:bg-[#25221d] flex items-center justify-center cursor-pointer"
              title="Limpiar filtros"
            >
              <RotateCcw className="h-3.5 w-3.5 text-pics-orange" />
            </Button>
          ) : (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onReset}
              className="h-8 px-2.5 text-xs text-pics-dim hover:text-white hover:bg-[#25221d] flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5 mr-1 text-pics-orange" />
              Limpiar filtros
            </Button>
          ))}
      </div>

      {onClick && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onClick()}
          className="h-8 px-2.5 text-xs bg-emerald-950/30 border-emerald-800/40 text-emerald-400 hover:bg-emerald-900/40 hover:text-emerald-300 flex items-center gap-1.5 cursor-pointer"
          title="Exportar"
        >
          <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
          <span>Exportar</span>
        </Button>
      )}
    </div>
  );
}
