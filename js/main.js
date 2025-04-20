// Smooth scroll
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });

  // Fade-in animations
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  });

  document.querySelectorAll('.fade-trigger').forEach(section => {
    observer.observe(section);
  });

  // Modal open button
  const modalTriggers = document.querySelectorAll('.primary, .download-btn');
  modalTriggers.forEach(btn => {
    btn.addEventListener('click', openModal);
  });
});

// Modal logic
function openModal() {
  document.getElementById('waitlistModal').classList.add('visible');
}

function closeModal() {
  document.getElementById('waitlistModal').classList.remove('visible');
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    const modal = document.getElementById("waitlistModal");
    if (modal.classList.contains("visible")) {
      closeModal();
    }
  }
});

// Scroll to Top button logic
const scrollBtn = document.getElementById("scrollToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});