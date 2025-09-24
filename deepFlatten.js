const obj = {
  A: "12",
  B: 23,
  C: {
    P: 23,
    O: {
      L: 56,
    },
    Q: [1, 2],
  },
};

let flattenObj = {};

const flatteningObj = (obj, parent) => {
  const keys = Object.keys(obj);
  keys.forEach((key) => {
    const value = obj[key];
    const newParent = parent ? `${parent}.${key}` : key;
    if (typeof value === "object") {
      flatteningObj(obj[key], newParent);
    } else {
      flattenObj = {
        ...flattenObj,
        [newParent]: value,
      };
    }
  });
};

flatteningObj(obj);

console.log(flattenObj);
