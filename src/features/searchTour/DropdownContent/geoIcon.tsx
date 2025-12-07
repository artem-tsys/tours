import type { ReactElement } from "react";
import type { Geo, Country } from "../../../types/geo";
import styles from './DropdownGeoContent.module.scss';

export function CountryIcon(item: Country): ReactElement {
    return <span className={styles.icon} title={item.name}>
		<img src={item.flag} alt={item.name} />
	</span>;
}

export function CityIcon(item: Geo): ReactElement {
    return <span className={styles.icon} title={item.name}>🏙️</span>;
}

export function HotelIcon(item: Geo): ReactElement {
    return <span className={styles.icon} title={item.name}>🏨</span>;
}

