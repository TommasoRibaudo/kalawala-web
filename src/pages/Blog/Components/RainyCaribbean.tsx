import React, { FC } from "react";
import type { Locale } from "../../../i18n/locales";
import { rainyCaribbeanContent } from "../../../i18n/content/blog";

interface IRainyCaribbean {
    locale: Locale;
    /** The weather hub links forecast apps in its own section, so it hides this paragraph. */
    showForecastApp?: boolean;
}

/** "Rain is part of the Caribbean" section shared by the weather hub and the monthly pages. */
const RainyCaribbean: FC<IRainyCaribbean> = ({ locale, showForecastApp = true }) => {
    const content = rainyCaribbeanContent(locale);
    return (
        <>
            <h2>{content.heading}</h2>
            {content.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            <h3>{content.forecastHeading}</h3>
            {showForecastApp && <p>{content.appParagraph}</p>}
            <p>{content.patternParagraph}</p>
            <br />
        </>
    );
};

export default RainyCaribbean;
