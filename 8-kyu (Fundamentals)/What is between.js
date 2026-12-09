// Complete the function that takes two integers (a, b, where a < b) and return an array of all integers between the input parameters, including them.

// For example:

// a = 1
// b = 4
// --> [1, 2, 3, 4]
function between(a, b) {
  const score = [];
  for (let i = a; i <= b; i++) {
    score.push(i);
  }
  return score;
}

console.log(between(1, 4));
