"use client";

import { useEffect, useState } from "react";

export function SearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-white/80 flex items-center justify-center">
      <div className="max-w-lg w-full bg-white border border-surface-border rounded-lg shadow-lg p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">
          Search
        </h2>
        <p className="text-ink-muted">Search is not available in this version.</p>
        <div className="mt-6 text-right">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-surface-border rounded hover:bg-canvas"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
