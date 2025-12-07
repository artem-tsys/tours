import type { Country, Geo } from "../../types/geo";

export const fromApiPayload = (data: Country[]): Geo[] => data.map(item => ({
  ...item,
  type: 'country',
}));