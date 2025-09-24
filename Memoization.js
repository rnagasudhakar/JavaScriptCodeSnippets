function factorial(n) {
  if (n == 1) {
    return 1;
  }
  return factorial(n - 1) * n;
}

function memoizedFactorial(factorial) {
  const map = new Map();
  return function memoize(number) {
    if (map.has(number)) {
      return map.get(number);
    }
    const val = factorial(number);
    map.set(number, val);
    return val;
  };
}

let a = memoizedFactorial(factorial);

let c = a(50);

console.log(c);

let d = a(50);
console.log(d);
