//17a. Create a class that represents a car
class Car {
  constructor(brand, model) {
    this.brand = brand;
    this.model = model;
  }

  displayInfo() {
    return `${this.brand} ${this.model}`;
  }
}

const coro = new Car("Toyota", "Corolla");
const musk = new Car("Tesla", "Model 3");

//17b Add a method displayInfo() that console.log `${brand} ${model}`
// Run .displayInfo() for each car, and check the console
console.log(musk.displayInfo());
console.log(coro.displayInfo());

//17c. Add a speed property, which represents how fast the car is going.
// Speed should start at 0
// Add 2 methods go() (increases speed by 5) and brake() (decreases speed by 5)
// The speed should be limited between 0 and 200
//Update displayInfo() to display speed at the end:
// Call go() and brake() a few times for each car, call displayinfo() and check the console is working.
