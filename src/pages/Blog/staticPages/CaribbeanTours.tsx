import React from "react";
import TourGuidePage from "../Components/TourGuidePage";
import { photos, summary } from "../../../i18n/content/blogExtras/CaribbeanTours";
import { caribbeanToursContent } from "../../../i18n/content/blog";

/**
 * Exploradores half days, the 3-in-1 and the full days on the South Caribbean coast.
 */
const CaribbeanTours = () => (
    <TourGuidePage
        routeKey="blogCaribbeanTours"
        slug="puerto-viejo-tours-kayak-snorkel-cahuita"
        content={caribbeanToursContent}
        offers={['caribbean_half_day', 'caribbean_3in1', 'caribbean_full_day']}
        guides={['blogPacuareRafting', 'blogRaftingCompare', 'blogTourTransfers']}
        summary={summary}
        photos={photos}
        hero={{
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Playa_de_Punta_Uva%2C_Costa_Rica.jpg/960px-Playa_de_Punta_Uva%2C_Costa_Rica.jpg",
            width: 960,
            height: 720,
            credit: "Jaimedelamata, CC BY-SA 3.0, via Wikimedia Commons",
            creditHref: "https://commons.wikimedia.org/wiki/File:Playa_de_Punta_Uva,_Costa_Rica.jpg",
        }}
    />
);

export default CaribbeanTours;
