const loader = document.getElementById("pageLoader");
const header = document.getElementById("siteHeader");
const cursorGlow = document.querySelector(".cursor-glow");
const revealElements = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");

// loader
window.addEventListener("load", () => {
  setTimeout(() => {
    document.body.classList.add("loaded");
  }, 700);
});

// sticky header state
window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// cursor glow
window.addEventListener("mousemove", (e) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

// reveal on scroll
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  { threshold: 0.14 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// animated counters
const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;
      const target = Number(counter.dataset.target);
      const duration = 1600;
      const startTime = performance.now();

      const updateCount = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const value = Math.floor(progress * target);

        if (target >= 1000) {
          counter.textContent = value.toLocaleString();
        } else {
          counter.textContent = value;
        }

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          if (target === 98) counter.textContent = "98%";
          else if (target >= 1000) counter.textContent = target.toLocaleString();
          else if (target === 12) counter.textContent = "12+";
          else counter.textContent = target;
        }
      };

      requestAnimationFrame(updateCount);
      observer.unobserve(counter);
    });
  },
  { threshold: 0.5 }
);

counters.forEach((counter) => counterObserver.observe(counter));

// before / after slider
const beforeAfter = document.getElementById("beforeAfter");
const afterImg = document.getElementById("afterImg");
const sliderLine = document.getElementById("sliderLine");

if (beforeAfter && afterImg && sliderLine) {
  let isDragging = false;

  const moveSlider = (clientX) => {
    const rect = beforeAfter.getBoundingClientRect();
    let x = clientX - rect.left;
    x = Math.max(0, Math.min(x, rect.width));
    const percent = (x / rect.width) * 100;

    afterImg.style.width = `${percent}%`;
    sliderLine.style.left = `${percent}%`;
  };

  const startDrag = () => {
    isDragging = true;
    document.body.style.userSelect = "none";
  };

  const stopDrag = () => {
    isDragging = false;
    document.body.style.userSelect = "";
  };

  sliderLine.addEventListener("mousedown", startDrag);
  window.addEventListener("mouseup", stopDrag);
  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    moveSlider(e.clientX);
  });

  sliderLine.addEventListener("touchstart", startDrag, { passive: true });
  window.addEventListener("touchend", stopDrag);
  window.addEventListener("touchmove", (e) => {
    if (!isDragging) return;
    moveSlider(e.touches[0].clientX);
  }, { passive: true });

  beforeAfter.addEventListener("click", (e) => {
    moveSlider(e.clientX);
  });
}