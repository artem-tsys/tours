import type { JSX } from "react";
import { OfferAdapter } from "../../utils/adapters/offer.adapter.ts";
import useOfferStore from "../../store/offerStore.ts";
import { TourCard } from "./tourCard.tsx";
import { Loading } from "../../components/Loading/Loading.tsx";
import styles from './tourOffers.module.scss';

export function TourOffers(): JSX.Element {
	const isLoaded = useOfferStore(s => s.isLoaded);
	const errorMessage = useOfferStore(s => s.errorMessage);
	const offers = useOfferStore(s => s.data);
	const hotels = useOfferStore(s => s.hotels);
	const isLoading = useOfferStore(s => s.isLoading);

	if (isLoading) return <div className={styles.container}><div className={styles.loading}><Loading /></div></div>;
	if (errorMessage) return <div className={styles.error}>{errorMessage}</div>;
	if (isLoaded && !offers.length) return <div className={styles.container}>За вашим запитом турів не знайдено</div>;
	
	return <div className={styles.container}>
		{offers.map((offer) => <TourCard
			key={offer.id}
			{...OfferAdapter(offer, hotels[offer.hotelID])}
			/>
		)}
	</div>
}
