import { createFileRoute } from "@tanstack/react-router";
import {
	ArrowRight,
	Bell,
	CalendarClock,
	CalendarDays,
	Clock3,
	Heart,
	MapPin,
	Phone,
	Search,
	Star,
	Users,
} from "lucide-react";

import { useAuth } from "@/hook/useAuth";

export const Route = createFileRoute("/_protected/dashboard")({
	component: RouteComponent,
});

const quickActions = [
	{
		title: "สร้างก๊วน",
		description: "จัดตี้และเชิญเพื่อนง่ายๆ",
		icon: CalendarDays,
		bg: "bg-gradient-to-br from-indigo-50 via-white to-white",
		iconBg: "bg-indigo-100 text-indigo-700",
	},
	{
		title: "ค้นหาก๊วน",
		description: "เข้าร่วมทีมใกล้คุณ",
		icon: Users,
		bg: "bg-gradient-to-br from-purple-50 via-white to-white",
		iconBg: "bg-purple-100 text-purple-700",
	},
	{
		title: "ค้นหาสนาม",
		description: "จองสนามพร้อมส่วนลด",
		icon: MapPin,
		bg: "bg-gradient-to-br from-emerald-50 via-white to-white",
		iconBg: "bg-emerald-100 text-emerald-700",
	},
] as const;

const trendingGroups = [
	{
		id: 1,
		title: "มาแรงแดงแนด",
		location: "สนามแบดบวกศรี",
		schedule: "ทุกวัน 18:00 - 22:00",
		players: { joined: 15, total: 30 },
		skill: ["B", "B+"],
		tag: "มาแรง",
		image:
			"https://images.unsplash.com/photo-1441829266145-6d4bfbd38eb4?auto=format&fit=crop&w=800&q=60",
	},
	{
		id: 2,
		title: "ตีเอาฮา สายชิล",
		location: "สนามสมุยเซ็นเตอร์",
		schedule: "เสาร์-อาทิตย์ 17:00 - 21:00",
		players: { joined: 10, total: 24 },
		skill: ["C", "C+"],
		tag: "ผู้เล่นใหม่",
		image:
			"https://images.unsplash.com/photo-1521417536236-0a64efff1b8e?auto=format&fit=crop&w=800&q=60",
	},
];

const popularCourts = [
	{
		id: 1,
		name: "สนามแบดบวกศรี",
		phone: "0647240451",
		time: "ทุกวัน 18:00 - 22:00",
		price: "ค่าคอร์ด 200.-/ชม",
		status: "ว่าง",
		amenities: ["ที่จอดรถ", "ห้องน้ำ", "ห้องแอร์", "ลูกแบด"],
		image:
			"https://images.unsplash.com/photo-1509479200097-29245ee35ef6?auto=format&fit=crop&w=640&q=60",
	},
	{
		id: 2,
		name: "แบดเพื่อสุขภาพ",
		phone: "0851230199",
		time: "จันทร์-ศุกร์ 17:00 - 23:00",
		price: "ค่าคอร์ด 180.-/ชม",
		status: "ใกล้เต็ม",
		amenities: ["ผ้าเช็ดตัว", "ที่จอดรถ", "ตาข่ายใหม่"],
		image:
			"https://images.unsplash.com/photo-1445384763658-0400939829cd?auto=format&fit=crop&w=640&q=60",
	},
];

