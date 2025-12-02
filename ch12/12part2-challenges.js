//12j Create an arrow function called 'multiply' that takes 2 numbers, multiplies them together and return the result.

/*
let multiply = (num1, num2) => num1 * num2;

console.log(multiply(2, 3));
console.log(multiply(7, 10));
*/

//12l Create a function countPositive(nums) that takes an array of numbers and returns how many numbers in the array are greater than 0.
//Create a function using .forEach() instead of a loop.

/*
let countPositive = (array) => {
  let counter = 0;
  array.forEach((value) => {
    if (value > 0) {
      counter++;
    }
  });
  return counter;
};

console.log(countPositive([1, -3, 5]));
console.log(countPositive([-2, 3, -5, 7, 10]));*/

// 12m Create a function addNum(array, num) that takes an array of numbers and returns an array where each number is increased by 'num'.
// Create this functon using .map() instead a loop.
/*
let addNum = (array, num) => array.map((value) => value + num);

console.log(addNum([1, 2, 3], 2));
console.log(addNum([-2, -1, 0, 99], 2)); */

// 12n Create a function removeEgg (foods) that takes an array of strings and returns an array where the string 'egg'is removed. Create this using .filter()

/*
let removeEgg = (foods) => {
  return foods.filter((food) => food !== "egg");
};*/

// console.log(removeEgg(["egg", "apple", "egg", "egg", "ham"]));

// 12o Stop once 2 egg words have been removed

let removeEgg = (foods) => {
  let counter = 0;
  let filtered = foods.filter((food) => {
    if (food === "egg" && counter < 2) {
      counter++;
      return false;
    }
    return true;
  });

  console.log(filtered);
  return filtered;
};

removeEgg(["egg", "apple", "egg", "egg", "ham"]);
