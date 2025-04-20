document.addEventListener("DOMContentLoaded", () => {
  // Smooth scroll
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
});

function openModal() {
  document.getElementById('waitlistModal').classList.add('visible');
}

function closeModal() {
  document.getElementById('waitlistModal').classList.remove('visible');
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    const modal = document.getElementById("waitlistModal");
    if (modal.classList.contains("show")) {
      closeModal();
    }
  }
});

document.querySelectorAll('.primary, .download-btn').forEach(btn => {
  btn.addEventListener('click', openModal);
});
