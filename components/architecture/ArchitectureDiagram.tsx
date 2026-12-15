import ArchitectureConnector from "./ArchitectureConnector";
import ArchitectureLayer from "./ArchitectureLayer";

import type { ArchitectureDiagram as Diagram } from "@/types/architecture";

interface Props {
  diagram: Diagram;
}

export default function ArchitectureDiagram({ diagram }: Props) {
  const isStandaloneFlow = !diagram.parallelClients;

  return (
    <section
      aria-label={diagram.title ?? "System architecture"}
      className="space-y-8"
    >
      {diagram.title && (
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {diagram.title}
        </h2>
      )}

      <div className="mx-auto max-w-4xl">
        {diagram.parallelClients && (
          <>
            <p className="sr-only">
              Both clients independently connect to the shared backend API.
            </p>
            <div className="grid grid-cols-2 gap-3 sm:gap-6">
              {diagram.parallelClients.map((client) => (
                <ArchitectureLayer key={client.id} layer={client} compact />
              ))}
            </div>
            {diagram.layers.length > 0 && (
              <ArchitectureConnector variant="converge" />
            )}
          </>
        )}

        {diagram.layers.map((layer, index) => (
          <div key={layer.id}>
            <ArchitectureLayer layer={layer} dense={isStandaloneFlow} />
            {index < diagram.layers.length - 1 && <ArchitectureConnector />}
          </div>
        ))}
      </div>
    </section>
  );
}
