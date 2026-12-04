import { CallToAction } from "@/components/sections/CallToAction";
import { Credentials } from "@/components/sections/Credentials";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Process } from "@/components/sections/Process";
import { ServicesPreview } from "@/components/sections/ServicesPreview";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Credentials />
      <ServicesPreview />
      <Industries />
      <Process />
      <CallToAction />
    </>
  );
}
