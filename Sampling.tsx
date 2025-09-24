const printHelloWorld = () => {
  console.log("Hello World");
};

const sampler = (printHelloWorld, maxCount) => {
  let count = 1;
  return () => {
    console.log(count);
    if (count < maxCount) {
      count++;
    } else {
      printHelloWorld();
      count = 1;
    }
  };
};

const sample = sampler(printHelloWorld, 4);

sample();
sample();
sample();
sample();
sample();
sample();
sample();
sample();
sample();
sample();
sample();
sample();
