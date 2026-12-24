import { careerTimeline } from "@content/profile";
import { PlaceholderBadge } from "@/components/ui/Placeholder";

const isPlaceholder = (text: string | undefined) => Boolean(text && /to be added/i.test(text));

/** Vertical career timeline. Entries containing "to be added" are styled as placeholders. */
export function Timeline() {
  return (
    <ol className="border-line relative ml-3 border-l-2">
      {careerTimeline.map((entry, index) => (
        <li key={`${entry.role}-${index}`} className="relative pb-10 pl-8 last:pb-0">
          <span
            aria-hidden="true"
            className="bg-accent absolute top-1.5 -left-[9px] h-4 w-4 rounded-full border-4 border-white"
          />
          <p
            className={
              isPlaceholder(entry.years)
                ? "text-muted text-sm italic"
                : "text-accent text-sm font-semibold"
            }
          >
            {entry.years}
          </p>
          <h3
            className={`mt-1 text-lg font-semibold ${isPlaceholder(entry.role) ? "text-muted italic" : ""}`}
          >
            {entry.role}
          </h3>
          <p
            className={`text-sm ${isPlaceholder(entry.company) ? "text-muted italic" : "text-ink"}`}
          >
            {entry.company}
          </p>
          {entry.achievement ? (
            <p className="text-muted mt-2 text-sm italic">{entry.achievement}</p>
          ) : null}
          {[entry.years, entry.role, entry.company].some(isPlaceholder) ? (
            <PlaceholderBadge className="mt-3" />
          ) : null}
        </li>
      ))}
    </ol>
  );
}
