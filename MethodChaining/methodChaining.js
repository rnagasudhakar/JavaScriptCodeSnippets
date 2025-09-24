class UberDriver {
  constructor() {
    console.log("Hello Uber Driver is Online");
    this.queue = [];
    this.isProcessingMessage = false;
  }

  processMessage() {
    if (this.isProcessingMessage) {
      return;
    }
    this.isProcessingMessage = true;
    let timerId;
    if (timerId) {
      clearTimeout(timerId);
    }
    timerId = setTimeout(() => {
      this.processAsynchronous();
    }, 0);
  }

  processAsynchronous() {
    this.isProcessingMessage = true;
    if (this.queue.length === 0) {
      this.isProcessingMessage = false;
      return;
    }
    let promise = this.queue.shift();
    promise().then(() => {
      if (this.queue.length > 0) {
        this.processAsynchronous();
      }
    });
  }

  logMessage(message) {
    return function () {
      return new Promise((resolve) => {
        console.log(message);
        resolve();
      });
    };
  }

  delayMessage(message, time) {
    return function () {
      return new Promise((resolve) => {
        setTimeout(() => {
          console.log(message);
          resolve();
        }, time * 1000);
      });
    };
  }

  pick(user) {
    this.queue.push(this.logMessage(`User ${user} has been picked`));
    this.processMessage();
    return this;
  }

  cofeeBreak(time) {
    // here splicing should happen to keep based on priority
    this.queue.push(this.delayMessage("User is on coffee break", time));
    this.processMessage();
    return this;
  }

  drive(time) {
    this.queue.push(this.delayMessage("Driver is driving", time));
    this.processMessage();
    return this;
  }

  drop(user) {
    this.queue.push(this.logMessage(`${user} has been dropped`));
    this.processMessage();
    return this;
  }

  rest(time) {
    this.queue.push(this.delayMessage("Driver is in offline mode", time));
    this.processMessage();
  }
}

new UberDriver()
  .pick("Test Driver")
  .pick("Rahul")
  .cofeeBreak(3)
  .drive(2)
  .drop("Rahul")
  .drive(4)
  .drop("Test User")
  .rest(10);
