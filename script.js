// Task 1: Variables and Data Types
var numberVar = 21;
var stringVar = "Tarun Kumar";
var booleanVar = true;
var arrayVar = [1, 2, 3, 4, 5];
var objectVar = {
  name: "Tarun Kumar",
  age: 21,
  city: "Bangalore",
  isStudent: true
};

let numberLet = 3.14;
let stringLet = "Learning JavaScript";
let booleanLet = false;
let arrayLet = [10, 20, 30];
let objectLet = {
  name: "Vineeth",
  age: 22,
  city: "Mumbai",
  isStudent: false
};

const numberConst = 100;
const stringConst = "Constant value";
const booleanConst = true;
const arrayConst = [1, 2, 3, 4, 5];
const objectConst = {
  name: "Tarun Kumar",
  age: 21,
  city: "Bangalore",
  isStudent: true
};

console.log("Variables declared using var:");
console.log(numberVar, typeof numberVar);
console.log(stringVar, typeof stringVar);
console.log(booleanVar, typeof booleanVar);
console.log(arrayVar, typeof arrayVar);
console.log(objectVar, typeof objectVar);

console.log("\nVariables declared using let:");
console.log(numberLet, typeof numberLet);
console.log(stringLet, typeof stringLet);
console.log(booleanLet, typeof booleanLet);
console.log(arrayLet, typeof arrayLet);
console.log(objectLet, typeof objectLet);

console.log("\nVariables declared using const:");
console.log(numberConst, typeof numberConst);
console.log(stringConst, typeof stringConst);
console.log(booleanConst, typeof booleanConst);
console.log(arrayConst, typeof arrayConst);
console.log(objectConst, typeof objectConst);


// Task 2: Operators
let a = 15;
let b = 10;

console.log("Arithmetic Operators:");
console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Modulus:", a % b);

console.log("\nComparison Operators:");
console.log("a == b:", a == b);
console.log("a === b:", a === b);
console.log("a != b:", a != b);
console.log("a > b:", a > b);
console.log("a < b:", a < b);

console.log("\nLogical Operators:");
let isStudent = true;
let hasID = false;

console.log("isStudent && hasID:", isStudent && hasID);
console.log("isStudent || hasID:", isStudent || hasID);
console.log("!isStudent:", !isStudent);

// Task 3: Conditional Statements
// Write a program to check if a number is positive, negative or zero
let number = -5;
if (number > 0) {
  console.log("The number is positive.");
} else if (number < 0) {
  console.log("The number is negative.");
} else {
  console.log("The number is zero.");
}

// Write a program to check if a number is even or odd
let num = 7;
if (num % 2 === 0) {
  console.log("The number is even.");
} else {
  console.log("The number is odd.");
}

// Write a program to find the largest of three numbers
let x = 10;
let y = 25;
let z = 15;

if (x >= y && x >= z) {
  console.log("The largest number is:", x);
} else if (y >= x && y >= z) {
  console.log("The largest number is:", y);
} else {
  console.log("The largest number is:", z);
}

// Task 4: Loops
// Print numbers from 1 to 10 using for loop
console.log("Numbers from 1 to 10 using for loop:");
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// Print numbers from 1 to 20 using while loop
console.log("Numbers from 1 to 20 using while loop:");
let j = 1;
while (j <= 20) {
  console.log(j);
  j++;
}

// Print numbers from 10 to 1 using do-while loop
console.log("Numbers from 10 to 1 using do-while loop:");
let k = 10;
do {
  console.log(k);
  k--;
} while (k >= 1);

// Task 5: Functions
// Create a function to add two numbers
function addNumbers(num1, num2) {
  return num1 + num2;
}
console.log("Addition of 5 and 10:", addNumbers(5, 10));

// Create a function to check if a number is prime
function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}
console.log("Is 7 a prime number?", isPrime(7));
console.log("Is 10 a prime number?", isPrime(10));

// Create a function to calculate the factorial of a number
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  let fact = 1;
  for (let i = 2; i <= n; i++) {
    fact *= i;
  }
  return fact;
}
console.log("Factorial of 5:", factorial(5));
console.log("Factorial of 0:", factorial(0));

// Task 6: Arrays
// Create an array of numbers
let numbersArray = [5, 10, 15, 20, 25];
console.log("Array:", numbersArray);

// Find the sum of all elements in the array
let sum = 0;
for (let i = 0; i < numbersArray.length; i++) {
  sum += numbersArray[i];
}
console.log("Sum of numbers:", sum);

// Find the largest number in the array
let largest = numbersArray[0];
for (let i = 1; i < numbersArray.length; i++) {
  if (numbersArray[i] > largest) {
    largest = numbersArray[i];
  }
}
console.log("Largest number:", largest);

// Reverse the array
let reversedArray = [];
for (let i = numbersArray.length - 1; i >= 0; i--) {
  reversedArray.push(numbersArray[i]);
}
console.log("Reversed Array:", reversedArray);