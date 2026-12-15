import { ArrowDown } from "lucide-react";

interface Props {
  variant?: "down" | "converge";
}

export default function ArchitectureConnector({ variant = "down" }: Props) {
  if (variant === "converge") {
    return (
      <div
        aria-hidden="true"
        className="relative h-12 w-full text-[var(--muted-foreground)]"
      >
        <div className="absolute left-1/4 top-0 h-3 border-l border-current" />
        <div className="absolute right-1/4 top-0 h-3 border-l border-current" />
        <div className="absolute left-1/4 right-1/4 top-3 border-t border-current" />
        <div className="absolute left-1/2 top-3 h-4 border-l border-current" />
        <ArrowDown className="absolute bottom-1 left-1/2 h-4 w-4 -translate-x-1/2" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex flex-col items-center py-2 text-[var(--muted-foreground)]"
    >
      <div className="h-4 w-px bg-current" />
      <ArrowDown className="h-4 w-4" />
    </div>
  );
}
