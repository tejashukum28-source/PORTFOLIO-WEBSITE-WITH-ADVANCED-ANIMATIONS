const glow = document.getElementById("cursorGlow");
window.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});


function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}


const typingText = document.getElementById("typing");
const roles = ["Web Developer", "UI Designer", "Cyber Security Learner", "Problem Solver"];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (!deleting) {
    typingText.textContent = currentRole.substring(0, charIndex++);
    if (charIndex > currentRole.length) {
      deleting = true;
      setTimeout(typeEffect, 1000);
      return;
    }
  } else {
    typingText.textContent = currentRole.substring(0, charIndex--);
    if (charIndex < 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeEffect, deleting ? 60 : 90);
}
typeEffect();


const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach((box) => {
    const rect = box.getBoundingClientRect();
    if (rect.top < window.innerHeight - 120) {
      box.classList.add("show");

      
      const bars = box.querySelectorAll(".bar div");
      bars.forEach((bar) => {
        bar.style.width = bar.getAttribute("data-width");
      });
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
