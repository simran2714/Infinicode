document.addEventListener("DOMContentLoaded", () => {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // Newsletter form validation
  const emailInput = document.querySelector('footer input[type="email"]');
  const subscribeBtn = document.querySelector('footer button');

  if (subscribeBtn) {
    subscribeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please enter a valid email address.");
        emailInput.focus();
      } else {
        alert("Subscribed successfully!");
        emailInput.value = "";
      }
    });
  }

  // Optional: Mobile nav toggle (if you add a mobile menu later)
  // Example:
  // const navToggle = document.querySelector(".menu-toggle");
  // const navMenu = document.querySelector("nav ul");
  // navToggle?.addEventListener("click", () => {
  //   navMenu.classList.toggle("open");
  // });

});
