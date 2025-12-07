export const convertDataToTimeWait = (iso: string) => {
	const target = new Date(iso).getTime();
	const now = Date.now();

	return Math.max(0, target - now);
}
