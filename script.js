
const pages = document.querySelectorAll(".page");

const gymMusic = document.getElementById("gymMusic");
const finalMusic = document.getElementById("finalMusic");

function stopAllMusic() {
  [gymMusic, finalMusic].forEach(audio => {
    audio.pause();
    audio.currentTime = 0;
  });
}

function playMusic(audio) {
  if (!audio) return;

  const result = audio.play();

  if (result !== undefined) {
    result.catch(error => {
      console.log("پخش آهنگ انجام نشد:", error);
    });
  }
}

function goToPage(number) {
  stopAllMusic();

  pages.forEach(page => {
    page.classList.remove("active");
  });

  const targetPage = document.getElementById("page" + number);

  if (!targetPage) return;

  targetPage.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (number === 2) {
    playMusic(gymMusic);
  }

  if (number === 4) {
    playMusic(finalMusic);
  }
}

function exitSurprise() {
  stopAllMusic();

  pages.forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById("page1").classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// ساخت ستاره‌های پس‌زمینه
const stars = document.getElementById("stars");

for (let i = 0; i < 70; i++) {
  const star = document.createElement("div");

  star.className = "star";

  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 3 + "s";

  stars.appendChild(star);
}
