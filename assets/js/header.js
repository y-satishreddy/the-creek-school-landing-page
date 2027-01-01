/**
 * Header behavior:
 * - Sticky header shrink & shadow on scroll
 * - Accessible mobile navigation drawer toggle
 * - Global AOS scroll-animation initialization
 */
document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const closeButtons = mobileNav?.querySelectorAll("[data-menu-close]");
  const navLinks = mobileNav?.querySelectorAll(
    ".mobile-nav-links a, .mobile-nav-cta",
  );

  // Update sticky header appearance on scroll
  const updateStickyHeader = () => {
    if (!header) return;
    const isScrolled = window.scrollY > 40;
    header.classList.toggle("is-scrolled", isScrolled);
    header.classList.toggle("shadow-md", isScrolled);
    header.classList.toggle("border-b", isScrolled);
    header.classList.toggle("border-slate-100", isScrolled);
  };

  window.addEventListener("scroll", updateStickyHeader, { passive: true });
  updateStickyHeader();

  // Mobile drawer controls
  const openMenu = () => {
    if (!mobileNav || !menuToggle) return;
    mobileNav.classList.add("is-open");
    mobileNav.setAttribute("aria-hidden", "false");
    menuToggle.classList.add("is-active");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");
    document.body.classList.add("menu-open");
    mobileNav.querySelector(".menu-close")?.focus();
  };

  const closeMenu = () => {
    if (!mobileNav || !menuToggle) return;
    mobileNav.classList.remove("is-open");
    mobileNav.setAttribute("aria-hidden", "true");
    menuToggle.classList.remove("is-active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    document.body.classList.remove("menu-open");
    menuToggle.focus();
  };

  menuToggle?.addEventListener("click", () => {
    mobileNav?.classList.contains("is-open") ? closeMenu() : openMenu();
  });

  closeButtons?.forEach((button) => button.addEventListener("click", closeMenu));
  navLinks?.forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileNav?.classList.contains("is-open")) {
      closeMenu();
    }
  });

  // Initialize AOS animations globally
  if (window.AOS) {
    window.AOS.init({
      duration: 750,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
      mirror: false,
      anchorPlacement: "top-bottom",
    });
  }
});
