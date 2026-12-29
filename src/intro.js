/**
 * Second half of the opening. index.html paints the name straight away; once
 * the app is ready this parts it, raises the portrait between the two words and
 * lifts the backdrop. The portrait sits exactly over the hero's own, so it
 * stays put while the site appears around it.
 */
const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const EASE_IN_OUT = "cubic-bezier(0.76, 0, 0.24, 1)";

const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));

function addElement(parent, className, styles, text = "") {
  const element = document.createElement("div");
  element.className = className;
  element.textContent = text;
  Object.assign(element.style, styles);
  parent.append(element);
  return element;
}

function partWords(words, portrait, isWide) {
  // Both words shrink together, by whatever the longer one needs.
  const widest = Math.max(...words.map((word) => word.offsetWidth));
  const scale = isWide ? Math.min(1, (portrait.left - 64) / widest) : 1;

  words.forEach((word, index) => {
    const box = word.getBoundingClientRect();
    const centreX = box.left + box.width / 2;
    const centreY = box.top + box.height / 2;
    let x = 0;
    let y = portrait.top / 2 - centreY;

    if (isWide) {
      const side = portrait.left;
      const target = index === 0 ? side / 2 : window.innerWidth - side / 2;
      x = target - centreX;
      y = portrait.top + portrait.height * 0.45 - centreY;
    }

    word.animate(
      { transform: ["none", `translate(${x}px, ${y}px) scale(${scale})`] },
      { duration: 800, easing: EASE_IN_OUT, fill: "forwards" },
    );
  });
}

export async function playIntro() {
  const intro = document.querySelector(".intro");
  if (!intro) return;

  const root = document.documentElement;
  const backdrop = intro.querySelector(".intro-backdrop");
  const words = [...intro.querySelectorAll(".intro-part")];
  const block = (event) => event.preventDefault();
  const finish = () => {
    intro.remove();
    root.classList.remove("intro-active", "intro-wait");
  };

  // From here this runs the show, so the fallback lift in index.html is off.
  backdrop.style.animation = "none";
  intro.addEventListener("wheel", block, { passive: false });
  intro.addEventListener("touchmove", block, { passive: false });

  try {
    let heroImage = null;
    for (let frame = 0; frame < 60 && !heroImage; frame += 1) {
      await nextFrame();
      heroImage = document.querySelector(".hero-portrait img");
    }
    root.classList.add("intro-handoff");

    const letters = [...intro.querySelectorAll(".intro-word span")];
    await Promise.all([
      Promise.race([heroImage.decode().catch(() => {}), wait(2500)]),
      ...letters.flatMap((letter) =>
        letter.getAnimations().map((animation) => animation.finished),
      ),
    ]);

    const portrait = heroImage.getBoundingClientRect();
    const isWide = window.innerWidth >= 1024;
    const rule = (
      isWide ? document.querySelector("main dl") : heroImage
    ).getBoundingClientRect();

    const line = addElement(backdrop, "intro-line", {
      left: `${rule.left}px`,
      width: `${rule.width}px`,
      top: `${portrait.bottom}px`,
    });
    line.animate(
      { transform: ["scaleX(0)", "none"] },
      { duration: 700, easing: EASE_IN_OUT },
    );

    const caption = addElement(backdrop, "intro-caption", {
      left: `${rule.left}px`,
      width: `${rule.width}px`,
      top: `${portrait.bottom + 18}px`,
    });
    [".NET Developer", "Kathmandu, Nepal"].forEach((text) => {
      caption.append(Object.assign(document.createElement("p"), { textContent: text }));
    });
    caption.animate(
      { opacity: [0, 1], transform: ["translateY(8px)", "none"] },
      { duration: 500, delay: 450, easing: EASE_OUT, fill: "backwards" },
    );

    partWords(words, portrait, isWide);

    // Clipped to its own box, so it appears to rise from behind the line.
    const frame = addElement(intro, "intro-portrait", {
      left: `${portrait.left}px`,
      top: `${portrait.top}px`,
      width: `${portrait.width}px`,
      height: `${portrait.height}px`,
    });
    const image = Object.assign(new Image(), { src: heroImage.currentSrc, alt: "" });
    frame.append(image);
    await image.animate(
      { transform: ["translateY(100%)", "none"] },
      { duration: 850, delay: 200, easing: EASE_OUT, fill: "backwards" },
    ).finished;
    await wait(250);

    // After a refresh part-way down there is no hero to hand over to.
    const heroMoved =
      Math.abs(heroImage.getBoundingClientRect().top - portrait.top) > 2 ||
      window.scrollY > 2;
    root.classList.remove("intro-active");
    const lift = [backdrop, ...(heroMoved ? [frame] : [])].map(
      (element) =>
        element.animate(
          { transform: ["none", `translateY(-${window.innerHeight}px)`] },
          { duration: 700, easing: EASE_IN_OUT, fill: "forwards" },
        ).finished,
    );
    backdrop.style.borderRadius = "0 0 1.25rem 1.25rem";
    await Promise.all(lift);
  } finally {
    finish();
  }
}
