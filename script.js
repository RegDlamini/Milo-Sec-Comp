const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("quote-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const body = [
    "Milo Security Services quotation enquiry",
    "",
    `Name: ${form.get("name")}`,
    `Company: ${form.get("company") || "Not provided"}`,
    `Email: ${form.get("email")}`,
    `Phone: ${form.get("phone") || "Not provided"}`,
    `Service: ${form.get("service")}`,
    "",
    "Requirements:",
    form.get("message") || "Not provided"
  ].join("\n");
  const url = `mailto:info@milosecurity.co.za?subject=${encodeURIComponent("Website quotation enquiry")}&body=${encodeURIComponent(body)}`;
  window.location.href = url;
});