/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById("nav-menu"),
  navToggle = document.getElementById("nav-toggle"),
  navClose = document.getElementById("nav-close"),
  navOverlay = document.getElementById("nav-overlay");

/*===== MENU SHOW =====*/
if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
    if (navOverlay) {
      navOverlay.classList.add("active");
    }
    // Prevent body scroll when menu is open
    document.body.style.overflow = "hidden";
  });
}

/*===== MENU HIDDEN =====*/
const hideMenu = () => {
  navMenu.classList.remove("show-menu");
  if (navOverlay) {
    navOverlay.classList.remove("active");
  }
  document.body.style.overflow = "";
};

if (navClose) {
  navClose.addEventListener("click", hideMenu);
}

// Close menu when clicking overlay
if (navOverlay) {
  navOverlay.addEventListener("click", hideMenu);
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll(".nav__link");

const linkAction = () => {
  hideMenu();
};
navLink.forEach((n) => n.addEventListener("click", linkAction));

// Close menu on escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navMenu.classList.contains("show-menu")) {
    hideMenu();
  }
});

/*=============== SWIPER SE-RVICES ===============*/
const swiperServices = new Swiper(".services__swiper", {
  loop: true,
  grabCursor: true,
  spaceBetween: 24,
  slidesPerView: "auto",
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    320: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 24,
    },
    1150: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
  },
});

/*=============== SHOW SCROLL UP ===============*/
const scrollUp = () => {
  const scrollUpElement = document.getElementById("scroll-up");
  if (window.scrollY >= 350) {
    scrollUpElement.classList.add("show-scroll");
  } else {
    scrollUpElement.classList.remove("show-scroll");
  }
};

window.addEventListener("scroll", scrollUp);

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll("section[id]");

const scrollActive = () => {
  const scrollDown = window.scrollY;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight,
      sectionTop = current.offsetTop - 58,
      sectionId = current.getAttribute("id"),
      sectionsClass = document.querySelector(
        ".nav__menu a[href*=" + sectionId + "]"
      );

    if (sectionsClass) {
      if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
        sectionsClass.classList.add("active-link");
      } else {
        sectionsClass.classList.remove("active-link");
      }
    }
  });
};
window.addEventListener("scroll", scrollActive);

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
  origin: "top",
  distance: "80px",
  duration: 1000,
  delay: 200,
  easing: "cubic-bezier(0.4, 0, 0.2, 1)",
  reset: false,
});

// Home section
sr.reveal(".home__content", { origin: "top", distance: "100px", delay: 100 });
sr.reveal(".home__images", {
  origin: "bottom",
  distance: "120px",
  delay: 400,
});
sr.reveal(".home__info", { origin: "left", distance: "60px", delay: 300 });

// About section
sr.reveal(".about__data", { origin: "right", distance: "100px", delay: 200 });
sr.reveal(".about__images", {
  origin: "left",
  distance: "100px",
  delay: 300,
});

// Services section
sr.reveal(".services__data", { origin: "top", distance: "80px", delay: 100 });
sr.reveal(".services__card", {
  origin: "bottom",
  distance: "80px",
  interval: 100,
  delay: 100,
});

// Projects section
sr.reveal(".projects .section__subtitle", { origin: "top", distance: "50px" });
sr.reveal(".projects .section__title", {
  origin: "top",
  distance: "60px",
  delay: 100,
});
sr.reveal(".projects__card", {
  origin: "bottom",
  distance: "100px",
  interval: 150,
  delay: 200,
});

// Contact section
sr.reveal(".contact__img", { origin: "left", distance: "100px", delay: 100 });
sr.reveal(".contact__data", {
  origin: "right",
  distance: "100px",
  delay: 200,
});

// Footer
sr.reveal(".footer__container", { origin: "bottom", distance: "80px", delay: 100 });

