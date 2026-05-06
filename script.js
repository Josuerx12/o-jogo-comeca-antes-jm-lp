// Scroll animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));

// Sticky bar
const stickyBar = document.getElementById("stickyBar");
let lastY = 0;
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  if (y > 600) {
    stickyBar.classList.add("visible");
  } else {
    stickyBar.classList.remove("visible");
  }
  lastY = y;
});

// FAQ toggle
function toggleFaq(btn) {
  const item = btn.closest(".faq-item");
  const isOpen = item.classList.contains("open");
  document
    .querySelectorAll(".faq-item.open")
    .forEach((i) => i.classList.remove("open"));
  if (!isOpen) item.classList.add("open");
}
