
// =====================================
// 1. SELECT OUR WEBSITE ELEMENTS
// =====================================

const surpriseBtn = document.getElementById("surpriseBtn");
const welcomeScreen = document.getElementById("welcome");
const messageScreen = document.getElementById("message");


// =====================================
// 2. CREATE THE CONFETTI EFFECT
// =====================================

function launchConfetti() {

    const canvas = document.createElement("canvas");

    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "9999";

    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = [
        "#D4AF37",
        "#F9E29B",
        "#FFFFFF",
        "#B8860B",
        "#FFD700"
    ];

    const particles = [];

    for (let i = 0; i < 180; i++) {

        particles.push({
            x: Math.random() * canvas.width,
            y: -20 - Math.random() * canvas.height,
            size: Math.random() * 8 + 3,
            speedY: Math.random() * 4 + 2,
            speedX: Math.random() * 6 - 3,
            color: colors[
                Math.floor(Math.random() * colors.length)
            ],
            rotation: Math.random() * 360
        });

    }

    function animateConfetti() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((particle) => {

            ctx.save();

            ctx.translate(particle.x, particle.y);
            ctx.rotate(particle.rotation);

            ctx.fillStyle = particle.color;

            ctx.fillRect(
                -particle.size / 2,
                -particle.size / 2,
                particle.size,
                particle.size
            );

            ctx.restore();

            particle.y += particle.speedY;
            particle.x += particle.speedX;
            particle.rotation += 0.05;

        });

        if (particles.some(p => p.y < canvas.height + 20)) {
            requestAnimationFrame(animateConfetti);
        } else {
            canvas.remove();
        }

    }

    animateConfetti();

}


// =====================================
// 3. ADD THE CELEBRATION MUSIC
// =====================================

const celebrationMusic = new Audio("celebration.mp3");

celebrationMusic.loop = true;
celebrationMusic.volume = 0.5;


// =====================================
// 4. THE SURPRISE BUTTON
// =====================================

surpriseBtn.addEventListener("click", function() {

    // Hide the welcome screen
    welcomeScreen.style.display = "none";

    // Reveal the graduation message
    messageScreen.style.display = "block";

    // Launch golden confetti
    launchConfetti();

    // Play the celebration music
    celebrationMusic.play().catch(function(error) {
        console.log("Music could not play:", error);
    });

});

const countdownScreen = document.getElementById("countdownScreen");
const unlockDate = new Date("2026-12-04T00:00:00+01:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const difference = unlockDate - now;

    if (difference <= 0) {
        countdownScreen.style.display = "none";
        welcomeScreen.style.display = "block";
        clearInterval(countdownInterval);
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
const countdownInterval = setInterval(updateCountdown, 1000);
