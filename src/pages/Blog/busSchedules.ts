/**
 * MEPE timetables shared between articles.
 *
 * The Limón ↔ Puerto Viejo route (which stops in Cahuita) is shown on both
 * the bus-hours page and the Cahuita/Limón transport guide. Keeping the
 * times here means a schedule change only has to be made once.
 *
 * Each row is [route label, Monday–Saturday departures, Sunday & holiday
 * departures].
 */
export type SplitScheduleRow = [string, string[], string[]];

/**
 * When the timetables in this file and on the bus-hours page were last
 * checked against MEPE. Shown under the bus page heading and used for the
 * year in its title, so bump it whenever the times are re-checked.
 */
export const SCHEDULES_CHECKED = { year: 2026, month: 12 };

/** Fills the `{{YEAR}}` placeholder the bus guides' titles carry. */
export function withScheduleYear(text: string): string {
    return text.replace('{{YEAR}}', String(SCHEDULES_CHECKED.year));
}

/** A departure that only runs on some days; the label is translated per page. */
export interface BusDeparture {
    time: string;
    days?: 'friSat' | 'satSun';
}

/**
 * The direct San José ↔ Puerto Viejo buses (they stop in Cahuita). Shown on
 * the bus-hours page and the Puerto Viejo → San José guide.
 */
export const SAN_JOSE_TO_PUERTO_VIEJO: BusDeparture[] = [
    { time: '6:00 AM' }, { time: '8:00 AM' }, { time: '10:00 AM' },
    { time: '12:00 PM', days: 'friSat' }, { time: '2:00 PM' }, { time: '4:00 PM' },
];

export const PUERTO_VIEJO_TO_SAN_JOSE: BusDeparture[] = [
    { time: '3:00 AM' }, { time: '5:30 AM' }, { time: '8:00 AM', days: 'satSun' },
    { time: '9:00 AM' }, { time: '12:00 PM' }, { time: '4:00 PM' },
];

/** "8:00 AM (Sat–Sun)" style labels, with the page's own day labels. */
export function departureLabels(departures: BusDeparture[], labels: { friSat: string; satSun: string }): string[] {
    return departures.map(({ time, days }) => (days ? `${time} ${labels[days]}` : time));
}

export const LIMON_PUERTO_VIEJO_SCHEDULE: SplitScheduleRow[] = [
    ['Limón → Puerto Viejo',
        ['5:30 AM', '6:30 AM', '7:30 AM', '8:30 AM', '9:30 AM', '10:30 AM', '11:30 AM', '12:30 PM', '1:30 PM', '2:30 PM', '3:30 PM', '4:30 PM', '6:30 PM', '7:00 PM', '8:00 PM'],
        ['6:30 AM', '8:30 AM', '9:30 AM', '10:30 AM', '11:30 AM', '12:30 PM', '2:30 PM', '4:30 PM', '6:30 PM', '7:00 PM', '8:00 PM']],
    ['Puerto Viejo → Limón',
        ['5:30 AM', '6:30 AM', '7:30 AM', '8:30 AM', '9:30 AM', '10:30 AM', '11:30 AM', '12:30 PM', '1:30 PM', '2:30 PM', '3:30 PM', '4:30 PM', '5:30 PM', '6:30 PM'],
        ['5:30 AM', '7:30 AM', '9:30 AM', '11:30 AM', '1:30 PM', '3:30 PM', '5:30 PM', '6:30 PM', '8:15 PM']],
];
