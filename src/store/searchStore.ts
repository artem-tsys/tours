import { create } from 'zustand';
import type { Geo } from '../types/geo.ts';
import { getCountries } from '../api/countries.api.ts';
import { searchGeo as apiSearchGeo } from '../api/serchGeo.api.ts';
import { queryClient } from '../queryClient';

export type SearchState = {
	search: string;
	geo: Geo[];
	selected: Geo | null;
	
	setGeo: (value: Geo[]) => void;
	setSearch: (value: string) => Promise<void>;
	setSelect: (item: Geo) => void;
};

const useSearchStore = create<SearchState>((set) => ({
	search: '',
	geo: [],
	selected: null,
	priceOffer: [],

	setGeo: (value) => {
		set({
			geo: value
		})
	},

	setSearch: async (value: string) => {
		set({ search: value });
		if (!value) {
			try {
				const list = await queryClient.fetchQuery<Geo[]>({
					queryKey: ['countries'],
					queryFn: () => getCountries(),
				});
				set({ geo: list });
			} catch (e) {
				console.error('setSearch load countries error', e);
			}
			return;
		}

		try {
			const res = await queryClient.fetchQuery<Geo[]>({
				queryKey: ['search-geo', value],
				queryFn: () => apiSearchGeo(value),
			});
			set({ geo: res });
		} catch (e) {
			console.error('setSearch searchGeo error', e);
		}
	},

	setSelect: (item: Geo) => {
		set({ selected: item, search: item.name, geo: [] });
	},
}));

export default useSearchStore;
