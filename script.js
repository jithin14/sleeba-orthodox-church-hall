// Sleeba Orthodox Church Hall — configurable contact settings
// Replace these values with the hall's verified official contact details before launch.
const VENUE_CONFIG = {
  whatsappNumber: "", // International format, digits only; e.g. 919876543210
  phoneNumber: "",    // e.g. +919876543210
  emailAddress: ""    // official booking email
};

const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 45);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();

// Progressive reveal: content remains visible when IntersectionObserver is unavailable.
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  document.querySelectorAll(".intro-copy,.space-card,.facility-card,.event-tile,.gallery-item,.enquiry-form").forEach(el => {
    el.classList.add("reveal");
    revealObserver.observe(el);
  });
}

// Gallery filters and accessible lightbox.
const galleryItems = [...document.querySelectorAll(".gallery-item")];
const filters = [...document.querySelectorAll(".filter")];
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(item => item.classList.toggle("active", item === button));
  const filter = button.dataset.filter;
  galleryItems.forEach(item => {
    item.classList.toggle("hidden", filter !== "all" && item.dataset.category !== filter);
  });
}));

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("p");
let activeGalleryIndex = 0;
const visibleGalleryItems = () => galleryItems.filter(item => !item.classList.contains("hidden"));
function showLightbox(index) {
  const items = visibleGalleryItems();
  if (!items.length) return;
  activeGalleryIndex = (index + items.length) % items.length;
  const item = items[activeGalleryIndex];
  lightboxImage.src = item.dataset.full;
  lightboxImage.alt = item.querySelector("img").alt;
  lightboxCaption.textContent = item.querySelector("span").textContent.replace("↗", "").trim();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  lightbox.querySelector(".lightbox-close").focus();
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
galleryItems.forEach(item => item.addEventListener("click", () => showLightbox(visibleGalleryItems().indexOf(item))));
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showLightbox(activeGalleryIndex - 1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => showLightbox(activeGalleryIndex + 1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showLightbox(activeGalleryIndex - 1);
  if (event.key === "ArrowRight") showLightbox(activeGalleryIndex + 1);
});

// Enquiry: never sends automatically. Opens a prefilled WhatsApp chat after validation.
const bookingForm = document.getElementById("booking-form");
const formStatus = bookingForm.querySelector(".form-status");
bookingForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;
  if (!VENUE_CONFIG.whatsappNumber) {
    formStatus.textContent = "Enquiry details are ready, but the official WhatsApp number has not been configured. Add it in script.js before publishing.";
    formStatus.classList.add("warning");
    return;
  }
  const data = new FormData(bookingForm);
  const lines = [
    "Hello, I would like to enquire about Sleeba Orthodox Church Hall.",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Event: ${data.get("event") || "Not specified"}`,
    `Preferred date: ${data.get("date") || "Flexible"}`,
    `Estimated guests: ${data.get("guests") || "Not specified"}`,
    `Email: ${data.get("email") || "Not provided"}`,
    `Message: ${data.get("message") || "Please share availability and venue details."}`
  ];
  const url = `https://wa.me/${VENUE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener,noreferrer");
  formStatus.textContent = "Your WhatsApp enquiry has been prepared in a new tab. Review and send it there.";
  formStatus.classList.remove("warning");
});
