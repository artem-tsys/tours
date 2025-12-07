import type { JSX } from "react";
import useOfferStore from "./store/offerStore.ts";
import styles from './tourOffers.module.scss';

export function TourOffers(): JSX.Element {
	const isLoaded = useOfferStore(s => s.isLoaded);
	const errorMessage = useOfferStore(s => s.errorMessage);
	const offers = useOfferStore(s => s.data);

	if (errorMessage) return <div className={styles.error}>{errorMessage}</div>;
	if (isLoaded && !offers.length) return <div className={styles.container}>За вашим запитом турів не знайдено</div>;
	
	return <div className={styles.container}>
		{offers.map((offer) => <div key={offer.id}>
			{offer.startDate}
			</div>
		)}
	</div>
}
