"use strict";

const pages = new Set(["general", "personal"]);
const navLinks = document.querySelectorAll(".nav-links a[data-page]");
const pageElements = document.querySelectorAll(".page");

function activePageFromHash() {
  const hash = window.location.hash.slice(1).toLowerCase();
  return pages.has(hash) ? hash : "general";
}

function showPage(page, scrollToTop = false) {
  pageElements.forEach((element) => {
    element.hidden = element.dataset.page !== page;
  });
  navLinks.forEach((link) => {
    if (link.dataset.page === page) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
  document.title = page === "general"
    ? "Trevor Vaughn"
    : `${page.charAt(0).toUpperCase() + page.slice(1)} — Trevor Vaughn`;
  if (scrollToTop) window.scrollTo({ top: 0, behavior: "instant" });
}

function showPageFromHash(scrollToTop = false) {
  const isNotesLink = window.location.hash.toLowerCase() === "#notes";
  showPage(activePageFromHash(), scrollToTop && !isNotesLink);
  if (isNotesLink) document.getElementById("notes").scrollIntoView({ behavior: "instant" });
}

showPageFromHash();
// Update immediately on clicks and also respond to back/forward hash changes.
navLinks.forEach((link) => {
  link.addEventListener("click", () => showPage(link.dataset.page, true));
});
document.querySelector(".nav-brand").addEventListener("click", () => showPage("general", true));
window.addEventListener("hashchange", () => showPageFromHash(true));

// Focus the main content in the current view.
document.getElementById("skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  document.getElementById("main").focus({ preventScroll: true });
  document.getElementById("main").scrollIntoView({ behavior: "instant" });
});

const workToggle = document.getElementById("work-toggle");
const workHeading = document.getElementById("work-heading");
const workList = document.getElementById("work-list");
const papers = Array.from(workList.children);
const allPapers = [...papers].sort((a, b) =>
  Number(b.dataset.allOrder) - Number(a.dataset.allOrder)
);
workToggle.addEventListener("click", () => {
  const expanded = workToggle.getAttribute("aria-expanded") !== "true";
  workList.append(...(expanded ? allPapers : papers));
  papers.forEach((paper) => { paper.hidden = !expanded && paper.classList.contains("extra-work"); });
  workHeading.textContent = expanded ? "All work" : "Selected work";
  workList.setAttribute("aria-label", expanded ? "All work" : "Selected work");
  workToggle.innerHTML = expanded
    ? 'Show selected work <span aria-hidden="true">↗</span>'
    : 'View all work <span aria-hidden="true">↗</span>';
  workToggle.setAttribute("aria-expanded", String(expanded));
});

// The address is absent from HTML, the initial DOM, and literal JS strings.
// Construct it only after a visitor explicitly requests it. This discourages
// straightforward crawlers, but cannot defeat bots that execute and interact
// with arbitrary JavaScript. A CAPTCHA-protected form is needed for that.
const revealEmail = document.getElementById("reveal-email");
revealEmail.addEventListener("click", () => {
  const reversedBytes = [91, 21, 11, 20, 52, 124, 63, 110, 31, 6, 93, 52, 112, 42, 64, 5];
  const mask = [113, 46, 92, 17, 65, 58, 110];
  const address = reversedBytes.reverse().map((value, index) =>
    String.fromCharCode(value ^ mask[index % mask.length])
  ).join("");
  const link = document.createElement("a");
  link.href = `mailto:${address}`;
  link.textContent = address;
  document.getElementById("email-result").replaceChildren(link);
  revealEmail.remove();
});

document.getElementById("year").textContent = new Date().getFullYear();
