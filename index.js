1; // Write a JavaScript statement that reverses a string supplied to it.
// Example input would be "Hello", the output should be "olleH".
function ReverseString(str) {
  str.split("").reverse().join("");
}
console.log(ReverseString("Hannah"));

// 2. Write short notes on the following data types and give 3 methods that can be used with them:
// a. String data type
// b. Number data type
// Strings are generally represented with quotes, either single or double. They are used to represent text and can contain letters, numbers, and special characters. Some methods that can be used with strings include:
// - `toUpperCase()`: Converts all characters in a string to uppercase.
// - `toLowerCase()`: Converts all characters in a string to lowercase.
// - `substring()`: Extracts a portion of a string and returns it as a new string.

// Numbers are used to represent numeric values and can be integers or floating-point numbers. Some methods that can be used with numbers include:
// - `toFixed()`: Formats a number using fixed-point notation.
// - `toExponential()`: Returns a string representing the number in exponential notation.
// - `toString()`: Converts a number to a string.

// 3. Write an if statement that checks a variable and prints out a remark as follows:
// a. If the variable value is between 70 to 100, the string "Excellent" should be printed.
// b. If the variable value is between 60 to 69, the string "Very good" should be printed.
// c. If the variable value is between 50 to 59, the string "Good" should be printed.
// d. If the variable value is between 40 to 49, the string "Poor" should be printed.
// e. If the variable value is between 0 to 39, the string "Very poor" should be printed.
// f. If the varibale value is less than 0 or more then 100 print invalid score.
function checkScore(score) {
  if (score >= 70 && score <= 100) {
    console.log("Excellent");
  } else if (score >= 60 && score <= 69) {
    console.log("Very good");
  } else if (score >= 50 && score <= 59) {
    console.log("Good");
  } else if (score >= 40 && score <= 49) {
    console.log("Poor");
  } else if (score >= 0 && score <= 39) {
    console.log("Very poor");
  } else {
    console.log("Invalid score");
  }
}


