'use client';

import { Delete, RotateCcw } from 'lucide-react';

interface LoginPinPadProps {
  disabled?: boolean;
  onAddDigit: (digit: string) => void;
  onBackspace: () => void;
  onClear: () => void;
}

const DIGITOS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function LoginPinPad({
  disabled = false,
  onAddDigit,
  onBackspace,
  onClear,
}: LoginPinPadProps) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-2.5 md:gap-3 2xl:gap-3.5 pt-1 sm:pt-2">
      {DIGITOS.map((digito) => (
        <button
          key={digito}
          type="button"
          disabled={disabled}
          onClick={() => onAddDigit(digito)}
          className="flex h-11 sm:h-12 md:h-13 lg:h-14 2xl:h-16 items-center justify-center rounded-lg border border-border bg-secondary text-base sm:text-lg lg:text-xl 2xl:text-2xl font-semibold text-secondary-foreground transition-colors hover:bg-muted hover:text-foreground active:scale-[0.98] disabled:opacity-50"
        >
          {digito}
        </button>
      ))}

      <button
        type="button"
        disabled={disabled}
        onClick={onClear}
        title="Limpiar código"
        className="flex h-11 sm:h-12 md:h-13 lg:h-14 2xl:h-16 items-center justify-center gap-1 sm:gap-1.5 rounded-lg border border-border bg-secondary text-[11px] sm:text-xs lg:text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground active:scale-[0.98] disabled:opacity-50"
      >
        <RotateCcw className="h-3.5 w-3.5 sm:h-4 sm:w-4 lg:h-4.5 lg:w-4.5" />
        <span>Limpiar</span>
      </button>

      <button
        type="button"
        disabled={disabled}
        onClick={() => onAddDigit('0')}
        className="flex h-11 sm:h-12 md:h-13 lg:h-14 2xl:h-16 items-center justify-center rounded-lg border border-border bg-secondary text-base sm:text-lg lg:text-xl 2xl:text-2xl font-semibold text-secondary-foreground transition-colors hover:bg-muted hover:text-foreground active:scale-[0.98] disabled:opacity-50"
      >
        0
      </button>

      <button
        type="button"
        disabled={disabled}
        onClick={onBackspace}
        title="Borrar último dígito"
        className="flex h-11 sm:h-12 md:h-13 lg:h-14 2xl:h-16 items-center justify-center gap-1 sm:gap-1.5 rounded-lg border border-border bg-secondary text-[11px] sm:text-xs lg:text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground active:scale-[0.98] disabled:opacity-50"
      >
        <Delete className="h-3.5 w-3.5 sm:h-4 sm:w-4 lg:h-4.5 lg:w-4.5" />
        <span>Borrar</span>
      </button>
    </div>
  );
}
