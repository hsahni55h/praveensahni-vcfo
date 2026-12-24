import { cn } from "@/lib/cn";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  /** Use "h1" for page headers; defaults to a section heading. */
  as?: "h1" | "h2";
  headingId?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  as: Heading = "h2",
  headingId,
  className,
}: Props) {
  const dark = tone === "dark";
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "text-sm font-semibold tracking-widest uppercase",
            dark ? "text-accent-bright" : "text-accent",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <Heading
        id={headingId}
        className={cn(
          "mt-3 font-semibold tracking-tight text-balance",
          Heading === "h1" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl",
          dark ? "text-white" : "text-ink",
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p className={cn("mt-4 text-lg", dark ? "text-white/75" : "text-muted")}>{description}</p>
      ) : null}
    </div>
  );
}
