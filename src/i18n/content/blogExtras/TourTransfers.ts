import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Shared shuttle', value: '$65 + IVA per person, to San José, Arenal or Tortuguero' },
    { label: 'Shuttle pick-up', value: 'Early, between about 5:20 and 6:30 a.m.' },
    { label: 'Private transfer', value: 'Only your group, door to door, leaves when you want' },
    { label: 'Private transfer price', value: 'Per car, quoted for your route. To San José: $300 for up to 4 people' },
  ],
  es: [
    { label: 'Shuttle compartido', value: '$65 + IVA por persona, a San José, Arenal o Tortuguero' },
    { label: 'Recogida del shuttle', value: 'Temprano, entre las 5:20 y las 6:30 a. m. aprox.' },
    { label: 'Transfer privado', value: 'Solo tu grupo, puerta a puerta, sale cuando quieras' },
    { label: 'Precio del transfer privado', value: 'Por carro, según tu ruta. A San José: $300 para hasta 4 personas' },
  ],
  de: [
    { label: 'Sammelshuttle', value: '$65 + IVA pro Person, nach San José, Arenal oder Tortuguero' },
    { label: 'Abholung mit dem Shuttle', value: 'Früh, etwa zwischen 5:20 und 6:30 Uhr' },
    { label: 'Privattransfer', value: 'Nur deine Gruppe, von Tür zu Tür, Abfahrt wann du willst' },
    { label: 'Preis für den Privattransfer', value: 'Pro Fahrzeug, je nach Strecke. Nach San José: $300 für bis zu 4 Personen' },
  ],
  fr: [
    { label: 'Navette partagée', value: '$65 + IVA par personne, vers San José, Arenal ou Tortuguero' },
    { label: 'Prise en charge en navette', value: 'Tôt, entre 5 h 20 et 6 h 30 environ' },
    { label: 'Transfert privé', value: 'Votre groupe seulement, de porte à porte, au départ que vous choisissez' },
    { label: 'Prix du transfert privé', value: 'Par véhicule, sur devis pour votre trajet. Vers San José : $300 jusqu’à 4 personnes' },
  ],
  it: [
    { label: 'Navetta condivisa', value: '$65 + IVA a persona, per San José, Arenal o Tortuguero' },
    { label: 'Pick-up della navetta', value: 'Presto, tra le 5:20 e le 6:30 circa' },
    { label: 'Transfer privato', value: 'Solo il tuo gruppo, porta a porta, parte quando vuoi tu' },
    { label: 'Prezzo del transfer privato', value: 'A veicolo, con preventivo per il tuo percorso. Per San José: $300 fino a 4 persone' },
  ],
  pt: [
    { label: 'Shuttle compartilhado', value: '$65 + IVA por pessoa, para San José, Arenal ou Tortuguero' },
    { label: 'Busca do shuttle', value: 'Cedo, entre 5h20 e 6h30, aproximadamente' },
    { label: 'Transfer privado', value: 'Só o seu grupo, porta a porta, sai quando você quiser' },
    { label: 'Preço do transfer privado', value: 'Por veículo, orçado para a sua rota. Para San José: $300 para até 4 pessoas' },
  ],
  he: [
    { label: 'שאטל משותף', value: '$65 + IVA לאדם, ל-San José, Arenal או Tortuguero' },
    { label: 'איסוף לשאטל', value: 'מוקדם, בערך בין 5:20 ל-6:30 בבוקר' },
    { label: 'הסעה פרטית', value: 'רק הקבוצה שלכם, מדלת לדלת, יוצאים מתי שאתם רוצים' },
    { label: 'מחיר ההסעה הפרטית', value: 'לרכב, לפי הצעת מחיר למסלול שלכם. ל-San José: $300 לעד 4 אנשים' },
  ],
  hi: [
    { label: 'साझा शटल', value: '$65 + IVA प्रति व्यक्ति, San José, Arenal या Tortuguero के लिए' },
    { label: 'शटल का पिक-अप', value: 'जल्दी, लगभग सुबह 5:20 से 6:30 के बीच' },
    { label: 'प्राइवेट ट्रांसफर', value: 'सिर्फ़ आपका ग्रुप, घर से घर तक, जब आप चाहें तब निकलता है' },
    { label: 'प्राइवेट ट्रांसफर की क़ीमत', value: 'प्रति गाड़ी, आपके रूट के हिसाब से। San José तक: 4 लोगों तक के लिए $300' },
  ],
  nl: [
    { label: 'Gedeelde shuttle', value: '$65 + IVA per persoon, naar San José, Arenal of Tortuguero' },
    { label: 'Ophalen met de shuttle', value: 'Vroeg, tussen ongeveer 5.20 en 6.30 uur' },
    { label: 'Privétransfer', value: 'Alleen jouw groep, van deur tot deur, vertrekt wanneer jij wilt' },
    { label: 'Prijs van de privétransfer', value: 'Per voertuig, met een offerte voor jouw route. Naar San José: $300 voor maximaal 4 personen' },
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
