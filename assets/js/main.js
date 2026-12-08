
(function () {
  const cfg = window.AROGYIX_CONFIG || {};

  window.dataLayer = window.dataLayer || [];

  const pushEvent = (event, extra = {}) => {
    window.dataLayer.push({ event, ...extra });
  };

  // Footer year
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Mobile navigation
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.textContent = open ? "✕" : "☰";
    });
  }

  if (nav) {
    nav.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        nav.classList.remove("open");

        toggle?.setAttribute("aria-expanded", "false");
        toggle?.setAttribute("aria-label", "Open menu");

        if (toggle) {
          toggle.textContent = "☰";
        }
      });
    });
  }

  // Phone buttons
  document.querySelectorAll(".js-phone").forEach(link => {
    if (cfg.phoneTel) {
      link.href = "tel:" + cfg.phoneTel;
      link.classList.remove("is-unconfigured");

      const label = link.querySelector(".phone-label");

      if (label && cfg.phoneDisplay) {
        label.textContent = cfg.phoneDisplay;
      }
    } else {
      link.href = "#demo";
    }
  });

  const getPageKey = () => { const path = window.location.pathname; if (path.includes("pharmacy-management-software")) return "pharmacy"; if (path.includes("hospital-management-system")) return "hospital"; if (path.includes("clinic-software")) return "clinic"; return "home"; };

  // WhatsApp buttons
  document.querySelectorAll(".js-whatsapp").forEach(link => {
    if (cfg.whatsappNumber) {
      link.href =
        "https://wa.me/" +
        cfg.whatsappNumber +
        "?text=" +
        encodeURIComponent(((cfg.whatsappMessages || {})[getPageKey()]) || "Hello Arogyix team, I would like to know about your administrative software.");
    } else {
      link.href = "#demo";
    }
  });

  // GTM click tracking
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-track]");

    if (!el) return;

    pushEvent(el.dataset.track, {
      link_text: (el.innerText || "").trim().slice(0, 100),
      link_url: el.href || ""
    });
  });

  // Lead form submission to Google Sheets
  const form = document.getElementById("lead-form");
  const status = document.getElementById("form-status");

  let formStarted = false;

  if (form) {
    form.addEventListener("focusin", () => {
      if (!formStarted) {
        formStarted = true;
        pushEvent("lead_form_start");
      }
    });

    form.addEventListener("submit", async e => {
      e.preventDefault();

      if (status) {
        status.textContent = "";
      }

      if (!form.reportValidity()) return;

      // Check Google Apps Script URL
      if (
        !cfg.formEndpoint ||
        !cfg.formEndpoint.includes("/exec")
      ) {
        if (status) {
          status.textContent =
            "Form setup is incomplete. Please contact our team.";
        }

        pushEvent("lead_form_config_missing");
        return;
      }

      const button = form.querySelector(
        'button[type="submit"]'
      );

      const originalButtonHtml = button ? button.innerHTML : "";

      if (button) {
        button.disabled = true;
        button.textContent = "Sending...";
      }

      try {
        // Convert form fields into URL-encoded data
        const formData = new FormData(form);
        const body = new URLSearchParams();

        for (const [key, value] of formData.entries()) {
          body.append(key, value);
        }

        // Send data to Google Apps Script
        await fetch(cfg.formEndpoint, {
          method: "POST",
          mode: "no-cors",
          body: body
        });

        // This indicates the request was dispatched,
        // not that Google Sheets confirmed the new row.
        pushEvent("lead_form_submit_attempt", {
          form_name: "Arogyix hospital demo request"
        });

        // Redirect to thank-you page
        const sourceUrl = window.location.origin + window.location.pathname + window.location.search;
        window.location.href = "/thank-you.html?from=" + encodeURIComponent(sourceUrl);

      } catch (error) {
        console.error("Form submission error:", error);

        if (status) {
          status.textContent =
            "We couldn't send your enquiry. Please try again or call our team.";
        }

        if (button) {
          button.disabled = false;
          button.innerHTML = originalButtonHtml;
        }
      }
    });
  }

})();
