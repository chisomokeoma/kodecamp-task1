//  Write a function that accepts a 2 dimentional array and returns a flatten array as its value. Do not use the .flat() function when carrying out this task
// Example:Input: [[1, 2, 3], [4, 5], [6, 7, 8, 9]]
// Output: [1, 2, 3, 4, 5, 6, 7, 8, 9]
function flattenArray(arr) {
  let flattened = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr[i].length; j++) {
      flattened.push(arr[i][j]);
    }
  }
  return flattened;
}

// 2. Write a function that accepts 3 arrays and returns an array of elements that are found/shared between the three arrays.
// Example: Input: [1, 2, 3, 4], [3, 4, 5], [3, 4, 5, 6]
// Output: [3, 4]
function findCommonElements(arr1, arr2, arr3) {
  let commonElements = [];
  for (let i = 0; i < arr1.length; i++) {
    if (arr2.includes(arr1[i]) && arr3.includes(arr1[i])) {
      commonElements.push(arr1[i]);
    }
  }
  return commonElements;
}
console.log(findCommonElements([1, 2, 3, 4], [3, 4, 5], [3, 4, 5, 6]));

// 3. Write a function that accepts an array of elements and returns a list of unique elements. Do not use the Set or filter function when carrying out this task.
// Example:Input: [1, 3, 2, 3, 4, 5, 4, 2, 5, 6]
// Output: [1, 2, 3, 4, 5, 6]
function uniqueElements(arr) {
  let unique = [];
  for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) {
      unique.push(arr[i]);
    }
  }
  return unique;
}
console.log(uniqueElements([1, 3, 2, 3, 4, 5, 4, 2, 5, 6]));

// 4. Write a JavaScript that accepts a string in kabeb case and returns the string in camel case.
// Example: Input: hello-there
// Output: helloThere
function kabebToCamelCase(str) {
  let words = str.split("-");
  for (let i = 1; i < words.length; i++) {
    words[i] = words[i][0].toUpperCase() + words[i].slice(1);
  }
  return words.join("");
}
console.log(kabebToCamelCase("hello-there"));
