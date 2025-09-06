/* ====== LINKS & DATA ====== */
const APPS = [
  {
    href: "https://halloweenflashcardsalmaenglish.netlify.app",
    emoji: "🎃",
    title: "Spooky Flashcards",
    note: "(Speaking practice)"
  },
  {
    href: "https://halloweendecoderalmaenglish.netlify.app",
    emoji: "🧩",
    title: "Haunted Decoder",
    note: "(Word & sentence puzzles)"
  },
  {
    href: "https://halloweensolvethebroblem.netlify.app",
    emoji: "👻",
    title: "Solve the Spooky Problem",
    note: "(Critical thinking & discussion)"
  },
  {
    href: "https://halloweenstoryjumblealmaenglish.netlify.app",
    emoji: "🕸️",
    title: "Creepy Storymaker",
    note: "(Sentence building & storytelling)"
  },
  {
    href: "https://halloweenriddlesalmaenglish.netlify.app",
    emoji: "🧛",
    title: "Riddle of the Night",
    note: "(Guessing & logic practice)"
  },
  {
    href: "https://halloweenreading.netlify.app",
    emoji: "📖",
    title: "Haunted Reading Tests",
    note: "(Reading comprehension)"
  },
  {
    href: "https://halloweenspellingbee.netlify.app",
    emoji: "🅰️",
    title: "Spooky Spelling Bee",
    note: "(Spelling practice)"
  }
];

const SKY = {
  emojis: ["🎃"],     // только тыквы
  count: 24,          // сколько летающих эмодзи
  minDur: 14,         // сек
  maxDur: 28,         // сек
  minX: 0, maxX: 100, // vw
};

/* ====== RENDER BUTTONS ====== */
(function renderButtons(){
  const grid = document.getElementById('apps');
  const frag = document.createDocumentFragment();

  APPS.forEach(app => {
    const a = document.createElement('a');
    a.className = 'btn3d huge cta';
    a.href = app.href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', `${app.title} ${app.note}`);

    const e = document.createElement('span');
    e.className = 'cta-emoji';
    e.textContent = app.emoji;

    const t = document.createElement('span');
    t.className = 'cta-title';
    t.textContent = app.title;

    const n = document.createElement('span');
    n.className = 'cta-note';
    n.textContent = app.note;

    a.append(e,t,n);
    frag.appendChild(a);
  });

  grid.appendChild(frag);
})();

/* ====== EMOJI SKY ====== */
(function makeSky(){
  const sky = document.getElementById("emoji-sky");
  const {emojis,count,minDur,maxDur,minX,maxX} = SKY;
  const rand = (a,b)=> a + Math.random()*(b-a);
  const pick = arr => arr[Math.floor(Math.random()*arr.length)];

  for(let i=0;i<count;i++){
    const s = document.createElement("span");
    s.className = "emo";
    s.textContent = pick(emojis);
    const x = rand(minX, maxX).toFixed(2) + "vw";
    const wiggle = (Math.random() < .5 ? -1 : 1) * rand(10, 60);
    const dur = rand(minDur, maxDur).toFixed(2) + "s";
    s.style.setProperty("--x", x);
    s.style.setProperty("--wiggle", wiggle + "px");
    s.style.setProperty("--dur", dur);
    sky.appendChild(s);
  }
})();

/* ====== BLACK & WHITE TOGGLE ====== */
document.getElementById("btn-bw").addEventListener("click", () => {
  document.documentElement.classList.toggle("bw");
});