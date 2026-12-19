// Contact details
const CONTACT = {
  email: "akinmoladunsola05@gmail.com",
  linkedin: "https://www.linkedin.com/in/akinmoladun-sola-985900436/",
  github: "https://github.com/akinmoladunsola05-glitch"
};

// Update copyright year
const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

// Set contact links
const emailLink = document.getElementById("email-link");
const linkedinLink = document.getElementById("linkedin-link");
const githubLink = document.getElementById("github-link");
const hint = document.getElementById("contact-hint");

if (emailLink) {
  emailLink.href = `mailto:${CONTACT.email}`;
}

if (linkedinLink) {
  linkedinLink.href = CONTACT.linkedin;
}

if (githubLink) {
  githubLink.href = CONTACT.github;
}

if (hint) {
  hint.textContent = "For professional enquiries, use any of the contact links above.";
}

// Mobile navigation
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}
