"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Send } from "@/components/ui/icons";
import { cn } from "@/lib/cn";
import { isRtl, type Lang } from "@/i18n/path";

const EASE = [0.2, 0.8, 0.2, 1] as const;

type Field = { name: string; label: string; placeholder?: string; type?: string; textarea?: boolean; dir?: "ltr" | "rtl"; autoComplete?: string };

export type FormText = {
  step1: string; step2: string; first: string; last: string; phone: string; email: string; subject: string; message: string;
  prev: string; next: string; send: string; doneTitle: string; doneText: string;
  ph: { first: string; last: string; phone: string; email: string; subject: string; message: string };
};

const steps = (t: FormText): { title: string; fields: Field[] }[] => [
  {
    title: t.step1,
    fields: [
      { name: "first_name", label: t.first, placeholder: t.ph.first, autoComplete: "given-name" },
      { name: "last_name", label: t.last, placeholder: t.ph.last, autoComplete: "family-name" },
      { name: "phone_number", label: t.phone, placeholder: t.ph.phone, type: "tel", dir: "ltr", autoComplete: "tel" },
      { name: "email", label: t.email, placeholder: t.ph.email, type: "email", dir: "ltr", autoComplete: "email" },
    ],
  },
  {
    title: t.step2,
    fields: [
      { name: "subject", label: t.subject, placeholder: t.ph.subject },
      { name: "message", label: t.message, placeholder: t.ph.message, textarea: true },
    ],
  },
];

/**
 * Two-step contact form (same fields as the current site).
 * No backend is wired yet: on submit it opens the visitor's mail app
 * addressed to the company inbox. Replace `submit` with an API call later.
 */
export function ContactForm({ email, t, lang, bare = false }: { email: string; t: FormText; lang: Lang; bare?: boolean }) {
  const STEPS = steps(t);
  const rtl = isRtl(lang);
  const [step, setStep] = useState(0);
  const [dirn, setDirn] = useState(1);
  const [data, setData] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const current = STEPS[step];
  const valid = current.fields.every((f) => (data[f.name] ?? "").trim().length > 0);

  const go = (n: number) => {
    setDirn(n > step ? 1 : -1);
    setStep(n);
  };

  const submit = () => {
    const body = [
      `${t.first}: ${data.first_name} ${data.last_name}`,
      `${t.phone}: ${data.phone_number}`,
      `${t.email}: ${data.email}`,
      "",
      data.message,
    ].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
    setDone(true);
  };

  return (
    <div className={bare ? "" : "rounded-[2rem] bg-paper p-6 shadow-[0_0_0_1px_var(--hair),0_24px_56px_-35px_rgb(25_22_22/0.16)] sm:p-8"}>
      {/* progress */}
      <div className="mb-8 flex items-center gap-3">
        {STEPS.map((s, i) => (
          <div key={s.title} className="flex flex-1 items-center gap-3">
            <span
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors duration-500",
                i < step || done ? "bg-ok-500 text-white" : i === step ? "bg-ink-950 text-paper" : "bg-ink-100 text-ink-400",
              )}
            >
              {i < step || done ? <Check className="size-4" /> : (i + 1).toLocaleString(rtl ? "fa-IR" : "en-US")}
            </span>
            <span className={cn("text-sm", i === step ? "font-bold text-ink-950" : "text-ink-400")}>{s.title}</span>
            {i < STEPS.length - 1 && (
              <span className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-ink-100">
                <motion.span className="absolute inset-y-0 start-0 bg-ink-950" animate={{ width: step > i ? "100%" : "0%" }} transition={{ duration: 0.6, ease: EASE }} />
              </span>
            )}
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!valid) return;
          if (step < STEPS.length - 1) go(step + 1);
          else submit();
        }}
      >
        <div className="relative min-h-[17rem]">
          <AnimatePresence mode="wait" custom={dirn} initial={false}>
            {done ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.96, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                className="flex min-h-[17rem] flex-col items-center justify-center gap-3 text-center"
              >
                <span className="flex size-14 items-center justify-center rounded-full bg-ok-500 text-white">
                  <Check className="size-7" />
                </span>
                <p className="text-lg font-extrabold">{t.doneTitle}</p>
                <p className="max-w-sm text-sm leading-7 text-ink-600">{t.doneText}</p>
              </motion.div>
            ) : (
              <motion.div
                key={step}
                custom={dirn}
                initial={{ opacity: 0, x: (rtl ? -40 : 40) * dirn, filter: "blur(12px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: (rtl ? 40 : -40) * dirn, filter: "blur(12px)" }}
                transition={{ duration: 0.45, ease: EASE }}
                className={cn("grid gap-4", step === 0 && "sm:grid-cols-2")}
              >
                {current.fields.map((f) => (
                  <label key={f.name} className={cn("flex flex-col gap-2", f.textarea && "sm:col-span-2")}>
                    <span className="text-sm font-bold text-ink-700">{f.label}</span>
                    {f.textarea ? (
                      <textarea
                        name={f.name}
                        required
                        rows={5}
                        placeholder={f.placeholder}
                        value={data[f.name] ?? ""}
                        onChange={(e) => setData({ ...data, [f.name]: e.target.value })}
                        className="resize-none rounded-2xl bg-ink-100 px-4 py-3 outline-none ring-brand-500/40 transition-shadow placeholder:text-ink-400 focus:bg-paper focus:ring-2"
                      />
                    ) : (
                      <input
                        name={f.name}
                        type={f.type ?? "text"}
                        dir={f.dir}
                        required
                        autoComplete={f.autoComplete}
                        placeholder={f.placeholder}
                        value={data[f.name] ?? ""}
                        onChange={(e) => setData({ ...data, [f.name]: e.target.value })}
                        className={cn(
                          "h-12 rounded-2xl bg-ink-100 px-4 outline-none ring-brand-500/40 transition-shadow placeholder:text-ink-400 focus:bg-paper focus:ring-2",
                          f.dir === "ltr" && rtl && "text-left",
                        )}
                      />
                    )}
                  </label>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {!done && (
          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => go(step - 1)}
              disabled={step === 0}
              className="flex h-12 items-center gap-2 rounded-full px-5 text-sm font-bold text-ink-700 transition-colors hover:bg-ink-100 disabled:pointer-events-none disabled:opacity-30"
            >
              <ArrowRight className="size-4 ltr:-scale-x-100" /> {t.prev}
            </button>
            <button
              type="submit"
              disabled={!valid}
              className="flex h-12 items-center gap-2 rounded-full bg-ink-950 px-6 text-sm font-bold text-paper transition-[background,opacity,color] hover:bg-brand-500 hover:text-snow disabled:opacity-30"
            >
              {step < STEPS.length - 1 ? (
                <>
                  {t.next} <ArrowLeft className="size-4 ltr:-scale-x-100" />
                </>
              ) : (
                <>
                  {t.send} <Send className="size-4 rtl:-scale-x-100" />
                </>
              )}
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
