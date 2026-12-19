import React from "react";
import TourGuidePage from "../Components/TourGuidePage";
import { photos, summary } from "../../../i18n/content/blogExtras/PacuareRafting";
import { pacuareRaftingContent } from "../../../i18n/content/blog";

/**
 * One-day Pacuare rafting from the South Caribbean.
 */
const PacuareRafting = () => (
    <TourGuidePage
        routeKey="blogPacuareRafting"
        slug="pacuare-river-rafting-from-puerto-viejo"
        content={pacuareRaftingContent}
        offers={['pacuare']}
        guides={['blogRaftingCompare', 'blogCaribbeanTours', 'blogTourTransfers']}
        summary={summary}
        photos={photos}
        hero={{
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Rio_Pacuare_Costa_Rica_002.JPG/960px-Rio_Pacuare_Costa_Rica_002.JPG",
            width: 960,
            height: 718,
            credit: "Grez, CC BY-SA 3.0, via Wikimedia Commons",
            creditHref: "https://commons.wikimedia.org/wiki/File:Rio_Pacuare_Costa_Rica_002.JPG",
        }}
    />
);

export default PacuareRafting;
