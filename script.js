"use strict";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

function closeMenu() {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
}

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});

// Close after a visitor chooses a destination in the mobile menu.
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));

// Close when a tap/click happens outside both the menu and its toggle.
document.addEventListener("pointerdown", event => {
  if (!nav.classList.contains("open")) return;
  if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});

// A deliberate scroll means the visitor has moved on from the open menu.
window.addEventListener("scroll", () => {
  if (nav.classList.contains("open")) closeMenu();
}, { passive: true });

// Support keyboard users too.
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    closeMenu();
    menuButton.focus();
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("quote-form");
const reviewPanel = document.getElementById("review-panel");
const preview = document.getElementById("enquiry-preview");
const emailDraft = document.getElementById("email-draft");
const copyButton = document.getElementById("copy-enquiry");
const editButton = document.getElementById("edit-enquiry");
const copyStatus = document.getElementById("copy-status");
const servicesError = document.getElementById("services-error");
const contactError = document.getElementById("contact-error");
const eventFields = document.getElementById("event-fields");
let enquiryText = "";

function selectedServices() {
  return [...form.querySelectorAll('input[name="services"]:checked')].map(input => input.value);
}
function updateEventFields() {
  const show = selectedServices().includes("Event security");
  eventFields.hidden = !show;
}
form.querySelectorAll('input[name="services"]').forEach(input => input.addEventListener("change", updateEventFields));

// Service cards can add a service to the multi-select form without removing previous choices.
document.querySelectorAll(".add-service").forEach(button => button.addEventListener("click", () => {
  const target = [...form.querySelectorAll('input[name="services"]')].find(input => input.value === button.dataset.service);
  if (target) {
    target.checked = true;
    updateEventFields();
    target.dispatchEvent(new Event("change", { bubbles: true }));
  }
  document.getElementById("contact").scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => target?.focus({ preventScroll: true }), 450);
}));

function getFormData() {
  const data = new FormData(form);
  const services = selectedServices();
  const date = data.get("eventDate");
  const dateText = date ? new Date(`${date}T12:00:00`).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" }) : "Not provided";
  return {
    name: String(data.get("name") || "").trim(),
    suburb: String(data.get("suburb") || "").trim(),
    email: String(data.get("email") || "").trim(),
    phone: String(data.get("phone") || "").trim(),
    organisation: String(data.get("organisation") || "").trim(),
    message: String(data.get("message") || "").trim(),
    services,
    eventDate: dateText,
    guestCount: String(data.get("guestCount") || "").trim()
  };
}
function validate(data) {
  servicesError.textContent = "";
  contactError.textContent = "";
  let valid = true;
  if (!data.services.length) {
    servicesError.textContent = "Please choose at least one service.";
    form.querySelector('input[name="services"]').focus();
    valid = false;
  }
  if (!data.name) {
    document.getElementById("name").setCustomValidity("Please enter your name.");
    document.getElementById("name").reportValidity();
    document.getElementById("name").setCustomValidity("");
    valid = false;
  }
  if (!data.suburb) {
    document.getElementById("suburb").setCustomValidity("Please enter your suburb or town.");
    document.getElementById("suburb").reportValidity();
    document.getElementById("suburb").setCustomValidity("");
    valid = false;
  }
  const emailInput = document.getElementById("email");
  if (data.email && !emailInput.checkValidity()) {
    emailInput.reportValidity();
    valid = false;
  }
  if (!data.email && !data.phone) {
    contactError.textContent = "Please provide an email address or a phone number so the team can reach you.";
    valid = false;
  }
  if (data.phone) {
    const digits = data.phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      contactError.textContent = "Please check the phone number. Spaces and a +27 prefix are accepted.";
      document.getElementById("phone").focus();
      valid = false;
    }
  }
  if (data.services.includes("Event security")) {
    const guestInput = document.getElementById("guest-count");
    if (guestInput.value && !guestInput.checkValidity()) {
      guestInput.reportValidity();
      valid = false;
    }
  }
  return valid;
}
function buildMessage(data) {
  return [
    "MILO SECURITY SERVICES — WEBSITE QUOTATION ENQUIRY",
    "",
    `Name: ${data.name}`,
    `Suburb / town: ${data.suburb}`,
    `Email: ${data.email || "Not provided"}`,
    `Phone: ${data.phone || "Not provided"}`,
    `Company / organisation: ${data.organisation || "Not provided"}`,
    `Services requested: ${data.services.join(", ")}`,
    ...(data.services.includes("Event security") ? [`Event date: ${data.eventDate}`, `Expected guests: ${data.guestCount || "Not provided"}`] : []),
    "",
    "Requirements / additional information:",
    data.message || "Not provided",
    "",
    "Please contact me to confirm availability, scope and quotation details."
  ].join("\n");
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const data = getFormData();
  if (!validate(data)) return;
  enquiryText = buildMessage(data);
  preview.value = enquiryText;
  emailDraft.href = `mailto:info@milosecurity.co.za?subject=${encodeURIComponent("Website quotation enquiry — Milo Security Services")}&body=${encodeURIComponent(enquiryText)}`;
  copyStatus.textContent = "";
  form.hidden = true;
  reviewPanel.hidden = false;
  reviewPanel.scrollIntoView({ behavior: "smooth", block: "start" });
});
editButton.addEventListener("click", () => {
  reviewPanel.hidden = true;
  form.hidden = false;
  copyStatus.textContent = "";
  form.scrollIntoView({ behavior: "smooth", block: "start" });
});
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(enquiryText);
    copyStatus.textContent = "Enquiry copied. You can paste it into your email or webmail.";
  } catch (error) {
    preview.focus();
    preview.select();
    copyStatus.textContent = "Automatic copying is unavailable in this browser. The message is selected; use Copy from your browser menu.";
  }
});

// Keep the floating WhatsApp action out of the way while the enquiry form is visible.
const whatsappFloat = document.getElementById("whatsapp-float");
const contactSection = document.getElementById("contact");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    const visible = entries.some(entry => entry.isIntersecting);
    whatsappFloat.classList.toggle("is-hidden", visible);
  }, { threshold: 0.12 });
  observer.observe(contactSection);
}
