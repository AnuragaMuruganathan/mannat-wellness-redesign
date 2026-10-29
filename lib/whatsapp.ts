import { contact } from "./content";

export type BookingFields = {
  name: string;
  email: string;
  phone: string;
  arrival: string;
  program: string;
  message?: string;
};

export function whatsappUrl(text?: string) {
  const base = `https://wa.me/${contact.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

function formatDate(iso: string) {
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime()) ? iso : new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(d);
}

export function bookingMessage(f: BookingFields) {
  const lines = [
    "Hello Mannat Wellness, I’d like to book:",
    `Program: ${f.program}`,
    `Name: ${f.name}`,
    `Email: ${f.email}`,
    `Phone: ${f.phone}`,
    `Arrival: ${formatDate(f.arrival)}`,
  ];
  if (f.message?.trim()) lines.push(`Message: ${f.message.trim()}`);
  return lines.join("\n");
}
