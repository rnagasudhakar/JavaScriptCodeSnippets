const fetchWithTimeout = function (url, delay) {
  return new Promise((resolve, reject) => {
    const intervalId = setInterval(() => {
      fetch(url)
        .then((response) => {
          clearInterval(intervalId);
          clearTimeout(timeId);
          resolve(response);
        })
        .catch((reject) => {
          clearInterval(intervalId);
          clearTimeout(timeId);
          reject("error");
        });
    }, delay);
    const timeId = setTimeout(() => {
      clearInterval(intervalId);
      reject("time has taken more");
    }, delay + 1);
  });
};

const fetchWithTimeout1 = function (url, delay) {
  return new Promise((resolve, reject) => {
    const abortController = new AbortController();
    const signal = abortController.signal;
    fetch(url, { signal })
      .then((response) => {
        response
          .json()
          .then((data) => {
            clearTimeout(timeOutId);
            resolve(data);
          })
          .catch((e) => {
            reject(e);
          });
      })
      .catch((e) => {
        reject(e);
      });
    const timeOutId = setTimeout(() => {
      abortController.abort();
    }, delay);
  });
};

fetchWithTimeout("https://jsonplaceholder.typicode.com/todos/1", 1000)
  .then((resp) => {
    console.log(resp);
  })
  .catch((error) => {
    console.log(error);
  });
