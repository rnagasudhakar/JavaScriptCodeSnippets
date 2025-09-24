const inputs = document.querySelectorAll("input");
const button = document.querySelector("button");
const mobileNumber = document.getElementById("mobileNumber");
const timer = document.getElementById("time");

let otp = "";
let userEnteredOtp = "";
let intialTime = 30;
let timerId;

function generateOTP() {
  otp =
    `${Math.floor(Math.random() * 10)}` +
    `${Math.floor(Math.random() * 10)}` +
    `${Math.floor(Math.random() * 10)}` +
    `${Math.floor(Math.random() * 10)}`;
}
function onNavigateBetweenKeys() {
  inputs.forEach((input, index) => {
    const currentInput = input;
    const nextInput = input.nextElementSibling;
    const previousInput = input.previousElementSibling;

    input.addEventListener("keyup", (e) => {
      const x = e.target.value ?? e.target.value % 10;
      e.target.value = x;
      if (userEnteredOtp.length > index) {
        userEnteredOtp = userEnteredOtp.slice(0, -1);
      }
      userEnteredOtp = userEnteredOtp + x;
      if (
        nextInput &&
        nextInput.hasAttribute("disabled") &&
        currentInput.value != ""
      ) {
        nextInput.removeAttribute("disabled", true);
        nextInput.focus();
      }
      if (e.key === "Backspace") {
        if (previousInput) {
          currentInput.value = "";
          currentInput.setAttribute("disabled", true);
          previousInput.focus();
          userEnteredOtp = userEnteredOtp.slice(0, -1);
        }
      }
      if (userEnteredOtp.length > 3) {
        currentInput.blur();
        verifyButton();
      } else {
        toggleButtonStyle();
      }
    });
  });
}

function verifyButton() {
  button.classList.add("active");
  button.addEventListener("click", () => {
    clearInterval(timerId);
    if (userEnteredOtp === otp) {
      alert("OTP is correct");
    } else {
      alert("OTP is not correct");
    }
  });
}

function expireTimer() {
  timerId = setInterval(() => {
    intialTime -= 1;
    timer.innerHTML = intialTime;
  }, 1000);
  if (intialTime < 0) {
    clearInterval(timerId);
  }
}

function toggleButtonStyle() {
  button.classList.remove("active");
}

window.addEventListener("load", () => {
  let x = prompt("Please Enter your mobile number for otp");
  if (x) {
    mobileNumber.innerText = x;
  }
  timer.innerHTML = 30;
  generateOTP();
  console.log(otp);
  onNavigateBetweenKeys();
  expireTimer();
  inputs[0].focus();
});
