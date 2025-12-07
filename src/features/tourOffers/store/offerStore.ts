import { create } from 'zustand';
import type { PriceOffer } from "../../../types/price.ts";
import { fetchTours } from "../../searchTour/helpers/fetchTours.ts";

export type OffersState = {
	data: PriceOffer[];
	isLoading: boolean;
	isLoaded: boolean;
	errorMessage: string | null;
	previousId: string | null;
	
	fetchOffers: (id: string) => Promise<void>;
};

const useOfferStore = create<OffersState>((set, get) => ({
	data: [],
	errorMessage: null,
	isLoading: false,
	isLoaded: false,
	
	previousId: null,
	
	fetchOffers: async (id) => {
		if(get().previousId === id) return;
		set({ isLoading: true, errorMessage: null, previousId: id })
		
		fetchTours(id)
			.then(res => set({ data: res, isLoading: false, isLoaded: true }))
			.catch(err => set({ errorMessage: err.message, isLoading: false, isLoaded: true }))
	}
}));

export default useOfferStore;
