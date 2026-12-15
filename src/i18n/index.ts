import { siteFa, type Site } from "@/content/site";
import { siteEn } from "@/content/site.en";
import { siteAr } from "@/content/site.ar";
import { siteTr } from "@/content/site.tr";
import { ar } from "./dict.ar";
import { tr } from "./dict.tr";

import type { Lang } from "./path";
export * from "./path";

import { notFound } from "next/navigation";
import { isLang } from "./path";

/** Resolve the [lang] route param or 404. */
export async function langOf(params: Promise<{ lang: string }>): Promise<Lang> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return lang;
}

const sites: Record<Lang, Site> = { fa: siteFa, en: siteEn, ar: siteAr, tr: siteTr };
export const getSite = (l: Lang): Site => sites[l];

const fa = {
  brand: "هوسان",
  homeAria: "هوسان — خانه",
  mainNav: "منوی اصلی",
  openMenu: "باز کردن منو",
  closeMenu: "بستن منو",
  products: "محصولات",
  langSwitch: { aria: "تغییر زبان" },
  hero: { chip: "شرکت دانش‌بنیان · مرکز رشد دانشگاه تبریز", title: "هوشمندسازان نرم‌افزار تکین", accent: ["نرم‌افزار"], cta: "مشاهده سایر خدمات", cta2: "محصولات هوسان" },
  wheel: { view: "مشاهده محصول", prev: "محصول قبلی", next: "محصول بعدی", hint: "محصولات هوسان — برای چرخاندن بکشید" },
  trusted: ["مورد اعتماد", "+۱۷۶", "مشتری وفادار و راضی"],
  customersAria: "مشتریان هوسان",
  services: { kicker: "خدمات", title: "برخی از خدمات هوسان", accent: ["هوسان"], all: "مشاهده همه خدمات" },
  productsSec: { kicker: "محصولات", title: "محصولات هوسان", accent: ["هوسان"], more: "مشاهده بیشتر", all: (n: string) => `مشاهده همه ${n} محصول` },
  customers: { kicker: "مشتریان", title: "مشتریانی که به هوسان اعتماد کرده‌اند", accent: ["هوسان"], hint: "برای دیدن پروژه‌های بیشتر بکشید" },
  about: {
    kicker: "درباره هوسان",
    title: "هوشمندسازان نرم‌افزار تکین",
    accent: ["تکین"],
    imgAlt: "تصویرسازی از همکاری یک تیم نرم‌افزاری در مرکز نوآوری دانشگاه",
    clients: "مشتریان وفادار و راضی",
    kb: "دانش‌بنیان",
    kbLabel: "شرکت دانش‌بنیان",
    since: 1399,
    sinceLabel: "آغاز رسمی فعالیت",
    productsLabel: "محصول و سامانه توسعه‌یافته",
  },
  team: { kicker: "تیم هوسان", title: "آدم‌هایی که پشت محصولات هوسان هستند", accent: ["هوسان"], lead: "تیمی از مهندسان نرم‌افزار، متخصصان هوش مصنوعی و طراحان محصول که از مرکز رشد دانشگاه تبریز راهکارهای هوشمند می‌سازند." },
  faqSec: { kicker: "پرسش‌های متداول", title: "سوالاتی که مشتریان ما معمولاً از ما می‌پرسند", more: "پرسش دیگری دارید؟", contact: "تماس با ما" },
  certs: { kicker: "هوسان", title: "گواهی‌نامه‌ها و افتخارات", accent: ["افتخارات"], alt: (n: string) => `گواهی‌نامه ${n} هوسان`, open: "مشاهده کامل", close: "بستن", prev: "قبلی", next: "بعدی" },
  band: { hello: "الو", support: "مرکز پشتیبانی مشتریان" },
  footer: {
    quick: "دسترسی سریع",
    about: (since: string) => `شرکت دانش‌بنیان فعال در حوزه فناوری اطلاعات، هوش مصنوعی و مهندسی نرم‌افزار از سال ${since}.`,
    ig: "اینستاگرام هوسان",
    li: "لینکدین هوسان",
  },
  servicesPage: { kicker: "خدمات هوسان", title: "خدمات ما", accent: ["ما"], imgAlt: "خدمات نرم‌افزاری و هوشمندسازی هوسان", meta: "خدمات ما" },
  productsPage: { kicker: "محصولات هوسان", title: "محصولات ما", accent: ["ما"], all: "همه", system: "سامانه", meta: "محصولات ما" },
  product: {
    crumb: "مسیر",
    home: "خانه",
    cta: "درخواست مشاوره و دمو",
    features: "ویژگی‌های سامانه",
    dash: (n: string) => `نمای داشبورد ${n}`,
    introLabel: "مقدمه",
    aboutLabel: "معرفی",
    goals: "اهداف",
    featKicker: "امکانات",
    featAccent: ["اصلی"],
    brochure: "بروشور",
    goalsOf: (n: string) => `اهداف ${n}`,
    brochureOf: (n: string) => `بروشور ${n}`,
    others: "سایر محصولات هوسان",
    othersAccent: ["هوسان"],
    allProducts: "همه محصولات",
  },
  contact: {
    kicker: "تماس با ما",
    title: "الو هوسان",
    accent: ["هوسان"],
    meta: "تماس با ما",
    address: "آدرس هوسان",
    email: "ایمیل سازمانی",
    phone: "شماره تلفن",
    mobile: "شماره موبایل",
    instagram: "اینستاگرام",
    linkedin: "لینکدین",
    formAccent: ["تماس"],
    imgAlt: "تصویرسازی از نمای بیرونی یک مرکز فناوری دانشگاهی در تبریز",
  },
  form: {
    step1: "اطلاعات تماس",
    step2: "پیام شما",
    first: "نام",
    last: "نام خانوادگی",
    phone: "شماره تماس",
    email: "ایمیل",
    subject: "موضوع",
    message: "پیام",
    prev: "گام قبلی",
    next: "گام بعدی",
    send: "ارسال پیام",
    doneTitle: "پیام شما آماده ارسال است",
    doneText: "برنامه ایمیل شما باز شد؛ پس از ارسال، تیم ما در اسرع وقت به پیام شما پاسخ خواهد داد.",
    ph: { first: "مثلاً علی", last: "مثلاً رضایی", phone: "۰۹۱۲ ۰۰۰ ۰۰۰۰", email: "name@company.com", subject: "موضوع پیام شما", message: "پیام خود را اینجا بنویسید…" },
  },
  notFound: { title: "صفحه پیدا نشد", text: "صفحه‌ای که به دنبال آن هستید وجود ندارد یا جابه‌جا شده است.", back: "بازگشت به خانه" },
  meta: {
    title: "هوسان | راهکارها و محصولات نرم‌افزاری هوشمند",
    template: "%s | هوسان",
    description: "هوسان، هوشمندسازان نرم‌افزار تکین — شرکت دانش‌بنیان در اجرای پروژه‌های بزرگ نرم‌افزاری، هوش مصنوعی، کلان داده، IoT و مشاوره زیرساختی.",
    products: "سامانه‌ها و محصولات هوشمند هوسان: ساتک، دکووی، ربووی، ساپ، یادینا، سمآب، RoboMed، SLab، ندا، خودگو، فنجان و رهجویان گیتی.",
  },
};

