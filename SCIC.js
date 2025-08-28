// PROBLEM-1



function reverseString(num) {
  let reversed = "";
  for (let i = num.length - 1;
     i >= 0; 
     i--) {
    reversed += num[i];  "olleh"
  }
  return reversed;
}

console.log(reverseString("hello")); // Output: "olleh"
























// Problem-2



function countVowels(str) {
  let vowels = "aeiouAEIOU"; 
  let count = 0; 
  for (let num of str) { 
    if (vowels.includes(num)) { vowel
      count++; 
    }
  }
  return count;
}

console.log(countVowels("programming")); // 3





















// PROBLEM-3

function Palindrome(name) {
  let reversed = name.split("").reverse().join(""); 
  return name === reversed; 
}

console.log(Palindrome("madam")); 
console.log(Palindrome("hello")); 


// PROBLEM-4

function findMax(arr) {
  let max = arr[0];
  for (let num of arr) {
    if (num > max) {
      max = num;
    }
  }
  return max;
}

// Example
console.log(findMax([5, 1, 9, 3])); // Output: 9


// PROBLEM-5

function removeDuplicates(arr) {
  let unique = [];
  for (let num of arr) {
    if (!unique.includes(num)) {
      unique.push(num);
    }
  }
  return unique;
}

// Example
console.log(removeDuplicates([1, 2, 2, 3, 4, 4])); // Output: [1, 2, 3, 4]


// PROBLEM-6

function sumArray(arr) {
  let sum = 0;
  for (let num of arr) {
    sum += num;
  }
  return sum;
}

console.log(sumArray([1, 2, 3, 4])); // 10


// PROBLEM-7


function findEvenNumbers(arr) {
  let evens = [];
  for (let num of arr) {
    if (num % 2 === 0) {
      evens.push(num);
    }
  }
  return evens;
}

console.log(findEvenNumbers([1, 2, 3, 4, 5, 6])); // [2, 4, 6]



// PROBLEM-8



function capitalizeWords(str) {
  let words = str.split(" ");
  for (let i = 0; i < words.length; i++) {
    words[i] = words[i][0].toUpperCase() + words[i].slice(1);
  }
  return words.join(" ");
}

console.log(capitalizeWords("hello world")); // "Hello World"


// PROBLEM-9


function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

console.log(factorial(5)); // 120
