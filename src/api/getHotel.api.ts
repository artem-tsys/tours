import type { Hotel } from '../types/hotel';
import { http } from './http';

export async function getHotel(hotelId: number | string): Promise<Hotel> {
	if (!hotelId) throw new Error('hotelId is required');
	const raw = await http.getHotel(hotelId);
	const data = await raw.json();
	return data as Hotel;
}
