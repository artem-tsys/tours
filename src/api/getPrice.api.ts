import type { PriceOffer } from '../types/price';
import { http } from './http';

export async function getPrice(priceId: string): Promise<PriceOffer> {
	if (!priceId) throw new Error('priceId is required');
	const raw = await http.getPrice(priceId);
	const data = await raw.json();
	return data as PriceOffer;
}
