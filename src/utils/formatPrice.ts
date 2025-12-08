export const formatPrice = (amount: number, currency: string): string => {
	return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ' + (currency === 'usd' ? '$' : currency);
};
