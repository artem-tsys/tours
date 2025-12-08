import * as mockApi from './api.js';

export const http = {
	getCountries: mockApi.getCountries,
	searchGeo: mockApi.searchGeo,
	getHotels: mockApi.getHotels,
	startSearchPrices: mockApi.startSearchPrices,
	getSearchPrices: mockApi.getSearchPrices,
	stopSearchPrices: mockApi.stopSearchPrices,
	getHotel: mockApi.getHotel,
	getPrice: mockApi.getPrice,
}

