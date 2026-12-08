import React, { useEffect, useState } from "react";
import type { Locale } from "../../../i18n/locales";

/**
 * Seven-day forecast for Puerto Viejo de Talamanca, shown at the top of the
 * weather hub. Most searches that land on that page ("clima puerto viejo
 * limon", "wetter puerto viejo") want the forecast, not the climate table.
 *
 * Data comes from Open-Meteo (free, no API key, no cookies), fetched in the
 * visitor's browser. The prerendered HTML only has the placeholder; if either
 * request fails the box falls back to a link to Windy.
 */

export interface LiveForecastStrings {
    heading: string;
    rain: string;
    waves: string;
    loading: string;
    source: string;
    unavailable: string;
}

interface Day {
    date: string;
    code: number;
    max: number;
    min: number;
    rainChance: number | null;
    waveMax: number | null;
}

const LAT = 9.656;
const LON = -82.754;
const TZ = "America/Costa_Rica";
const FORECAST_URL = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=${encodeURIComponent(TZ)}&forecast_days=7`;
const MARINE_URL = `https://marine-api.open-meteo.com/v1/marine?latitude=${LAT}&longitude=${LON}&daily=wave_height_max&timezone=${encodeURIComponent(TZ)}&forecast_days=7`;
const WINDY_URL = "https://www.windy.com/9.656/-82.754";

/** WMO weather code → icon. https://open-meteo.com/en/docs (WMO codes table) */
function icon(code: number): string {
    if (code === 0) return "☀️";
    if (code <= 2) return "🌤️";
    if (code === 3) return "☁️";
    if (code === 45 || code === 48) return "🌫️";
    if (code >= 95) return "⛈️";
    if (code >= 51) return "🌧️";
    return "🌥️";
}

const LiveForecast = ({ locale, strings }: { locale: Locale; strings: LiveForecastStrings }) => {
    const [days, setDays] = useState<Day[] | null>(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        let cancelled = false;
        const load = async () => {
            try {
                const [forecastRes, marineRes] = await Promise.all([
                    fetch(FORECAST_URL),
                    fetch(MARINE_URL).catch(() => null),
                ]);
                if (!forecastRes.ok) throw new Error(`forecast ${forecastRes.status}`);
                const f = await forecastRes.json();
                const marine = marineRes && marineRes.ok ? await marineRes.json() : null;
                const waves: (number | null)[] = marine?.daily?.wave_height_max ?? [];
                const d = f.daily;
                const parsed: Day[] = d.time.map((date: string, i: number) => ({
                    date,
                    code: d.weather_code[i],
                    max: Math.round(d.temperature_2m_max[i]),
                    min: Math.round(d.temperature_2m_min[i]),
                    rainChance: d.precipitation_probability_max?.[i] ?? null,
                    waveMax: waves[i] ?? null,
                }));
                if (!cancelled) setDays(parsed);
            } catch {
                if (!cancelled) setFailed(true);
            }
        };
        load();
        return () => { cancelled = true; };
    }, []);

    const weekday = new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" });
    const dayMonth = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", timeZone: "UTC" });
    const toDate = (iso: string) => new Date(`${iso}T12:00:00Z`);

    return (
        <section
            aria-labelledby="live-forecast-heading"
            data-testid="live-forecast"
            style={{ border: "1px solid #dbe7ec", background: "#f4f9fb", borderRadius: 8, padding: "14px 16px", margin: "1rem 0 1.5rem" }}
        >
            <h2 id="live-forecast-heading" style={{ fontSize: "1.15rem", margin: "0 0 10px" }}>{strings.heading}</h2>
            {failed ? (
                <p style={{ margin: 0 }}>
                    {strings.unavailable}{" "}
                    <a href={WINDY_URL} target="_blank" rel="noopener noreferrer">Windy</a>
                </p>
            ) : !days ? (
                <p style={{ margin: 0, minHeight: 96 }}>{strings.loading}</p>
            ) : (
                <>
                    <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(7, minmax(80px, 1fr))", gap: 8, overflowX: "auto" }}>
                        {days.map((day) => (
                            <li key={day.date} style={{ background: "#fff", borderRadius: 6, padding: "8px 6px", textAlign: "center", fontSize: 14 }}>
                                <div style={{ fontWeight: 600, textTransform: "capitalize" }}>{weekday.format(toDate(day.date))}</div>
                                <div style={{ fontSize: 12, color: "#666" }}>{dayMonth.format(toDate(day.date))}</div>
                                <div style={{ fontSize: 24, lineHeight: "32px" }} aria-hidden="true">{icon(day.code)}</div>
                                <div><strong>{day.max}°</strong> / {day.min}°</div>
                                {day.rainChance !== null && <div style={{ fontSize: 12 }}>{strings.rain} {day.rainChance}%</div>}
                                {day.waveMax !== null && <div style={{ fontSize: 12 }}>{strings.waves} {day.waveMax.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} m</div>}
                            </li>
                        ))}
                    </ol>
                    <p style={{ fontSize: 12, color: "#666", margin: "8px 0 0" }}>
                        <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">{strings.source}</a>
                    </p>
                </>
            )}
        </section>
    );
};

export default LiveForecast;
