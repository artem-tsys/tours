import type { JSX } from "react";
import { SearchTour } from "../../features/searchTour/searchTour.tsx";
import useOfferStore from "../../store/offerStore.ts";
import { TourOffers } from "../../features/tourOffers/tourOffers.tsx";
import styles from './search.module.scss';

function SearchPage(): JSX.Element {
	const fetchOffers = useOfferStore((s) => s.fetchOffers);

	return <div className={styles.container}>
		<div className={styles.toolbar}>
			<SearchTour onSubmit={fetchOffers}/>
		</div>
		<TourOffers />
	</div>
}

export default SearchPage;
