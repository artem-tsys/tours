import type { City, Country, Geo, Hotel } from "../../../types/geo.ts";

export function isCountry(item: Geo): item is Country & { type: 'country' } {
	return item.type === 'country';
}
export function isCity(item: Geo): item is City & { type: 'city' } {
	return item.type === 'city';
}
export function isHotel(item: Geo): item is Hotel & { type: 'hotel' } {
	return item.type === 'hotel';
}


export function getCountyId(item: Geo) {
	if(isCountry(item)) {
		return item.id;
	}
	
	if (isHotel(item)) {
		return item.countryId
	}
	
	if (isCity(item)) {
		return item.countryId; // todo: не впевнен що це спрацує потртібен countryId а з city його не дістати
	}
}
