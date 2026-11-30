'use client';

import { FloatingAdminMenu } from '@/components/layout/FloatingAdminMenu';
import { Header } from '@/components/layout/header';

export default function AdminLayout({ children }: LayoutProps<'/'>) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background text-foreground">
      <Header />
      <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-6 2xl:px-10 2xl:py-8">
        {children}
      </main>
      <FloatingAdminMenu />
    </div>
  );
}