/*=============== PARALLAX EFFECT ===============*/
const homeLines = document.querySelector(".home__lines");
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  if (homeLines) {
    homeLines.style.transform = `translateY(${scrolled * 0.2}px) scale(1.1)`;
  }
});

/*=============== SMOOTH SCROLLING FOR NAV LINKS ===============*/
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const headerHeight = document.querySelector(".header").offsetHeight;
      const targetPosition = target.offsetTop - headerHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

/*=============== STAGGERED CARD ANIMATION ON SCROLL ===============*/
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Apply to all cards
document.querySelectorAll(".services__card, .projects__card, .contact__card").forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  card.style.transition = "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)";
  observer.observe(card);
});

/*=============== GLASSMORPHISM HOVER EFFECT ===============*/
document.querySelectorAll(".services__card, .contact__card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.backdropFilter = "blur(20px)";
    this.style.background = "rgba(255, 255, 255, 0.85)";
  });

  card.addEventListener("mouseleave", function () {
    this.style.backdropFilter = "blur(10px)";
    this.style.background = "rgba(255, 255, 255, 0.7)";
  });
});

/*=============== COUNTER ANIMATION ===============*/
const animateCounter = (element, target, duration = 2000) => {
  let start = 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent = target + "+";
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(start) + "+";
    }
  }, 16);
};

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const target = parseInt(entry.target.getAttribute("data-target"));
      animateCounter(entry.target, target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll(".home__info-title").forEach((el) => {
  const text = el.textContent;
  const number = parseInt(text);
  if (!isNaN(number)) {
    el.setAttribute("data-target", number);
    el.textContent = "0";
    counterObserver.observe(el);
  }
});

/*=============== PERFORMANCE OPTIMIZATION ===============*/
// Debounce scroll events
let scrollTimeout;
window.addEventListener("scroll", () => {
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    // Heavy operations here if needed
  }, 50);
});

// Lazy load images
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll("img[data-src]");
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
});

/*=============== FAQ ACCORDION ===============*/
document.querySelectorAll('.faq__question').forEach(question => {
  question.addEventListener('click', () => {
    const item = question.parentElement;
    const isActive = item.classList.contains('active');

    // Close all other FAQ items
    document.querySelectorAll('.faq__item').forEach(otherItem => {
      if (otherItem !== item) {
        otherItem.classList.remove('active');
      }
    });

    // Toggle current item
    if (!isActive) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
});

/*=============== CONTACT FORM ===============*/
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  // Simple validation
  if (!name || !email || !message) {
    alert('Please fill in all required fields.');
    return;
  }

  // Here you would typically send the data to a server
  alert('Thank you for your message! We will get back to you soon.');
  this.reset();
});

/*=============== REQUEST SERVICE FORM ===============*/
document.getElementById('requestForm')?.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('req_name').value;
  const email = document.getElementById('req_email').value;
  const phone = document.getElementById('req_phone').value;
  const service = document.getElementById('req_service').value;
  const details = document.getElementById('req_details').value;

  // Simple validation
  if (!name || !email || !phone || !service || !details) {
    alert('Please fill in all required fields.');
    return;
  }

  // Here you would typically send the data to a server
  alert('Thank you for your service request! Our team will contact you within 24 hours.');
  this.reset();
});

/*=============== SCROLL REVEAL FOR NEW SECTIONS ===============*/
// Add scroll reveal for new sections
sr.reveal('.services__grid .services__card', {
  origin: 'bottom',
  distance: '80px',
  interval: 100,
  delay: 100
});

sr.reveal('.contact__form-container', {
  origin: 'right',
  distance: '100px',
  delay: 200
});

sr.reveal('.request__form-container', {
  origin: 'left',
  distance: '100px',
  delay: 100
});

sr.reveal('.map__container', {
  origin: 'right',
  distance: '100px',
  delay: 200
});

sr.reveal('.faq__item', {
  origin: 'bottom',
  distance: '60px',
  interval: 100,
  delay: 100
});