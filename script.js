
// ==========================================
// SECRET PASSWORD
// ==========================================

const SECRET_PASSWORD = "143";

let currentPage = 0;
let currentPhoto = 0;


// ==========================================
// OUR FIVE MEMORIES
// ==========================================

const photos = [
    {
        name: "photo1",
        caption: "U remember this day? How shy u were 🤭❤️"
    },
    {
        name: "photo2",
        caption: "You are my happiness, Jaan 👉👈"
    },
    {
        name: "photo3",
        caption: "Gokarna... Our first pic together 🥹❤️"
    },
    {
        name: "photo4",
        caption: "Our Pagalpann 🤭❤️"
    },
    {
        name: "photo5",
        caption: "OUR RUNNING RACE 😂❤️"
    }
];


// ==========================================
// PASSWORD FUNCTION
// ==========================================

function unlock() {

    const password = document.getElementById("password").value;

    if (password === SECRET_PASSWORD) {

        document.getElementById("error").textContent = "";

        createBurst(25, ["❤️", "💕", "✨"]);

        nextPage(1);

    } else {

        document.getElementById("error").textContent =
            "Wrong password, Jaan. Try again 🥺";
    }
}

document.getElementById("password")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            unlock();
        }
    });


// ==========================================
// PAGE TRANSITIONS
// ==========================================

function nextPage(pageNumber) {

    if (currentPage === 5) {
        document.getElementById("loveVideo").pause();
    }

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    currentPage = pageNumber;

    document.getElementById("page" + pageNumber)
        .classList.add("active");

    window.scrollTo(0, 0);

    createBurst(12, ["❤️", "💕", "💗"]);

    // Crying emoji animation

    if (pageNumber === 2) {
        createBurst(18, ["🥺", "💧", "😭"]);
    }

    // Display photo cards

    if (pageNumber === 4) {
        showPhoto();
    }

    // Final hugs and kisses

    if (pageNumber === 7) {
        kissBurst();
    }
}


// ==========================================
// PHOTO CARD DISPLAY
// ==========================================

function showPhoto(direction = "next") {

    const photo = photos[currentPhoto];

    const image = document.getElementById("memoryPhoto");

    const card = document.getElementById("photoCard");

    const extensions = ["jpeg", "jpg", "png", "webp"];

    let attempt = 0;

    // Automatically detect photo format

    image.onerror = function() {

        attempt++;

        if (attempt < extensions.length) {

            image.src =
                "assets/" + photo.name +
                "." + extensions[attempt];

        } else {

            image.onerror = null;

            image.removeAttribute("src");

            image.alt = "Check filename: " + photo.name;
        }
    };

    image.alt = "Our beautiful memory " + (currentPhoto + 1);

    image.src =
        "assets/" + photo.name + "." + extensions[0];


    // Display romantic caption

    document.getElementById("memoryCaption").textContent =
        photo.caption;


    // Display photo counter

    document.getElementById("photoCount").textContent =
        (currentPhoto + 1) + " / " + photos.length;


    // Card transition animation

    card.classList.remove("slide-next", "slide-prev");

    void card.offsetWidth;

    card.classList.add(
        direction === "next" ? "slide-next" : "slide-prev"
    );


    // Photo indicator dots

    const dots = document.getElementById("photoDots");

    dots.innerHTML = "";

    photos.forEach((item, index) => {

        const dot = document.createElement("span");

        dot.className = "dot";

        if (index === currentPhoto) {
            dot.classList.add("selected");
        }

        dots.appendChild(dot);
    });


    // Show video button after fifth photo

    if (currentPhoto === photos.length - 1) {

        document.getElementById("videoButton")
            .style.display = "block";

    } else {

        document.getElementById("videoButton")
            .style.display = "none";
    }
}


// ==========================================
// NEXT PHOTO
// ==========================================

function nextPhoto() {

    if (currentPhoto < photos.length - 1) {

        currentPhoto++;

        showPhoto("next");

        createBurst(8, ["💕", "❤️", "✨"]);
    }
}


// ==========================================
// PREVIOUS PHOTO
// ==========================================

function previousPhoto() {

    if (currentPhoto > 0) {

        currentPhoto--;

        showPhoto("prev");

        createBurst(8, ["💕", "❤️"]);
    }
}


// ==========================================
// MOBILE SWIPE GESTURES
// ==========================================

let touchStartX = 0;
let touchStartY = 0;

const photoCard = document.getElementById("photoCard");

photoCard.addEventListener("touchstart", event => {

    touchStartX = event.changedTouches[0].screenX;

    touchStartY = event.changedTouches[0].screenY;

}, { passive: true });


photoCard.addEventListener("touchend", event => {

    const touchEndX = event.changedTouches[0].screenX;

    const touchEndY = event.changedTouches[0].screenY;

    const dx = touchEndX - touchStartX;

    const dy = touchEndY - touchStartY;

    if (Math.abs(dx) > Math.abs(dy)) {

        // Swipe left

        if (dx < -45) {
            nextPhoto();
        }

        // Swipe right

        if (dx > 45) {
            previousPhoto();
        }
    }

}, { passive: true });


// ==========================================
// FLOATING BACKGROUND HEARTS
// ==========================================

function floatingHeart() {

    const heart = document.createElement("span");

    const emojis = ["❤️", "💕", "💗", "💖", "✨"];

    heart.className = "floating-heart";

    heart.textContent =
        emojis[Math.floor(Math.random() * emojis.length)];

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        (12 + Math.random() * 20) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    document.getElementById("hearts")
        .appendChild(heart);

    setTimeout(() => heart.remove(), 10500);
}

setInterval(floatingHeart, 650);


// ==========================================
// HEART, HUG AND KISS EXPLOSION
// ==========================================

function createBurst(count, emojis) {

    const container =
        document.getElementById("burstContainer");

    for (let i = 0; i < count; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";

        particle.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        particle.style.left = "50%";

        particle.style.top = "50%";

        particle.style.fontSize =
            (18 + Math.random() * 22) + "px";

        const angle =
            Math.random() * Math.PI * 2;

        const distance =
            80 + Math.random() * Math.max(
                window.innerWidth,
                window.innerHeight
            ) * 0.65;

        const x = Math.cos(angle) * distance;

        const y = Math.sin(angle) * distance;

        particle.style.setProperty("--x", x + "px");

        particle.style.setProperty("--y", y + "px");

        particle.style.setProperty(
            "--r",
            (Math.random() * 100 - 50) + "deg"
        );

        container.appendChild(particle);

        setTimeout(() => particle.remove(), 1800);
    }
}


// ==========================================
// UNLIMITED HUGS AND KISSES FOR JAAN
// ==========================================

function kissBurst() {

    createBurst(50, [
        "💋",
        "🫂",
        "❤️",
        "😘",
        "💕",
        "💗",
        "UMHAAAA 💋",
        "LOVE YOU ❤️",
        "JAAN 🫂"
    ]);

    const message =
        document.getElementById("kissMessage");

    message.textContent =
        "UMHAAAAAAA JAAN 💋";

    message.classList.remove("kiss-pop");

    void message.offsetWidth;

    message.classList.add("kiss-pop");
}
