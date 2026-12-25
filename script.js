// Theme toggle with localStorage persistence
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light" || savedTheme === "dark") {
  root.setAttribute("data-theme", savedTheme);
}

themeToggle?.addEventListener("click", () => {
  const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
  const next = current === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// Mobile navigation drawer
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

// Copy email buttons
document.querySelectorAll(".copy-email-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const email = btn.getAttribute("data-email");
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      const label = btn.querySelector(".copy-label") || btn;
      const original = label.textContent;
      label.textContent = "Copied!";
      setTimeout(() => {
        label.textContent = original;
      }, 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
});

// Google Forms submission handler (no email client required)
const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSd1XvDCVHp96SKsqExdJbSorh39Fwwjv_RETXGBBD2f_O2hsw/formResponse";

const contactForm = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
const formStatus = document.getElementById("formStatus");

contactForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("senderName").value.trim();
  const subject = document.getElementById("senderSubject").value.trim();
  const message = document.getElementById("senderMessage").value.trim();

  if (!name || !subject || !message) return;

  const formData = new URLSearchParams();
  formData.append("entry.144584918", name);
  formData.append("entry.1172974570", subject);
  formData.append("entry.436126539", message);

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
  }
  if (formStatus) {
    formStatus.className = "form-note";
    formStatus.textContent = "Sending your message...";
  }

  try {
    await fetch(GOOGLE_FORM_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData.toString(),
    });

    contactForm.reset();
    if (formStatus) {
      formStatus.className = "form-note success";
      formStatus.textContent = "Message sent! Thanks for reaching out.";
    }
  } catch {
    if (formStatus) {
      formStatus.className = "form-note error";
      formStatus.textContent = "Could not send right now. Please try again or email nishantgoyal034@gmail.com.";
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    }
  }
});

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
