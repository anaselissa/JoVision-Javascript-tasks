function twoDigits(num) {
    return String(num).padStart(2, "0");
}

function getTime() {
    let now = new Date();
    let hours = twoDigits(now.getHours());
    let minutes = twoDigits(now.getMinutes());
    let seconds = twoDigits(now.getSeconds());
    return hours + ":" + minutes + ":" + seconds;
}

function showTime() {
    const clock = document.getElementById("clock");

    if (clock === null) {
        console.error("Element with id 'clock' was not found");
        return;
    }
    clock.textContent = getTime();
}

function startClock() {
    showTime();
    setInterval(showTime, 1000);
}

startClock();