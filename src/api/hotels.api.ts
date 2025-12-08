import type { Hotel } from "../types/hotel.ts";
import { http } from "./http.ts";

export async function getHotels(countryId: string): Promise<Record<string, Hotel>> {
	try {
		const raw = await http.getHotels(countryId);
		const data = await raw.json();
		
		return data;
	} catch (e) {
		console.error('getCountries error', e);
		return {};
	}
}
