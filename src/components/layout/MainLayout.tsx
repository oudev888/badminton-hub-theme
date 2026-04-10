import { Link, useRouterState } from '@tanstack/react-router';
import { Clock3, Heart, Home, UserRound } from 'lucide-react';

import { cn } from '@/lib/utils';

export const MainLayout = ({
  children,
  user,
}: {
  children: React.ReactNode;
  user: string | null;
}) => {
  const { location } = useRouterState();

  const navItems: {
    key: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    to?: string | null;
    onClick?: () => void;
  }[] = [
    { key: 'home', label: 'หน้าหลัก', icon: Home, to: '/dashboard' },
    { key: 'favorites', label: 'รายการโปรด', icon: Heart, to: null },
    { key: 'history', label: 'ประวัติ', icon: Clock3, to: null },
    {
      key: 'profile',
      label: 'โปรไฟล์',
      icon: UserRound,
      to: '/profile',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#eef1ff] via-white to-white text-gray-900">
      <div className="mx-auto flex min-h-screen max-w-[480px] flex-col">
        <main className="flex-1 px-4 pb-28 pt-4">{children}</main>

        <nav
          className="fixed bottom-4 left-1/2 z-30 w-[min(460px,calc(100%-24px))] -translate-x-1/2 rounded-2xl border border-white/70 bg-white/90 px-2 py-2 shadow-[0_20px_45px_-25px_rgba(47,47,117,0.3)] backdrop-blur"
          aria-label={user ? `เมนูหลักของ ${user}` : 'เมนูหลัก'}
        >
          <div className="grid grid-cols-4 gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.to != null
                  ? location.pathname === item.to ||
                    location.pathname.startsWith(`${item.to}/`)
                  : false;

              const content = (
                <div
                  className={cn(
                    'flex flex-col items-center gap-1 rounded-xl px-2 py-1 text-[13px] font-semibold transition-all',
                    isActive
                      ? 'text-[#584CF4]'
                      : 'text-gray-500 hover:text-gray-700',
                  )}
                >
                  <span
                    className={cn(
                      'grid size-9 place-items-center rounded-full border border-transparent transition-all',
                      isActive
                        ? 'bg-indigo-100 text-[#584CF4] shadow-sm'
                        : 'bg-gray-100 text-gray-600 hover:shadow-sm',
                    )}
                  >
                    <Icon className="size-5" />
                  </span>
                  {item.label}
                </div>
              );

              if (item.to) {
                return (
                  <Link
                    key={item.key}
                    to={item.to}
                    className="justify-self-center"
                  >
                    {content}
                  </Link>
                );
              }

              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={item.onClick}
                  className="justify-self-center"
                >
                  {content}
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
};
