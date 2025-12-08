import type { JSX } from 'react';
import { useState, useCallback } from 'react';
import styles from './Offer.module.scss';
import { OfferFallback, FALLBACK_SRC } from './OfferFallback';

interface Props { img?: string; alt?: string; height?: number; className?: string }

export function OfferMedia({ img, alt = '', height, className = '' }: Props): JSX.Element {
	const [src, setSrc] = useState<string | undefined>(img);
	const handleError = useCallback(() => setSrc(FALLBACK_SRC), []);

	return (
		<div className={`${styles.media} ${className}`} style={height ? { height: `${height}px` } : undefined}>
			{src ? (
				<img src={src} alt={alt} loading="lazy" decoding="async" onError={handleError} />
			) : (
				<OfferFallback alt={alt || 'no image'} />
			)}
		</div>
	);
}
