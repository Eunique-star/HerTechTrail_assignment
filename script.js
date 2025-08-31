function greet(){
    alert("Hello, welcome to my website!");
}

// PART B: Array Manipulations
const numbers = [1, 2, 3, 4, 8, 90, 34, 15, 67, 23, 63, 24, 78, 54, 10, 30, 45, 70, 31, 87, 33, 55, 23];
// Step 1: Write a function that maps through the numbers and adds 4 to each number. Return a new array with the updated values.
const addFour = numbers.map(num => num + 4);
console.log("Array after adding 4 to each number:", addFour);

// Step 2: Create a function that filters only the odd numbers from the array generated in step 1.
const filterOddNumbers = addFour.filter(num => num % 2 !== 0);
console.log("Array after filtering odd numbers:", filterOddNumbers);

// Step 3: Write a function that returns the sum of those numbers in step 2.
const sumOfFiltered = filterOddNumbers.reduce((acc, num) => acc + num, 0);
console.log("Sum of filtered odd numbers:", sumOfFiltered);