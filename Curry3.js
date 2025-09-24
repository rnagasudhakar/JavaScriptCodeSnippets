function add(...args) {
  if (args.length === 0) {
    return {
      value: function () {
        return 0;
      },
    };
  }
  const store = [...args];
  const innerMethod = (...args2) => {};
}

console.log(add(1)(2).value() == 3);
console.log(add(1, 2)(3).value() == 6);
console.log(add(1)(2)(3).value() == 6);
console.log(add(1)(2) + 3);
