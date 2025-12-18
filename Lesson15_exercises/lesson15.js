import dayjs from "dayjs";
import { isWeekend as isSatSun } from "./checkWeekend.js";

// //Challenge 15a. get the date 5 years after today and siplay it in the format: '<Month> <Day of the Month>'
let days5More = dayjs().add(2, "days");
// console.log(days5More.format("MMMM D"));

// //Ch 15b. Calculate one month after today, same format as 15 a
// let oneMonthMore = dayjs().add(1, "M");
// console.log(oneMonthMore.format("MMMM D"));

// //Ch 15c. Calculate 1 month before today and display in same format as previous ones.
// let oneMonthBefore = dayjs().subtract(1, "M");
// console.log(oneMonthBefore.format("MMMM D"));

// //Ch 15d. Get a date from DAYJS and display it in this format: '<Day of Week>'
// let today = dayjs();
// console.log(today.format("dddd"));

// //Ch 15e. Create a function isWeekend(date) that takes a DAYJS object, and returns whether the date is 'Saturday'or 'Sunday'
// function isWeekend(date) {
//   const whatDayIsIt = date.get("d");
//   if (whatDayIsIt === 6 || whatDayIsIt === 0) {
//     console.log(date.format("dddd"));
//   } else {
//     console.log("No mijo, búscale por otro lado");
//   }
// }

isSatSun(days5More);

// == Starting 2nd set of Challenges
