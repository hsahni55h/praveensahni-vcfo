import type { Metadata } from "next";
import { siteConfig } from "@content/site";
import { Container } from "@/components/layout/Container";
import { ContactOptions } from "@/components/sections/ContactOptions";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book an intro call to talk through your finance needs.",
};

export default function ContactPage() {
  const { email, whatsapp, bookingUrl } = siteConfig.contact;
  return (
    <>
      <section className="from-surface bg-gradient-to-b to-white">
        <Container className="py-16 sm:py-20">
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Contact
          </h1>
          <p className="text-muted mt-5 max-w-2xl text-lg">
            Start with a short, no-obligation call. Tell me a little about your business and where
            finance is holding you back.
          </p>
        </Container>
      </section>
      <section className="pb-24">
        <Container>
          <ContactOptions email={email} whatsapp={whatsapp} bookingUrl={bookingUrl} />
        </Container>
      </section>
    </>
  );
}
