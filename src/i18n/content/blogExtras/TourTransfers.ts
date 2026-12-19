import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Shuttle', value: '$65 + IVA per person' },
    { label: 'Goes to', value: 'San José, Arenal, Tortuguero' },
    { label: 'Pick-up', value: 'About 5:20-6:30 a.m.' },
    { label: 'Private', value: 'Per vehicle, door to door' },
    { label: 'To San José', value: '$300 private, up to 4 people' },
  ],
  es: [
    { label: 'Shuttle', value: '$65 + IVA por persona' },
    { label: 'Destinos', value: 'San José, Arenal, Tortuguero' },
    { label: 'Recogida', value: '5:20-6:30 a. m. aprox.' },
    { label: 'Privado', value: 'Por vehículo, puerta a puerta' },
    { label: 'A San José', value: '$300 privado, hasta 4 personas' },
  ],
  de: [
    { label: 'Shuttle', value: '$65 + IVA pro Person' },
    { label: 'Ziele', value: 'San José, Arenal, Tortuguero' },
    { label: 'Abholung', value: 'Etwa 5:20-6:30 Uhr' },
    { label: 'Privat', value: 'Pro Fahrzeug, von Tür zu Tür' },
    { label: 'Nach San José', value: '$300 privat, bis zu 4 Personen' },
  ],
  fr: [
    { label: 'Navette', value: '$65 + IVA par personne' },
    { label: 'Destinations', value: 'San José, Arenal, Tortuguero' },
    { label: 'Prise en charge', value: '5 h 20-6 h 30 environ' },
    { label: 'Privé', value: 'Par véhicule, de porte à porte' },
    { label: 'Vers San José', value: '$300 en privé, jusqu’à 4 personnes' },
  ],
  it: [
    { label: 'Navetta', value: '$65 + IVA a persona' },
    { label: 'Destinazioni', value: 'San José, Arenal, Tortuguero' },
    { label: 'Pick-up', value: '5:20-6:30 circa' },
    { label: 'Privato', value: 'A veicolo, porta a porta' },
    { label: 'Per San José', value: '$300 privato, fino a 4 persone' },
  ],
  pt: [
    { label: 'Shuttle', value: '$65 + IVA por pessoa' },
    { label: 'Destinos', value: 'San José, Arenal, Tortuguero' },
    { label: 'Busca', value: '5h20-6h30, aproximadamente' },
    { label: 'Privado', value: 'Por veículo, porta a porta' },
    { label: 'Para San José', value: '$300 privado, até 4 pessoas' },
  ],
  he: [
    { label: 'שאטל', value: '$65 + IVA לאדם' },
    { label: 'יעדים', value: 'San José, Arenal, Tortuguero' },
    { label: 'איסוף', value: 'בערך 5:20-6:30 בבוקר' },
    { label: 'פרטי', value: 'לרכב, מדלת לדלת' },
    { label: 'ל-San José', value: '$300 פרטי, עד 4 אנשים' },
  ],
  hi: [
    { label: 'शटल', value: '$65 + IVA प्रति व्यक्ति' },
    { label: 'मंज़िलें', value: 'San José, Arenal, Tortuguero' },
    { label: 'पिक-अप', value: 'लगभग सुबह 5:20-6:30' },
    { label: 'प्राइवेट', value: 'प्रति गाड़ी, घर से घर तक' },
    { label: 'San José तक', value: '$300 प्राइवेट, 4 लोगों तक' },
  ],
  nl: [
    { label: 'Shuttle', value: '$65 + IVA per persoon' },
    { label: 'Bestemmingen', value: 'San José, Arenal, Tortuguero' },
    { label: 'Ophalen', value: 'Ongeveer 5.20-6.30 uur' },
    { label: 'Privé', value: 'Per voertuig, van deur tot deur' },
    { label: 'Naar San José', value: '$300 privé, maximaal 4 personen' },
  ],
};

/** Keyed by the index of the section the photo sits above. */
export const photos: Record<number, BlogPhoto> = {
  1: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Arenal_Volcano_seen_from_La_Fortuna%2C_Costa_Rica.jpg/960px-Arenal_Volcano_seen_from_La_Fortuna%2C_Costa_Rica.jpg',
    width: 960,
    height: 638,
    credit: 'Central Intelligence Agency, Public domain, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Arenal_Volcano_seen_from_La_Fortuna,_Costa_Rica.jpg',
    alt: {
      en: 'The Arenal volcano behind the church and park in the centre of La Fortuna',
      es: 'El volcán Arenal detrás de la iglesia y el parque en el centro de La Fortuna',
      de: 'Der Vulkan Arenal hinter der Kirche und dem Park im Zentrum von La Fortuna',
      fr: 'Le volcan Arenal derrière l’église et le parc du centre de La Fortuna',
      it: 'Il vulcano Arenal dietro la chiesa e il parco nel centro di La Fortuna',
      pt: 'O vulcão Arenal atrás da igreja e da praça no centro de La Fortuna',
      he: 'הר הגעש Arenal מאחורי הכנסייה והפארק במרכז La Fortuna',
      hi: 'La Fortuna के केंद्र में चर्च और पार्क के पीछे Arenal ज्वालामुखी',
      nl: 'De vulkaan Arenal achter de kerk en het park in het centrum van La Fortuna',
    },
  },
};
