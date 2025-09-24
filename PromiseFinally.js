Promise.prototype.myFinally = function (callback) {
  let promise = this.constructor; // This is kept for if promise is made implemented via custom
  this.then(
    (value) => {
      promise.resolve(callback()).then(() => {
        value;
      });
    },
    (error) => {
      promise.resolve(callback()).then(() => {
        throw error;
      });
    }
  );
};

const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise is resolved");
  }, 500);
});

promise
  .then((val) => {
    console.log(val);
  })
  .catch((err) => {
    console.error(err);
  })
  .myFinally(() => {
    console.log("It is coming in finally");
  });
