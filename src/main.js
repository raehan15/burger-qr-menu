import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Initialize smooth scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// DOM Elements
const loadingScreen = document.getElementById("loading-screen");
const navLinks = document.querySelectorAll(".nav-link");
const menuItems = document.querySelectorAll(".menu-item");
const categoryBtns = document.querySelectorAll(".category-btn");
const addBtns = document.querySelectorAll(".add-btn");

// Loading Animation
function initLoading() {
  const progressBar = document.querySelector(".progress-bar");

  // Progress animation
  gsap.to(progressBar, {
    width: "100%",
    duration: 3,
    ease: "power2.inOut",
  });

  // Hide loading screen
  setTimeout(() => {
    gsap.to(loadingScreen, {
      opacity: 0,
      duration: 0.8,
      ease: "power2.inOut",
      onComplete: () => {
        loadingScreen.style.display = "none";
        initAnimations();
      },
    });
  }, 3200);
}

// Initialize all animations
function initAnimations() {
  // Hero title animation
  gsap.from(".title-line", {
    y: 100,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "back.out(1.7)",
  });

  // Hero subtitle and buttons
  gsap.from(".hero-subtitle, .hero-buttons", {
    y: 50,
    opacity: 0,
    duration: 0.8,
    delay: 0.6,
    ease: "power2.out",
  });

  // Burger animation
  gsap.from(".burger-layer", {
    y: -200,
    opacity: 0,
    duration: 1,
    stagger: 0.1,
    delay: 0.8,
    ease: "bounce.out",
  });

  // Scroll animations
  initScrollAnimations();

  // Menu interactions
  initMenuInteractions();

  // Navigation
  initNavigation();
}

// Scroll-triggered animations
function initScrollAnimations() {
  // Section titles
  gsap.utils.toArray(".section-title").forEach((title) => {
    gsap.from(title, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: title,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
    });
  });

  // Menu items
  gsap.utils.toArray(".menu-item").forEach((item, index) => {
    gsap.from(item, {
      y: 100,
      opacity: 0,
      duration: 0.8,
      delay: index * 0.1,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: item,
        start: "top 85%",
        end: "bottom 15%",
        toggleActions: "play none none reverse",
      },
    });
  });

  // Stats counter animation
  gsap.utils.toArray(".stat-number").forEach((stat) => {
    const finalValue = stat.textContent;
    const numericValue = parseInt(finalValue.replace(/[^\d]/g, ""));

    gsap.from(stat, {
      textContent: 0,
      duration: 2,
      ease: "power2.out",
      snap: { textContent: 1 },
      scrollTrigger: {
        trigger: stat,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
      onUpdate: function () {
        const currentValue = Math.round(this.targets()[0].textContent);
        if (finalValue.includes("K")) {
          stat.textContent = currentValue + "K+";
        } else if (finalValue.includes("★")) {
          stat.textContent = currentValue + "★";
        } else {
          stat.textContent = currentValue + "+";
        }
      },
    });
  });

  // Parallax effects
  gsap.utils.toArray(".hero-burger").forEach((element) => {
    gsap.to(element, {
      y: -50,
      ease: "none",
      scrollTrigger: {
        trigger: element,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  // Flame animation intensity based on scroll
  ScrollTrigger.create({
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true,
    onUpdate: (self) => {
      const progress = self.progress;
      gsap.to(".flame-animation", {
        scale: 1 + progress * 0.5,
        opacity: 0.6 - progress * 0.4,
        duration: 0.3,
      });
    },
  });
}

// Menu interactions
function initMenuInteractions() {
  // Category filtering
  categoryBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.category;

      // Update active button
      categoryBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Filter menu items
      filterMenuItems(category);

      // Button click animation
      gsap.to(btn, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut",
      });
    });
  });

  // Add button interactions
  addBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      // Success animation
      const originalText = btn.innerHTML;
      btn.innerHTML = "✓";
      btn.style.background = "#4CAF50";

      gsap.to(btn, {
        scale: 1.2,
        duration: 0.2,
        yoyo: true,
        repeat: 1,
        ease: "back.out(1.7)",
        onComplete: () => {
          setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = "";
          }, 1000);
        },
      });

      // Add to cart animation (could be connected to actual cart functionality)
      showAddToCartFeedback(btn);
    });
  });

  // Menu item hover effects
  menuItems.forEach((item) => {
    const itemImage = item.querySelector(".item-image img");
    const itemOverlay = item.querySelector(".item-overlay");

    item.addEventListener("mouseenter", () => {
      gsap.to(itemImage, {
        scale: 1.1,
        duration: 0.6,
        ease: "power2.out",
      });

      gsap.to(itemOverlay, {
        opacity: 1,
        duration: 0.4,
        ease: "power2.out",
      });
    });

    item.addEventListener("mouseleave", () => {
      gsap.to(itemImage, {
        scale: 1,
        duration: 0.6,
        ease: "power2.out",
      });

      gsap.to(itemOverlay, {
        opacity: 0,
        duration: 0.4,
        ease: "power2.out",
      });
    });
  });
}

