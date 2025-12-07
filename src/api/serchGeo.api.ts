import type { Geo } from "../types/geo.ts";
import { http } from "./http.ts";

export async function searchGeo(query: string): Promise<Geo[]> {
	const raw = await http.searchGeo(query); // todo: need to change http.get('/countries')
	const data = await raw.json();

	return Object.values(data);
}
