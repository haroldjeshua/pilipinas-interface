"use client";

import { useEffect, useState } from "react";

const enabled = process.env.NODE_ENV === "development";

/**
 * Dev-only agentation overlay. Loads lazily so production never pays for it.
 * Mirrors the docs site wrapper (same dev-annotation workflow).
 */
export function AgentationWrapper() {
  const [Overlay, setOverlay] = useState<React.ComponentType | null>(null);

  useEffect(() => {
    if (!enabled) return;
    import("agentation")
      .then((mod) => setOverlay(() => mod.Agentation as React.ComponentType))
      .catch(() => {
        // overlay unavailable — annotate manually
      });
  }, []);

  if (!Overlay) return null;
  return <Overlay />;
}
