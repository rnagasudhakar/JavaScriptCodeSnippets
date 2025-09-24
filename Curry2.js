function sum(...args) {
  let value = 0;
  for (let i = 0; i < args.length; i++) {
    value += args[i];
  }

  const innerFunction = function (...args) {
    if (args.length === 0) {
      return value;
    }
    for (let i = 0; i < args.length; i++) {
      value += args[i];
    }
    return innerFunction;
  };

  return innerFunction;
}

const res = sum(1, 2, 3, 4)();
const res2 = sum(1)(2)(3)(4)();
const res3 = sum(1, 2)(3, 4)();
const res4 = sum(1, 2, 3)(4)();
const res5 = sum(1)(2, 3, 4)();
const res6 = sum()();

console.log(res, res2, res3, res4, res5, res6);
