import type { JSX } from "react";
import { useSearchParams } from 'react-router-dom';
import { Loading } from '../../components/Loading/Loading';
import styles from './tourDetail.module.scss';
import { usePrice } from './hooks/usePrice';
import { useHotel } from './hooks/useHotel';
import { OfferMedia } from '../../components/Offer/OfferMedia';
import { OfferMeta } from '../../components/Offer/OfferMeta';
import { OfferDatesPrice } from '../../components/Offer/OfferDatesPrice';
import { OfferServices } from '../../components/Offer/OfferServices';

export function TourDetails(): JSX.Element {
	const [search] = useSearchParams();
	const priceId = search.get('priceId');
	const hotelId = search.get('hotelId');

	const { priceQuery, price, isLoading: priceLoading } = usePrice(priceId);
	const { hotelQuery, hotel, isLoading: hotelLoading } = useHotel(hotelId);
	const isLoading = priceLoading || hotelLoading;

	if (isLoading) return <div className={styles.container}><Loading /></div>;
	if (priceQuery.isError) return <div className={styles.container}>Error loading price</div>;
	if (hotelQuery.isError) return <div className={styles.container}>Error loading hotel</div>;

	return (
		<div className={styles.card}>
			<div className={styles.header}>
				<OfferMeta title={hotel!.name} country={hotel!.countryName} city={hotel!.cityName} />
			</div>
			<OfferMedia img={hotel!.img} alt={hotel!.name} />
			<div className={styles.body}>
				<section>
					<h3>Опис</h3>
					<p className={styles.description}>{hotel!.description}</p>
				</section>

				<section>
					<h3>Сервіси</h3>
					<OfferServices services={hotel!.services} />
				</section>

				<section className={styles.priceBlock}>
					<OfferDatesPrice startDate={price!.startDate} endDate={price!.endDate} amount={price!.amount} currency={price!.currency} />
				</section>
			</div>
		</div>
	);
}
