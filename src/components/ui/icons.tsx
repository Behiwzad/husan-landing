/**
 * Site-wide icon set: Phosphor Icons, duotone weight.
 * Duotone back layer = the icon's own colour at low opacity (always contrast-safe:
 * white-on-white on dark, red-on-red on brand). Wrap an icon in `.duo-brand` to tint the
 * back layer red on light surfaces (see globals.css).
 * Imports from the SSR entry so icons work in server and client components alike.
 */
import type { ComponentType } from "react";
import {
  ArrowLeft as PArrowLeft,
  ArrowRight as PArrowRight,
  ArrowUpLeft as PArrowUpLeft,
  DownloadSimple,
  FilePdf as PFilePdf,
  Brain,
  CalendarCheck,
  CalendarDots,
  CaretDown,
  CaretLeft,
  CaretRight,
  ChalkboardTeacher,
  ChartLineUp,
  ChatsCircle,
  Check as PCheck,
  ClipboardText,
  CodeBlock,
  Couch,
  Database,
  DeviceMobile,
  Devices,
  Drop,
  EnvelopeSimple,
  Flask,
  FlowArrow,
  Gauge,
  GlobeHemisphereEast,
  GraduationCap,
  HardDrives,
  Hospital,
  IdentificationCard,
  InstagramLogo,
  Lightbulb as PLightbulb,
  Lightning,
  LinkedinLogo,
  List,
  MagnifyingGlassPlus,
  MapPin as PMapPin,
  Medal,
  Newspaper,
  PaperPlaneTilt,
  Phone as PPhone,
  PhoneCall as PPhoneCall,
  Plus as PPlus,
  Pulse,
  PuzzlePiece,
  Quotes,
  Robot,
  RocketLaunch,
  SealQuestion,
  Target as PTarget,
  TreeStructure,
  UsersThree,
  VideoConference,
  Waveform,
  X as PX,
  CurrencyCircleDollar,
  ShieldCheck,
  PlugsConnected,
  Clock,
  Exam,
  FilmStrip,
  Browser,
  PaintBrush,
  Megaphone,
  FirstAid,
  GearSix,
  Sparkle,
  Compass,
  Cube,
  UserGear,
  Files,
  Translate as PTranslate,
  TrendUp,
  ListChecks,
  LockKey,
} from "@phosphor-icons/react/ssr";
import type { IconProps as PIconProps } from "@phosphor-icons/react";

type IconProps = { className?: string; strokeWidth?: number; "aria-hidden"?: boolean };
type PIcon = ComponentType<PIconProps>;

/** Duotone, CSS-sized icon (size via className, e.g. size-5) — for content / feature icons. */
const duo = (C: PIcon) => {
  function DuoIcon({ className }: IconProps) {
    return <C weight="duotone" size="1em" className={`ph-duo ${className ?? ""}`} aria-hidden />;
  }
  return DuoIcon;
};

/** Plain outline icon — for UI controls and navigation (arrows, close, menu…). */
const line = (C: PIcon) => {
  function LineIcon({ className }: IconProps) {
    return <C weight="bold" size="1em" className={`shrink-0 ${className ?? ""}`} aria-hidden />;
  }
  return LineIcon;
};

/* ── content icons, referenced by name from the content files ── */
const map: Record<string, PIcon> = {
  // services
  brain: Brain,
  consult: ChatsCircle,
  code: CodeBlock,
  data: Database,
  file: ClipboardText,
  layout: TreeStructure,
  rocket: RocketLaunch,
  school: GraduationCap,
  health: Hospital,
  puzzle: PuzzlePiece,
  flow: FlowArrow,
  // products
  energy: Gauge, // SATAK — meter reading
  interior: Couch, // DecoV — AR interior design
  telemed: VideoConference, // RoboV — video visits
  profile: IdentificationCard, // SAP — academic profiles
  content: Newspaper, // Yadina portal
  learn: ChalkboardTeacher, // Yadina LMS
  robot: Robot, // RoboMed
  water: Drop, // SAMAB
  lab: Flask, // SLab
  calendar: CalendarCheck, // Neda
  voice: Waveform, // Khodgoo
  cms: Devices, // Fanjan
  globe: GlobeHemisphereEast, // Rahjooian Giti
  // product feature grid
  chart: ChartLineUp,
  zap: Lightning,
  activity: Pulse,
  // goals
  target: PTarget,
  money: CurrencyCircleDollar,
  shield: ShieldCheck,
  lock: LockKey,
  integrate: PlugsConnected,
  clock: Clock,
  exam: Exam,
  video: FilmStrip,
  web: Browser,
  paint: PaintBrush,
  megaphone: Megaphone,
  firstaid: FirstAid,
  gear: GearSix,
  sparkle: Sparkle,
  compass: Compass,
  cube: Cube,
  usergear: UserGear,
  files: Files,
  translate: PTranslate,
  trend: TrendUp,
  checklist: ListChecks,
  users: UsersThree,
  bulb: PLightbulb,
  medal: Medal,
};

