import { ButtonLink } from "@/components/ui/ButtonLink";

type Props = {
  email?: string;
  whatsapp?: string;
  bookingUrl?: string;
};

/** Shows only the contact routes that have been configured. Never invents any. */
export function ContactOptions({ email, whatsapp, bookingUrl }: Props) {
  const hasAny = Boolean(email || whatsapp || bookingUrl);

  if (!hasAny) {
    return (
      <div className="border-line bg-surface rounded-2xl border p-8">
        <h2 className="text-lg font-semibold">Booking opens soon</h2>
        <p className="text-muted mt-2">
          Contact details and online booking are being set up. Please check back shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      {bookingUrl ? <ButtonLink href={bookingUrl}>Book an intro call</ButtonLink> : null}
      {whatsapp ? (
        <ButtonLink href={`https://wa.me/${whatsapp}`} variant="secondary">
          Message on WhatsApp
        </ButtonLink>
      ) : null}
      {email ? (
        <ButtonLink href={`mailto:${email}`} variant="secondary">
          Email {email}
        </ButtonLink>
      ) : null}
    </div>
  );
}
