(function () {
  const cfg = window.AROGYIX_CONFIG || {};
  window.dataLayer = window.dataLayer || [];
  const pushEvent = (event, extra = {}) => window.dataLayer.push({ event, ...extra });

  document.getElementById("year").textContent = new Date().getFullYear();

  // Mobile navigation
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "✕" : "☰";
  });
  if (nav) nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
    if (toggle) toggle.textContent = "☰";
  }));

  // Configure phone and WhatsApp actions only when real client details are supplied.
  document.querySelectorAll(".js-phone").forEach(link => {
    if (cfg.phoneTel) {
      link.href = "tel:" + cfg.phoneTel;
      link.classList.remove("is-unconfigured");
      const label = link.querySelector(".phone-label");
      if (label && cfg.phoneDisplay) label.textContent = cfg.phoneDisplay;
    } else {
      link.href = "#demo";
      link.title = "Client phone number needs to be configured";
    }
  });
  document.querySelectorAll(".js-whatsapp").forEach(link => {
    if (cfg.whatsappNumber) {
      link.href = "https://wa.me/" + cfg.whatsappNumber + "?text=" + encodeURIComponent(cfg.whatsappMessage || "");
    } else {
      link.href = "#demo";
      link.title = "Client WhatsApp number needs to be configured";
    }
  });

  // GTM-friendly click events. These are custom events; create matching GTM triggers later.
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-track]");
    if (!el) return;
    pushEvent(el.dataset.track, { link_text: (el.innerText || "").trim().slice(0, 100), link_url: el.href || "" });
  });

  // Form interaction signals for GTM. A real lead is only sent when a form endpoint is configured.
  const form = document.getElementById("lead-form");
  const status = document.getElementById("form-status");
  let formStarted = false;
  form?.addEventListener("focusin", () => {
    if (!formStarted) { formStarted = true; pushEvent("lead_form_start"); }
  });

  form?.addEventListener("submit", async e => {
    e.preventDefault();
    status.textContent = "";
    if (!form.reportValidity()) return;
    if (!cfg.formEndpoint) {
      status.textContent = "The demo form is in preview mode. Connect an approved form endpoint in assets/js/config.js before collecting real enquiries.";
      pushEvent("lead_form_config_missing");
      return;
    }
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = "Sending…";
    try {
      const formData = new FormData(form);
      const response = await fetch(cfg.formEndpoint, {
        method: "POST",
        body: formData,
        headers: { "Accept": "application/json" }
      });
      if (!response.ok) throw new Error("Form submission failed");
      // Fire conversion only after the endpoint confirms successful receipt.
      pushEvent("generate_lead", { form_name: "Arogyix hospital demo request" });
      window.location.href = "/thank-you.html";
    } catch (err) {
      status.textContent = "We couldn't send your enquiry. Please try again or contact our team.";
      button.disabled = false;
      button.innerHTML = 'Request My Demo <span>→</span>';
    }
  });
})();