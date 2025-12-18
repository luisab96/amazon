export function isWeekend(date) {
  const whatDayIsIt = date.get("d");
  if (whatDayIsIt === 6 || whatDayIsIt === 0) {
    console.log(date.format("dddd"));
  } else {
    console.log("No mijo, búscale por otro lado");
  }
}
