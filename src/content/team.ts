import type { Lang } from "@/i18n/path";

/**
 * Team members — PLACEHOLDERS until the real list arrives.
 * For each person: add a portrait at /public/images/team/{id}.webp (4:5, ~800×1000),
 * then fill in name/role per language. Missing tr/ar entries fall back to English.
 */
type Localized = { name: string; role: string };
export type TeamMember = { id: string; linkedin?: string; fa: Localized; en: Localized; tr?: Localized; ar?: Localized };

export const team: TeamMember[] = [
  { id: "member-1", fa: { name: "نام و نام خانوادگی", role: "مدیرعامل" }, en: { name: "Full Name", role: "CEO" } },
  { id: "member-2", fa: { name: "نام و نام خانوادگی", role: "مدیر فنی" }, en: { name: "Full Name", role: "CTO" } },
  { id: "member-3", fa: { name: "نام و نام خانوادگی", role: "مدیر محصول" }, en: { name: "Full Name", role: "Product Manager" } },
  { id: "member-4", fa: { name: "نام و نام خانوادگی", role: "مهندس هوش مصنوعی" }, en: { name: "Full Name", role: "AI Engineer" } },
  { id: "member-5", fa: { name: "نام و نام خانوادگی", role: "توسعه‌دهنده نرم‌افزار" }, en: { name: "Full Name", role: "Software Developer" } },
  { id: "member-6", fa: { name: "نام و نام خانوادگی", role: "طراح محصول" }, en: { name: "Full Name", role: "Product Designer" } },
  { id: "member-7", fa: { name: "نام و نام خانوادگی", role: "کارشناس داده" }, en: { name: "Full Name", role: "Data Specialist" } },
  { id: "member-8", fa: { name: "نام و نام خانوادگی", role: "پشتیبانی مشتریان" }, en: { name: "Full Name", role: "Customer Success" } },
];

export const getTeam = (lang: Lang) =>
  team.map((m) => ({ id: m.id, linkedin: m.linkedin, ...(m[lang] ?? m.en) }));
