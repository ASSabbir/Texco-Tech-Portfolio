import { company } from "@/data/company";

/** wa.me without a number lets the visitor choose the chat until the number is confirmed. */
export const whatsappUrl = (text: string) => `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(text)}`;
export const mailtoUrl = (subject: string, body = "") =>
  `mailto:${company.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
export const telUrl = (phone: string) => `tel:${phone.replace(/[^+\d]/g, "")}`;
