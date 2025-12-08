import type { JSX } from 'react';
import styles from './Offer.module.scss';
import { formatDate } from '../../utils/formatDate';
import { formatPrice } from '../../utils/formatPrice';

interface Props { startDate: string; endDate: string; amount: number; currency: string; className?: string }

export function OfferDatesPrice({ startDate, endDate, amount, currency, className = '' }: Props): JSX.Element {
	return (
		<div className={`${styles.datesPrice} ${className}`}>
			<div className={styles.dates}>{formatDate(startDate)} - {formatDate(endDate)}</div>
			<div className={styles.price}>{formatPrice(amount, currency)}</div>
		</div>
	);
}
