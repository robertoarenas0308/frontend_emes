'use client';

interface AdminResumenCardProps {
  valor: string | number;
  subtitulo: string;
}

export function AdminResumenCard({ valor, subtitulo }: AdminResumenCardProps) {
  return (
    <div className="rounded-xl border border-border bg-card px-5 py-4 sm:px-6 sm:py-5">
      <div className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
        {valor}
      </div>
      <div className="mt-1 text-xs sm:text-sm text-muted-foreground">
        {subtitulo}
      </div>
    </div>
  );
}
