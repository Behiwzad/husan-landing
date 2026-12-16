import type { Lang } from "@/i18n/path";

/**
 * Team portraits use /public/images/team/{id}.webp (4:5).
 * Missing Turkish and Arabic translations fall back to English.
 */
type Localized = { name: string; role: string };
/** Which hand-drawn tool art shows on hover. */
export type Craft = "lead" | "design" | "pm" | "frontend" | "backend";
export type TeamMember = {
  id: string;
  craft: Craft;
  linkedin?: string;
  illustrativePortrait?: boolean;
  fa: Localized;
  en: Localized;
  tr?: Localized;
  ar?: Localized;
};

export const team: TeamMember[] = [
  {
    id: "jafar-tanha",
    craft: "lead",
    fa: { name: "جعفر تنها", role: "بنیان‌گذار و مدیرعامل" },
    en: { name: "Jafar Tanha", role: "Founder & CEO" },
    ar: { name: "جعفر تنها", role: "المؤسس والرئيس التنفيذي" },
    tr: { name: "Jafar Tanha", role: "Kurucu ve CEO" },
  },
  {
    id: "behzad-rezazadeh",
    craft: "design",
    fa: { name: "بهزاد رضازاده", role: "طراح محصول و تجربه کاربری" },
    en: { name: "Behzad Rezazadeh", role: "Product & UX Designer" },
    ar: { name: "بهزاد رضازاده", role: "مصمّم المنتجات وتجربة المستخدم" },
    tr: { name: "Behzad Rezazadeh", role: "Ürün ve UX Tasarımcısı" },
  },
  {
    id: "fatemeh-vaghei",
    craft: "pm",
    fa: { name: "فاطمه واقعی", role: "مدیر پروژه‌های نرم‌افزاری" },
    en: { name: "Fatemeh Vaghei", role: "Software Project Manager" },
    ar: { name: "فاطمه واقعی", role: "مديرة مشاريع البرمجيات" },
    tr: { name: "Fatemeh Vaghei", role: "Yazılım Proje Yöneticisi" },
  },
  {
    id: "hadi-soleimani",
    craft: "frontend",
    fa: { name: "هادی سلیمانی", role: "مهندس فرانت‌اند" },
    en: { name: "Hadi Soleimani", role: "Frontend Engineer" },
    ar: { name: "هادی سلیمانی", role: "مهندس الواجهات الأمامية" },
    tr: { name: "Hadi Soleimani", role: "Frontend Mühendisi" },
  },
  {
    id: "pouya-afraz",
    craft: "frontend",
    fa: { name: "پویا افراز", role: "مهندس فرانت‌اند" },
    en: { name: "Pouya Afraz", role: "Frontend Engineer" },
    ar: { name: "پویا افراز", role: "مهندس الواجهات الأمامية" },
    tr: { name: "Pouya Afraz", role: "Frontend Mühendisi" },
  },
  {
    id: "taha-sahraei",
    craft: "frontend",
    fa: { name: "طاها سحرایی", role: "مهندس فرانت‌اند" },
    en: { name: "Taha Sahraei", role: "Frontend Engineer" },
    ar: { name: "طاها سحرایی", role: "مهندس الواجهات الأمامية" },
    tr: { name: "Taha Sahraei", role: "Frontend Mühendisi" },
  },
  {
    id: "mohammad-akbarpour",
    craft: "backend",
    fa: { name: "محمد اکبرپور", role: "مهندس بک‌اند" },
    en: { name: "Mohammad Akbarpour", role: "Backend Engineer" },
    ar: { name: "محمد اکبرپور", role: "مهندس الأنظمة الخلفية" },
    tr: { name: "Mohammad Akbarpour", role: "Backend Mühendisi" },
  },
  {
    id: "matin-danesh",
    craft: "backend",
    fa: { name: "متین دانش", role: "مهندس بک‌اند" },
    en: { name: "Matin Danesh", role: "Backend Engineer" },
    ar: { name: "متین دانش", role: "مهندس الأنظمة الخلفية" },
    tr: { name: "Matin Danesh", role: "Backend Mühendisi" },
  },
];

export const getTeam = (lang: Lang) =>
  team.map(({ id, craft, linkedin, illustrativePortrait, ...copy }) => ({
    id,
    craft,
    linkedin,
    illustrativePortrait,
    ...(copy[lang] ?? copy.en),
  }));
