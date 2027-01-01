const MONTHS = [
   "Jan",
   "Feb",
   "Mar",
   "Apr",
   "May",
   "Jun",
   "Jul",
   "Aug",
   "Sep",
   "Oct",
   "Nov",
   "Dec",
];

/** "2026-09-29" -> "Sep 29", "2026-09" -> "Sep" (the year sits in the group rule). */
export const shortDate = (date: string) => {
   const [, month, day] = date.split("-");
   const name = MONTHS[Number(month) - 1];
   return day ? `${name} ${Number(day)}` : name;
};
