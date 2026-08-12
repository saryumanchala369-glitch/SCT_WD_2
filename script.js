let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

function updateDisplay() {
    let h = String(hours).padStart(2, '0');
    let m = String(minutes).padStart(2, '0');
    let s = String(seconds).padStart(2, '0');

    document.getElementById("display").innerHTML = h + ":" + m + ":" + s;
}

function watch() {
    seconds++;

    if (seconds == 60) {
        seconds = 0;
        minutes++;
    }

    if (minutes == 60) {
        minutes = 0;
        hours++;
    }

    updateDisplay();
}

function start() {
    if (timer == null) {
        timer = setInterval(watch, 1000);
    }
}

function pause() {
    clearInterval(timer);
    timer = null;
}

function reset() {
    clearInterval(timer);
    timer = null;

    hours = 0;
    minutes = 0;
    seconds = 0;

    updateDisplay();

    document.getElementById("laps").innerHTML = "";
}

function lap() {
    let li = document.createElement("li");
    li.innerHTML = document.getElementById("display").innerHTML;
    document.getElementById("laps").appendChild(li);
}