// Filter menu items
function filterMenuItems(category) {
  menuItems.forEach((item) => {
    const itemCategory = item.dataset.category;
    const shouldShow = category === "all" || itemCategory === category;

    if (shouldShow) {
      gsap.to(item, {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: "back.out(1.7)",
        display: "block",
      });
    } else {
      gsap.to(item, {
        opacity: 0,
        scale: 0.8,
        duration: 0.3,
        ease: "power2.inOut",
        onComplete: () => {
          item.style.display = "none";
        },
      });
    }
  });
}

// Add to cart feedback
function showAddToCartFeedback(button) {
  const feedback = document.createElement("div");
  feedback.textContent = "Added to cart!";
  feedback.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #4CAF50;
    color: white;
    padding: 1rem 2rem;
    border-radius: 8px;
    font-weight: 600;
    z-index: 10000;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  `;

  document.body.appendChild(feedback);

  gsap.from(feedback, {
    x: 100,
    opacity: 0,
    duration: 0.5,
    ease: "back.out(1.7)",
  });

  gsap.to(feedback, {
    x: 100,
    opacity: 0,
    duration: 0.5,
    delay: 2,
    ease: "power2.inOut",
    onComplete: () => {
      feedback.remove();
    },
  });
}

// Navigation
function initNavigation() {
  // Smooth scroll to sections
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href");

      if (targetId.startsWith("#")) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          lenis.scrollTo(targetElement, {
            offset: -80,
            duration: 1.5,
          });
        }
      }
    });
  });

  // Update active nav link on scroll
  const sections = document.querySelectorAll("section[id]");

  ScrollTrigger.batch(sections, {
    onEnter: (elements) => {
      const id = elements[0].id;
      updateActiveNavLink(id);
    },
    onLeave: (elements) => {
      const id = elements[0].id;
      if (elements[0].getBoundingClientRect().top < 0) {
        updateActiveNavLink(id);
      }
    },
  });

  // Navbar background on scroll
  ScrollTrigger.create({
    start: "top -80",
    end: 99999,
    toggleClass: {
      className: "scrolled",
      targets: ".nav",
    },
  });
}

// Update active navigation link
function updateActiveNavLink(activeId) {
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${activeId}`) {
      link.classList.add("active");
    }
  });
}

// Particle system for enhanced effects
function createParticles() {
  const particleContainer = document.createElement("div");
  particleContainer.className = "particles";
  particleContainer.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 1;
  `;

  document.body.appendChild(particleContainer);

  for (let i = 0; i < 50; i++) {
    const particle = document.createElement("div");
    particle.style.cssText = `
      position: absolute;
      width: 4px;
      height: 4px;
      background: rgba(255, 140, 66, 0.3);
      border-radius: 50%;
      pointer-events: none;
    `;

    particleContainer.appendChild(particle);

    // Animate particle
    gsap.set(particle, {
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
    });

    gsap.to(particle, {
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      duration: Math.random() * 20 + 10,
      repeat: -1,
      yoyo: true,
      ease: "none",
    });

    gsap.to(particle, {
      opacity: Math.random() * 0.5 + 0.2,
      duration: Math.random() * 3 + 1,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
    });
  }
}

// Mobile menu toggle
function initMobileMenu() {
  const navBurger = document.querySelector(".nav-burger");
  const navMenu = document.querySelector(".nav-menu");

  if (navBurger && navMenu) {
    navBurger.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      navBurger.classList.toggle("active");
    });

    // Close menu when clicking on a link
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        navBurger.classList.remove("active");
      });
    });
  }
}

// Form handling
function initFormHandling() {
  const contactForm = document.querySelector(".contact-form form");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Get form data
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);

      // Show success message
      showFormSuccess();

      // Reset form
      contactForm.reset();
    });
  }
}

// Show form success message
function showFormSuccess() {
  const successMessage = document.createElement("div");
  successMessage.textContent = "Message sent successfully!";
  successMessage.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: #4CAF50;
    color: white;
    padding: 2rem 3rem;
    border-radius: 16px;
    font-weight: 600;
    z-index: 10000;
    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  `;

  document.body.appendChild(successMessage);

  gsap.from(successMessage, {
    scale: 0,
    opacity: 0,
    duration: 0.5,
    ease: "back.out(1.7)",
  });

  gsap.to(successMessage, {
    scale: 0,
    opacity: 0,
    duration: 0.5,
    delay: 3,
    ease: "back.in(1.7)",
    onComplete: () => {
      successMessage.remove();
    },
  });
}

// Scroll indicator
function initScrollIndicator() {
  const scrollIndicator = document.querySelector(".scroll-indicator");

  if (scrollIndicator) {
    ScrollTrigger.create({
      trigger: ".hero",
      start: "top top",
      end: "bottom center",
      onUpdate: (self) => {
        const opacity = 1 - self.progress;
        gsap.to(scrollIndicator, {
          opacity: opacity,
          duration: 0.3,
        });
      },
    });
  }
}

// Performance optimization
function optimizePerformance() {
  // Lazy load images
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

  // Reduce animations on slower devices
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
    gsap.globalTimeline.timeScale(0.5);
  }
}

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  initLoading();
  initMobileMenu();
  initFormHandling();
  initScrollIndicator();
  createParticles();
  optimizePerformance();
});

// Handle window resize
window.addEventListener("resize", () => {
  ScrollTrigger.refresh();
});

// Export for potential external use
export { initAnimations, filterMenuItems, showAddToCartFeedback };
