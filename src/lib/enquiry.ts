import { z } from "zod";

export const eventTypes = [
  "Wedding ceremony",
  "Mandap decoration",
  "Engagement",
  "Reception",
  "Haldi / Mehendi",
  "Birthday party",
  "Corporate event",
  "Home celebration",
  "Retail / bulk resale",
  "Other",
] as const;

const phoneRegex = /^[+]?[\d\s()-]{8,18}$/;

/** Shared by the contact form (client) and the /api/enquiry route (server). */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name").max(80),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Enter a valid phone number, e.g. +91 98765 43210"),
  eventType: z.enum(eventTypes, { message: "Choose the type of event" }),
  eventDate: z
    .string()
    .trim()
    .min(1, "Pick your event date")
    .refine((v) => !Number.isNaN(Date.parse(v)), "Enter a valid date"),
  requirements: z.string().trim().min(3, "Tell us which flowers or décor you need").max(800),
  quantity: z.string().trim().min(1, "Approximate quantity helps us quote").max(120),
  location: z.string().trim().min(2, "Which city is the event in?").max(120),
  notes: z.string().trim().max(1500).optional().or(z.literal("")),
  // honeypot — real users never fill this
  company: z.string().max(0).optional().or(z.literal("")),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export function enquiryToWhatsapp(e: Partial<EnquiryInput>) {
  const lines = [
    "Hello Florévia! I'd like a quote.",
    e.name && `Name: ${e.name}`,
    e.phone && `Phone: ${e.phone}`,
    e.eventType && `Event: ${e.eventType}`,
    e.eventDate && `Date: ${e.eventDate}`,
    e.location && `Location: ${e.location}`,
    e.requirements && `Flowers / décor: ${e.requirements}`,
    e.quantity && `Quantity: ${e.quantity}`,
    e.notes && `Notes: ${e.notes}`,
  ];
  return lines.filter(Boolean).join("\n");
}
