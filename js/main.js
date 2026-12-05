/* =========================================================
   Crumb & Co. — main script
   1. Mobile navigation toggle
   2. Menu category filter (menu.html)
   3. Contact form validation (contact.html)
   4. Footer year
   ========================================================= */

/* ---------------------------------------------------------
   FORM SETTINGS
   This site is hosted on GitHub Pages, which cannot run a
   backend. To receive enquiries by email, create a free form
   at https://formspree.io and paste its endpoint below, e.g.
   const FORM_ENDPOINT = "https://formspree.io/f/abcdwxyz";
   While it is empty, the form validates input and shows a
   message explaining that this is a demo.
   --------------------------------------------------------- */
const FORM_ENDPOINT = "";

document.addEventListener("DOMContentLoaded", function () {

  /* 1. Mobile navigation */
  const toggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (toggle && navLinks) {
    toggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen);
      toggle.textContent = isOpen ? "Close" : "Menu";
    });
  }

  /* 2. Menu category filter */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const categories = document.querySelectorAll(".menu-category");

  function showCategory(name) {
    filterButtons.forEach(function (btn) {
      const active = btn.dataset.filter === name;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active);
    });
    categories.forEach(function (cat) {
      cat.classList.toggle("hidden", name !== "all" && cat.id !== name);
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      showCategory(btn.dataset.filter);
    });
  });

  // Allow links such as menu.html#cookies to open one category
  if (filterButtons.length && location.hash) {
    const id = location.hash.substring(1);
    if (document.getElementById(id) && document.getElementById(id).classList.contains("menu-category")) {
      showCategory(id);
    }
  }

  /* 3. Contact form */
  const form = document.getElementById("contact-form");

  if (form) {
    const message = document.getElementById("form-message");

    const rules = {
      name: function (v) { return v.trim().length >= 2 ? "" : "Please enter your name."; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Please enter a valid email address."; },
      phone: function (v) {
        if (v.trim() === "") return ""; // optional
        return /^[0-9+\s-]{10,15}$/.test(v.trim()) ? "" : "Please enter a valid phone number.";
      },
      subject: function (v) { return v ? "" : "Please choose a topic."; },
      message: function (v) { return v.trim().length >= 10 ? "" : "Please write a message of at least 10 characters."; }
    };

    function checkField(name) {
      const input = form.elements[name];
      const error = rules[name](input.value);
      const group = input.closest(".form-group");
      group.classList.toggle("invalid", error !== "");
      group.querySelector(".error-text").textContent = error;
      input.setAttribute("aria-invalid", error !== "");
      return error === "";
    }

    Object.keys(rules).forEach(function (name) {
      form.elements[name].addEventListener("blur", function () { checkField(name); });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      message.className = "form-message";

      const allValid = Object.keys(rules).map(checkField).every(Boolean);
      if (!allValid) {
        message.textContent = "Please fix the highlighted fields.";
        message.className = "form-message error";
        return;
      }

      const name = form.elements.name.value.trim().split(" ")[0];

      // No form service connected yet: demo mode
      if (!FORM_ENDPOINT) {
        message.textContent = "Thanks, " + name + "! Your message looks good. This is a demo website for an academic project, so the form is not connected to an inbox yet and nothing was sent.";
        message.className = "form-message success";
        form.reset();
        return;
      }

      // Form service connected: send the data
      const button = form.querySelector("button[type=submit]");
      button.disabled = true;
      button.textContent = "Sending...";

      fetch(FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      })
        .then(function (response) {
          if (!response.ok) throw new Error("Request failed");
          message.textContent = "Thanks, " + name + "! We've received your message and will reply soon.";
          message.className = "form-message success";
          form.reset();
        })
        .catch(function () {
          message.textContent = "Sorry, something went wrong. Please try again or call us.";
          message.className = "form-message error";
        })
        .finally(function () {
          button.disabled = false;
          button.textContent = "Send message";
        });
    });
  }

  /* 4. Footer year */
  document.querySelectorAll(".year").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
});
