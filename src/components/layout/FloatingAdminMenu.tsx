'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, MapPin, Settings, Shield, Users, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store';

interface AdminMenuItem {
  label: string;
  href: string;
  permiso: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ADMIN_MENU_ITEMS: AdminMenuItem[] = [
  {
    label: 'Usuarios',
    href: '/admin/usuarios',
    permiso: 'USUARIOS_VER',
    icon: Users,
  },
  {
    label: 'Roles',
    href: '/admin/roles',
    permiso: 'ROLES_VER',
    icon: Shield,
  },
  // {
  //   label: 'Zonas',
  //   href: '/admin/zonas',
  //   permiso: 'ZONAS_VER',
  //   icon: MapPin,
  // },
];

export function FloatingAdminMenu() {
  const pathname = usePathname();
  const can = useAppStore((state) => state.can);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const visibleItems = ADMIN_MENU_ITEMS.filter((item) => can(item.permiso));

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  if (!mounted || visibleItems.length === 0) {
    return null;
  }

  return (
    <div ref={containerRef} className="fixed bottom-5 left-5 z-40">
      {open && (
        <div
          role="menu"
          aria-label="Menú de administración"
          className="mb-3 w-56 overflow-hidden rounded-xl border border-border bg-card p-1.5 text-foreground shadow-xl"
        >
          <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Configuración
          </div>

          <div className="flex flex-col gap-0.5">
            {visibleItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className={cn(
                    'flex items-center justify-between rounded-lg px-2.5 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary/15 text-primary'
                      : 'text-foreground hover:bg-muted',
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <span>{item.label}</span>
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Abrir menú de configuración"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring"
      >
        {open ? <X className="h-5 w-5" /> : <Settings className="h-5 w-5" />}
      </button>
    </div>
  );
}
