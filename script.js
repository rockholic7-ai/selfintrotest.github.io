const sectionLinks = document.querySelectorAll(".nav-link");
const revealTargets = document.querySelectorAll(".reveal");
const sectionTargets = document.querySelectorAll(".content-section[id]");
const contentColumn = document.querySelector(".content-column");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.2,
  }
);

revealTargets.forEach((target) => revealObserver.observe(target));

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const activeId = entry.target.getAttribute("id");

      sectionLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${activeId}`;
        link.classList.toggle("active", isActive);
      });
    });
  },
  {
    rootMargin: "-40% 0px -45% 0px",
    threshold: 0.1,
  }
);

sectionTargets.forEach((section) => navObserver.observe(section));
window.addEventListener("mousemove", (event) => {
  if (!contentColumn) {
    return;
  }

  document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
  document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
});

sectionLinks.forEach((link) => {
  link.addEventListener("click", () => {
    sectionLinks.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealTargets.forEach((target) => target.classList.add("visible"));
  revealObserver.disconnect();
  navObserver.disconnect();
}
