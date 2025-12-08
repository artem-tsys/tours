import { create } from 'zustand';
import { getHotels } from "../api/hotels.api.ts";
import type { Hotel } from "../types/geo.ts";
import type { PriceOffer } from "../types/price.ts";
import { fetchTours } from "../features/searchTour/helpers/fetchTours.ts";
import { queryClient } from '../queryClient';
import { hasActiveSearch, cancelActiveSearch } from '../api/searchManager';

export type OffersState = {
	data: PriceOffer[];
	isLoading: boolean;
	isLoaded: boolean;
	errorMessage: string | null;
	previousId: string | null;
	
	hotels: Record<string, Hotel>;
	
	fetchOffers: (id: string) => Promise<void>;
	fetchHotels: (id: string) => Promise<Record<string, Hotel>>;
	invalidateCountry: (id: string) => void;
	clearCache: () => void;
};

const useOfferStore = create<OffersState>((set, get) => ({
	data: [],
	errorMessage: null,
	isLoading: false,
	isLoaded: false,
	previousId: null,
	
	hotels: {},
	
	fetchOffers: async (id) => {
		if (get().previousId === id) return;
		set({ isLoading: true, errorMessage: null, previousId: id });

		if (hasActiveSearch()) {
			try {
				await cancelActiveSearch();
			} catch {
				// ignore cancellation errors
			}
		}

		try {
			const hotels = await queryClient.fetchQuery<Record<string, Hotel>>({
				queryKey: ['hotels', id],
				queryFn: () => getHotels(id),
			});
			const tours = await queryClient.fetchQuery<PriceOffer[]>({
				queryKey: ['tours', id],
				queryFn: () => fetchTours(id),
			});

			set({ data: tours, hotels: hotels, isLoading: false, isLoaded: true });
		} catch (err) {
			const message = err instanceof Error ? err.message : String(err);
			set({ errorMessage: message, isLoading: false, isLoaded: true });
		}
	},
	
	fetchHotels: async (id) => {
		const hotels = await queryClient.fetchQuery<Record<string, Hotel>>({
			queryKey: ['hotels', id],
			queryFn: () => getHotels(id),
		});
		set({ hotels });
		return hotels;
	},

	invalidateCountry: (id) => {
		queryClient.invalidateQueries({ queryKey: ['hotels', id] });
		if (get().previousId === id) set({ hotels: {} });
	},

	clearCache: () => {
		queryClient.clear();
		set({ hotels: {} });
	},
}));

export default useOfferStore;
