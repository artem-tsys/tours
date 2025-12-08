import type { JSX } from 'react';
import styles from './Offer.module.scss';

interface Props { services?: Record<string, string> }

function labelFor(key: string) {
	switch (key) {
		case 'wifi': return 'Wi‑Fi';
		case 'aquapark': return 'Водяний парк';
		case 'tennis_court': return 'Тенісний корт';
		case 'laundry': return 'Пральня';
		case 'parking': return 'Паркінг';
		default: return key;
	}
}

export function OfferServices({ services }: Props): JSX.Element | null {
	if (!services) return null;
	const items = Object.entries(services).filter(([, v]) => v && v !== 'none');
	if (!items.length) return null;
	return (
		<ul className={styles.services}>
			{items.map(([k]) => <li key={k} className={styles.serviceItem}>{labelFor(k)}</li>)}
		</ul>
	);
}
