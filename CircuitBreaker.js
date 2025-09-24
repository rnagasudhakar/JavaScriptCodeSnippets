const testFunction = () => {
  let count = 0;

  return function () {
    count++;
    if (count < 4) {
      throw "failed";
    } else {
      return "hello";
    }
  };
};

function circuitBreaker(callBack, retrires, timeLimit) {
  let retryCount = 0;
  let startingHaltedTime = null;
  let isHalted = false;
  return function () {
    if (retryCount === retrires) {
      if (!startingHaltedTime) {
        startingHaltedTime = Date.now();
      }
      isHalted = true;
    }
    if (isHalted && Date.now() - startingHaltedTime <= timeLimit) {
      console.error("Service unavailable");
      return;
    }

    if (isHalted) {
      isHalted = false;
      retryCount = 0;
      startingHaltedTime = null;
    }

    try {
      const result = callBack();
      retryCount = 0;
      return result;
    } catch {
      console.error("error");
      retryCount++;
    }
  };
}

let t = testFunction();
let c = circuitBreaker(t, 3, 200);

c();
c();
c();

c();
c();
c();
c();
c();

setTimeout(() => {
  console.log(c());
}, 300); // "hello";
