import type { ArchitectureLayer as Layer } from "@/types/architecture";

interface Props {
  layer: Layer;
  compact?: boolean;
  dense?: boolean;
}

export default function ArchitectureLayer({
  layer,
  compact = false,
  dense = false,
}: Props) {
  return (
    <div
      className={
        dense
          ? "mx-auto flex w-full max-w-2xl flex-col items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-center sm:px-6"
          : compact
            ? "flex min-w-0 flex-col items-center justify-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-5 text-center sm:px-6"
            : "mx-auto flex w-full max-w-3xl flex-col items-center justify-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-5 text-center sm:px-8"
      }
    >
      <h3 className="text-base font-semibold tracking-tight sm:text-lg">
        {layer.title}
      </h3>
      {layer.details && layer.details.length > 0 && (
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs leading-5 text-[var(--muted-foreground)] sm:text-sm">
          {layer.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
