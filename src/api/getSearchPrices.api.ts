import type { PriceOffer } from "../types/price.ts";
import { convertDataToTimeWait } from "../utils/convertDataToTimeWait.ts";
import { sleep } from "../utils/sleep.ts";
import { http } from "./http.ts";

const MAX_RETRIES = 5; // захист від memory leak;

export async function getSearchPrices(token: string, count: number = 1): Promise<PriceOffer[]> {
	try {
		const raw = await http.getSearchPrices(token);
		const data = await raw.json();
		
		return Object.values(data.prices);
	} catch (err: Error | any) {
		const data = await err.json();
		
		if(count <= MAX_RETRIES && data?.waitUntil) {
			const timeout = convertDataToTimeWait(data.waitUntil)
			await sleep(timeout);
			
			return await getSearchPrices(token, count++);
		}
		
		throw new Error(data.message);
	}
}
