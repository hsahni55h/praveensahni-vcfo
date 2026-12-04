import type { Metadata } from "next";
import { aboutParagraphs, yearsOfExperience } from "@content/profile";
import { CallToAction } from "@/components/sections/CallToAction";
import { Container } from "@/components/layout/Container";
import { Credentials } from "@/components/sections/Credentials";
import { Industries } from "@/components/sections/Industries";

export const metadata: Metadata = {
  title: "About",
  description: `Praveen Sahni is a Chartered Accountant with ${yearsOfExperience} years of finance leadership in manufacturing.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="from-surface bg-gradient-to-b to-white">
        <Container className="py-16 sm:py-20">
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            About Praveen
          </h1>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <div className="max-w-2xl space-y-5 text-lg">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Container>
      </section>

      <Credentials />
      <Industries />
      <div className="pt-20">
        <CallToAction />
      </div>
    </>
  );
}
