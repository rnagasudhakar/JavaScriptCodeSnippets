function memoize(fn) {
  const map = new Map();

  return function (value) {
    if (map.has(value)) {
      return map.get(value);
    }
    map.set(value, fn(value));
    return map.get(value);
  };
}

function fact(value) {
  let res = 1;
  for (let i = 1; i <= value; i++) {
    res = res * i;
  }
  return res;
}

const memoizeOne = memoize(fact);

console.log(memoizeOne(100));

console.log(memoizeOne(5));

console.log(memoizeOne(100));
