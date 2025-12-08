import type { Hotel } from "../../types/geo.ts";
import type { PriceOffer } from "../../types/price.ts";

export type Offer = Pick<PriceOffer, 'id' | 'amount' | 'currency' | 'startDate' | 'endDate' | 'hotelID'> & { cityName: string, countryName: string, hotelName: string, hotelImg: string };

export const OfferAdapter = (tour: PriceOffer, hotel: Hotel): Offer => {
	return {
		id: tour.id,
		hotelID: tour.hotelID,
		amount: tour.amount,
		currency: tour.currency,
		startDate: tour.startDate,
		endDate: tour.endDate,
		cityName: hotel.cityName,
		countryName: hotel.countryName,
		hotelName: hotel.name,
		hotelImg: hotel.img
	}
}
