import React, { useRef } from 'react';
import type { Locale } from '../../i18n';
import { getMessages } from '../../i18n';
import { bookingLanguage } from '../../i18n/paths';
import { trackContactWhatsappClicked, type TransferRoute } from '../../services/BookingAnalytics.service';
import { transferWhatsappUrl, WhatsAppGlyph } from './transferWhatsapp';
import TransferWhatsAppFloat from './TransferWhatsAppFloat.component';
import './TransferWhatsAppCta.style.scss';

interface TransferWhatsAppCtaProps {
  locale: Locale;
  /** The guide's slug, sent with the click so the funnel can tell guides apart. */
  blogSlug: string;
  /** The route the article is about goes first. */
  primaryRoute?: TransferRoute;
}

/**
 * Private transfer offer for the transport guides. The WhatsApp bot on the
 * reservations line quotes and books the Limón Airport and San José transfers
 * on its own, so each button opens the chat with the route already written
 * out and the reader can finish the booking there. On mobile it also pins a
 * WhatsApp icon above the chat button for the rest of the guide.
 */
const TransferWhatsAppCta: React.FC<TransferWhatsAppCtaProps> = ({ locale, blogSlug, primaryRoute = 'san_jose' }) => {
  const t = getMessages(locale).blog.transferCta;
  const cardRef = useRef<HTMLElement>(null);

  const routes: Array<{ route: TransferRoute; label: string; prefill: string }> = [
    { route: 'san_jose', label: t.fromSanJose, prefill: t.prefillSanJose },
    { route: 'limon_airport', label: t.fromLimon, prefill: t.prefillLimon },
  ];
  if (primaryRoute === 'limon_airport') routes.reverse();

  return (
    <aside ref={cardRef} className="transfer-whatsapp-cta" aria-label={t.title}>
      <h2 className="transfer-whatsapp-cta__title">{t.title}</h2>
      <p className="transfer-whatsapp-cta__subtitle">{t.subtitle}</p>
      <div className="transfer-whatsapp-cta__buttons">
        {routes.map(({ route, label, prefill }) => (
          <a
            key={route}
            className="transfer-whatsapp-cta__button"
            href={transferWhatsappUrl(prefill)}
            target="_blank"
            rel="noopener noreferrer"
            data-route={route}
            onClick={() => trackContactWhatsappClicked({
              location: 'blog_transfer',
              language: bookingLanguage(locale),
              transfer_route: route,
              blog_slug: blogSlug,
            })}
          >
            <WhatsAppGlyph className="transfer-whatsapp-cta__icon" />
            <span>{label}</span>
          </a>
        ))}
      </div>
      <TransferWhatsAppFloat locale={locale} blogSlug={blogSlug} cardRef={cardRef} />
    </aside>
  );
};

export default TransferWhatsAppCta;
