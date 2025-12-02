/*
// function greeting(){
//     console.log('hello');
// }
// greeting();

// const num = 2;
// const function1 = function(){
//     console.log('hello2');
// }

// function1();

// const object1 = {
//     num: 2,
//     fun: function (){
//         console.log('Hello 3');
//     }
// }

// object1.fun();

const regularFunction = function (param, param2) {
  console.log("helloRegular");
  return 5;
};

const arrowFunction = (param, param2) => {
  console.log("hello");
  return 5;
};
arrowFunction();

const oneParam = (param) => {
  console.log(param + 1);
};

oneParam(2);

const oneLine = () => 2 + 3;
console.log(oneLine());

const object2 = {
  method: () => {},
  method() {},
};
*/

/*
const buttonElement = document.querySelector(".js-button");

const eventListener = () => {
  console.log("click");
};

buttonElement.addEventListener("click", eventListener);

buttonElement.removeEventListener("click", eventListener);

buttonElement.addEventListener("click", () => {
  console.log("click2");
});
*/

//Filter
// console.log(
//   [1, -3, 5].filter((value, index) => {
//     if (value >= 0) {
//       return true;
//     } else {
//       return false;
//     }
//   })
// );

// Map -> creates a new array and, whatever we return => added to new array
// console.log(
//   [1, 1, 3].map((value, index) => {
//     return value * 2;
//   })
// );

// console.log([1, 1, 3].map((value) => value * 2));

// Closure
// If a function has access to a value. It will always have access to that value
