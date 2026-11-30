'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/store';

export default function AdminRootRedirectPage() {
  const router = useRouter();
  const can = useAppStore((state) => state.can);

  useEffect(() => {
    if (can('TAREAS_ZONA_VER_CONSOLA_MANAGER')) {
      router.replace('/admin');
    } else if (can('TAREAS_ZONA_VER_FRENTE')) {
      router.replace('/admin/frente');
    } else if (can('TAREAS_ZONA_VER_COCINA')) {
      router.replace('/admin/cocina');
    } else if (can('PLAN_DEL_DIA_VER')) {
      router.replace('/admin/plan-del-dia');
    } else if (can('PLANTILLA_RUTINA_DIARIA_VER')) {
      router.replace('/admin/rutina-diaria');
    } else {
      router.replace('/admin');
    }
  }, [can, router]);

  return null;
}
