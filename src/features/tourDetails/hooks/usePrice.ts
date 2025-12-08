import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { getPrice } from '../../../api/getPrice.api';
import type { PriceOffer } from '../../../types/price.ts';

export type UsePriceResult = {
	priceQuery: UseQueryResult<PriceOffer, Error>;
	price?: PriceOffer;
	isLoading: boolean;
	isError: boolean;
	error?: Error | null;
};

export function usePrice(priceId?: string | null): UsePriceResult {
	const priceQuery = useQuery<PriceOffer, Error>({
		queryKey: ['price', priceId],
		queryFn: () => {
			if (!priceId) return Promise.reject(new Error('priceId is required'));
			return getPrice(priceId);
		},
		enabled: Boolean(priceId),
	});

	return {
		priceQuery,
		price: priceQuery.data,
		isLoading: priceQuery.isLoading,
		isError: priceQuery.isError,
		error: priceQuery.error ?? null,
	};
}
