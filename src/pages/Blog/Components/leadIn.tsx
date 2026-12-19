import React from "react";

/**
 * Bolds the label at the start of a list item written as "Label: text", so a
 * reader can scan a list by its labels. Items without a short label before the
 * first colon (or that are not plain strings) are returned unchanged.
 */
export function leadIn(item: React.ReactNode): React.ReactNode {
  if (typeof item !== "string") return item;
  const idx = item.indexOf(": ");
  if (idx <= 0 || idx > 60) return item;
  const label = item.slice(0, idx);
  // A full sentence before the colon is prose, not a label.
  if (/[.!?]/.test(label)) return item;
  return (
    <>
      <strong>{label}:</strong> {item.slice(idx + 2)}
    </>
  );
}
