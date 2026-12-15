// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");

navToggle?.addEventListener("click", () => {
  siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", siteNav.classList.contains("open"));
});

// Close nav on link click (mobile)
siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => siteNav.classList.remove("open"));
});

// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Enquiry form (demo — no backend yet)
const form = document.getElementById("enquiryForm");
const note = document.getElementById("formNote");

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = (data.get("name") || "").toString().trim();
  const phone = (data.get("phone") || "").toString().trim();

  if (!name || !phone) {
    note.textContent = "Please enter your name and phone number.";
    return;
  }

  // Demo behaviour: show success + suggest WhatsApp/call.
  note.textContent =
    `Thanks ${name}! This is a demo form — to actually book, call 096040 57474.`;
  form.reset();
});