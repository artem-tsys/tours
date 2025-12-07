export type Country = { id: string; name: string; flag: string };
export type City = { id: number; name: string, countryId: string };
export type Hotel = {
	id: number;
	name: string;
	img: string;
	cityId: number;
	cityName: string;
	countryId: string;
	countryName: string;
};

export type GeoType = 'country' | 'city' | 'hotel';

export type Geo = {
	type: GeoType
} & (Country | City | Hotel);
