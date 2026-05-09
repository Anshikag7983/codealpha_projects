// Smooth scroll (extra support)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});


// Scroll Animation (fade-in effect)
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  let scrollY = window.scrollY;

  sections.forEach(sec => {
    let sectionTop = sec.offsetTop - 300;

    if (scrollY > sectionTop) {
      sec.style.opacity = "1";
      sec.style.transform = "translateY(0)";
    }
  });
});


// Typing Effect (Hero Section)
const text = "Web Developer | Java Learner";
let index = 0;

function typeEffect() {
  if (index < text.length) {
    document.querySelector(".hero p").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 80);
  }
}

// Run typing on load
window.onload = typeEffect;


// Navbar background change on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");

  if (window.scrollY > 50) {
    header.style.background = "#111";
  } else {
    header.style.background = "#222";
  }
});