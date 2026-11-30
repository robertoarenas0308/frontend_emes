'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  CalendarCheck,
  ChefHat,
  ClipboardList,
  LogOut,
  Monitor,
  Smartphone,
  UtensilsCrossed,
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { loginService } from '@/services';
import { useAppStore } from '@/store';

const MENU_ITEMS = [
  {
    label: 'Pantalla Frente',
    href: '/admin/frente',
    icon: Monitor,
    permiso: 'TAREAS_ZONA_VER_FRENTE',
  },
  {
    label: 'Pantalla Cocina',
    href: '/admin/cocina',
    icon: ChefHat,
    permiso: 'TAREAS_ZONA_VER_COCINA',
  },
  {
    label: 'Consola Manager',
    href: '/admin',
    icon: Smartphone,
    permiso: 'TAREAS_ZONA_VER_CONSOLA_MANAGER',
  },
  {
    label: 'Plan del día',
    href: '/admin/plan-del-dia',
    icon: CalendarCheck,
    permiso: 'PLAN_DEL_DIA_VER',
  },
  {
    label: 'Catering Dashboard',
    href: '/admin/catering',
    icon: UtensilsCrossed,
    permiso: 'PEDIDOS_CATERING_VER',
  },
  {
    label: 'Rutina diaria',
    href: '/admin/rutina-diaria',
    icon: ClipboardList,
    permiso: 'PLANTILLA_RUTINA_DIARIA_VER',
  },
];

export function Header() {
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const currentPath = pathname?.replace(/\/$/, '') || '/';
  const router = useRouter();
  const user = useAppStore((state) => state.user);
  const can = useAppStore((state) => state.can);
  const limpiarUsuario = useAppStore((state) => state.limpiarUsuario);

  useEffect(() => {
    setMounted(true);
  }, []);

  const visibleMenuItems = mounted
    ? MENU_ITEMS.filter((item) => !item.permiso || can(item.permiso))
    : [];

  const handleLogout = async () => {
    try {
      await loginService.logout();
    } catch {
      // Si la cookie ya expiró, igualmente limpiamos el estado local
    } finally {
      limpiarUsuario();
      toast.success('Sesión cerrada correctamente');
      router.push('/login');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8 2xl:px-10">
        {/* Marca + Usuario (móvil/tablet) */}
        <div className="flex items-center justify-between gap-4">
          <Link href="/admin" className="flex flex-col leading-none group">
            <span className="text-lg sm:text-xl 2xl:text-2xl font-bold tracking-tight text-foreground">
              EMES <span className="text-primary">Operations</span>
            </span>
            <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground mt-0.5">
              EMPANADAS AND MORE · MVP
            </span>
          </Link>

          <div className="flex items-center gap-2 lg:hidden">
            {user && (
              <span className="hidden sm:inline-block text-xs font-medium text-muted-foreground truncate max-w-[140px]">
                {user.nombre}
              </span>
            )}
            <button
              type="button"
              onClick={handleLogout}
              title="Cerrar sesión"
              className="flex h-9 items-center gap-1.5 rounded-lg border border-border bg-secondary px-2.5 text-xs font-medium text-secondary-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <LogOut className="h-3.5 w-3.5 text-primary" />
              <span className="hidden sm:inline">Salir</span>
            </button>
          </div>
        </div>

        {/* Navegación principal */}
        <nav
          aria-label="Navegación principal"
          className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 lg:pb-0 lg:flex-wrap"
        >
          {visibleMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === '/admin'
                ? currentPath === '/admin' || currentPath === '/'
                : currentPath.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex shrink-0 items-center gap-1.5 sm:gap-2 rounded-lg border px-2.5 py-1.5 sm:px-3 sm:py-2 text-xs sm:text-sm font-medium transition-colors',
                  isActive
                    ? 'border-nav-active-border bg-nav-active text-nav-active-foreground shadow-sm'
                    : 'border-border bg-secondary text-secondary-foreground hover:bg-muted hover:text-foreground',
                )}
              >
                <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Usuario y Logout (Desktop lg+) */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {user && (
            <div className="flex flex-col items-end leading-tight">
              <span className="text-xs xl:text-sm font-semibold text-foreground max-w-[160px] truncate">
                {user.nombre}
              </span>
              <span className="text-[10px] xl:text-[11px] uppercase tracking-wider text-warning">
                {user.rolNombre || 'OPERARIO'}
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={handleLogout}
            title="Cerrar sesión"
            className="flex h-9 xl:h-10 items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 text-xs xl:text-sm font-medium text-secondary-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <LogOut className="h-4 w-4 text-primary" />
            <span>Salir</span>
          </button>
        </div>
      </div>
    </header>
  );
}