/* Goal icons: matched from the (English) goal title, never repeated within one product. */
const GOAL_RULES: [RegExp, string][] = [
  [/robot/, "robot"],
  [/remote|visit/, "telemed"],
  [/\blab/, "lab"],
  [/cost|financ|payment|paid/, "money"],
  [/role|user management/, "usergear"],
  [/audience|customer|user|patient|faculty|student/, "users"],
  [/\bai\b|artificial|machine learning|smart|intelligen/, "brain"],
  [/error/, "shield"],
  [/protect|restriction|security/, "lock"],
  [/integrat|connect/, "integrate"],
  [/report|monitor|track|transparen|effectiveness/, "chart"],
  [/schedul|real-time|rapid|time/, "clock"],
  [/exam|assessment/, "exam"],
  [/video/, "video"],
  [/learn|educat|course|knowledge|skill|subject/, "school"],
  [/multilingual|language/, "translate"],
  [/multi-platform|platform/, "cms"],
  [/website|web/, "web"],
  [/decoration|design|visualiz/, "paint"],
  [/communicat|delivery|notif/, "megaphone"],
  [/hospital|medical|health/, "firstaid"],
  [/record|document|profile|registration/, "files"],
  [/data|repository/, "data"],
  [/content/, "content"],
  [/service/, "sparkle"],
  [/promot|improv|enhanc|efficien|reduc/, "trend"],
  [/management|management/, "gear"],
];
const GOAL_FALLBACK = ["target", "sparkle", "bulb", "rocket", "compass", "cube", "checklist", "medal", "zap", "puzzle", "trend", "gear"];

export function goalIcons(titles: string[]): string[] {
  const used = new Set<string>();
  return titles.map((t) => {
    const low = t.toLowerCase();
    let pick = GOAL_RULES.find(([re, ic]) => re.test(low) && !used.has(ic))?.[1];
    pick ??= GOAL_FALLBACK.find((ic) => !used.has(ic)) ?? "target";
    used.add(pick);
    return pick;
  });
}

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = map[name] ?? Lightning;
  return <C weight="duotone" size="1em" className={`ph-duo ${className ?? ""}`} aria-hidden />;
}

/* ── UI icons (same names the components already use) ──
   controls & navigation → line; everything that illustrates content → duotone */
export const ArrowLeft = line(PArrowLeft);
export const ArrowRight = line(PArrowRight);
export const ArrowUpLeft = line(PArrowUpLeft);
export const ChevronLeft = line(CaretLeft);
export const ChevronRight = line(CaretRight);
export const ChevronDown = line(CaretDown);
export const X = line(PX);
export const Menu = line(List);
export const Plus = line(PPlus);
export const Check = line(PCheck);
export const Translate = line(PTranslate);
export const Send = line(PaperPlaneTilt);
export const Phone = duo(PPhone);
export const PhoneCall = duo(PPhoneCall);
export const Mail = duo(EnvelopeSimple);
export const MapPin = duo(PMapPin);
export const Smartphone = duo(DeviceMobile);
export const MessageCircleQuestion = duo(SealQuestion);
export const Target = duo(PTarget);
export const Server = duo(HardDrives);
export const Award = duo(Medal);
export const CalendarDays = duo(CalendarDots);
export const Lightbulb = duo(PLightbulb);
export const Users = duo(UsersThree);
export const ZoomIn = line(MagnifyingGlassPlus);
export const Download = line(DownloadSimple);
export const FilePdf = duo(PFilePdf);
export const Quote = duo(Quotes);
export const InstagramIcon = duo(InstagramLogo);
export const LinkedinIcon = duo(LinkedinLogo);
