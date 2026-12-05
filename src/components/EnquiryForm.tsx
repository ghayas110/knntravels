"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckCircle, PaperPlaneTilt, WarningCircle } from "@phosphor-icons/react";
import { destinations } from "@/lib/data";
import { waLink } from "@/lib/whatsapp";

type Errors = Partial<Record<"name" | "phone", string>>;

const inputCls =
  "h-12 w-full rounded-2xl border bg-surface px-4 text-[15px] text-ink placeholder:text-ink-soft/80 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30";

// No backend yet: a valid enquiry opens WhatsApp with the details filled in.
export function EnquiryForm({
  packageTitle,
  defaultDestination = "",
}: {
  packageTitle?: string;
  defaultDestination?: string;
}) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const reduce = useReducedMotion();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const next: Errors = {};
    if (name.length < 2) next.name = "Please enter your full name.";
    if (!/^\+?[0-9\s-]{10,15}$/.test(phone)) next.phone = "Enter a valid mobile number, for example 0300 1234567.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const dest = String(fd.get("destination") ?? "");
    const destName = destinations.find((d) => d.slug === dest)?.name ?? (dest === "visa" ? "Visa only" : dest || "Not decided");
    const lines = [
      "Assalam o Alaikum Shaheen Holidays,",
      packageTitle ? `I am interested in: ${packageTitle}` : `Destination: ${destName}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      fd.get("month") ? `Travel month: ${fd.get("month")}` : "",
      fd.get("travellers") ? `Travellers: ${fd.get("travellers")}` : "",
      fd.get("message") ? `Notes: ${fd.get("message")}` : "",
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div
            key="sent"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-start gap-4 rounded-3xl border border-line bg-surface p-8"
            role="status"
          >
            <CheckCircle size={44} weight="duotone" className="text-gold" />
            <h3 className="text-2xl font-semibold tracking-tight text-ink">WhatsApp is ready with your details</h3>
            <p className="max-w-[50ch] text-ink-soft">
              Press send in WhatsApp and a consultant will reply within working hours. If it did not open, call us on
              the number below.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink transition hover:border-ink"
            >
              Send another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={false}
            exit={{ opacity: 0 }}
            onSubmit={onSubmit}
            noValidate
            className="grid gap-5 rounded-3xl border border-line bg-surface p-6 sm:grid-cols-2 sm:p-8"
          >
            <div className="grid gap-2 sm:col-span-2">
              <label htmlFor="eq-name" className="text-sm font-medium text-ink">
                Full name
              </label>
              <input
                id="eq-name"
                name="name"
                autoComplete="name"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "eq-name-err" : undefined}
                className={`${inputCls} ${errors.name ? "border-red-600" : "border-line"}`}
              />
              {errors.name && (
                <p id="eq-name-err" className="flex items-center gap-1.5 text-sm text-red-700 dark:text-red-400">
                  <WarningCircle size={16} /> {errors.name}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <label htmlFor="eq-phone" className="text-sm font-medium text-ink">
                Mobile number
              </label>
              <input
                id="eq-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "eq-phone-err" : "eq-phone-help"}
                className={`${inputCls} ${errors.phone ? "border-red-600" : "border-line"}`}
              />
              {errors.phone ? (
                <p id="eq-phone-err" className="flex items-center gap-1.5 text-sm text-red-700 dark:text-red-400">
                  <WarningCircle size={16} /> {errors.phone}
                </p>
              ) : (
                <p id="eq-phone-help" className="text-sm text-ink-soft">
                  We reply on WhatsApp or by phone.
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <label htmlFor="eq-dest" className="text-sm font-medium text-ink">
                Destination
              </label>
              <select
                id="eq-dest"
                name="destination"
                defaultValue={defaultDestination}
                className={`${inputCls} appearance-none border-line`}
              >
                <option value="">Not decided yet</option>
                {destinations.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name}
                  </option>
                ))}
                <option value="visa">Visa only</option>
              </select>
            </div>

            <div className="grid gap-2">
              <label htmlFor="eq-month" className="text-sm font-medium text-ink">
                Travel month
              </label>
              <input id="eq-month" name="month" type="month" className={`${inputCls} border-line`} />
            </div>

            <div className="grid gap-2">
              <label htmlFor="eq-trav" className="text-sm font-medium text-ink">
                Travellers
              </label>
              <input
                id="eq-trav"
                name="travellers"
                type="number"
                min={1}
                max={60}
                defaultValue={2}
                className={`${inputCls} border-line`}
              />
            </div>

            <div className="grid gap-2 sm:col-span-2">
              <label htmlFor="eq-msg" className="text-sm font-medium text-ink">
                Anything we should know? <span className="font-normal text-ink-soft">(optional)</span>
              </label>
              <textarea
                id="eq-msg"
                name="message"
                rows={3}
                className={`${inputCls} h-auto resize-none border-line py-3`}
              />
            </div>

            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-ink-soft">No obligation. A consultant replies within 24 hours.</p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-8 py-3.5 text-[15px] font-semibold whitespace-nowrap text-white transition hover:bg-navy-deep active:scale-[0.98]"
              >
                <PaperPlaneTilt size={18} weight="bold" />
                Send enquiry
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
