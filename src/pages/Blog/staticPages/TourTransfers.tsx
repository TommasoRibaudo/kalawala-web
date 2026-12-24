import React from "react";
import TourGuidePage from "../Components/TourGuidePage";
import { photos, summary } from "../../../i18n/content/blogExtras/TourTransfers";
import { tourTransfersContent } from "../../../i18n/content/blog";

/**
 * Shared shuttle or private transfer out of Puerto Viejo. It sends private
 * prices to San José and Limón Airport to blogPrivateTransfers instead of
 * repeating them, so the two pages do not compete for the same searches.
 */
const TourTransfers = () => (
    <TourGuidePage
        routeKey="blogTourTransfers"
        slug="transfers-from-puerto-viejo-arenal-tortuguero"
        content={tourTransfersContent}
        offers={['shuttle', 'private_transfer']}
        guides={['blogPrivateTransfers', 'blogPvToSanJoseBus', 'blogPacuareRafting']}
        summary={summary}
        photos={photos}
        hero={{
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/A_Tortuguero_canal_-_Flickr_-_S._Rae.jpg/960px-A_Tortuguero_canal_-_Flickr_-_S._Rae.jpg",
            width: 960,
            height: 720,
            credit: "S. Rae, CC BY 2.0, via Wikimedia Commons",
            creditHref: "https://commons.wikimedia.org/wiki/File:A_Tortuguero_canal_-_Flickr_-_S._Rae.jpg",
        }}
    />
);

export default TourTransfers;
