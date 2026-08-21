import { createFileRoute } from "@tanstack/react-router";
import GarnSpill from "@/components/GarnSpill";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Garnbånd – norsk co-op spill for to" },
      {
        name: "description",
        content:
          "Garnbånd er et norsk samarbeidsspill for to spillere, inspirert av Unravel 2. Velg mellom fire par og kom dere gjennom natten sammen.",
      },
      { property: "og:title", content: "Garnbånd – norsk co-op spill for to" },
      {
        property: "og:description",
        content:
          "To venner bundet sammen med ett garn. Samle garnnøster, sving i tauet og nå målet sammen.",
      },
    ],
  }),
  component: GarnSpill,
});
