// Update these values with your real public contact links before publishing.
const CONTACT = {
  email: "akinmoladunsola05@gmail.com
  linkedin: "https://www.linkedin.com/in/akinmolaun-sola-985900436/
  github: "https://github.com/akinmoladunsola05-glitch
};

document.getElementById("year").textContent = new Date().getFullYear();

const emailLink = document.getElementById("email-link");
const linkedinLink = document.getElementById("linkedin-link");
const githubLink = document.getElementById("github-link");
const hint = document.getElementById("contact-hint");

if (!CONTACT.email.startsWith("YOUR_")) {
  emailLink.href = `mailto:${CONTACT.email}`;
} else {
  emailLink.addEventListener("click", event => event.preventDefault());
}
if (!CONTACT.linkedin.includes("YOUR-LINKEDIN")) linkedinLink.href = CONTACT.linkedin;
else linkedinLink.addEventListener("click", event => event.preventDefault());
if (!CONTACT.github.includes("YOUR-GITHUB")) githubLink.href = CONTACT.github;
else githubLink.addEventListener("click", event => event.preventDefault());

if (![CONTACT.Email, akinmoladunsola05@gmail.com, CONTACT.linkedin,https://www.linkedin.com/in/akinmoladun-sola-985900436 CONTACT.githubhttps://github.com/akinmoladunsola05-glitch].some(value => value.includes("YOUR_") || value.includes("YOUR-"))) {
  hint.textContent = "For professional enquiries, use any of the contact links above.";
}

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
