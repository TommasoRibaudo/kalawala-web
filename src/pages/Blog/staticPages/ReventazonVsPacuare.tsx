import React from "react";
import TourGuidePage from "../Components/TourGuidePage";
import { raftingCompareContent } from "../../../i18n/content/blog";

/**
 * Pacuare or Reventazón: both rivers side by side, one row each.
 */
const ReventazonVsPacuare = () => (
    <TourGuidePage
        routeKey="blogRaftingCompare"
        slug="reventazon-vs-pacuare-rafting"
        content={raftingCompareContent}
        offers={['pacuare', 'reventazon']}
        guides={['blogPacuareRafting', 'blogCaribbeanTours', 'blogTourTransfers']}
        hero={{
            src: "https://upload.wikimedia.org/wikipedia/commons/a/ab/R%C3%ADo_Reventaz%C3%B3n._Costa_Rica.JPG",
            width: 667,
            height: 500,
            credit: "Rodtico21, CC BY-SA 3.0, via Wikimedia Commons",
            creditHref: "https://commons.wikimedia.org/wiki/File:R%C3%ADo_Reventaz%C3%B3n._Costa_Rica.JPG",
        }}
    />
);

export default ReventazonVsPacuare;
