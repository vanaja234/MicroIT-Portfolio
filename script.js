// Auto Horizontal Scroll for .projects-scroll-container
const scrollContainer = document.querySelector('.projects-scroll-container');
let scrollSpeed = 1; // pixels per frame

function autoScroll() {
  if (scrollContainer) {
    scrollContainer.scrollLeft += scrollSpeed;

    // Reset to start when reaching the end
    if (scrollContainer.scrollLeft + scrollContainer.clientWidth >= scrollContainer.scrollWidth) {
      scrollContainer.scrollLeft = 0;
    }

    requestAnimationFrame(autoScroll);
  }
}

// Typewriter Effect
const roles = ["Full-Stack Developerr", "AI/ML Enthusiastt"];
let currentRole = 0;
let charIndex = 0;
let isDeleting = false;
const typeSpeed = 100;
const deleteSpeed = 50;
const delayBetweenRoles = 2000;

const typewriter = document.getElementById("typewriter");

function type() {
  const currentText = roles[currentRole];

  if (isDeleting) {
    typewriter.textContent = currentText.substring(0, charIndex--);
  } else {
    typewriter.textContent = currentText.substring(0, charIndex++);
  }

  if (!isDeleting && charIndex === currentText.length) {
    isDeleting = true;
    setTimeout(type, delayBetweenRoles);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    currentRole = (currentRole + 1) % roles.length;
    setTimeout(type, 500);
  } else {
    setTimeout(type, isDeleting ? deleteSpeed : typeSpeed);
  }
}

// Start both features when the page is fully loaded
window.onload = () => {
  if (scrollContainer) autoScroll();
  if (typewriter) type();
};
