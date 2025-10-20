function Bike(price, max_speed) {
  this.price = price;
  this.max_speed = max_speed;
  this.miles = 0;

  this.displayInfo = function() {
    console.log("Price: $" + this.price + ", Max Speed: " + this.max_speed + "km/h, Miles: " + this.miles);
  };

  this.drive = function() {
    console.log("Driving");
    this.miles += 10;
  };

  this.reverse = function() {
    console.log("Reversing");
    this.miles = Math.max(0, this.miles - 5);
  };
}

// Instances
var bike1 = new Bike(100, 60);
var bike2 = new Bike(150, 80);
var bike3 = new Bike(200, 90);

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
