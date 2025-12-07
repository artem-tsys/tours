import type { Geo } from "../types/geo.ts";
import { http } from "./http.ts";
import { fromApiPayload } from "../utils/adapters/countries.adapter.ts";

export async function getCountries(): Promise<Geo[]> {
	try {
		const raw = await http.getCountries(); // todo: need to change http.get('/countries')
		const data = await raw.json();
		
		return fromApiPayload(Object.values(data));
	} catch (e) {
		console.error('getCountries error', e);
		return [];
	}
}
