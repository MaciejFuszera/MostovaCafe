const body = document.body;
const langButtons = document.querySelectorAll("[data-lang-button]");
const savedLanguage = localStorage.getItem("mostova-language") || "pl";

function setLanguage(language) {
  body.dataset.lang = language;
  document.documentElement.lang = language;
  localStorage.setItem("mostova-language", language);

  langButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.langButton === language);
  });
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.langButton));
});

setLanguage(savedLanguage);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".section, .hero-card, .swatch").forEach((element) => {
  element.classList.add("reveal");
  revealObserver.observe(element);
});

// 3D Tilt Effect for Hero Card
const heroCard = document.querySelector('.hero-card');

if (heroCard) {
  heroCard.addEventListener('mousemove', (e) => {
    const rect = heroCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Rotate slightly based on mouse position
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    
    heroCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  heroCard.addEventListener('mouseleave', () => {
    heroCard.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  });
}