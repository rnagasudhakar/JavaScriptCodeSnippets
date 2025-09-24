const curry = () => {
  let value = 0;
  return (...args) => {
    value = value + (args.length > 0 ? args[0] : 0);
    return value;
  };
};

let sum = curry();

console.log(sum(5)); //5
console.log(sum(3)); //8
console.log(sum(4)); //12
console.log(sum(0)); //12
console.log(sum()); //12
