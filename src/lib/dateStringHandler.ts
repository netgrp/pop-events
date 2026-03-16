
// Returns a formatted date string based on a start date and an end date, for an event.
export function formatEventDateString(startTime: Date, endTime: Date) {
	const startDate = startTime.getDate();
	const startMonth = startTime.getMonth() + 1;
	const endDate = endTime.getDate();
	const endMonth = endTime.getMonth() + 1;
	const startHours = String(startTime.getHours()).padStart(2,"0");
	const endHours = String(endTime.getHours()).padStart(2,"0");
	const startMins = String(startTime.getMinutes()).padStart(2,"0");
	const endMins = String(startTime.getMinutes()).padStart(2,"0");

	if (startDate == endDate && startMonth == endMonth) {
		return `${startDate}/${startMonth}, ${startHours}:${startMins} - ${endHours}:${endMins}`;
	} else {
		return `${startDate}/${startMonth} kl. ${startHours}:${startMins} - ${endDate}/${endMonth} kl. ${endHours}:${endMins}`;
	}
}
