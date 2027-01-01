/**
 * FAQ Accordion:
 * Smoothly opens/closes FAQ panels while keeping ARIA state synchronized.
 */
document.addEventListener("DOMContentLoaded", () => {
  const accordion = document.getElementById("faqAccordion");
  if (!accordion) return;

  const items = accordion.querySelectorAll(".faq-item");

  const setItemState = (item, isOpen) => {
    const trigger = item.querySelector(".faq-trigger");
    const panel = item.querySelector(".faq-panel");
    const questionText = item.querySelector(".faq-question-text");

    item.classList.toggle("is-open", isOpen);
    trigger?.setAttribute("aria-expanded", String(isOpen));
    panel?.setAttribute("aria-hidden", String(!isOpen));

    if (questionText) {
      questionText.classList.toggle("font-semibold", isOpen);
      questionText.classList.toggle("font-medium", !isOpen);
    }
  };

  items.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    trigger?.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");

      items.forEach((otherItem) => {
        if (otherItem !== item && otherItem.classList.contains("is-open")) {
          setItemState(otherItem, false);
        }
      });

      setItemState(item, willOpen);
    });
  });
});
