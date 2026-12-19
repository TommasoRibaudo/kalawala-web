import React from "react";

/** Paragraphs shorter than this are left whole. */
const SPLIT_ABOVE = 320;
/** A block is closed once it reaches this many characters. */
const TARGET = 220;
/** A trailing block shorter than this is folded back into the one before. */
const MIN_TAIL = 90;

// A sentence ends at . ! ? or the Devanagari danda, maybe followed by a
// closing quote or bracket, then whitespace.
const END = /[.!?।]["”’»)]?\s+/g;
// The next sentence starts with a capital, a letter of a script without case
// (Hebrew, Devanagari), or an opening quote, bracket or Spanish mark.
const START = /^["“«¿¡(]?[\p{Lu}\p{Lo}]/u;

function sentences(text: string): string[] {
  const out: string[] = [];
  let from = 0;
  END.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = END.exec(text))) {
    const next = m.index + m[0].length;
    if (!START.test(text.slice(next, next + 3))) continue;
    out.push(text.slice(from, next).trim());
    from = next;
  }
  out.push(text.slice(from).trim());
  return out.filter(Boolean);
}

/**
 * Breaks a long paragraph into blocks of one to three sentences so the
 * guides don't read as walls of text on a phone. Deterministic, so the
 * prerendered page and the hydrated one agree. Short paragraphs, and any
 * paragraph whose sentences can't be told apart, come back whole.
 */
export function splitParagraph(text: string): string[] {
  if (text.length <= SPLIT_ABOVE) return [text];
  const parts = sentences(text);
  if (parts.length < 3) return [text];
  const blocks: string[] = [];
  let current = "";
  for (const s of parts) {
    current = current ? `${current} ${s}` : s;
    if (current.length >= TARGET) {
      blocks.push(current);
      current = "";
    }
  }
  if (current) {
    if (current.length < MIN_TAIL && blocks.length) blocks[blocks.length - 1] += ` ${current}`;
    else blocks.push(current);
  }
  return blocks;
}

/** One paragraph of copy, split into shorter <p> blocks when it is long. */
export const Prose: React.FC<{ text: React.ReactNode }> = ({ text }) => {
  if (typeof text !== "string") return <p>{text}</p>;
  return <>{splitParagraph(text).map((block, i) => <p key={i}>{block}</p>)}</>;
};

/** Several paragraphs of copy, each split when long. */
export const ProseList: React.FC<{ items: readonly React.ReactNode[] }> = ({ items }) => (
  <>{items.map((p, i) => <Prose key={i} text={p} />)}</>
);
