// Observer design pattern is behavourial design pattern
// There will be one publisher and subscribers and subscriber can subscribe or unsubscribe or should get notified

class Publisher {
  constructor() {
    this.observers = [];
  }

  subscribe(subscriber) {
    this.observers.push(subscriber);
  }

  unsubscribe(subscriber) {
    this.observers = this.observers.filter((subscribe) => {
      subscribe !== subscriber;
    });
  }

  notify() {
    this.observers.forEach((observer) => {
      observer.notifyChange();
    });
  }
}

module.exports = Publisher;
