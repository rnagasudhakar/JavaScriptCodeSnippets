function message() {
  console.log("hello world");
}

function sampler(message, count) {
  let call = 0;
  return () => {
    call = call + 1;
    if (call == count) {
      message();
      call = 0;
    }
  };
}

const sample = sampler(message, 4);

sample();
sample();
sample();
sample(); // this will be executed
sample();
sample();
sample();
sample(); // t
