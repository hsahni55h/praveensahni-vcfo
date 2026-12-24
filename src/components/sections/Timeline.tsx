import { careerTimeline } from "@content/profile";

/** Vertical career timeline: years, role, company and location, with one highlight each. */
export function Timeline() {
  return (
    <ol className="border-line relative ml-2 border-l-2">
      {careerTimeline.map((entry) => (
        <li key={`${entry.company}-${entry.years}`} className="relative pb-8 pl-7 last:pb-0">
          <span
            aria-hidden="true"
            className="bg-accent border-paper absolute top-1.5 -left-[9px] h-4 w-4 rounded-full border-4"
          />
          <p className="text-accent text-sm font-semibold">{entry.years}</p>
          <h3 className="mt-1 text-base font-semibold sm:text-lg">{entry.role}</h3>
          <p className="text-ink text-sm">
            {entry.company}
            <span className="text-muted"> · {entry.location}</span>
          </p>
          <p className="text-muted mt-2 text-sm leading-relaxed">{entry.highlight}</p>
        </li>
      ))}
    </ol>
  );
}
