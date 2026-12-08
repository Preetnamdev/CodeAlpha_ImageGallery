const gallery = document.querySelector("#gallery-grid");
const cards = Array.from(gallery.querySelectorAll(".gallery-card"));
const filters = Array.from(document.querySelectorAll(".filter-button"));
const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector(".lightbox-image");
const lightboxTitle = lightbox.querySelector(".lightbox-title");
const lightboxLocation = lightbox.querySelector(".lightbox-location");
const lightboxCounter = lightbox.querySelector(".lightbox-counter");
const closeButton = lightbox.querySelector(".lightbox-close");
const previousButton = lightbox.querySelector(".lightbox-prev");
const nextButton = lightbox.querySelector(".lightbox-next");
const lightboxControls = [closeButton, previousButton, nextButton];
const visibleCount = document.querySelector("#visible-count");
const emptyState = document.querySelector("#empty-state");

let activeCards = cards;
let activeIndex = 0;
let lastFocusedCard = null;

function showPhoto(index) {
  activeIndex = (index + activeCards.length) % activeCards.length;
  const card = activeCards[activeIndex];
  const photo = card.querySelector("img");

  lightboxImage.src = photo.currentSrc || photo.src;
  lightboxImage.alt = photo.alt;
  lightboxTitle.textContent = card.dataset.title;
  lightboxLocation.textContent = card.dataset.location;
  lightboxCounter.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(activeCards.length).padStart(2, "0")}`;
}

function openLightbox(card) {
  activeCards = cards.filter((item) => !item.hidden);
  activeIndex = activeCards.indexOf(card);
  lastFocusedCard = card;
  showPhoto(activeIndex);
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  closeButton.focus();
}

function closeLightbox() {
  if (!lightbox.classList.contains("is-open")) return;

  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
  lightboxImage.src = "";
  lastFocusedCard?.focus();
}

function applyFilter(category) {
  activeCards = cards.filter((card) => category === "all" || card.dataset.category === category);

  cards.forEach((card) => {
    card.hidden = !activeCards.includes(card);
  });

  visibleCount.textContent = activeCards.length;
  emptyState.hidden = activeCards.length > 0;
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((filter) => {
      const isSelected = filter === button;
      filter.classList.toggle("is-active", isSelected);
      filter.setAttribute("aria-pressed", String(isSelected));
    });

    applyFilter(button.dataset.filter);
  });
});

cards.forEach((card) => {
  card.addEventListener("click", () => openLightbox(card));
});

closeButton.addEventListener("click", closeLightbox);
previousButton.addEventListener("click", () => showPhoto(activeIndex - 1));
nextButton.addEventListener("click", () => showPhoto(activeIndex + 1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("is-open")) return;

  if (event.key === "Escape") {
    closeLightbox();
  } else if (event.key === "ArrowLeft") {
    showPhoto(activeIndex - 1);
  } else if (event.key === "ArrowRight") {
    showPhoto(activeIndex + 1);
  } else if (event.key === "Tab") {
    const focusedIndex = lightboxControls.indexOf(document.activeElement);
    const lastControlIndex = lightboxControls.length - 1;

    if (event.shiftKey && focusedIndex === 0) {
      event.preventDefault();
      lightboxControls[lastControlIndex].focus();
    } else if (!event.shiftKey && focusedIndex === lastControlIndex) {
      event.preventDefault();
      lightboxControls[0].focus();
    }
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();