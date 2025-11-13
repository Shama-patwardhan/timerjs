const minutesLabel = document.getElementById('minutes');
const secondsLabel = document.getElementById('seconds');
const millisecondsLabel = document.getElementById('milliseconds');
const startButton = document.getElementById('startButton');
const stopButton = document.getElementById('stopButton');
const resetButton = document.getElementById('resetButton');
const pauseButton = document.getElementById('pauseButton');
const lapList = document.getElementById('lapList');

let minutes =0;
let seconds =0
let milliseconds =0;
let interval;
startButton.addEventListener('click', startTimer);
stopButton.addEventListener('click', stopTimer);
resetButton.addEventListener('click', resetTimer);
pauseButton.addEventListener('click', pauseTimer);
function startTimer() {
 updateTimer
}

function stopTimer() {

}

function resetTimer() {

}

function pauseTimer() {

}

function updateTimer() {
    milliseconds++;
    if (milliseconds >= 100) {
        milliseconds = 0;
        seconds++;
    if (seconds >= 60) {
        seconds = 0;
        minutes++;
    }
}
displayTimer();
}
function displayTimer() {
    minutesLabel.textContent = milliseconds;
    secondsLabel.textContent =seconds;
    millisecondsLabel.textContent = minutes;
}