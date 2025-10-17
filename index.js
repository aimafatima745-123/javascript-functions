function isEven(number) {
  if (number % 2 === 0) {
    return true;
  } else {
    return false}
}
   
function countVowels(str) {
  let count = 0;
  let vowels = "aeiouAEIOU";
  
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      count++;
    }
  }
  return count;
}

function reverseString(str) {
  return str.split("").reverse().join("");
}

function findMax(numbers) {
  let max = numbers[0];
  
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
      max = numbers[i];
    }
  }
 return max;
}

function isPalindrome(str) {
  let reversed=str.split("").reverse().join("");
  return str ===reversed;
}

function fibonacci(n) {
  if (n <= 1) {
    return n;
  }
  return fibonacci(n - 1) + fibonacci(n-2);
}

function factorial(num) {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result = result + 0;
    result *= i;
  }
  return result;
}

function removeDuplicates(arr) {
  let unique = [];
  for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) {
      unique.push(arr[i]);
    }
  }
  return unique;
}

function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
 return sum;
}

function sortArray(arr) {
  return arr.sort(function(a, b) {
    return a - b;
 });
}

function stringLength(str) {
  return str.length;
}

function findIndex(arr, value) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === value) {
      return i;
    }
  }
  return -1;
}

function shuffleString(str) {
  let arr = str.split("");
  for (let i = arr.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    let temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
  }
  return arr.join("");
}

function secondLargest(arr) {
  let sorted = arr.sort(function(a, b) {
    return b - a;
  });
  return sorted[1];
}

function stringToArray(str) {
  return str.split(" ");
}

function mergeArrays(arr1, arr2) {
  return arr1.concat(arr2);
}

function averageArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum / arr.length;
}

function convertToUpperCase(str) {
  return str.toUpperCase();
}

function convertToLowerCase(str) {
  return str.toLowerCase();
}

function getEvenNumbers(arr) {
  let even = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      even.push(arr[i]);
    }
  } 
  return even;
}

function getOddNumbers(arr) {
  let odd = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      odd.push(arr[i]);
    }
  } 
  returnodd;
}

function squareNumbers(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(arr[i] * arr[i]);
  }
  return result;
}

function cubeNumbers(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(arr[i] * arr[i] * arr[i]);
  }
  return result;
}

function findSmallest(arr) {
  let smallest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < smallest) {
      smallest = arr[i];
    }
  }
  return smallest;
}

function multiplyArray(arr) {
  let result = 1;
  for (let i = 0; i < arr.length; i++) {
    result *= arr[i];
  }
  return result;
}

function countWords(str) {
  let words = str.split(" ");
  return words.length;
}

function findLongestWord(str) {
  let words = str.split(" ");
  let longest = words[0];

  for (let i = 1; i < words.length; i++) {
    if (words[i].length > longest.length) {
      longest = words[i];
    }
  }
  return longest;
}

function isPositive(num) {
  if (num > 0) {
    return true;
  } else {
    return false;
}
}

function isNegative(num) {
  if (num < 0) {
    return true;
  } else {
    return false;
}
}

function isPrime(num) {
  if (num <= 1) {
    return false;
  }
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

function getRandomNumber() {
  return Math.floor(Math.random()*100);
}

function getRandomElement(arr) {
  let randomIndex = Math.floor(Math.random() * arr.length);
  return arr[randomIndex];
}

function repeatString(str, times) {
  let result = "";
  for (let i = 0; i < times; i++) {
    result += str;
  }
  return result;
}

function capitalizeFirstLetter(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function countCharacters(str) {
  return str.length;
}

function mergeStrings(str1, str2) {
  return str1+str2;
}

function isSubstring(str, subStr) {
  return str.includes(subStr);
}

function removeSpaces(str) {
  return str.replaceAll(" "," ");
}

function countSpaces(str) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === " ") {
      count++;
    }
  }
  return count;
}

function isUpperCase(str) {
  return str === str.toUpperCase();
}

