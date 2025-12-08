import type { JSX } from 'react';

export const FALLBACK_SRC = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='450'><rect width='100%' height='100%' fill='%23f0f2f5'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23999' font-family='Arial, Helvetica, sans-serif' font-size='20'>No image</text></svg>`;

export function OfferFallback({ alt = 'no image' }: { alt?: string }): JSX.Element {
	return <img src={FALLBACK_SRC} alt={alt} />;
}
