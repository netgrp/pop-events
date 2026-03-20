/**
 * Returns a formatted date string based on a start date and an end date, for an event.
 * @param startTime The starting time of the event.
 * @param endTime  The ending time of the event.
 * @returns A string formatted as `DD/MM, HH:MM - HH:MM` if start and end date are the same, or a string formatted as `DD/MM, HH:MM - DD/MM , HH:MM` if they are different.
 */
export function formatEventDateString(startTime: Date, endTime: Date) {
	const startDate = startTime.getDate();
	const startMonth = startTime.getMonth() + 1;
	const endDate = endTime.getDate();
	const endMonth = endTime.getMonth() + 1;
	const startHours = String(startTime.getHours()).padStart(2, "0");
	const endHours = String(endTime.getHours()).padStart(2, "0");
	const startMins = String(startTime.getMinutes()).padStart(2, "0");
	const endMins = String(startTime.getMinutes()).padStart(2, "0");

	if (startDate == endDate && startMonth == endMonth) {
		return `${startDate}/${startMonth}, ${startHours}:${startMins} - ${endHours}:${endMins}`;
	} else {
		return `${startDate}/${startMonth}, ${startHours}:${startMins} - ${endDate}/${endMonth}, ${endHours}:${endMins}`;
	}
}
