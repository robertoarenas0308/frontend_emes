'use client';

import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1 minuto de frescura de datos
            gcTime: 5 * 60 * 1000, // 5 minutos en memoria antes de recolectar basura
            refetchOnWindowFocus: false, // Evita refetches molestos al cambiar de pestaña en POS/Admin
            retry: (failureCount, error: any) => {
              // Si la cookie JWT expiró (401) o no tiene permisos / licencia (403), NO reintentar
              if (
                error?.response?.status === 401 ||
                error?.response?.status === 403
              ) {
                return false;
              }
              // Para fallos de red esporádicos, reintentar 1 sola vez
              return failureCount < 1;
            },
          },
          mutations: {
            // Evitar reintentos en mutaciones para no duplicar órdenes, lotes FIFO ni cobros
            retry: false,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {process.env.NODE_ENV === 'development' && (
        <ReactQueryDevtools
          initialIsOpen={false}
          buttonPosition="bottom-right"
        />
      )}
    </QueryClientProvider>
  );
}

export default QueryProvider;
