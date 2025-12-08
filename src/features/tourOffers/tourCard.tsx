import type { JSX } from "react";
import type { Offer } from "../../utils/adapters/offer.adapter.ts";
import styles from './tourOffers.module.scss';
import { queryClient } from '../../queryClient';
import { getPrice } from '../../api/getPrice.api';
import { getHotel } from '../../api/getHotel.api';
import { OfferMedia } from '../../components/Offer/OfferMedia';
import { OfferMeta } from '../../components/Offer/OfferMeta';
import { OfferDatesPrice } from '../../components/Offer/OfferDatesPrice';
import { OfferActions } from '../../components/Offer/OfferActions';

export function TourCard(props: Offer): JSX.Element {
	const handlePrefetch = () => {
		if (props.id) queryClient.prefetchQuery({ queryKey: ['price', props.id], queryFn: () => getPrice(props.id) });
		if (props.hotelID) queryClient.prefetchQuery({ queryKey: ['hotel', props.hotelID], queryFn: () => getHotel(Number(props.hotelID)) });
	};

	return <div className={styles.card}>
		<OfferMedia img={props.hotelImg} alt={props.hotelName} />
		<div className={styles.content}>
			<OfferMeta title={props.hotelName} country={props.countryName} city={props.cityName} />
			<OfferDatesPrice startDate={props.startDate} endDate={props.endDate} amount={props.amount} currency={props.currency} />
			<OfferActions linkTo={`/tour?priceId=${props.id}&hotelId=${props.hotelID}`} onMouseEnter={handlePrefetch}>Відкрити ціну</OfferActions>
		</div>
	</div>
}
