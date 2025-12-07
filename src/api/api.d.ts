declare module './api' {
  export function getCountries(): Promise<unknown[]>;
  export function searchGeo(query: string): Promise<unknown[]>;
  export function startSearchPrices(countryID: string): Promise<unknown[]>;
}
