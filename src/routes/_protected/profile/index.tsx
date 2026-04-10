import type { ComponentType, ElementType } from 'react';
import { useAuth } from '@/hook/useAuth';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { format } from 'date-fns';
import {
  Bell,
  CalendarClock,
  ChevronRight,
  Heart,
  History,
  LogOut,
  Mail,
  MapPin,
  Shield,
  Sparkles,
  UserRound,
} from 'lucide-react';

export const Route = createFileRoute('/_protected/profile/')({
  component: ProfilePage,
});

type ActionItem = {
  label: string;
  description?: string;
  icon: ComponentType<{ className?: string }>;
  tone: string;
  onClick?: () => void;
  danger?: boolean;
};

const stats = [
  { label: 'แมตช์ที่แข่ง', value: 12, hint: 'เดือนนี้ +2' },
  { label: 'ชนะ', value: 5, hint: 'อัตราชนะ 42%' },
  { label: 'แพ้', value: 7, hint: 'เรียนรู้จากทุกแมตช์' },
] as const;

function ProfilePage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const profile = {
    email: user ?? 'testuser@gmail.com',
    displayName: user?.split('@')[0] ?? 'Pu',
    gender: 'ชาย',
    birthday: new Date(1997, 11, 20),
    location: 'กรุงเทพฯ, ไทย',
  };

  const initials = profile.displayName.slice(0, 2).toUpperCase();
  const birthdayLabel = format(profile.birthday, 'dd/MM/yyyy');
  const age = calculateAge(profile.birthday);

  const handleLogout = async () => {
    await logout();
    navigate({ to: '/login' });
  };

  const handleEditProfile = () => {
    navigate({ to: '/profile/edit' });
  };

  const actions: ActionItem[] = [
    {
      label: 'รายการโปรด',
      description: 'สนามและก๊วนที่บันทึกไว้',
      icon: Heart,
      tone: 'bg-pink-50 text-pink-600',
    },
    {
      label: 'ประวัติการแข่งขัน',
      description: 'ย้อนดูทุกแมตช์ที่ลงเล่น',
      icon: History,
      tone: 'bg-amber-50 text-amber-600',
    },
    {
      label: 'ตั้งค่าและสิทธิ์',
      description: 'ปรับแจ้งเตือนและความเป็นส่วนตัว',
      icon: Shield,
      tone: 'bg-indigo-50 text-indigo-600',
    },
    {
      label: 'ออกจากระบบ',
      description: 'ออกจากบัญชีอย่างปลอดภัย',
      icon: LogOut,
      tone: 'bg-red-50 text-red-600',
      onClick: handleLogout,
      danger: true,
    },
  ];

  return (
    <div className="relative -mx-4 pb-10">
      <div className="relative overflow-hidden rounded-b-[32px] bg-gradient-to-br from-[#3c1ecf] via-[#5138f2] to-[#6b57ff] px-5 pb-24 pt-6 text-white shadow-[0_32px_80px_-45px_rgba(54,39,190,0.78)] animate-[fade-down_0.65s_ease-out]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-10 top-4 h-36 w-36 rounded-full bg-white/15 blur-3xl" />
          <div className="absolute right-[-40px] top-[-40px] h-52 w-52 rounded-full bg-indigo-200/35 blur-3xl" />
          <div className="absolute right-10 bottom-6 h-28 w-28 rounded-full border border-white/20" />
        </div>

        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-3 rounded-full bg-white/10 px-3 py-2 text-left backdrop-blur">
            <div className="grid size-9 place-items-center rounded-full bg-white/15 text-lg leading-none">
              🏸
            </div>
            <div className="leading-tight">
              <p className="text-[12px] uppercase tracking-[0.08em] text-white/80">
                ข้อมูลโปรไฟล์
              </p>
              <p className="text-sm font-semibold text-white">Badminton Hub</p>
            </div>
          </div>
          <button
            type="button"
            className="relative rounded-full bg-white/12 p-3 text-white transition hover:scale-105 hover:bg-white/16"
            aria-label="แจ้งเตือน"
          >
            <Bell className="size-5" />
            <span className="absolute right-2.5 top-2 flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-200" />
            </span>
          </button>
        </div>

        <div className="relative mt-6 flex flex-col items-center text-center">
          <div className="relative grid size-28 place-items-center rounded-full bg-white/10 shadow-[0_20px_55px_-28px_rgba(255,255,255,0.6)] ring-8 ring-white/10">
            <div className="absolute inset-2 rounded-full bg-gradient-to-br from-white/25 to-white/5 blur-sm" />
            <div className="absolute inset-0 rounded-full border border-white/20" />
            <span className="relative text-2xl font-semibold">{initials}</span>
            <span className="absolute -bottom-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#2b1a72] shadow-sm">
              พร้อมเล่น
            </span>
          </div>

          <p className="mt-5 text-xl font-semibold tracking-tight">
            {profile.displayName}
          </p>
          <div className="mt-1 flex items-center gap-2 text-sm text-white/90">
            <Mail className="size-4" />
            <span className="max-w-[240px] truncate">{profile.email}</span>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[12px] font-medium text-white/90">
            <Badge icon={UserRound} label={profile.gender} />
            <Badge
              icon={CalendarClock}
              label={`${birthdayLabel} • ${age} ปี`}
            />
            <Badge icon={MapPin} label={profile.location} />
          </div>
        </div>
      </div>

      <div className="-mt-16 space-y-6 px-4">
        <div className="rounded-[26px] border border-white/70 bg-white/95 p-5 shadow-[0_20px_60px_-38px_rgba(44,42,114,0.65)] backdrop-blur animate-[fade-up_0.65s_ease-out]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-lg font-semibold text-gray-900">
                พร้อมสำหรับแมตช์ถัดไป
              </p>
              <p className="text-sm text-gray-500">
                อัปเดตข้อมูลเพื่อให้เพื่อนรู้จักคุณมากขึ้น
              </p>
            </div>
            <button
              type="button"
              onClick={handleEditProfile}
              className="rounded-xl bg-gradient-to-r from-[#584CF4] to-[#7860ff] px-3.5 py-2 text-sm font-semibold text-white shadow-[0_12px_30px_-16px_rgba(88,76,244,0.9)] transition hover:-translate-y-[1px] hover:shadow-[0_14px_36px_-14px_rgba(88,76,244,0.95)]"
            >
              แก้ไขโปรไฟล์
            </button>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            {stats.map((item, index) => (
              <div
                key={item.label}
                style={{ animationDelay: `${index * 90}ms` }}
                className="rounded-2xl border border-indigo-50 bg-gradient-to-br from-white to-indigo-50/60 p-4 text-center shadow-[0_16px_38px_-28px_rgba(67,63,172,0.6)] transition hover:-translate-y-[2px] animate-[fade-up_0.7s_ease-out]"
              >
                <p className="text-2xl font-bold text-gray-900">{item.value}</p>
                <p className="mt-1 text-[13px] font-semibold text-gray-700">
                  {item.label}
                </p>
                <p className="mt-0.5 text-[12px] text-gray-500">{item.hint}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 rounded-[22px] border border-white/70 bg-white p-4 shadow-[0_18px_48px_-34px_rgba(45,42,122,0.55)] animate-[fade-up_0.7s_ease-out]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-[#584CF4]" />
              <p className="text-sm font-semibold text-gray-900">เมนูด่วน</p>
            </div>
            <span className="text-[12px] font-medium text-gray-500">
              อัปเดตวันนี้
            </span>
          </div>

          <div className="divide-y divide-gray-100">
            {actions.map((action, index) => {
              const Icon = action.icon;
              const isDanger = action.danger;

              return (
                <button
                  key={action.label}
                  type="button"
                  onClick={action.onClick}
                  style={{ animationDelay: `${index * 70}ms` }}
                  className="flex w-full items-center gap-3 py-3 text-left transition hover:translate-x-[1px] animate-[fade-up_0.6s_ease-out]"
                >
                  <span
                    className={`grid size-11 place-items-center rounded-2xl ${action.tone}`}
                  >
                    <Icon className="size-5" />
                  </span>
                  <div className="flex-1">
                    <p
                      className={`text-sm font-semibold ${
                        isDanger ? 'text-red-600' : 'text-gray-900'
                      }`}
                    >
                      {action.label}
                    </p>
                    {action.description && (
                      <p className="text-[12px] text-gray-500">
                        {action.description}
                      </p>
                    )}
                  </div>
                  <ChevronRight
                    className={`size-4 ${
                      isDanger ? 'text-red-500' : 'text-gray-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function Badge({
  icon: Icon,
  label,
}: {
  icon: ElementType;
  label: string;
}) {
  return (
    <span className="flex items-center gap-1 rounded-full bg-white/12 px-3 py-1 backdrop-blur">
      <Icon className="size-4" />
      {label}
    </span>
  );
}

function calculateAge(date: Date) {
  const diff = Date.now() - date.getTime();
  const ageDate = new Date(diff);
  return Math.abs(ageDate.getUTCFullYear() - 1970);
}
