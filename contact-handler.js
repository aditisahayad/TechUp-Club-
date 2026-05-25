/**
 * TechUp — Contact form handler (Formspree)
 * Used on index.html and contact.html
 */

(function () {
  "use strict";

  const SUCCESS_MSG = "Your message has been sent successfully!";
  const ERROR_MSG = "Something went wrong. Please try again or email us directly.";
  const CONFIG_MSG = "Form is not configured yet. Add your Formspree ID in formspree-config.js";

  function getEndpoint() {
    return window.TECHUP_FORMSPREE_URL || "";
  }

  function isConfigured(endpoint) {
    return endpoint && !endpoint.includes("YOUR_FORM_ID");
  }

  function validateForm(form) {
    const name = form.querySelector("[name='name']");
    const email = form.querySelector("[name='email']");
    const message = form.querySelector("[name='message']");

    if (!name?.value.trim() || !email?.value.trim() || !message?.value.trim()) {
      return "Please fill in all fields.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      return "Please enter a valid email address.";
    }

    return null;
  }

  function initContactForm(form) {
    const feedback =
      form.querySelector(".form-feedback") ||
      document.getElementById(form.getAttribute("aria-describedby"));

    if (!feedback) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      feedback.className = "form-feedback";
      feedback.textContent = "";

      const validationError = validateForm(form);
      if (validationError) {
        feedback.textContent = validationError;
        feedback.classList.add("is-error");
        return;
      }

      const endpoint = getEndpoint();
      if (!isConfigured(endpoint)) {
        feedback.textContent = CONFIG_MSG;
        feedback.classList.add("is-error");
        return;
      }

      const submitBtn = form.querySelector('[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";

      const formData = new FormData(form);
      const emailVal = form.querySelector("[name='email']")?.value;
      if (emailVal) {
        formData.set("_replyto", emailVal);
      }
      if (!formData.has("_subject")) {
        formData.set("_subject", "New inquiry — TechUp Portfolio");
      }

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });

        const data = await response.json().catch(() => ({}));

        if (response.ok) {
          feedback.textContent = SUCCESS_MSG;
          feedback.classList.add("is-success");
          form.reset();
        } else {
          feedback.textContent = data.error || ERROR_MSG;
          feedback.classList.add("is-error");
        }
      } catch {
        feedback.textContent = ERROR_MSG;
        feedback.classList.add("is-error");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  document.querySelectorAll("[data-contact-form]").forEach((form) => {
    const endpoint = getEndpoint();
    if (isConfigured(endpoint)) {
      form.setAttribute("action", endpoint);
    }
    initContactForm(form);
  });
})();
