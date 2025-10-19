document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const menuIcon = document.getElementById("menu-icon");

  if (menuToggle && navLinks && menuIcon) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      const isExpanded = navLinks.classList.contains("open");
      menuToggle.setAttribute("aria-expanded", isExpanded);

      if (isExpanded) {
        menuIcon.classList.remove("fa-bars");
        menuIcon.classList.add("fa-times");
      } else {
        menuIcon.classList.remove("fa-times");
        menuIcon.classList.add("fa-bars");
      }
    });
  }

  const containerWrapper = document.querySelector(
    ".testimonials-container-wrapper"
  );
  const container = document.querySelector(".testimonials-container");
  const cards = document.querySelectorAll(".testimonial-card");
  const prevBtn = document.querySelector(".prev-btn");
  nextBtn = document.querySelector(".next-btn");

  if (containerWrapper && container && cards.length > 0 && prevBtn && nextBtn) {
    let currentIndex = 0;

    const getCardsPerView = () => {
      if (window.innerWidth <= 768) {
        return 1;
      } else if (window.innerWidth <= 1200) {
        return 2;
      } else {
        return 3;
      }
    };

    const getMaxIndex = (cardsCount, cardsPerView) => {
      return Math.max(0, cardsCount - cardsPerView);
    };

    const updateSlider = () => {
      if (cards.length === 0) return;

      const cardWidth = cards[0].offsetWidth;
      const gapStyle = window.getComputedStyle(container).gap;
      const gap = gapStyle ? parseFloat(gapStyle) : 0;
      const cardFullWidth = cardWidth + gap;

      const cardsPerView = getCardsPerView();
      const maxIndex = getMaxIndex(cards.length, cardsPerView);

      currentIndex = Math.min(currentIndex, maxIndex);
      currentIndex = Math.max(0, currentIndex);

      const offset = -currentIndex * cardFullWidth;
      container.style.transform = `translateX(${offset}px)`;

      prevBtn.disabled = currentIndex <= 0;
      nextBtn.disabled = currentIndex >= maxIndex;

      prevBtn.setAttribute("aria-disabled", prevBtn.disabled);
      nextBtn.setAttribute("aria-disabled", nextBtn.disabled);
    };

    prevBtn.addEventListener("click", () => {
      const cardsPerView = getCardsPerView();
      currentIndex = Math.max(0, currentIndex - cardsPerView);
      updateSlider();
    });

    nextBtn.addEventListener("click", () => {
      const cardsPerView = getCardsPerView();
      currentIndex = Math.min(
        getMaxIndex(cards.length, cardsPerView),
        currentIndex + cardsPerView
      );
      updateSlider();
    });

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        updateSlider();
      }, 200);
    });

    // Initial setup
    updateSlider();
  }

  const emailForm = document.getElementById("email-form");
  const formMessage = document.getElementById("form-message");

  if (emailForm && formMessage) {
    emailForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("email-input");
      const email = emailInput.value;

      if (email && email.includes("@") && email.includes(".")) {
        formMessage.textContent = `Thank you for joining, ${email}! We'll be in touch.`;
        formMessage.style.color = "#1f392c";
        emailInput.value = "";
      } else {
        formMessage.textContent = "Please enter a valid email address.";
        formMessage.style.color = "red";
      }
    });
  }
});
