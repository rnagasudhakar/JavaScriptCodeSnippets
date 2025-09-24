class RouterMiddleWear {
  constructor() {
    this.routerMiddlewear = new Map();
  }

  addRoute(url, value) {
    this.routerMiddlewear.set(url, value);
  }

  callRoute(url) {
    return this.routerMiddlewear.get(url);
  }
}

const router = new RouterMiddleWear();

router.addRoute("/bar", "result");
console.log(router.callRoute("/bar"));
