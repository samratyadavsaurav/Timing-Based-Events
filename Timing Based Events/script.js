const countDownElement = document.getElementById("countDown");
const resetValueElement = document.querySelector(".resetValue");
const start_btn = document.querySelector(".start-btn");
const stop_btn = document.querySelector(".stop-btn");
const reset_btn = document.querySelector(".reset-btn");
const getTime_btn = document.querySelector(".getTime-btn");
const clearBtn = document.querySelector(".clearTime-btn");
let startCounter = 0;
let intervalId;

const startTimer = () => {
  intervalId = setInterval(() => {
    countDownElement.textContent = startCounter++;
  }, 1000);
};

const stopTimer = () => {
  clearInterval(intervalId);
  getTimerValue();
};

const resetTimer = () => {
  startCounter = 0;
  countDownElement.textContent = startCounter;
  clearInterval(intervalId);
};

const getTimerValue = () => {
  newPara = document.createElement("p");
  newPara.innerText = `The Stop time is ${startCounter - 1}`;
  resetValueElement.append(newPara);
};

const clearTimer = () => {
  resetValueElement.innerHTML = "";
};

start_btn.addEventListener("click", startTimer);
stop_btn.addEventListener("click", stopTimer);
reset_btn.addEventListener("click", resetTimer);
getTime_btn.addEventListener("click", getTimerValue);
clearBtn.addEventListener("click", clearTimer);
