class SDK {
  constructor() {
    this.logEventStore = [];
  }

  logEvent(event) {
    this.logEventStore.push(event);
  }

  processEvent(event) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`Anlaytics sent to ${event}`);
      }, 1000);
    });
  }

  retryEvent(event) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`Failed to send ${event}`);
      }, 1000);
    });
  }

  async send() {
    let count = 1;
    let size = this.logEventStore.length;
    while (count < size) {
      const event = this.logEventStore.shift();
      if (count % 4 == 1 && count > 1) {
        let val = await this.retryEvent(event);
        console.log(val);
      }
      let processValue = await this.processEvent(event);
      console.log(processValue);
      count++;
    }
  }
}

const sdk = new SDK();

sdk.logEvent("event 1");
sdk.logEvent("event 2");
sdk.logEvent("event 3");
sdk.logEvent("event 4");
sdk.logEvent("event 5");
sdk.logEvent("event 6");
sdk.logEvent("event 7");
sdk.logEvent("event 8");
sdk.logEvent("event 9");
sdk.logEvent("event 10");

sdk.send();
