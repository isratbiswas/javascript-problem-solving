// problem 1 - Write a function that reverses a given string.
const str = "Hello";

function reversesStr(str) {
  return str.split("").reverse().join("");
}
console.log(reversesStr(str));

// problem-2  Find the Largest Number in an Array (without Math.max)
const array = [3, 5, 6, 99, 44, 33, 55, 66];
function largestNumber(arr) {
  let max = arr[0];
  for (let num of arr) {
    if (num > max) {
      max = num;
    }
  }
  return max;
}

console.log(largestNumber(array));

// problem-3 Write a function that removes duplicate values from an array.

const arr = [1, 3, 5, 5, 6, 88, 99, 44, 99, 66];

function removeDuplicate(arr) {
  return [...new Set(arr)];
}
console.log(removeDuplicate(arr));

// problem-4  Write a function to check if a string is a palindrom

function isPalindrome(str) {
  const reversed = str.split("").reverse().join("");
  return str === reversed;
}

console.log(isPalindrome("madam"));

//problem-5 Given a string, count how many times each character appears.

// I loop through the string and use an object to track frequency. If the character exists, I increment it; otherwise, I initialize it to 1.

function countChars(str) {
  const result = {};
  for (let char of str) {
    result[char] = (result[char] || 0) + 1;
  }
  return result;
}
console.log(countChars("aabbcddddefg"));

// problem-6 An array contains numbers from 1 to n with one missing number. Find the missing number.
//This solution works only when the array contains numbers from 1 to n with exactly one missing value.
function findMissingNumber(arr, n) {
  const total = (n * (n + 1)) / 2;
  const sum = arr.reduce((a, b) => a + b, 0);
  return total - sum;
}
console.log(findMissingNumber([1, 2, 3, 4, 6, 7, 8, 9, 10], 10));

// multiple missing value

//I use a Set to track existing numbers and then iterate from 1 to n to find which numbers are missing.
function findMultipleMissing(arr, n) {
  const set = new Set(arr);
  const missing = [];

  for (let i = 1; i <= n; i++) {
    if (!set.has(i)) {
      missing.push(i);
    }
  }

  return missing;
}
console.log(findMultipleMissing([1, 3, 5, 6, 8], 8));
// Output: [2, 4, 7]

//problem-7 Question:
// Print numbers from 1 to 50:

// Multiple of 3 → "Fizz"

// Multiple of 5 → "Buzz"

// Multiple of both → "FizzBuzz"

function fizzBuzz() {
  for (let i = 1; i <= 50; i++) {
    if (i % 15 === 0) console.log("fizzbuzz");
    else if (i % 3 === 0) console.log("fizz");
    else if (i % 5 === 0) console.log("buzz");
    else console.log(i);
  }
}
console.log(fizzBuzz());

// problem -8 : Flatten a Nested Array
// Convert a nested array into a single-level array.

function flattenArray(arr) {
  return arr.flat(Infinity);
}
console.log(flattenArray([1, 3, [2, [22, 44, [44, 43, 21]]], 45, [33, 44]]));

//problem-9 Find First Non-Repeating Character
// Find the first character in a string that does not repeat.

function nonRepetingChar(str) {
  const count = {};
  for (let char of str) {
    count[char] = (count[char] || 0) + 1;
  }
  for (let char of str) {
    if (count[char] === 1) return char;
  }
  return null;
}
console.log(nonRepetingChar("hheelloo"));

//problem-10Promise vs Async/Await Logic
// What will be the output of this code?
console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");
