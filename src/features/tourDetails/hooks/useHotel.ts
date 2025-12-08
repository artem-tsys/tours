import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { getHotel } from '../../../api/getHotel.api';
import type { Hotel } from '../../../types/hotel.ts';

export type UseHotelResult = {
	hotelQuery: UseQueryResult<Hotel, Error>;
	hotel?: Hotel;
	isLoading: boolean;
	isError: boolean;
	error?: Error | null;
};

export function useHotel(hotelId?: string | null): UseHotelResult {
	const hotelQuery = useQuery<Hotel, Error>({
		queryKey: ['hotel', hotelId],
		queryFn: () => {
			if (!hotelId) return Promise.reject(new Error('hotelId is required'));
			return getHotel(Number(hotelId));
		},
		enabled: Boolean(hotelId),
	});

	return {
		hotelQuery,
		hotel: hotelQuery.data,
		isLoading: hotelQuery.isLoading,
		isError: hotelQuery.isError,
		error: hotelQuery.error ?? null,
	};
}
