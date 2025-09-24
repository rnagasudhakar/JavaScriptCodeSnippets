class Subscriber {
  constructor(name) {
    this.name = name;
  }
  notifyChange() {
    console.log("Notifing for ", this.name);
  }
}

module.exports = Subscriber;
