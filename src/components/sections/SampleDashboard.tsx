import { CircleCheck, CircleDashed, Info } from "lucide-react";
import {
  dashboardLabel,
  dashboardPeriod,
  dashboardTiles,
  type DashboardTile,
  type TileStatus,
  type TileVisual,
} from "@content/dashboard";
import { homeCopy } from "@content/pages";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

const statusStyles: Record<TileStatus, string> = {
  good: "bg-good-soft text-good",
  watch: "bg-watch-soft text-watch",
  neutral: "bg-surface text-muted",
};

// Bucket colours for stacked bars, from current (dark) to oldest (light).
const bucketColours = ["bg-brand", "bg-brand/60", "bg-accent-bright", "bg-watch"];

function Progress({ value, target }: { value: number; target?: number }) {
  return (
    <div className="bg-surface relative h-2.5 rounded-full" aria-hidden="true">
      <div className="bg-brand h-full rounded-full" style={{ width: `${Math.min(value, 100)}%` }} />
      {target !== undefined && target < 100 ? (
        <span
          className="bg-ink absolute -top-1 h-4.5 w-0.5 rounded"
          style={{ left: `${target}%` }}
        />
      ) : null}
    </div>
  );
}

function Trend({ values }: { values: readonly number[] }) {
  const width = 120;
  const height = 36;
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width;
      const y = height - 3 - ((value - min) / range) * (height - 6);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className="text-brand h-9 w-full"
      aria-hidden="true"
      focusable="false"
    >
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function Visual({ visual }: { visual: TileVisual }) {
  switch (visual.kind) {
    case "progress":
      return <Progress value={visual.value} target={visual.target} />;
    case "trend":
      return <Trend values={visual.values} />;
    case "stacked":
      return (
        <div className="space-y-2.5">
          {visual.rows.map((row) => (
            <div key={row.label}>
              <p className="text-muted text-xs">
                {row.label}
                <span className="sr-only">
                  :{" "}
                  {row.shares
                    .map((share, index) => `${share}% ${visual.buckets[index]}`)
                    .join(", ")}
                </span>
              </p>
              <div className="mt-1 flex h-2.5 overflow-hidden rounded-full" aria-hidden="true">
                {row.shares.map((share, index) => (
                  <span
                    key={visual.buckets[index]}
                    className={bucketColours[index % bucketColours.length]}
                    style={{ width: `${share}%` }}
                  />
                ))}
              </div>
            </div>
          ))}
          <ul className="text-muted flex flex-wrap gap-x-3 gap-y-1 text-[11px]" aria-hidden="true">
            {visual.buckets.map((bucket, index) => (
              <li key={bucket} className="flex items-center gap-1">
                <span
                  className={cn(
                    "h-2 w-2 rounded-full",
                    bucketColours[index % bucketColours.length],
                  )}
                />
                {bucket}
              </li>
            ))}
          </ul>
        </div>
      );
    case "checklist":
      return (
        <ul className="space-y-1.5 text-sm">
          {visual.items.map((item) => (
            <li key={item.label} className="flex items-center gap-2">
              {item.done ? (
                <CircleCheck aria-hidden="true" className="text-good h-4 w-4 shrink-0" />
              ) : (
                <CircleDashed aria-hidden="true" className="text-watch h-4 w-4 shrink-0" />
              )}
              <span className="text-ink min-w-0 flex-1">{item.label}</span>
              <span className={cn("text-xs", item.done ? "text-muted" : "text-watch font-medium")}>
                {item.note}
              </span>
            </li>
          ))}
        </ul>
      );
  }
}

function Tile({ tile }: { tile: DashboardTile }) {
  return (
    <li className="border-line flex min-w-0 flex-col rounded-xl border bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-muted text-sm font-medium">{tile.title}</h3>
        <span
          className={cn(
            "shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold",
            statusStyles[tile.status],
          )}
        >
          {tile.statusLabel}
        </span>
      </div>
      <p className="text-ink mt-2 text-2xl font-semibold tracking-tight">{tile.value}</p>
      <p className="text-muted mt-1 text-xs">{tile.detail}</p>
      <div className="mt-auto pt-4">
        <Visual visual={tile.visual} />
      </div>
    </li>
  );
}

/** An illustrative monthly management dashboard. The figures are examples, never client data. */
export function SampleDashboard() {
  const { dashboard } = homeCopy;
  return (
    <section className="py-20 sm:py-24" aria-labelledby="dashboard-heading">
      <Container>
        <SectionHeading
          eyebrow={dashboard.eyebrow}
          title={dashboard.title}
          description={dashboard.text}
          headingId="dashboard-heading"
        />
        <figure className="bg-surface border-line mt-10 rounded-2xl border p-3 sm:p-5">
          <figcaption className="flex flex-col gap-2 px-2 pt-1 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-ink text-sm font-semibold">{dashboardPeriod}</span>
            <span
              className="text-accent-dark bg-accent-soft inline-flex items-center gap-1.5 self-start rounded-full px-3 py-1 text-xs font-semibold"
              data-testid="dashboard-label"
            >
              <Info aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              {dashboardLabel}
            </span>
          </figcaption>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {dashboardTiles.map((tile) => (
              <Tile key={tile.title} tile={tile} />
            ))}
          </ul>
        </figure>
      </Container>
    </section>
  );
}
