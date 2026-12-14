document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector) => document.querySelector(selector);

  $("#year").textContent = new Date().getFullYear();

  // Mobile menu
  const toggle = $(".menu-toggle");
  const nav = $("#primary-nav");

  function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.classList.toggle("active", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  }
  const menuIsOpen = () => nav.classList.contains("open");

  toggle.addEventListener("click", () => setMenu(!menuIsOpen()));
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("pointerdown", (event) => {
    if (menuIsOpen() && !nav.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuIsOpen()) {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 651px)").addEventListener("change", () => setMenu(false));

  // Enquiry form
  const form = $("#quote-form");
  const review = $("#review-panel");
  const preview = $("#enquiry-preview");
  const status = $("#copy-status");
  const boxes = [...form.querySelectorAll('input[name="services"]')];
  const fields = form.elements;
  const value = (name) => fields[name].value.trim();
  const selected = () => boxes.filter((box) => box.checked).map((box) => box.value);

  function showForm() {
    review.hidden = true;
    form.hidden = false;
  }

  function updateEventFields() {
    $("#event-fields").hidden = !selected().includes("Event security");
  }

  // "Add to enquiry" buttons tick the box without clearing other choices
  document.querySelectorAll(".add-service").forEach((button) => {
    button.addEventListener("click", () => {
      const box = boxes.find((item) => item.value === button.dataset.service);
      box.checked = true;
      box.dispatchEvent(new Event("change", { bubbles: true }));
      showForm();
      $("#contact").scrollIntoView();
      box.focus({ preventScroll: true });
    });
  });

  // Keep button labels in step with the checkboxes
  function syncButtons() {
    document.querySelectorAll(".add-service").forEach((button) => {
      const added = selected().includes(button.dataset.service);
      button.firstChild.textContent = added ? "Added to enquiry " : "Add to enquiry ";
      button.querySelector("span").textContent = added ? "✓" : "+";
    });
  }

  boxes.forEach((box) => box.addEventListener("change", () => {
    updateEventFields();
    syncButtons();
    $("#services-error").textContent = "";
  }));

  const emailOk = (text) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text);
  // South African numbers (0XXXXXXXXX or +27XXXXXXXXX) or other international numbers
  const phoneOk = (text) => {
    const digits = text.replace(/[\s()-]/g, "");
    return /^(0\d{9}|\+27\d{9}|\+(?!27)\d{8,14})$/.test(digits);
  };

  function validate() {
    const problems = [];
    const servicesError = $("#services-error");
    const contactError = $("#contact-error");
    servicesError.textContent = "";
    contactError.textContent = "";
    [...fields].forEach((field) => {
      field.removeAttribute("aria-invalid");
      if (field.setCustomValidity) field.setCustomValidity("");
    });

    const fail = (field, message, box) => {
      field.setAttribute("aria-invalid", "true");
      if (box) box.textContent = message;
      else field.setCustomValidity(message);
      problems.push(field);
    };

    if (!selected().length) fail(boxes[0], "Choose at least one service.", servicesError);
    if (!value("name")) fail(fields.name, "Enter your name.");
    if (!value("suburb")) fail(fields.suburb, "Enter your suburb or town.");

    const email = value("email");
    const phone = value("phone");
    if (!email && !phone) fail(fields.email, "Enter an email address or a phone number.", contactError);
    else if (email && !emailOk(email)) fail(fields.email, "Check the email address.", contactError);
    else if (phone && !phoneOk(phone)) fail(fields.phone, "Check the phone number, e.g. 067 123 4567.", contactError);

    if (selected().includes("Event security") && !fields.guestCount.validity.valid) {
      fail(fields.guestCount, "Enter a whole number of guests from 1 to 100000.");
    }

    if (problems.length) {
      problems[0].focus();
      problems[0].reportValidity();
    }
    return !problems.length;
  }

  // Clear a field's error as soon as the visitor edits it
  form.addEventListener("input", (event) => {
    event.target.removeAttribute("aria-invalid");
    event.target.setCustomValidity?.("");
    if (["email", "phone"].includes(event.target.name)) $("#contact-error").textContent = "";
  });

  function buildMessage() {
    const isEvent = selected().includes("Event security");
    const lines = [
      "Hello Milo Security Services,",
      "",
      "I would like to request a quote.",
      "",
      `Services: ${selected().join(", ")}`,
      `Name: ${value("name")}`,
      `Suburb or town: ${value("suburb")}`,
    ];
    const optional = [
      ["Organisation", value("organisation")],
      ["Email", value("email")],
      ["Phone", value("phone")],
      ["Event date", isEvent ? value("eventDate") : ""],
      ["Expected guests", isEvent ? value("guestCount") : ""],
    ];
    optional.forEach(([label, text]) => text && lines.push(`${label}: ${text}`));
    if (value("message")) lines.push("", "Details:", value("message"));
    return lines.join("\n");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // never put form entries in the URL
    if (!validate()) return;

    const message = buildMessage();
    const subject = `Quote request: ${selected().join(", ")}`;
    preview.value = message;
    $("#email-draft").href = "mailto:info@milosecurity.co.za" +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(message.replace(/\n/g, "\r\n"))}`;
    status.textContent = "";
    form.hidden = true;
    review.hidden = false;
    review.scrollIntoView();
    $("#email-draft").focus({ preventScroll: true });
  });

  $("#edit-enquiry").addEventListener("click", () => {
    showForm();
    fields.name.focus();
  });

  $("#copy-enquiry").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(preview.value);
      status.textContent = "Copied. Paste it into an email to info@milosecurity.co.za and press Send.";
    } catch {
      preview.focus();
      preview.select();
      status.textContent = "Copying was blocked. The message is selected, so copy it manually.";
    }
  });

  // Hide the floating WhatsApp button while the contact section is on screen
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      $("#whatsapp-float").classList.toggle("is-hidden", entry.isIntersecting);
    }).observe($("#contact"));
  }

  updateEventFields();
  syncButtons();
  // The button is disabled in the HTML so nothing can submit if this script fails
  $(".form-submit").disabled = false;
});
