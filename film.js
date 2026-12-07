const film = document.getElementById("short");
const control = document.getElementById("play");
const text = document.getElementById("play-text");
const icon = document.getElementById("play-icon");

function showPlaybackState() {
  text.textContent = film.ended ? "Replay the film" : film.paused ? "Watch the film" : "Pause film";
  icon.textContent = film.paused || film.ended ? "▶" : "Ⅱ";
}

control.addEventListener("click", async () => {
  if (!film.paused && !film.ended) {
    film.pause();
    return;
  }
  if (film.ended) film.currentTime = 0;
  try {
    await film.play();
    if (window.matchMedia("(max-width:760px)").matches) {
      film.scrollIntoView({block: "nearest"});
    }
  } catch {
    film.focus();
  }
});
for (const event of ["play", "pause", "ended"]) film.addEventListener(event, showPlaybackState);
control.hidden = false;

const gameplay = document.getElementById("gameplay-reel");
gameplay.addEventListener("play", () => film.pause());
film.addEventListener("play", () => gameplay.pause());
