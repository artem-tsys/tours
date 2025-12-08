import type { JSX } from 'react';
import { Link } from 'react-router-dom';
import styles from './Offer.module.scss';

interface Props { linkTo?: string; onMouseEnter?: () => void; className?: string; children?: React.ReactNode }

export function OfferActions({ linkTo, onMouseEnter, className = '', children }: Props): JSX.Element {
	if (linkTo) return <div className={`${styles.actions} ${className}`}><Link to={linkTo} onMouseEnter={onMouseEnter} className={styles.link}>{children}</Link></div>;
	return <div className={`${styles.actions} ${className}`}>{children}</div>;
}
