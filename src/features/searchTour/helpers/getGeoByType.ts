import { getCountries } from "../../../api/countries.api.ts";
import { searchGeo as apiSearchGeo } from "../../../api/serchGeo.api.ts";
import type { Geo } from "../../../types/geo.ts";

type GetGeoByType = (selected: Geo | null, search: string) => Promise<Geo[]>;

const getGeoByType: GetGeoByType = async (selected, search) => {
	return (selected && selected.type === 'country' || !search)
			? await getCountries()
			: await apiSearchGeo(search);
}

export default getGeoByType;
