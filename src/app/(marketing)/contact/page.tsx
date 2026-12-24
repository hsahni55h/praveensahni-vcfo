import type { Metadata } from "next";
import { Clock, MapPin } from "lucide-react";
import { contactCopy, placeholders } from "@content/pages";
import { siteConfig } from "@content/site";
import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactOptions } from "@/components/sections/ContactOptions";
import { PageHeader } from "@/components/sections/PageHeader";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a consultation about Virtual CFO or CA services.",
};

export default function ContactPage() {
  const { email, whatsapp, phone, bookingUrl, location, hours } = siteConfig.contact;
  const details = [
    { icon: MapPin, title: contactCopy.location.title, value: location },
    { icon: Clock, title: contactCopy.location.hoursTitle, value: hours },
  ];
  return (
    <>
      <PageHeader
        eyebrow={contactCopy.eyebrow}
        title={contactCopy.title}
        intro={contactCopy.intro}
      />
      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <div className="space-y-10 lg:col-span-5">
            <div id="channels">
              <h2 className="text-2xl font-semibold">{contactCopy.channels.title}</h2>
              <div className="mt-6">
                <ContactOptions
                  email={email}
                  whatsapp={whatsapp}
                  phone={phone}
                  bookingUrl={bookingUrl}
                />
              </div>
            </div>
            <ul className="bg-surface border-line space-y-5 rounded-2xl border p-6">
              {details.map(({ icon: DetailIcon, title, value }) => (
                <li key={title} className="flex gap-4">
                  <DetailIcon aria-hidden="true" className="text-accent mt-0.5 h-5 w-5 shrink-0" />
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p
                      className={value ? "text-ink mt-1 text-sm" : "text-muted mt-1 text-sm italic"}
                    >
                      {value ?? placeholders.details}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
