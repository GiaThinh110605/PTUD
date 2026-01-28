const WORK = 25 * 60;
const BREAK = 5 * 60;

let mode = "work";
let remaining = WORK;
let endTime = null;
let timer = null;

const timeEl = document.getElementById("time");
const modeEl = document.getElementById("mode");
const beep = document.getElementById("beep");

load();
render();

function start() {
    if (timer) return;
    endTime = Date.now() + remaining * 1000;
    timer = setInterval(tick, 1000);
    save(true);
}

function pause() {
    clearInterval(timer);
    timer = null;
    remaining = getRemaining();
    save(false);
}

function reset() {
    clearInterval(timer);
    timer = null;
    mode = "work";
    remaining = WORK;
    endTime = null;
    save(false);
    render();
}

function tick() {
    remaining = getRemaining();
    if (remaining <= 0) {
        switchMode();
    }
    render();
}

function getRemaining() {
    return Math.max(0, Math.round((endTime - Date.now()) / 1000));
}

function switchMode() {
    beep.play();
    mode = mode === "work" ? "break" : "work";
    remaining = mode === "work" ? WORK : BREAK;
    endTime = Date.now() + remaining * 1000;
    save(true);
}

function render() {
    const m = String(Math.floor(remaining / 60)).padStart(2, "0");
    const s = String(remaining % 60).padStart(2, "0");
    timeEl.textContent = `${m}:${s}`;
    modeEl.textContent = mode === "work" ? "Work" : "Break";
}

function save(isRunning) {
    localStorage.setItem("pomodoro", JSON.stringify({
        mode, remaining, endTime, isRunning
    }));
}

function load() {
    const data = JSON.parse(localStorage.getItem("pomodoro"));
    if (!data) return;

    mode = data.mode;
    remaining = data.remaining;
    endTime = data.endTime;

    if (data.isRunning) {
        timer = setInterval(tick, 1000);
    }
}
