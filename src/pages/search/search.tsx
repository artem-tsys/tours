import type { JSX } from "react";
import { Loading } from "../../components/Loading/Loading.tsx";
import { SearchTour } from "../../features/searchTour/searchTour.tsx";
import useOfferStore from "../../features/tourOffers/store/offerStore.ts";
import { TourOffers } from "../../features/tourOffers/tourOffers.tsx";
import styles from './search.module.scss';

function SearchPage(): JSX.Element {
	const fetchOffers = useOfferStore((s) => s.fetchOffers);
	const isLoading = useOfferStore(s => s.isLoading);

	return <div className={styles.container}>
		<div className={styles.toolbar}>
			<SearchTour onSubmit={fetchOffers}/>
			{
				isLoading && <div className={styles.loading}><Loading /></div>
			}
		</div>
		
		<TourOffers />
	</div>
}

export default SearchPage;
