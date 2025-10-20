class Bike {
  constructor(price, max_speed) {
    this.price = price;
    this.max_speed = max_speed;
    this.miles = 0;
  }

  displayInfo() {
    console.log(`Price: $${this.price}, Max Speed: ${this.max_speed}km/h, Miles: ${this.miles}`);
  }

  drive() {
    console.log("Driving");
    this.miles += 10;
  }

  reverse() {
    console.log("Reversing");
    this.miles = Math.max(0, this.miles - 5); // Prevent negative miles
  }
}

// Instances
const bike1 = new Bike(100, 60);
const bike2 = new Bike(150, 80);
const bike3 = new Bike(200, 90);

// Test actions
bike1.drive();
bike1.drive();
bike1.drive();
bike1.reverse();
bike1.displayInfo();

bike2.drive();
bike2.drive();
bike2.reverse();
bike2.reverse();
bike2.displayInfo();

bike3.reverse();
bike3.reverse();
bike3.reverse();
bike3.displayInfo();
