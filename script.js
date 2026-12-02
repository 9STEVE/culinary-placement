"use strict";

document.querySelectorAll(".menu-toggle").forEach((toggle) => {
  const nav = document.getElementById(toggle.getAttribute("aria-controls"));
  const label = toggle.querySelector(".sr-only");
  if (!nav) return;

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    label.textContent = "Open menu";
    nav.classList.remove("is-open");
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    label.textContent = isOpen ? "Open menu" : "Close menu";
    nav.classList.toggle("is-open", !isOpen);
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
});

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const lightbox = document.querySelector(".lightbox");
if (lightbox instanceof HTMLDialogElement) {
  const image = lightbox.querySelector(".lightbox-image");
  const caption = lightbox.querySelector(".lightbox-caption");

  document.querySelectorAll("[data-lightbox]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const source = trigger.dataset.src;
      const alt = trigger.dataset.alt;
      if (!source || !alt) return;

      image.src = source;
      image.alt = alt;
      caption.textContent = alt;
      lightbox.showModal();
      lightbox.querySelector(".lightbox-close").focus();
    });
  });

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });

}
