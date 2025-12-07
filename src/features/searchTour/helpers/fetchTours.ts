import { getSearchPrices } from "../../../api/getSearchPrices.api.ts";
import { http } from "../../../api/http.ts";
import type { PriceOffer } from "../../../types/price.ts";
import { convertDataToTimeWait } from "../../../utils/convertDataToTimeWait.ts";
import { sleep } from "../../../utils/sleep.ts";

async function retry<R>(fn: () => Promise<R>, maxRetries: number = 3): Promise<R> {
	let retries = 0;
	let lastError: unknown;
	
	while (retries < maxRetries) {
		retries++;
		try {
			return await fn();
		} catch (err) {
			lastError = err;
		}
	}
	throw lastError;
}

type fetchTours = (countryId: string) => Promise<PriceOffer[]>

export const fetchTours: fetchTours = async (countryId) => {
	const response = await http.startSearchPrices(countryId);
	const { waitUntil, token } = await response.json();

	const timeout = convertDataToTimeWait(waitUntil)

	return await retry<PriceOffer[]>(async () => {
		await sleep(timeout);
		return await getSearchPrices(token);
	}, 2);
};
