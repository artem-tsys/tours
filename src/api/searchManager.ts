import { http } from './http';
import { getSearchPrices } from './getSearchPrices.api';
import type { PriceOffer } from '../types/price';

class SearchManager {
	private activeToken: string | null = null;
	private generation = 0;
	private inProgress = false;

	hasActiveSearch() {
		return Boolean(this.activeToken) && this.inProgress;
	}

	async cancelActiveSearch() {
		if (!this.activeToken) return;
		// mark as cancelled immediately so late responses are ignored
		this.generation++;
		const token = this.activeToken;
		this.activeToken = null;
		this.inProgress = false;
		try {
			await http.stopSearchPrices(token);
		} catch {
			// ignore
		}
	}

	async startSearch(countryId: string): Promise<PriceOffer[]> {
		const resp = await http.startSearchPrices(countryId);
		const { token } = await resp.json();

		const myGen = ++this.generation;
		this.activeToken = token;
		this.inProgress = true;

		try {
			const result = await getSearchPrices(token);

			if (this.generation !== myGen || this.activeToken !== token) {
				throw new Error('Search cancelled or superseded');
			}

			return result;
		} finally {
			if (this.generation === myGen) {
				this.inProgress = false;
				this.activeToken = null;
			}
		}
	}
}

const manager = new SearchManager();

export const hasActiveSearch = manager.hasActiveSearch.bind(manager);
export const cancelActiveSearch = manager.cancelActiveSearch.bind(manager);
export const startSearch = manager.startSearch.bind(manager);
