'use client';

import { ShieldCheck } from 'lucide-react';

export function LoginHeader() {
  return (
    <div className="flex flex-col items-center text-center space-y-2 sm:space-y-2.5 lg:space-y-3">
      <div className="flex h-11 w-11 sm:h-12 sm:w-12 lg:h-14 lg:w-14 2xl:h-16 2xl:w-16 items-center justify-center rounded-xl bg-secondary border border-border text-primary">
        <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 2xl:h-8 2xl:w-8" />
      </div>

      <div className="space-y-0.5 sm:space-y-1">
        <h1 className="text-xl sm:text-2xl md:text-3xl 2xl:text-4xl font-bold tracking-tight text-foreground">
          EMES <span className="text-primary">Operations</span>
        </h1>
        <p className="text-[10px] sm:text-[11px] lg:text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          EMPANADAS AND MORE · MIAMI
        </p>
      </div>

      <p className="text-xs sm:text-sm 2xl:text-base text-muted-foreground pt-1 max-w-xs sm:max-w-sm">
        Ingresa tu código PIN operativo para acceder a tu estación
      </p>
    </div>
  );
}
