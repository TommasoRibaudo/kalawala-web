import React from "react";
import type { Locale } from "../../../../i18n";
import { bookingLanguage } from "../../../../i18n/paths";
import {
  blogReadabilityCopy,
  pickLocale,
  type BlogPhoto,
  type SummaryFact,
} from "../../../../i18n/content/blogReadability";
import { trackContactWhatsappClicked } from "../../../../services/BookingAnalytics.service";
import { transferWhatsappUrl, WhatsAppGlyph } from "../../../../components/TransferWhatsAppCta/transferWhatsapp";
import "./Readability.style.scss";

/**
 * Anchor id for a heading, kept in non-Latin scripts so Hebrew and Hindi
 * headings get usable ids too.
 */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

interface BlogSummaryProps {
  locale: Locale;
  /** The guide's slug, sent with the WhatsApp click. */
  blogSlug: string;
  /** The guide's heading, quoted in the WhatsApp message. */
  title: string;
  facts: SummaryFact[];
  /** Leave the button out where the page shows a WhatsApp offers card right below. */
  contact?: boolean;
}

/** The key facts of a guide under its title, plus a WhatsApp button. */
export const BlogSummary: React.FC<BlogSummaryProps> = ({ locale, blogSlug, title, facts, contact = true }) => {
  const t = blogReadabilityCopy(locale);
  if (!facts.length) return null;
  return (
    <aside className="blog-summary" aria-label={t.summaryHeading}>
      <p className="blog-summary__heading">{t.summaryHeading}</p>
      <dl className="blog-summary__facts">
        {facts.map((f) => (
          <div className="blog-summary__fact" key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
      {contact && (
        <a
          className="blog-summary__cta"
          href={transferWhatsappUrl(t.contactPrefill.replace("{title}", title))}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackContactWhatsappClicked({
            location: "blog_summary",
            language: bookingLanguage(locale),
            blog_slug: blogSlug,
          })}
        >
          <WhatsAppGlyph className="blog-summary__glyph" />
          {t.contactCta}
        </a>
      )}
    </aside>
  );
};

/** "In this guide": links to the guide's section headings (give each heading id={headingId(text)}). */
export const BlogToc: React.FC<{ locale: Locale; headings: string[] }> = ({ locale, headings }) => {
  const t = blogReadabilityCopy(locale);
  const items = headings.filter(Boolean);
  if (items.length < 3) return null;
  return (
    <nav className="blog-toc" aria-label={t.tocHeading}>
      <p className="blog-toc__heading">{t.tocHeading}</p>
      <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {items.map((h) => (
          <li key={h}><a href={`#${headingId(h)}`}>{h}</a></li>
        ))}
      </ol>
    </nav>
  );
};

/** An aside that should stand apart from the main text. */
export const TipBox: React.FC<{ locale: Locale; children: React.ReactNode; label?: string }> = ({ locale, children, label }) => (
  <aside className="blog-tip">
    <p className="blog-tip__label">{label ?? blogReadabilityCopy(locale).tipLabel}</p>
    {React.Children.map(children, (c) => (typeof c === "string" ? <p>{c}</p> : c))}
  </aside>
);

/** A photo between sections, lazy-loaded, with its credit. */
export const BlogFigure: React.FC<{ locale: Locale; photo: BlogPhoto }> = ({ locale, photo }) => (
  <figure className="blog-figure">
    <img
      src={photo.src}
      width={photo.width}
      height={photo.height}
      alt={pickLocale(photo.alt, locale)}
      loading="lazy"
      decoding="async"
    />
    <figcaption>
      {blogReadabilityCopy(locale).photo}:{" "}
      <a href={photo.creditHref} target="_blank" rel="noopener noreferrer">{photo.credit}</a>
    </figcaption>
  </figure>
);
