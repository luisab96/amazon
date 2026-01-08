//17a. Create a class that represents a car
export class Car {
  #brand;
  #model;
  constructor(brand, model, speed, isTrunkOpen) {
    this.#brand = brand;
    this.#model = model;
    this.speed = 0;
    this.isTrunkOpen = false;
  }

  getBrand() {
    return this.#brand;
  }

  getModel() {
    return this.#model;
  }

  displayInfo() {
    const trunk = this.isTrunkOpen ? "Open" : "Closed";
    return `${this.getBrand()} ${this.getModel()}, Speed: ${
      this.speed
    } km/h, Trunk: ${trunk}`;
  }

  go() {
    if (this.isTrunkOpen) {
      console.warn("Cannot drive while trunk is open.");
      return this.speed;
    }
    this.speed = Math.min(this.speed + 5, 200);
    return this.speed;
  }

  brake() {
    this.speed = Math.max(this.speed - 5, 0);
    return this.speed;
  }

  openTrunk() {
    if (this.speed > 0) {
      console.warn(
        `Cannot open trunk while driving (speed ${this.speed} km/h).`
      );
      return false;
    }
    if (this.isTrunkOpen) {
      console.warn("Trunk is already open.");
      return false;
    }
    this.isTrunkOpen = true;
    return true;
  }

  closeTrunk() {
    if (!this.isTrunkOpen) {
      console.warn("Trunk is already closed.");
      return false;
    }
    this.isTrunkOpen = false;
    return true;
  }
}

export class RaceCar extends Car {
  constructor(brand, model, acceleration) {
    super(brand, model);
    this.acceleration = acceleration;
    this.isTrunkOpen = null;
  }
  displayInfo() {
    return `${this.getBrand()} ${this.getModel()}, Speed: ${this.speed} km/h`;
  }
  go() {
    this.speed = Math.min(this.speed + this.acceleration, 300);
    return this.speed;
  }
  openTrunk() {
    return "It cannot be used here as race cars don't have trunk";
  }
  closeTrunk() {
    return "It cannot be used here as race cars don't have trunk";
  }
}
