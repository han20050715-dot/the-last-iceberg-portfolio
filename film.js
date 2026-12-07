const reel = document.getElementById("gameplay-reel");
const sunset = document.getElementById("short");

reel.addEventListener("play", () => sunset.pause());
sunset.addEventListener("play", () => reel.pause());

const cues = document.querySelector(".reel-cues");
for (const cue of cues.querySelectorAll("[data-cue]")) {
  cue.addEventListener("click", async () => {
    reel.currentTime = Number(cue.dataset.cue);
    reel.scrollIntoView({ block: "nearest" });
    try {
      await reel.play();
    } catch {
      reel.focus();
    }
  });
}
cues.hidden = false;

const picker = document.getElementById("chapter-tabs");
const chapters = Array.from(document.querySelectorAll(".chapter"));
const tabs = chapters.map((chapter, index) => {
  const tab = document.createElement("button");
  tab.type = "button";
  tab.className = "btn";
  tab.id = "tab-" + chapter.id;
  tab.textContent = chapter.dataset.tab;
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", chapter.id);
  chapter.setAttribute("role", "tabpanel");
  chapter.setAttribute("aria-labelledby", tab.id);
  chapter.tabIndex = 0;
  tab.addEventListener("click", () => selectChapter(index));
  tab.addEventListener("keydown", event => {
    const destinations = {
      ArrowLeft: (index + chapters.length - 1) % chapters.length,
      ArrowRight: (index + 1) % chapters.length,
      Home: 0,
      End: chapters.length - 1
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    const next = destinations[event.key];
    tabs[next].focus();
    selectChapter(next);
  });
  picker.append(tab);
  return tab;
});

function selectChapter(selected) {
  chapters.forEach((chapter, index) => {
    const active = index === selected;
    chapter.hidden = !active;
    tabs[index].setAttribute("aria-selected", String(active));
    tabs[index].tabIndex = active ? 0 : -1;
  });
}

function selectLinkedChapter() {
  const linked = chapters.findIndex(chapter => "#" + chapter.id === location.hash);
  if (linked < 0) return;
  selectChapter(linked);
  chapters[linked].scrollIntoView({block: "nearest"});
}

picker.setAttribute("role", "tablist");
picker.setAttribute("aria-label", "Explore the chapter designs");
selectChapter(0);
picker.hidden = false;
selectLinkedChapter();
window.addEventListener("hashchange", selectLinkedChapter);
