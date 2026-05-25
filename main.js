/**
 * TechUp Portfolio — Main JavaScript
 * Handles: sticky navbar, mobile menu, dropdown, scroll reveal, contact form
 */

(function () {
  "use strict";

  /* ---------- DOM References ---------- */
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const dropdown = document.querySelector(".navbar__dropdown");
  const dropdownTrigger = document.querySelector(".navbar__dropdown-trigger");
  const yearEl = document.getElementById("year");
  const revealEls = document.querySelectorAll(".reveal");
  const navLinks = document.querySelectorAll(".navbar__link, .navbar__dropdown-menu a");

  /* ---------- Footer Year ---------- */
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---------- Sticky Navbar + Glass on Scroll ---------- */
  function handleScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* ---------- Mobile Menu Toggle ---------- */
  function closeMobileMenu() {
    navToggle?.classList.remove("is-active");
    navMenu?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
    navToggle?.setAttribute("aria-label", "Open menu");
    document.body.style.overflow = "";
    dropdown?.classList.remove("is-open");
    dropdownTrigger?.setAttribute("aria-expanded", "false");
  }

  function openMobileMenu() {
    navToggle?.classList.add("is-active");
    navMenu?.classList.add("is-open");
    navToggle?.setAttribute("aria-expanded", "true");
    navToggle?.setAttribute("aria-label", "Close menu");
    document.body.style.overflow = "hidden";
  }

  navToggle?.addEventListener("click", () => {
    const isOpen = navMenu?.classList.contains("is-open");
    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  /* Close menu when a nav link is clicked */
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        closeMobileMenu();
      }
    });
  });

  /* Close menu on resize to desktop */
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMobileMenu();
    }
  });

  /* ---------- Work Dropdown (Mobile + Keyboard) ---------- */
  dropdownTrigger?.addEventListener("click", (e) => {
    /* On desktop, hover handles it; toggle only needed on mobile */
    if (window.innerWidth <= 768) {
      e.preventDefault();
      const isOpen = dropdown.classList.toggle("is-open");
      dropdownTrigger.setAttribute("aria-expanded", String(isOpen));
    }
  });

  /* Close dropdown when clicking outside */
  document.addEventListener("click", (e) => {
    if (dropdown && !dropdown.contains(e.target)) {
      dropdown.classList.remove("is-open");
      dropdownTrigger?.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- Scroll Reveal (Intersection Observer) ---------- */
  if ("IntersectionObserver" in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* Hero / page-header reveals on load */
  window.addEventListener("load", () => {
    document.querySelectorAll(".hero .reveal, .page-hero .reveal, .profile-hero__visual.reveal, .profile-hero__content.reveal").forEach((el, i) => {
      setTimeout(() => el.classList.add("is-visible"), 80 * i);
    });
  });

  /* ---------- Active Nav Link on Scroll ---------- */
  const sections = document.querySelectorAll("section[id]");

  function setActiveLink() {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove("is-active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("is-active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", setActiveLink, { passive: true });

  /* ---------- Expandable Service Cards ---------- */
  const serviceCards = document.querySelectorAll("[data-service-card]");

  function setServiceCardState(card, expanded) {
    const toggle = card.querySelector(".service-card__toggle");
    const details = card.querySelector(".service-card__details");
    const label = toggle?.querySelector(".service-card__toggle-text");

    card.classList.toggle("is-expanded", expanded);
    toggle?.setAttribute("aria-expanded", String(expanded));
    details?.setAttribute("aria-hidden", String(!expanded));
    if (label) label.textContent = expanded ? "Show Less" : "Learn More";
  }

  serviceCards.forEach((card) => {
    const toggle = card.querySelector(".service-card__toggle");
    if (!toggle) return;

    toggle.addEventListener("click", () => {
      const willExpand = !card.classList.contains("is-expanded");

      serviceCards.forEach((other) => setServiceCardState(other, false));
      setServiceCardState(card, willExpand);
    });
  });
})();
