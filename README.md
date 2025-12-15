# Assignment 3 – University Course Management System

## File Structure
- `models.js`: Defines the `Student` class and enforces an immutable `id` using `Object.defineProperty`.
- `database.js`: Simulates an asynchronous database call using `setTimeout` and callbacks.
- `analytics.js`: Contains helper functions for calculating class averages, finding the top student, and filtering students.
- `main.js`: Entry point that ties all modules together and prints the analytics report.

## Challenges
- Enforcing immutability on the `id` property while keeping other properties mutable.
- Working with asynchronous callbacks and ensuring correct execution order.
- Using array methods (`map`, `filter`, `reduce`) to compute analytics cleanly.
