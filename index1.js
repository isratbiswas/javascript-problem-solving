function reversesStr(str) {
  return str.split("").reverse().join("");
}

console.log(reversesStr("Israt"));
//
function largestNumber(arr) {
  let max = arr[0];
  for (let num of arr) {
    if (num > max) {
      max = num;
    }
  }
  return max;
}

console.log(largestNumber([33, 34, 656, 778, 32, 334]));