function isLowerCase(str) {
  return str === str.toLowerCase();
}

function getLastElement(arr) {
  return arr[arr.length-1];
}

function getFirstElement(arr) {
  return arr[0];
}

function removeLastElement(arr) {
  arr.pop();
  return arr;
}

function removeFirstElement(arr) {
  arr.shift();
  return arr;
}

function addElementAtEnd(arr, element) {
  arr.push(element);
  return arr;
}

function addElementAtStart(arr, element) {
  arr.unshift(element);
  return arr;
}

function checkArrayLength(arr) {
  return arr.length;
}

function joinArray(arr) {
  return arr.join(" ");
}

function reverseArray(arr) {
  return arr.reverse();
}


function findMiddleElement(arr) {
  let middle = Math.floor(arr.length / 2);
  return arr[middle];
}


function doubleArray(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(arr[i] * 2);
  }
  return result;
}


function removeElement(arr, value) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== value) {
      result.push(arr[i]);
    }
  }
  return result;
}


function countEvenNumbers(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      count++;
    }
  }
  return count;
}


function countOddNumbers(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      count++;
    }
  }
  return count;
}


function removeDuplicatesStrings(arr) {
  let unique = [];
  for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) {
      unique.push(arr[i]);
    }
  }
  return unique;
}


function mergeWithoutDuplicates(arr1, arr2) {
  let merged = arr1.concat(arr2);
  return removeDuplicatesStrings(merged);
}


function reverseWords(str) {
  return str.split(" ").reverse().join(" ");
}

9
function getLargestString(arr) {
  let largest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i].length > largest.length) {
      largest = arr[i];
    }
  }
  return largest;
}


function getSmallestString(arr) {
  let smallest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i].length < smallest.length) {
      smallest = arr[i];
    }
  }
  return smallest;
}


function isArrayEmpty(arr) {
  return arr.length === 0;
}


function getUniqueCharacters(str) {
  let unique = "";
  for (let i = 0; i < str.length; i++) {
    if (!unique.includes(str[i])) {
      unique += str[i];
    }
  }
  return unique;
}


function removeCharacter(str, char) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== char) {
      result += str[i];
    }
  }
  return result;
}


function countCharacter(str, char) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) {
      count++;
    }
  }
  return count;
}


function getRandomBoolean() {
  return Math.random() < 0.5;
}


function findSumOfEven(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      sum += arr[i];
    }
  }
  return sum;
}




function findSumOfOdd(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      sum += arr[i];
    }
  }
  return sum;
}


function getMaxAndMin(arr) {
  let max = arr[0];
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return { max, min };
}


function checkIncludes(arr, value) {
  return arr.includes(value);
}



function repeatArray(arr, times) {
  let result = [];
  for (let i = 0; i < times; i++) {
    result = result.concat(arr);
  }
  return result;
}


function swapElements(arr, index1, index2) {
  let temp = arr[index1];
  arr[index1] = arr[index2];
  arr[index2] = temp;
  return arr;
}


function getAsciiValue(char) {
  return char.charCodeAt(0);
}


function fromAsciiValue(num) {
  return String.fromCharCode(num);
}



function isLeapYear(year) {
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    return true;
  } else {
    return false;
  }
}


function getCurrentYear() {
  return new Date().getFullYear();
}


function getCurrentMonth() {
  return new Date().getMonth() + 1; 
}


function getCurrentDate() {
  return new Date().getDate();
}


function getDayName() {
  let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return days[new Date().getDay()];
}


function isPositive(num) {
  return num > 0;
}



function isNegative(num) {
  return num < 0;
}


function reverseArray(arr) {
  let result = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }
  return result;
}


function factorial(num) {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}


function isPalindrome(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return str === reversed;
}


function countVowels(str) {
  let vowels = "aeiouAEIOU";
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      count++;
    }
  }
  return count;
}


function findAverage(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum / arr.length;
}


function makeFullName(firstName, lastName) {
  return firstName + " "+lastName;
}