function RouteComponent() {
	const { user } = useAuth();
	const displayName = user?.split("@")[0] || "คุณอู่";
	const initials = displayName.slice(0, 2).toUpperCase();

	return (
		<div className="space-y-8">
			<header className="flex items-center justify-between">
				<div className="flex items-center gap-3">
					<div className="grid h-12 w-12 place-items-center rounded-2xl bg-white shadow-[0_16px_45px_-24px_rgba(48,46,138,0.5)] ring-2 ring-white">
						<span className="text-2xl">🏸</span>
					</div>
					<div>
						<p className="text-sm text-gray-500">ยินดีต้อนรับกลับ</p>
						<p className="text-base font-semibold text-gray-900">
							{displayName}
						</p>
					</div>
				</div>
				<div className="flex items-center gap-3">
					<button
						type="button"
						className="rounded-2xl border border-white/70 bg-white/90 p-2.5 text-gray-700 shadow-sm transition hover:-translate-y-[1px] hover:shadow-md"
						aria-label="ค้นหา"
					>
						<Search className="size-5" />
					</button>
					<button
						type="button"
						className="relative rounded-2xl border border-white/70 bg-white/90 p-2.5 text-gray-700 shadow-sm transition hover:-translate-y-[1px] hover:shadow-md"
						aria-label="แจ้งเตือน"
					>
						<Bell className="size-5" />
						<span className="absolute right-1.5 top-1.5 flex h-2.5 w-2.5">
							<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-60" />
							<span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-indigo-600" />
						</span>
					</button>
					<div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#584CF4] to-[#7c6cf8] text-sm font-semibold text-white shadow-[0_12px_30px_-18px_rgba(72,58,255,0.8)] ring-4 ring-white">
						{initials}
					</div>
				</div>
			</header>

			<HeroCard name={displayName} />

			<section className="space-y-3 animate-[fade-up_0.6s_ease-out]">
				<div className="flex items-center justify-between">
					<h3 className="text-lg font-semibold text-gray-900">คุณอยากทำอะไร</h3>
					<div className="rounded-full bg-white/70 px-3 py-1 text-[12px] font-semibold text-indigo-700 shadow-sm">
						แนะนำสำหรับคุณ
					</div>
				</div>
				<div className="grid grid-cols-3 gap-3">
					{quickActions.map((action, index) => {
						const Icon = action.icon;
						return (
							<button
								key={action.title}
								type="button"
								style={{ animationDelay: `${index * 100}ms` }}
								className={`group relative overflow-hidden rounded-2xl border border-indigo-50 p-3 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_-24px_rgba(78,67,255,0.45)] animate-[fade-up_0.7s_ease-out] ${action.bg}`}
							>
								<div
									className={`mb-3 grid h-12 w-12 place-items-center rounded-xl ${action.iconBg}`}
								>
									<Icon className="size-6" />
								</div>
								<p className="text-sm font-semibold text-gray-900">
									{action.title}
								</p>
								<p className="mt-1 text-[12px] leading-relaxed text-gray-500">
									{action.description}
								</p>
								<span className="pointer-events-none absolute -right-6 bottom-2 h-16 w-16 rounded-full bg-gradient-to-tr from-white/70 to-transparent blur-xl transition-opacity duration-300 group-hover:opacity-80" />
							</button>
						);
					})}
				</div>
			</section>

			<section className="space-y-3 animate-[fade-up_0.65s_ease-out]">
				<SectionHeading title="ก๊วนยอดนิยม" />
				<div className="flex gap-4 overflow-x-auto pb-2">
					{trendingGroups.map((group) => (
						<div
							key={group.id}
							className="group min-w-[260px] snap-start rounded-3xl border border-indigo-50 bg-white shadow-[0_18px_50px_-30px_rgba(52,48,150,0.4)] transition hover:-translate-y-1 hover:shadow-[0_20px_55px_-26px_rgba(52,48,150,0.45)]"
						>
							<div className="relative h-40 overflow-hidden rounded-[22px]">
								<img
									src={group.image}
									alt={group.title}
									className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
									loading="lazy"
								/>
								<div className="absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1 text-[12px] font-semibold text-white shadow-md">
									{group.tag}
								</div>
								<button
									type="button"
									className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-gray-700 shadow-sm transition hover:scale-105 hover:text-indigo-600"
									aria-label="เพิ่มในรายการโปรด"
								>
									<Heart className="size-5" />
								</button>
							</div>

							<div className="space-y-3 p-4">
								<div className="flex items-start justify-between gap-2">
									<div>
										<p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
											เปิดรับสมาชิก
										</p>
										<h4 className="text-lg font-semibold text-gray-900">
											{group.title}
										</h4>
									</div>
									<div className="flex items-center gap-1">
										{group.skill.map((lvl) => (
											<span
												key={lvl}
												className="rounded-md bg-emerald-50 px-2 py-1 text-[12px] font-semibold text-emerald-700"
											>
												{lvl}
											</span>
										))}
									</div>
								</div>

								<div className="space-y-2 text-sm text-gray-600">
									<div className="flex items-center gap-2">
										<MapPin className="size-4 text-gray-400" />
										<span>{group.location}</span>
									</div>
									<div className="flex items-center gap-2">
										<Clock3 className="size-4 text-gray-400" />
										<span>{group.schedule}</span>
									</div>
									<div className="flex items-center gap-2">
										<Users className="size-4 text-gray-400" />
										<span>
											ผู้เข้าร่วม {group.players.joined}/{group.players.total} คน
										</span>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</section>

			<section className="space-y-3 animate-[fade-up_0.7s_ease-out]">
				<SectionHeading title="คอร์ดยอดนิยม" actionLabel="ดูทั้งหมด" />
				<div className="space-y-4">
					{popularCourts.map((court) => (
						<div
							key={court.id}
							className="overflow-hidden rounded-3xl border border-indigo-50 bg-white shadow-[0_18px_50px_-30px_rgba(52,48,150,0.35)] transition hover:-translate-y-1 hover:shadow-[0_18px_55px_-26px_rgba(52,48,150,0.45)]"
						>
							<div className="grid grid-cols-[120px_1fr] gap-3 p-3">
								<div className="relative h-full overflow-hidden rounded-2xl bg-gray-100">
									<img
										src={court.image}
										alt={court.name}
										className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]"
										loading="lazy"
									/>
									<button
										type="button"
										className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-gray-700 shadow-sm transition hover:scale-105 hover:text-indigo-600"
										aria-label="เพิ่มในรายการโปรด"
									>
										<Heart className="size-4" />
									</button>
									<div className="absolute left-2 bottom-2 rounded-full bg-white/85 px-3 py-1 text-[12px] font-semibold text-emerald-700 shadow-sm">
										{court.status}
									</div>
								</div>

								<div className="flex flex-col gap-2">
									<h4 className="text-lg font-semibold text-gray-900">
										{court.name}
									</h4>
									<div className="space-y-1 text-sm text-gray-600">
										<div className="flex items-center gap-2">
											<Phone className="size-4 text-gray-400" />
											<span>{court.phone}</span>
										</div>
										<div className="flex items-center gap-2">
											<CalendarClock className="size-4 text-gray-400" />
											<span>{court.time}</span>
										</div>
										<div className="flex items-center gap-2">
											<Star className="size-4 text-amber-400" />
											<span className="font-semibold text-emerald-600">
												{court.price}
											</span>
										</div>
									</div>

									<div className="mt-1 flex flex-wrap gap-2">
										{court.amenities.map((item) => (
											<span
												key={item}
												className="rounded-full bg-indigo-50 px-3 py-1 text-[12px] font-semibold text-indigo-700"
											>
												{item}
											</span>
										))}
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</section>
		</div>
	);
}

function HeroCard({ name }: { name: string }) {
	return (
		<div className="relative overflow-hidden rounded-[28px] border border-white/60 bg-gradient-to-br from-[#4a3fea] via-[#6254f5] to-[#8d84ff] p-6 text-white shadow-[0_28px_70px_-45px_rgba(34,32,115,0.65)] animate-[fade-up_0.55s_ease-out]">
			<div className="absolute -left-8 -top-10 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
			<div className="absolute -right-14 top-4 h-28 w-28 rounded-full bg-white/10 blur-3xl" />

			<div className="flex items-start justify-between gap-4">
				<div className="max-w-[60%] space-y-4">
					<div className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-sm font-semibold tracking-tight">
						<span className="rounded-full bg-white/20 px-2 py-[2px] text-[11px] uppercase">
							แบดมินตันฮับ
						</span>
						<span className="text-white/90">ชวนเล่นกันเถอะ</span>
					</div>
					<div>
						<p className="text-sm text-indigo-100">สวัสดีตอนเย็น, {name}</p>
						<h2 className="mt-1 text-2xl font-semibold leading-8">
							มาหาเพื่อนตีแบด หรือเปิดตี้กันเถอะ
						</h2>
					</div>
					<div className="flex items-center gap-2 text-sm text-indigo-100">
						<MapPin className="size-4" />
						<span>ใกล้ สนามแบดบวกศรี</span>
					</div>
					<button
						type="button"
						className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/30 backdrop-blur transition hover:translate-y-[-1px] hover:bg-white/20"
					>
						ค้นหากิจกรรมใกล้คุณ
						<ArrowRight className="size-4" />
					</button>
				</div>
				<div className="relative h-32 w-32 overflow-hidden rounded-2xl border border-white/30 bg-white/10 shadow-lg animate-[float_6s_ease-in-out_infinite]">
					<img
						src="https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=60"
						alt="badminton banner"
						className="h-full w-full object-cover"
						loading="lazy"
					/>
					<div className="absolute right-2 top-2 rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold text-indigo-700">
						Sports Day
					</div>
				</div>
			</div>
		</div>
	);
}

function SectionHeading({
	title,
	actionLabel,
}: {
	title: string;
	actionLabel?: string;
}) {
	return (
		<div className="flex items-center justify-between">
			<h3 className="text-lg font-semibold text-gray-900">{title}</h3>
			{actionLabel ? (
				<button
					type="button"
					className="text-sm font-semibold text-[#584CF4] transition hover:text-[#4b3ce5]"
				>
					{actionLabel}
				</button>
			) : null}
		</div>
	);
}
