'use client';

import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAppStore } from '@/store';
import { AccesoDenegado } from './acceso-denegado';

interface ModuloGuardProps {
  permission: string;
  children: React.ReactNode;
}

export function ModuloGuard({ permission, children }: ModuloGuardProps) {
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const user = useAppStore((state) => state.user);
  const can = useAppStore((state) => state.can);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !user) {
      router.push('/login');
    }
  }, [mounted, user, router, pathname]);

  if (!mounted || !user) {
    return (
      <div className="w-full max-w-[1600px] space-y-6 p-6 sm:p-8">
        <div className="space-y-2">
          <div className="h-8 w-64 animate-pulse rounded-lg bg-muted" />
          <div className="h-4 w-96 max-w-full animate-pulse rounded-lg bg-muted/70" />
        </div>
        <div className="h-96 w-full animate-pulse rounded-xl bg-muted/50" />
      </div>
    );
  }

  if (!can(permission)) {
    return <AccesoDenegado />;
  }

  return <>{children}</>;
}
