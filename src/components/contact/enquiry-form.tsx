"use client";

import { cloneElement, useEffect, useId, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { CheckCircle2, LoaderCircle, Send, X } from "lucide-react";
import { z } from "zod";
import { useEnquiryList } from "@/components/providers/enquiry-list";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Button, AnchorButton } from "@/components/ui/button";
import { enquirySchema, enquiryToWhatsapp, eventTypes, type EnquiryInput } from "@/lib/enquiry";
import { whatsappLink } from "@/lib/whatsapp";
import { BLOOM } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type FormValues = z.input<typeof enquirySchema>;

/** Maps occasion names used on the décor page to the form's event types. */
const occasionToEvent: Record<string, (typeof eventTypes)[number]> = {
  "Wedding Ceremonies": "Wedding ceremony",
  "Mandap Decoration": "Mandap decoration",
  "Engagement Ceremonies": "Engagement",
  "Reception Stages": "Reception",
  "Haldi & Mehendi": "Haldi / Mehendi",
  "Birthday Parties": "Birthday party",
  "Corporate Events": "Corporate event",
  "Home Celebrations": "Home celebration",
};

type Status = { kind: "idle" } | { kind: "sent"; name: string } | { kind: "fallback"; values: EnquiryInput };

export function EnquiryForm() {
  const uid = useId();
  const params = useSearchParams();
  const { items, remove, clear } = useEnquiryList();
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues, unknown, EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    defaultValues: { name: "", phone: "", eventDate: "", requirements: "", quantity: "", location: "", notes: "", company: "" },
  });

  // Prefill from ?event= links and the product shortlist.
  useEffect(() => {
    const event = params.get("event");
    if (event && occasionToEvent[event]) setValue("eventType", occasionToEvent[event]);
  }, [params, setValue]);

  useEffect(() => {
    if (!items.length) return;
    const list = items.map((i) => i.name).join(", ");
    const current = getValues("requirements") ?? "";
    if (!current || current.startsWith("Shortlist: ")) setValue("requirements", `Shortlist: ${list}`);
  }, [items, getValues, setValue]);

  const onSubmit = async (values: EnquiryInput) => {
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        issues?: Record<string, string[]>;
      };

      if (res.ok && data.ok) {
        setStatus({ kind: "sent", name: values.name.split(" ")[0] });
        toast.success("Enquiry received", { description: "We'll reply within one working day." });
        reset();
        clear();
        return;
      }

      if (data.error === "validation" && data.issues) {
        Object.entries(data.issues).forEach(([field, msgs]) =>
          setError(field as keyof FormValues, { message: msgs?.[0] ?? "Please check this field" }),
        );
        toast.error("Please check the highlighted fields");
        return;
      }

      // Online delivery not configured or temporarily failing → offer WhatsApp with everything pre-filled.
      setStatus({ kind: "fallback", values });
      toast("Send your enquiry on WhatsApp", {
        description: "Online form delivery is unavailable right now — your details are ready to send on WhatsApp.",
        action: { label: "Open WhatsApp", onClick: () => window.open(whatsappLink(enquiryToWhatsapp(values)), "_blank") },
      });
    } catch {
      setStatus({ kind: "fallback", values });
      toast.error("We couldn't reach the server", { description: "Check your connection, or send the enquiry on WhatsApp." });
    }
  };

  const f = (name: keyof FormValues) => `${uid}-${name}`;

  return (
    <div className="relative">
      {/* shortlist */}
      <div id="shortlist" className="scroll-mt-32">
        <AnimatePresence initial={false}>
          {items.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.6, ease: BLOOM }}
              className="overflow-hidden"
            >
              <div className="mb-10 rounded-3xl bg-blush-50 p-6">
                <div className="flex items-center justify-between">
                  <p className="eyebrow text-wine-500">Your shortlist · {items.length}</p>
                  <button type="button" onClick={clear} className="text-xs text-ink-soft underline underline-offset-4">
                    Clear
                  </button>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  <AnimatePresence>
                    {items.map((i) => (
                      <motion.li
                        key={i.id}
                        layout
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="flex items-center gap-2 rounded-full bg-ivory py-1.5 pl-4 pr-1.5 text-sm text-wine-900"
                      >
                        {i.name}
                        <button
                          type="button"
                          onClick={() => remove(i.id)}
                          aria-label={`Remove ${i.name}`}
                          className="grid size-6 place-items-center rounded-full hover:bg-blush-100"
                        >
                          <X className="size-3.5" />
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait">
        {status.kind === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: BLOOM }}
            className="rounded-[2rem] bg-sage-100 p-10 text-center md:p-14"
            role="status"
          >
            <CheckCircle2 className="mx-auto size-12 text-sage-700" strokeWidth={1.3} />
            <p className="mt-6 font-serif text-4xl text-wine-900">Thank you, {status.name}.</p>
            <p className="mx-auto mt-4 max-w-sm text-ink-soft">
              Your enquiry is with our floral team. Expect a curated quote within one working day.
            </p>
            <button
              type="button"
              onClick={() => setStatus({ kind: "idle" })}
              className="mt-8 text-sm font-semibold text-wine-500 underline underline-offset-4"
            >
              Send another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="grid gap-x-8 gap-y-9 sm:grid-cols-2"
          >
            <Field id={f("name")} label="Your name" error={errors.name?.message}>
              <input id={f("name")} autoComplete="name" placeholder="Ananya Sharma" {...register("name")} />
            </Field>
            <Field id={f("phone")} label="Phone / WhatsApp" error={errors.phone?.message}>
              <input id={f("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" {...register("phone")} />
            </Field>
            <Field id={f("eventType")} label="Event type" error={errors.eventType?.message}>
              <select id={f("eventType")} defaultValue="" {...register("eventType")}>
                <option value="" disabled>
                  Select an occasion
                </option>
                {eventTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </Field>
            <Field id={f("eventDate")} label="Event date" error={errors.eventDate?.message}>
              <input id={f("eventDate")} type="date" {...register("eventDate")} />
            </Field>
            <Field id={f("requirements")} label="Flowers or décor required" error={errors.requirements?.message} wide>
              <input
                id={f("requirements")}
                placeholder="e.g. marigold toran drops, jasmine strings, mandap canopy"
                {...register("requirements")}
              />
            </Field>
            <Field id={f("quantity")} label="Approx. quantity" error={errors.quantity?.message}>
              <input id={f("quantity")} placeholder="e.g. 300 stems, 40 garlands" {...register("quantity")} />
            </Field>
            <Field id={f("location")} label="Event location" error={errors.location?.message}>
              <input id={f("location")} autoComplete="address-level2" placeholder="City, venue" {...register("location")} />
            </Field>
            <Field id={f("notes")} label="Additional requirements" optional error={errors.notes?.message} wide>
              <textarea
                id={f("notes")}
                rows={4}
                placeholder="Colour palette, theme, setup help, delivery timing…"
                {...register("notes")}
              />
            </Field>

            {/* honeypot */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor={f("company")}>Company</label>
              <input id={f("company")} tabIndex={-1} autoComplete="off" {...register("company")} />
            </div>

            <AnimatePresence>
              {status.kind === "fallback" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-3xl border border-champagne-300 bg-champagne-100 p-6 sm:col-span-2"
                  role="alert"
                >
                  <p className="font-serif text-2xl text-wine-900">Almost there — send it on WhatsApp</p>
                  <p className="mt-2 text-sm text-ink-soft">
                    Our online form couldn&apos;t deliver your enquiry just now. Your details are ready in a WhatsApp
                    message — just press send.
                  </p>
                  <AnchorButton
                    href={whatsappLink(enquiryToWhatsapp(status.values))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 bg-[#1f9e55]"
                    icon={false}
                  >
                    <WhatsAppIcon className="size-5" /> Send on WhatsApp
                  </AnchorButton>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-ink-soft">We reply within one working day. Your details are never shared.</p>
              <Button type="submit" size="lg" disabled={isSubmitting} icon={false}>
                {isSubmitting ? <LoaderCircle className="size-4 animate-spin" /> : <Send className="size-4" />}
                {isSubmitting ? "Sending…" : "Request my quote"}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  id,
  label,
  error,
  optional,
  wide,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  wide?: boolean;
  children: React.ReactElement<Record<string, unknown>>;
}) {
  return (
    <div className={cn("group relative", wide && "sm:col-span-2")}>
      <label htmlFor={id} className="eyebrow mb-2 flex justify-between text-[0.62rem] text-wine-500">
        {label}
        {optional && <span className="normal-case tracking-normal text-ink-soft/70">Optional</span>}
      </label>
      <div
        className={cn(
          "[&>*]:w-full [&>*]:resize-none [&>*]:border-0 [&>*]:border-b [&>*]:bg-transparent [&>*]:px-0 [&>*]:py-3 [&>*]:text-base [&>*]:text-ink [&>*]:outline-none [&>*]:transition-colors [&>*]:placeholder:text-ink-soft/45 [&>*]:focus:border-wine-700",
          error ? "[&>*]:border-orchid" : "[&>*]:border-wine-900/20",
        )}
      >
        {cloneElement(children, {
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? `${id}-error` : undefined,
        } as Record<string, unknown>)}
      </div>
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 h-px w-0 bg-wine-900 transition-[width] duration-700 ease-bloom group-focus-within:w-full"
      />
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute -bottom-6 left-0 text-xs text-orchid"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
