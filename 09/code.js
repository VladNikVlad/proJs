const container = document.querySelector(".container-stopwatch");
const buttons = container.querySelectorAll("button");

let start = buttons[0];
let stopWotch = buttons[1];
let reset = buttons[2];

// const stopwatchDisplay = document.querySelector(".stopwatch-display");
const times = document.querySelectorAll(".stopwatch-display span");

let hourEl = times[0];
let minuteEl = times[1];
let secondEl = times[2];

let hour = 0, minute = 0, second = 0;
let intervalHandler, flag = false;

const wotch = document.querySelector(".container-stopwatch");
wotch.classList.toggle("green");
let currentStyle = "green";

start.onclick = () => {
   wotch.classList.remove(currentStyle);
   wotch.classList.toggle("green");
   currentStyle = "green";

    if (!flag) {
        intervalHandler = setInterval(count, 100);
        flag = true
    }
}

stopWotch.onclick = () => {
   wotch.classList.remove(currentStyle);
   wotch.classList.toggle("red");
   currentStyle = "red";

   clearInterval(intervalHandler);
   flag = false;
}

reset.onclick = () => {
   wotch.classList.remove(currentStyle);
   wotch.classList.toggle("silver");
   currentStyle = "silver";

   clearInterval(intervalHandler);
   restTime();
   wievTime();
   flag = false;
}

const count = () => {
    second++;
    if (second === 600) {
         minute++;
         second = 0;
    }
    if (minute === 60){
         hour++;
         minute = 0;
    }
    hour === 24? restTime() : hour;

    wievTime();
}

function wievTime() {
    hourEl.textContent = hour < 10? "0" + hour : hour;
    minuteEl.textContent = minute < 10? "0" + minute : minute;
    secondEl.textContent = second < 100? second < 10? "00" + second : "0" + second : second;
}

function restTime() {
    hour = 0;
    minute = 0;
    second = 0;
}