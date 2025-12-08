import { getCountries } from "../../../api/countries.api.ts";
import { searchGeo as apiSearchGeo } from "../../../api/serchGeo.api.ts";
import type { Geo } from "../../../types/geo.ts";
import { queryClient } from '../../../queryClient';

type GetGeoByType = (selected: Geo | null, search: string) => Promise<Geo[]>;

const getGeoByType: GetGeoByType = async (selected, search) => {
	if ((selected && selected.type === 'country') || !search) {
		return await queryClient.fetchQuery<Geo[]>({
			queryKey: ['countries'],
			queryFn: () => getCountries(),
		});
	}

	return await queryClient.fetchQuery<Geo[]>({
		queryKey: ['search-geo', search],
		queryFn: () => apiSearchGeo(search),
	});
}

export default getGeoByType;
