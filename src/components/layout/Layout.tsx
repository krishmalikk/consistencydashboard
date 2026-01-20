import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useStore } from '../../store/useStore';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { settings } = useStore();
  const isCollapsed = settings.sidebarCollapsed;

  return (
    <div className="min-h-screen bg-bg-primary gradient-mesh">
      <Sidebar />
      <div
        className={`transition-all duration-300 ${
          isCollapsed ? 'ml-16' : 'ml-56'
        }`}
      >
        <Header />
        <main className="p-6 min-h-[calc(100vh-64px)]">{children}</main>
      </div>
    </div>
  );
}
