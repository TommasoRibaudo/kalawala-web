import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Locale } from '../../i18n';
import { getMessages } from '../../i18n';
import { bookingLanguage } from '../../i18n/paths';
import { trackContactWhatsappClicked, type TourOption, type WhatsappClickLocation } from '../../services/BookingAnalytics.service';
import { isPrerender } from '../../utils/isPrerender';
import { transferWhatsappUrl, WhatsAppGlyph } from './transferWhatsapp';
import './TransferWhatsAppFloat.style.scss';

/** Scroll depth before the icon shows, so it doesn't cover the article's opening. */
const SHOW_AFTER_PX = 400;
/** Space between this icon and the chat button below it. */
const STACK_GAP_PX = 12;
const FALLBACK_BOTTOM_PX = 20;

interface TransferWhatsAppFloatProps {
  locale: Locale;
  blogSlug: string;
  /** The offers block on the page; the icon steps aside while it is on screen. */
  cardRef: React.RefObject<HTMLElement>;
  /** On a tour guide: the request, label and click location of the guide's own trip. */
  prefill?: string;
  label?: string;
  location?: WhatsappClickLocation;
  tourOption?: TourOption;
}

/**
 * Round WhatsApp icon pinned above the chat button on mobile (hidden by CSS
 * from 768px up), so the transfer offer stays one tap away on the long
 * transport guides. It opens the chat with a route-neutral request; the bot
 * asks where the reader is coming from.
 */
const TransferWhatsAppFloat: React.FC<TransferWhatsAppFloatProps> = ({
  locale, blogSlug, cardRef, prefill, label, location = 'blog_transfer_float', tourOption,
}) => {
  const t = getMessages(locale).blog.transferCta;
  const floatLabel = label ?? t.floatLabel;
  const [scrolled, setScrolled] = useState(false);
  const [cardOnScreen, setCardOnScreen] = useState(false);
  const [bottom, setBottom] = useState(FALLBACK_BOTTOM_PX);
  /** The chat button's prompt bubble covers this corner while it is open. */
  const [chatAskOpen, setChatAskOpen] = useState(false);
  /**
   * The portal is created only after mount and never during the react-snap
   * crawl. Rendered straight away, the crawl saved it into each page's <body>
   * and hydration then added a second, live copy beside it.
   */
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (isPrerender()) return;
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => setCardOnScreen(entry.isIntersecting));
    io.observe(card);
    return () => io.disconnect();
  }, [cardRef]);

  // Sit just above the chat button wherever it is: it moves up for the cookie
  // banner and for sticky booking bars, and it loads after the page.
  useEffect(() => {
    const place = () => {
      setChatAskOpen(document.querySelector('.chat-launcher__ask') !== null);
      const launcher = document.querySelector('.chat-launcher__button') ?? document.querySelector('.chat-launcher');
      if (!launcher) {
        setBottom(FALLBACK_BOTTOM_PX);
        return;
      }
      const rect = launcher.getBoundingClientRect();
      setBottom(Math.max(FALLBACK_BOTTOM_PX, Math.round(window.innerHeight - rect.top + STACK_GAP_PX)));
    };
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        place();
      });
    };
    place();
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
    window.addEventListener('resize', schedule);
    return () => {
      mo.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const visible = scrolled && !cardOnScreen && !chatAskOpen;

  if (!mounted) return null;

  return createPortal(
    <a
      className={`transfer-whatsapp-float${visible ? ' transfer-whatsapp-float--visible' : ''}`}
      style={{ bottom }}
      href={transferWhatsappUrl(prefill ?? t.prefillGeneric)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={floatLabel}
      title={floatLabel}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={() => trackContactWhatsappClicked({
        location,
        language: bookingLanguage(locale),
        blog_slug: blogSlug,
        ...(tourOption ? { tour_option: tourOption } : {}),
      })}
    >
      <WhatsAppGlyph className="transfer-whatsapp-float__icon" />
    </a>,
    document.body,
  );
};

export default TransferWhatsAppFloat;
