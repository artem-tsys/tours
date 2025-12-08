import type { JSX } from "react";
import cn from 'clsx';
import type { Offer } from "../../utils/adapters/offer.adapter.ts";
import styles from './tourOffers.module.scss';
import { formatDate } from '../../utils/formatDate';
import { formatPrice } from '../../utils/formatPrice';

export function TourCard(props: Offer): JSX.Element {
	return <div className={styles.card}>
		<div className={styles.imageWrap}>
			<img src={props.hotelImg} alt={props.hotelName} />
		</div>
		<div className={styles.content}>
			<div className={styles.title}>{props.hotelName}</div>
			<div className={styles.meta}>{props.countryName}, {props.cityName}</div>
			<div className={styles.dates}>{formatDate(props.startDate)} - {formatDate(props.endDate)}</div>
			<div className={styles.price}>{formatPrice(props.amount, props.currency)}</div>
			<a className={cn(styles.link, styles.link_offset)} href="#">Відкрити ціну</a>
		</div>
	</div>
}
