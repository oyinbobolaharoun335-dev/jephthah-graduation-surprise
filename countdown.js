
// Set the surprise date: Friday, 4 December 2026, midnight Nigerian time
const unlockDate = new Date("2026-12-04T00:00:00+01:00").getTime();

// Get the countdown elements
const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

function updateCountdown() {
    const now = new Date().getTime();
    const difference = unlockDate - now;

    // When the countdown reaches zero, open the surprise page
    if (difference <= 0) {
        window.location.href = "surprise.html";
        return;
    }

    // Calculate the remaining time
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    // Display the countdown
    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

// Run immediately and update every second
updateCountdown();
setInterval(updateCountdown, 1000);
