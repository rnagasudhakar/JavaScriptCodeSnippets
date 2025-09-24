let store = [1, 2, 3, 4];
let new_store = store.concat(...store);

const new_filter = store.filter((item) => {
  return item % 2 == 0;
});
console.log(new_filter);

console.log(new_store);
