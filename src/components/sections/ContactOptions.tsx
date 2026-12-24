import type { LucideIcon } from "lucide-react";
import { CalendarCheck, Mail, MessageCircle, Phone } from "lucide-react";
import { placeholders } from "@content/pages";

type Props = {
  email?: string;
  whatsapp?: string;
  phone?: string;
  bookingUrl?: string;
};

type Channel = {
  icon: LucideIcon;
  title: string;
  text: string;
  link?: { href: string; label: string };
};

/** Contact channels as cards. Unconfigured routes show "coming soon"; nothing is invented. */
export function ContactOptions({ email, whatsapp, phone, bookingUrl }: Props) {
  const channels: Channel[] = [
    {
      icon: MessageCircle,
      title: "WhatsApp",
      text: "Quickest for a first message.",
      link: whatsapp
        ? { href: `https://wa.me/${whatsapp}`, label: "Message on WhatsApp" }
        : undefined,
    },
    {
      icon: Mail,
      title: "Email",
      text: "For documents and detailed questions.",
      link: email ? { href: `mailto:${email}`, label: `Email ${email}` } : undefined,
    },
    {
      icon: Phone,
      title: "Phone",
      text: "During working hours (IST).",
      link: phone
        ? { href: `tel:${phone.replace(/[^+\d]/g, "")}`, label: `Call ${phone}` }
        : undefined,
    },
    {
      icon: CalendarCheck,
      title: "Book a call",
      text: "Pick a time that suits you.",
      link: bookingUrl ? { href: bookingUrl, label: "Book an intro call" } : undefined,
    },
  ];

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {channels.map(({ icon: ChannelIcon, title, text, link }) => (
        <li
          key={title}
          className="card-lift border-line hover:border-accent/40 rounded-2xl border bg-white p-6"
        >
          <span className="bg-accent-soft text-accent flex h-11 w-11 items-center justify-center rounded-xl">
            <ChannelIcon aria-hidden="true" className="h-5 w-5" />
          </span>
          <h3 className="mt-4 font-semibold">{title}</h3>
          <p className="text-muted mt-1 text-sm">{text}</p>
          {link ? (
            <a
              href={link.href}
              className="text-accent hover:text-ink mt-3 inline-block text-sm font-semibold underline underline-offset-4"
            >
              {link.label}
            </a>
          ) : (
            <p className="text-muted mt-3 text-sm italic">{placeholders.details}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
