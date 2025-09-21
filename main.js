// Enkel sidbläddring och tangentnavigering
(function(){
  const SLIDES = [
    "index.html",
    "promptteknik.html",
    "verktyg.html",
    "exempel.html",
    "lankar.html"
  ];

  const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const i = Math.max(0, SLIDES.indexOf(path));
  const prev = SLIDES[(i - 1 + SLIDES.length) % SLIDES.length];
  const next = SLIDES[(i + 1) % SLIDES.length];

  const prevEl = document.getElementById("prevBtn");
  const nextEl = document.getElementById("nextBtn");
  if (prevEl) prevEl.href = prev;
  if (nextEl) nextEl.href = next;

  addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") location.href = prev;
    if (e.key === "ArrowRight") location.href = next;
  });
})();

