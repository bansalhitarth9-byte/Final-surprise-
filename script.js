// =========================
// script.js (Part 3A)
// =========================

// Hide loader after 2.5 seconds
window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
    }, 2500);
});

// Show all hidden sections when the surprise button is clicked
document.getElementById("startBtn").addEventListener("click", () => {

    document.querySelectorAll(".hidden").forEach(section => {
        section.classList.remove("hidden");
    });

    document.getElementById("cakeSection").scrollIntoView({
        behavior: "smooth"
    });

});

// Floating Hearts
const hearts = document.querySelector(".hearts");

function createHeart() {

    const heart = document.createElement("span");

    heart.innerHTML = "💜";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    heart.style.fontSize =
        (18 + Math.random() * 20) + "px";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);

}

setInterval(createHeart, 500);

// Blow Candle
document.getElementById("blowBtn").addEventListener("click", () => {

    const flame =
        document.querySelector(".candle");

    flame.style.opacity = ".3";

    alert("🎉 Happy Birthday Parth! Make a wish! 💜");

});

// Gift Box Surprise
document.getElementById("giftBox").addEventListener("click", () => {

    document.getElementById("giftMessage").innerHTML =
        "🎁 Surprise! Wishing you endless happiness, success and unforgettable memories. Happy Birthday Parth! 💜";

});

// Countdown
const birthday = new Date("August 15, 2026 00:00:00").getTime();

setInterval(() => {

    const now = new Date().getTime();

    const distance = birthday - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60))
        / 1000
    );

    document.getElementById("countdown").innerHTML =
        `${days}d ${hours}h ${minutes}m ${seconds}s`;

}, 1000);
// =========================
// script.js (Part 3B)
// =========================

// Typing Animation
const typingText = document.getElementById("typingText");

if (typingText) {
    const fullText = typingText.innerHTML;
    typingText.innerHTML = "";

    let index = 0;

    function typeLetter() {
        if (index < fullText.length) {
            typingText.innerHTML += fullText.charAt(index);
            index++;
            setTimeout(typeLetter, 30);
        }
    }

    setTimeout(typeLetter, 800);
}

// Quiz Buttons
document.querySelectorAll(".quiz").forEach(btn => {

    btn.addEventListener("click", () => {

        alert("💜 Correct! Parth is the World's Best Friend! 🎉");

    });

});

// Fireworks Button
document.getElementById("fireworks").addEventListener("click", () => {

    for (let i = 0; i < 120; i++) {

        const sparkle = document.createElement("span");

        sparkle.innerHTML = "✨";

        sparkle.style.position = "fixed";
        sparkle.style.left = Math.random() * 100 + "vw";
        sparkle.style.top = Math.random() * 100 + "vh";
        sparkle.style.fontSize = (12 + Math.random() * 24) + "px";
        sparkle.style.pointerEvents = "none";
        sparkle.style.zIndex = "9999";
        sparkle.style.transition = "all 2s ease";

        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.style.transform = "translateY(-120px) scale(2)";
            sparkle.style.opacity = "0";
        }, 50);

        setTimeout(() => {
            sparkle.remove();
        }, 2000);

    }

    alert("🎉🎂 Happy Birthday Parth! Have the most amazing year ahead! 💜");

});

// Fade-in on Scroll
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.15
});

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.8s ease";

    observer.observe(card);

});

console.log("💜 Happy Birthday Parth Website Loaded Successfully! 🎉");