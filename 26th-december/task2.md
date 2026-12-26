# JavaScript OOP Assignment: Vehicle Rental System

**Time:** 45 minutes · **Name:** ______________

## Problem Statement

A rental company wants a small program to manage its cars and bikes. Create a Vehicle Rental System using JavaScript classes and inheritance.

## Task 1: Create the classes

1. Create a `Vehicle` class.
2. Add a constructor with `brand` and `model`.
3. Create a `Car` class that inherits from `Vehicle`, and call the parent constructor with `super()`.
4. Add `carId` and `ratePerDay`.
5. Add a method `calculateRent(days)` that returns the rate per day multiplied by the number of days.
6. Add a method `displayDetails(days)` that prints all the car's details and its rent.
7. Use `this` to access object properties.
8. Create two car objects and display their details.

### Sample output

The first car is rented for 3 days and the second for 5 days.

```text
Car ID: C101
Vehicle: Toyota Innova
Rate per day: Rs. 2500
Rent for 3 days: Rs. 7500
-------------------------
Car ID: C102
Vehicle: Honda City
Rate per day: Rs. 1800
Rent for 5 days: Rs. 9000
-------------------------
```

## Task 2: Add a Bike class

Create a `Bike` class that inherits from `Vehicle`, with `bikeId` and `ratePerDay`. Add `calculateRent(days)` and `displayDetails(days)`. Give a 10% discount when the rental is longer than 7 days.

*Check:* a bike at Rs. 800 per day, rented for 10 days, costs Rs. 7200.

## Task 3: Access modifiers

### 3.1 Public properties

Properties are public by default. Print `brand` and `model` of a car from outside the class.

### 3.2 Private properties

1. In `Car`, make the rate private by changing `ratePerDay` to `#ratePerDay`.
2. Add `getRate()` to read the rate.
3. Add `setRate(amount)` to change the rate. Accept only values greater than 0.
4. Try `car1.ratePerDay` outside the class and write down what you see.

*Note:* writing `car1.#ratePerDay` outside the class gives a `SyntaxError`.

## Task 4: Inheritance

1. Create an `ElectricCar` class that inherits from `Car`.
2. Add `batteryCapacity`, and use `super()` to set the other values.
3. Add a method `showBattery()`.
4. Create one object and call both `calculateRent(days)` and `showBattery()`.

*Check:* an electric car at Rs. 2000 per day, rented for 2 days, costs Rs. 4000.

## Task 5: Validate the input

Update both `calculateRent(days)` methods. If `days` is 0 or less, print `Invalid number of days` and return 0.

## Task 6: Compare the rent

Using `if` statements, compare the rent of the two cars (3 and 5 days) and the bike (10 days). Print the vehicle with the highest rent.

*Check:* the highest is Honda City at Rs. 9000.

## Think and answer

1. What is the difference between a class and an object?
2. Why do we use `super()` in a child class?
3. What does `this` refer to inside a method?
