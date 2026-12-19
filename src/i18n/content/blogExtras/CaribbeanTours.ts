import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Half days', value: '$65 + IVA' },
    { label: '3-in-1', value: '$99 + IVA' },
    { label: 'Full days', value: '$129 + IVA' },
    { label: 'Ages', value: '5 and up' },
    { label: 'Calmest sea', value: 'September and October' },
  ],
  es: [
    { label: 'Medios días', value: '$65 + IVA' },
    { label: '3 en 1', value: '$99 + IVA' },
    { label: 'Días completos', value: '$129 + IVA' },
    { label: 'Edades', value: 'Desde 5 años' },
    { label: 'Mar más calmo', value: 'Septiembre y octubre' },
  ],
};

/** Keyed by the index of the section the photo sits above. */
export const photos: Record<number, BlogPhoto> = {
  1: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Cahuita_%286216305626%29.jpg/960px-Cahuita_%286216305626%29.jpg',
    width: 960,
    height: 660,
    credit: 'Bernal Saborio from Costa Rica, CC BY-SA 2.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Cahuita_(6216305626).jpg',
    alt: {
      en: 'Cahuita Point from the air: forest down to the beach and the coral reef in the shallow water around it',
      es: 'La punta de Cahuita desde el aire: bosque hasta la playa y el arrecife de coral en el agua baja alrededor',
    },
  },
  2: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Two-toed_sloth_at_JRC%2C_Costa_Rica_01.jpg/960px-Two-toed_sloth_at_JRC%2C_Costa_Rica_01.jpg',
    width: 960,
    height: 720,
    credit: 'Wawewo, CC BY-SA 4.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Two-toed_sloth_at_JRC,_Costa_Rica_01.jpg',
    alt: {
      en: 'A two-toed sloth eating leaves at the Jaguar Rescue Center',
      es: 'Un perezoso de dos dedos comiendo hojas en el Jaguar Rescue Center',
    },
  },
  3: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/A_walking_bridge_in_the_Cahuita_natural_reserve.jpg/960px-A_walking_bridge_in_the_Cahuita_natural_reserve.jpg',
    width: 960,
    height: 638,
    credit: 'Armando Maynez from Lausanne, Switzerland, CC BY 2.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:A_walking_bridge_in_the_Cahuita_natural_reserve.jpg',
    alt: {
      en: 'A wooden boardwalk through the forest on the trail in Cahuita National Park',
      es: 'Una pasarela de madera entre el bosque en el sendero del Parque Nacional Cahuita',
    },
  },
};