export type Dict = typeof fa;

const en: Dict = {
  brand: "Husan",
  homeAria: "Husan — home",
  mainNav: "Main menu",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  products: "Products",
  langSwitch: { aria: "Change language" },
  hero: { chip: "Knowledge-based company · University of Tabriz Growth Center", title: "Takin Software Innovators", accent: ["Software"], cta: "View Other Services", cta2: "Husan Products" },
  wheel: { view: "View product", prev: "Previous product", next: "Next product", hint: "Husan products — drag to spin" },
  trusted: ["Trusted by", "176+", "loyal and satisfied customers"],
  customersAria: "Husan customers",
  services: { kicker: "Services", title: "Some of Husan Services", accent: ["Husan"], all: "View all services" },
  productsSec: { kicker: "Products", title: "Husan Products", accent: ["Husan"], more: "Read more", all: (n: string) => `View all ${n} products` },
  customers: { kicker: "Customers", title: "Customers who have trusted Husan", accent: ["Husan"], hint: "Drag to see more projects" },
  about: {
    kicker: "About Husan",
    title: "Takin Software Innovators",
    accent: ["Innovators"],
    imgAlt: "Illustration of a software team collaborating in a university innovation center",
    clients: "Loyal and satisfied customers",
    kb: "Knowledge-based",
    kbLabel: "Certified knowledge-based company",
    since: 2020,
    sinceLabel: "Officially founded",
    productsLabel: "Products and systems developed",
  },
  team: { kicker: "Our Team", title: "The people behind Husan products", accent: ["Husan"], lead: "Software engineers, AI specialists and product designers building smart solutions from the University of Tabriz Growth Center." },
  faqSec: { kicker: "FAQ", title: "Questions frequently asked by our customers", more: "Have another question?", contact: "Contact Us" },
  certs: { kicker: "Husan", title: "Certificates and Achievements", accent: ["Achievements"], alt: (n: string) => `Husan certificate ${n}`, open: "View full size", close: "Close", prev: "Previous", next: "Next" },
  band: { hello: "Hello", support: "Customer Support Center" },
  footer: {
    quick: "Quick Access",
    about: (since: string) => `A knowledge-based company in information technology, artificial intelligence and software engineering since ${since}.`,
    ig: "Husan on Instagram",
    li: "Husan on LinkedIn",
  },
  servicesPage: { kicker: "Husan Services", title: "Our Services", accent: ["Services"], imgAlt: "Husan software and automation services", meta: "Our Services" },
  productsPage: { kicker: "Husan Products", title: "Our Products", accent: ["Products"], all: "All", system: "System", meta: "Our Products" },
  product: {
    crumb: "Breadcrumb",
    home: "Home",
    cta: "Request a consultation & demo",
    features: "System features",
    dash: (n: string) => `${n} dashboard`,
    introLabel: "Introduction",
    aboutLabel: "Overview",
    goals: "Goals",
    featKicker: "Capabilities",
    featAccent: ["Features"],
    brochure: "Brochure",
    goalsOf: (n: string) => `${n} goals`,
    brochureOf: (n: string) => `${n} brochure`,
    others: "More Husan products",
    othersAccent: ["Husan"],
    allProducts: "All products",
  },
  contact: {
    kicker: "Contact Us",
    title: "Hello Husan",
    accent: ["Husan"],
    meta: "Contact Us",
    address: "Husan Address",
    email: "Organizational Email",
    phone: "Phone Number",
    mobile: "Mobile Number",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    formAccent: ["Contact"],
    imgAlt: "Illustration of a university technology center in Tabriz",
  },
  form: {
    step1: "Contact details",
    step2: "Your message",
    first: "First name",
    last: "Last name",
    phone: "Phone number",
    email: "Email",
    subject: "Subject",
    message: "Message",
    prev: "Previous Step",
    next: "Next Step",
    send: "Send message",
    doneTitle: "Your message is ready to send",
    doneText: "Your email app has opened. Once you send it, our team will reply as soon as possible.",
    ph: { first: "e.g. Alex", last: "e.g. Morgan", phone: "+98 912 000 0000", email: "name@company.com", subject: "What is it about?", message: "Write your message here…" },
  },
  notFound: { title: "Page not found", text: "The page you are looking for doesn't exist or has moved.", back: "Back to home" },
  meta: {
    title: "Husan | Advanced Technologies and Innovative Solutions",
    template: "%s | Husan",
    description: "Husan, Takin Software Innovators — a knowledge-based company delivering large software projects, AI, big data, IoT and infrastructure consulting.",
    products: "Husan smart systems and products: SATAK, DecoV, RoboV, SAP, Yadina, SAMAB, RoboMed, SLab, Neda, Khodgoo, Fanjan and Rahjooian Giti.",
  },
};

const dicts: Record<Lang, Dict> = { fa, en, ar, tr };
export const getDict = (l: Lang): Dict => dicts[l];
