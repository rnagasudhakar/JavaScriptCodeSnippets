class Calculator {
  result;
  constructor() {
    this.result = 0;
  }

  add(val) {
    this.result = this.result + val;
    return this;
  }

  subtract(val) {
    this.result = this.result - val;
    return this;
  }

  multiply(val) {
    this.result = this.result * val;
    return this;
  }

  divide(val) {
    this.result = this.result / val;
    return this;
  }

  total() {
    return this.result;
  }
}

const result = new Calculator()
  .add(10)
  .multiply(5)
  .subtract(10)
  .divide(3)
  .total();
console.log(result);
