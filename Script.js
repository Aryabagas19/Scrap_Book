/* =========================================================
   MUSIC
========================================================= */

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const musicLabel = document.getElementById("musicLabel");

let playing = false;

if (bgMusic && musicBtn) {

  bgMusic.volume = 0.35;

  musicBtn.addEventListener("click", async () => {

    if (!playing) {

      try {

        await bgMusic.play();

        playing = true;

        musicBtn.classList.add("playing");

        musicLabel.textContent = "Playing";

      } catch (error) {

        console.log("Musik belum dapat diputar.", error);

      }

    } else {

      bgMusic.pause();

      playing = false;

      musicBtn.classList.remove("playing");

      musicLabel.textContent = "Musik";

    }

  });

}


/* =========================================================
   HEART RAIN
========================================================= */

const heartRain = document.getElementById("heartRain");

if (heartRain) {

  const totalHearts = 55;

  for (let i = 0; i < totalHearts; i++) {

    const heart = document.createElement("span");

    heart.className = "falling-heart";

    heart.innerHTML = Math.random() > 0.25 ? "♥" : "♡";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
      (8 + Math.random() * 14) + "px";

    heart.style.animationDuration =
      (5 + Math.random() * 8) + "s";

    heart.style.animationDelay =
      (-Math.random() * 12) + "s";

    heart.style.opacity =
      (0.25 + Math.random() * 0.55);

    heartRain.appendChild(heart);

  }

}


/* =========================================================
   NAVIGATION ACTIVE STATE
========================================================= */

const navLinks = document.querySelectorAll(".nav-link");

const pageSections = document.querySelectorAll(
  "main .section"
);


const observer = new IntersectionObserver(
  (entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        const currentId = entry.target.id;

        navLinks.forEach((link) => {

          const target =
            link.getAttribute("href").substring(1);

          link.classList.toggle(
            "active",
            target === currentId
          );

        });

      }

    });

  },
  {
    threshold: 0.45
  }
);


pageSections.forEach((section) => {

  observer.observe(section);

});


/* =========================================================
   NAV CLICK
========================================================= */

navLinks.forEach((link) => {

  link.addEventListener("click", (event) => {

    const targetId =
      link.getAttribute("href");

    const target =
      document.querySelector(targetId);

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });

});


/* =========================================================
   POLAROID FALLBACK
   Kalau foto belum ada, tetap terlihat bagus
========================================================= */

const photos = document.querySelectorAll(".photo img");

photos.forEach((img, index) => {

  img.addEventListener("error", () => {

    const backgrounds = [
      "linear-gradient(135deg,#e8c7cd,#f5e5e3)",
      "linear-gradient(135deg,#d8e3e6,#f1ddd9)",
      "linear-gradient(135deg,#e8d4c4,#f3e8df)",
      "linear-gradient(135deg,#e2ccd6,#f5e2e5)",
      "linear-gradient(135deg,#ddd9c8,#f1e9d9)",
      "linear-gradient(135deg,#d4e0e5,#ead6da)"
    ];

    img.style.background =
      backgrounds[index % backgrounds.length];

    img.removeAttribute("src");

    const placeholder =
      document.createElement("div");

    placeholder.style.width = "100%";
    placeholder.style.height = "100%";
    placeholder.style.display = "flex";
    placeholder.style.alignItems = "center";
    placeholder.style.justifyContent = "center";
    placeholder.style.fontSize = "40px";
    placeholder.style.color = "#a77b84";

    placeholder.textContent = "♥";

    img.parentElement.appendChild(placeholder);
  });
});