// =====================
// LOADING SCREEN
// =====================

window.onload = function () {

    setTimeout(() => {

        const loader = document.getElementById("loading");

        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 1000);

    }, 2500);

};

// =====================
// TYPEWRITER EFFECT
// =====================

const text = `

No matter how many birthdays come and go,

you will always be my favorite person ❤️

Thank you for being part of my life,
for your care, support and every beautiful memory.

I hope this year brings happiness,
success and everything you dream of.

Happy Birthday Hemuuu ❤️

`;

let i = 0;

function typing() {

    const element = document.getElementById("typewriter");

    if (!element) return;

    if (i < text.length) {

    element.innerHTML += text.charAt(i);

    i++;

    setTimeout(typing, 40);

}
else{

    document.getElementById("nextBtnContainer").style.display = "block";

}

}

typing();

// =====================
// FLOATING HEARTS
// =====================

setInterval(() => {

    const heart = document.createElement("div");

    heart.classList.add("floating-heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 8000);

}, 1200);

// =====================
// MUSIC BUTTON
// =====================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

if (musicBtn && music) {

    musicBtn.addEventListener("click", () => {

        if (music.paused) {

            music.play();

            musicBtn.innerHTML = "🎵";

        } else {

            music.pause();

            musicBtn.innerHTML = "🔇";

        }

    });

    // Helps on browsers that block autoplay
    document.addEventListener("click", () => {

        if (music.paused) {
            music.play().catch(() => {});
        }

    }, { once: true });

}

// =====================
// GIFT BOX + CONFETTI
// =====================
function openGift(){

document.querySelector(".gift-box").style.display = "none";

document.getElementById("giftReveal").style.display = "flex";

confetti({
particleCount:400,
spread:180,
origin:{
y:0.6
}
});

}

