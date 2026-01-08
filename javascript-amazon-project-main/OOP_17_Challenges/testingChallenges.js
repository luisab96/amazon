import { Car, RaceCar } from "./challenges.js";
const coro = new Car("Toyota", "Corolla");
const musk = new Car("Tesla", "Model 3");

//17b Add a method displayInfo() that console.log `${brand} ${model}`
// // Run .displayInfo() for each car, and check the console
// console.log(musk.displayInfo());
// console.log(coro.displayInfo());

//17c. Add a speed property, which represents how fast the car is going.
// Speed should start at 0
// Add 2 methods go() (increases speed by 5) and brake() (decreases speed by 5)
// The speed should be limited between 0 and 200
//Update displayInfo() to display speed at the end:
// Call go() and brake() a few times for each car, call displayinfo() and check the console is working.
// coro.go();
// coro.go();
// coro.go();
// coro.go();
// musk.go();
// musk.go();
// musk.go();

// console.log(musk.displayInfo());
// console.log(coro.displayInfo());

// coro.brake();
// coro.brake();

// musk.brake();
// musk.brake();

// console.log(musk.displayInfo());
// console.log(coro.displayInfo());

// coro.brake();
// coro.brake();

// musk.brake();
// musk.brake();

// console.log(musk.displayInfo());
// console.log(coro.displayInfo());

/**
 * ===== TESTING RACECARS ====
 */

const mcLaren = new RaceCar("McLaren", "F1", 20);

console.log(mcLaren.displayInfo());
mcLaren.go();
console.log(mcLaren.displayInfo());
mcLaren.go();
console.log(mcLaren.displayInfo());
mcLaren.go();
console.log(mcLaren.displayInfo());
mcLaren.go();
console.log(mcLaren.displayInfo());
