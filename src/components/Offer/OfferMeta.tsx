import type { JSX } from 'react';
import styles from './Offer.module.scss';

interface Props { title: string; country?: string; city?: string; className?: string }

export function OfferMeta({ title, country, city, className = '' }: Props): JSX.Element {
	return (
		<div className={`${styles.meta} ${className}`}>
			<div className={styles.title}>{title}</div>
			<div className={styles.location}>{country}{country && city ? ', ' : ''}{city}</div>
		</div>
	);
}
