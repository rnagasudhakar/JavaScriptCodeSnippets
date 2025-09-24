function helper(arr) {
  let curr = -1;
  return {
    next: function () {
      curr += 1;
      if (curr >= arr.length) {
        return null;
      }
      return arr[curr];
    },
    done: function () {
      if (curr === arr.length) {
        return true;
      }
      return false;
    },
  };
}

let iterator = helper([1, 2, "hello"]);
console.log(iterator.next()); // 1
console.log(iterator.next()); // 2
console.log(iterator.done()); // false
console.log(iterator.next()); // "hello"
console.log(iterator.done()); // true
console.log(iterator.next()); // "null"
