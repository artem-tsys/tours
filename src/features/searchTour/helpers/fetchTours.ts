import type { PriceOffer } from "../../../types/price.ts";
import { startSearch } from '../../../api/searchManager';

type fetchTours = (countryId: string) => Promise<PriceOffer[]>

export const fetchTours: fetchTours = async (countryId) => {
	return await startSearch(countryId);
};
