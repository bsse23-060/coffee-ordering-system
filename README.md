# Coffee Ordering System - Decorator Pattern

[Open interactive browser demo](https://bsse23-060.github.io/coffee-ordering-system/) (JavaScript visualization of the Java model) · [Source](https://github.com/bsse23-060/coffee-ordering-system)

## Introduction
This project implements a Coffee Ordering System using the Decorator Pattern in Java. The system allows dynamic customization of beverages by adding condiments (e.g., Mocha, Whip, Soy, Milk) without modifying the existing code, making it highly flexible and maintainable.

## Features
- Multiple base beverages: Espresso, Dark Roast, House Blend, Decaf.
- Condiments that can be dynamically added: Mocha, Whip, Soy, Milk.
- Uses the Decorator Pattern for extending functionality without subclass explosion.
- Follows Open-Closed Principle (OCP) for easier scalability.

## Technologies Used
- Java
- Object-Oriented Programming (OOP) Principles
- Design Patterns (Decorator Pattern)

## Installation and Setup
1. Clone the repository:
   ```sh
   git clone https://github.com/bsse23-060/coffee-ordering-system
   ```
2. Navigate to the project directory:
   ```sh
   cd coffee-ordering-system
   ```
3. Compile the Java files:
   ```sh
   javac *.java
   ```
4. Run the program:
   ```sh
   java StarbuzzCoffee
   ```

## Example Usage
### Sample Output
```
ESPRESSO $2.25
ROASTED DARK COFFEE, +MOCHA, +MOCHA, +WHIP $2.45
HOUSE-BLEND COFFEE, +SOY, +MOCHA, +WHIP $1.45
```

## Design Pattern Overview
### Decorator Pattern
The Decorator Pattern is used to dynamically add new functionalities to objects without modifying their structure. This is achieved by wrapping objects inside decorator classes.

### Class Structure
- `Beverage` (Abstract Base Class) - Represents different types of beverages.
- `CondimentDecorator` (Abstract Decorator) - Extends `Beverage` and wraps another `Beverage` instance.
- `Concrete Beverages` (Espresso, HouseBlend, DarkRoast, Decaf) - Specific coffee types.
- `Concrete Decorators` (Mocha, Whip, Soy, Milk) - Add condiments dynamically.

## Contribution
Contributions are welcome! If you find any issues or have feature requests, feel free to open an issue or submit a pull request.

## License
This project is licensed under the MIT License. Feel free to modify and use it for educational or commercial purposes.

## Verification

Java 17+: compile into a scratch directory with `javac -d build *.java`, then run `java -cp build CoffeeOrderingTest` and `java -cp build StarbuzzCoffee`. The browser model has regression tests: `node --test docs/*.test.mjs`. No orders or payments are processed. The Java demonstration uses exact integer cents.

### Quality note (December 2026)

The browser model rejects missing, invalid or over-limit decorators; the 100-add-on limit is visible and enforced with keyboard recovery through Undo and Clear. The integer-cent calculation and Java model remain independent of payment services.

Mobile-browser regression (also run in CI): install Playwright with python -m pip install playwright and python -m playwright install chromium, then run python tests/browser_smoke.py.

A browser quote supports 1–50 identical decorated cups, with individual beverage price and integer-cent group total. Invalid quantities suppress the total and recover when corrected. Quantity is a browser-only convenience around the original Java one-beverage model, not a payment workflow.

The browser demo also allows removing any individual decorator without rebuilding the order. The remaining decoration chain and group quote update immediately; keyboard focus moves to the nearest remaining remove button, or back to the add-ons when the list becomes empty. AI-assisted improvement, December 2026.

### Price trace (January 2027)

The live demo now shows the base cost and each decorator's running per-cup subtotal, including repeated add-ons. Removing a decorator or changing the base recalculates every later subtotal; changing the quantity only multiplies the final per-cup price. This makes the Java wrapping pattern easier to inspect without treating the browser demo as a checkout. AI-assisted improvement.
