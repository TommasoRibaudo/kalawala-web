import React from 'react';
import HomeCard from './Components/HomeCard.component';
import './OurHomes.style.scss'
import { HouseDataType } from '../../utils/types';
import { useMessages, useLocale } from '../../i18n';
import { filterBookable, usePropertyCatalog } from '../../services/PropertyCatalog.service';

interface IOurHomes{
    style?: any;
    houseDataList:HouseDataType[];
}

const OurHomes: React.FC<IOurHomes> = ({ style, houseDataList: allHouses }) => {
    const m = useMessages();
    const locale = useLocale();
    // Homes deleted in Smoobu drop out of the grid; their pages stay up.
    const catalog = usePropertyCatalog();
    const houseDataList = filterBookable(allHouses, (house) => house.houseLangCode, catalog);
    // Homes data is passed as props
    return (
        <section id="house-list" className="bg-one about section" style={style}>
            <div className="container">
                <div className="row">
                    <div className="title text-center wow fadeIn" data-wow-duration="1500ms">
                        <h2>{m.sections.ourLead} <span className="color">{m.sections.homesHighlight}</span> </h2>
                        <div className="border"></div>
                    </div>
                    <div className={`homes-grid${houseDataList.length === 5 ? ' homes-grid--five' : ''}`}>
                        {houseDataList.map(({ name, guestNumber, parking, image, houseLangCode }) => (
                            <HomeCard
                                key={houseLangCode}
                                guestNumber={guestNumber}
                                hasFencedParking={parking}
                                name={name}
                                image={image}
                                houseLangCode={houseLangCode}
                                locale={locale}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default OurHomes;