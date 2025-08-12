// Get DOM elements
const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsList = document.getElementById('laps');

// Stopwatch state variables
let startTime;
let updatedTime;
let difference;
let timerInterval;
let running = false;
let lapCounter = 0;
let savedTime = 0;

// Helper function to format time
function formatTime(time) {
    const pad = (num) => (num < 10 ? '0' + num : num);
    const minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((time % (1000 * 60)) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);
    return `${pad(minutes)}:${pad(seconds)}:${pad(milliseconds)}`;
}

// Start the stopwatch
function startStopwatch() {
    if (!running) {
        startTime = new Date().getTime() - savedTime;
        timerInterval = setInterval(updateTime, 10); // Update every 10ms
        running = true;
    }
}

// Pause the stopwatch
function pauseStopwatch() {
    if (running) {
        clearInterval(timerInterval);
        savedTime = new Date().getTime() - startTime;
        running = false;
    }
}

// Reset the stopwatch
function resetStopwatch() {
    clearInterval(timerInterval);
    running = false;
    savedTime = 0;
    lapCounter = 0;
    display.textContent = '00:00:00';
    lapsList.innerHTML = '';
}

// Update the display
function updateTime() {
    updatedTime = new Date().getTime();
    difference = updatedTime - startTime;
    display.textContent = formatTime(difference);
}

// Record a lap
function recordLap() {
    if (running) {
        lapCounter++;
        const lapTime = display.textContent;
        const li = document.createElement('li');
        li.innerHTML = `<span>Lap ${lapCounter}:</span> ${lapTime}`;
        lapsList.appendChild(li);
    }
}

// Add event listeners to buttons
startBtn.addEventListener('click', startStopwatch);
pauseBtn.addEventListener('click', pauseStopwatch);
resetBtn.addEventListener('click', resetStopwatch);
lapBtn.addEventListener('click', recordLap);