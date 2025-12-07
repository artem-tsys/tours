import type { Geo, Country } from '../../../types/geo';
import type { ReactElement } from 'react';
import { CityIcon, CountryIcon, HotelIcon } from './geoIcon';

export function isCountry(g: Geo): g is (Country & { type: 'country' }) {
  return g.type === 'country';
}

export const iconsMap = {
  city: CityIcon,
  hotel: HotelIcon,
};

export function getIcon(item: Geo): ReactElement {
  if (isCountry(item)) {
    return CountryIcon(item);
  }
  const key = item.type as keyof typeof iconsMap;
  const Icon = iconsMap[key];
  return Icon(item);
}
