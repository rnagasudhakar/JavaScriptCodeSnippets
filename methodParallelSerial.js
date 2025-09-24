function A() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(2);
    }, 3000);
  });
}

function B() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(3);
    }, 3000);
  });
}

async function executeSequenceally() {
  let intialTime = Date.now();
  const res1 = await A();
  const res2 = await B();
  let finalTime = Date.now();
  console.log(
    "Time executing in sequencially in ",
    finalTime - intialTime,
    " in",
    res1 + res2
  );
}

async function executeParallely() {
  // we can use promise all also
}

executeSequenceally();

executeParallely();
