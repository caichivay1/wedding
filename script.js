// AOS
AOS.init({
  duration: 1000,
  once: true
});

// PRELOADER
window.onload = () => {
  document.getElementById('preloader').style.display = 'none';
};

// MUSIC
let isPlaying = false;
const music = document.getElementById('bgMusic');

function toggleMusic() {
  if (!isPlaying) {
    music.play();
  } else {
    music.pause();
  }
  isPlaying = !isPlaying;
}
//countdown
const weddingDate = new Date("2026-01-22T09:30:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const diff = weddingDate - now;

  if (diff <= 0) return;

  document.getElementById("days").innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
  document.getElementById("hours").innerText = Math.floor((diff / (1000 * 60 * 60)) % 24);
  document.getElementById("minutes").innerText = Math.floor((diff / (1000 * 60)) % 60);
  document.getElementById("seconds").innerText = Math.floor((diff / 1000) % 60);
}, 1000);
//anh   footer
const images = document.querySelectorAll(".love-img");
const lightbox = document.getElementById("albumLightbox");
const lbImg = document.querySelector(".lb-image");
const closeBtn = document.querySelector(".lb-close");
const nextBtn = document.querySelector(".lb-next");
const prevBtn = document.querySelector(".lb-prev");

let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  lbImg.src = images[index].src;
  lightbox.classList.add("active");
}

images.forEach((img, index) => {
  img.addEventListener("click", () => openLightbox(index));
});

closeBtn.onclick = () => lightbox.classList.remove("active");

nextBtn.onclick = () => {
  currentIndex = (currentIndex + 1) % images.length;
  lbImg.src = images[currentIndex].src;
};

prevBtn.onclick = () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  lbImg.src = images[currentIndex].src;
};

document.addEventListener("keydown", e => {
  if (e.key === "Escape") lightbox.classList.remove("active");
  if (e.key === "ArrowRight") nextBtn.click();
  if (e.key === "ArrowLeft") prevBtn.click();
});
// loi chuc mung
const API_URL = "https://script.google.com/macros/s/AKfycby_bjRNtOON6ntCPz5alyNHDK9Y6qYFguLq6apGNF6NHLUTztT6LfCK-P5YOvQld1DI7g/exec";

const form = document.getElementById("wishForm");
const wishesList = document.getElementById("wishesList");
const petalContainer = document.getElementById("petalContainer");
const tingSound = document.getElementById("tingSound");

document.addEventListener("DOMContentLoaded", loadWishes);

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = guestName.value.trim();
    const wish = guestWish.value.trim();
    if (!name || !wish) return;

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, wish })
    });

    playSound();
    createPetals();
    form.reset();
    loadWishes(); // load lại danh sách
});


/* ===== DOM ===== */
function addWishToDOM(data) {
    const div = document.createElement("div");
    div.className = "wish-item";

    div.innerHTML = `
        <strong>${data.name}</strong>
        <p>${data.wish}</p>
        <div class="wish-time">${formatTime(data.time)}</div>
    `;

    wishesList.prepend(div);
}

/* ===== TIME ===== */
function formatTime(time) {
    return new Date(time).toLocaleString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    });
}

/* ===== STORAGE ===== */
function saveWish(wish) {
    const wishes = JSON.parse(localStorage.getItem("weddingWishes")) || [];
    wishes.unshift(wish);
    localStorage.setItem("weddingWishes", JSON.stringify(wishes));
}

async function loadWishes() {
    wishesList.innerHTML = "";

    const res = await fetch(API_URL);
    const data = await res.json();

    data.reverse().forEach((wish, i) => {
        setTimeout(() => addWishToDOM(wish), i * 120);
    });
}
document.addEventListener("DOMContentLoaded", loadWishes);


/* ===== SVG PETAL ===== */
function createPetals() {
    for (let i = 0; i < 14; i++) {
        const petal = document.createElement("div");
        petal.className = "petal";

        petal.style.left = Math.random() * 100 + "vw";
        petal.style.animationDuration =
            3 + Math.random() * 2 + "s, " +
            1.5 + Math.random() + "s";

        const gid = Math.random().toString(36).substring(2);

        petal.innerHTML = `
        <svg viewBox="0 0 64 64" width="100%" height="100%">
            <defs>
                <linearGradient id="${gid}" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#ffd6e8"/>
                    <stop offset="100%" stop-color="#f4a6c1"/>
                </linearGradient>
            </defs>
            <path
                d="M32 4
                   C20 18 8 28 8 42
                   c0 10 8 18 24 18
                   s24-8 24-18
                   C56 28 44 18 32 4z"
                fill="url(#${gid})"
            />
        </svg>
        `;

        petalContainer.appendChild(petal);
        setTimeout(() => petal.remove(), 6000);
    }
}

/* ===== SOUND ===== */
function playSound() {
    tingSound.currentTime = 0;
    tingSound.play();
}
//end loi chuc mung
//message form
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = guestName.value.trim();
  const wish = guestWish.value.trim();
  if (!name || !wish) return;

  try {
    await fetch(API_URL, {
  method: "POST",
  mode: "no-cors",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ name, wish })
});

    // hiệu ứng & sound
    playSound();
    createPetals();

    // reset form
    form.reset();

    // show success message
    showMessage("💖 Gửi lời chúc thành công. Cảm ơn bạn!", "success");

    // reload comment
    loadWishes();

  } catch (err) {
    showMessage("❌ Có lỗi xảy ra, vui lòng thử lại!", "error");
  }
});

//show message
function showMessage(text, type = "success") {
  formMessage.textContent = text;
  formMessage.className = `form-message show ${type}`;

  setTimeout(() => {
    formMessage.classList.remove("show");
  }, 3000);
}
