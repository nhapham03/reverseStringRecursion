function reverseString(string) {
  // base case
  if (string == 0 || string.length == 1) {
    return string;
  }
  // recursion
  else {
    return reverseString(string.slice(1)) + string[0];
  }
}
// console.log(reverseString("potato"));

function testString() {
  //NORMAL CASES
  console.log("Input: Hello and Output: " + reverseString("Hello"));
  console.log("Input: 2345 and Output: " + reverseString("2345"));
  console.log("Input: kiwi and Output: " + reverseString("kiwi"));

  // EDGE CASES
  console.log("Input: and Output: " + reverseString(""));
  console.log("Input: a and Output: " + reverseString("a"));
  console.log("Input: WenDy and Output: " + reverseString("WenDy"));
}

testString();

// Time Complexity: O(n) since the function runs (or calls) n number of times.
// Space Complexity: O(n) since the program has to keep a stack of each value before returns it.
