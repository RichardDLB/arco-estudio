(function() {
  "use strict";

  const WHATSAPP_NUMBER = "5491136199072";

  /* 1. Sticky Header shadow & Scrollspy */
  const header = document.getElementById("header");
  const navLinks = document.querySelectorAll(".primary-nav a[href^='#']");

  function onScroll() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    }

    const pos = window.scrollY + 140;
    navLinks.forEach((link) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      const inView = pos >= target.offsetTop && pos < target.offsetTop + target.offsetHeight;
      link.classList.toggle("active", inView);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("load", onScroll);

  /* 2. Mobile Menu Toggle */
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");

  function closeMenu() {
    if (!menuToggle || !primaryNav) return;
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    });

    navLinks.forEach((link) => link.addEventListener("click", closeMenu));
  }

  /* 3. Currency Toggle (ARS / USD) */
  const currencyBtns = document.querySelectorAll(".currency-btn");
  const priceNodes = document.querySelectorAll("[data-ars][data-usd]");

  currencyBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-currency");
      currencyBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      priceNodes.forEach((node) => {
        node.textContent = node.getAttribute(mode === "usd" ? "data-usd" : "data-ars");
      });
    });
  });

  /* 4. Plan buttons pre-select plan in quote form */
  const planSelect = document.getElementById("arco-plan");
  document.querySelectorAll("a[data-select-plan]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosen = btn.getAttribute("data-select-plan");
      if (planSelect && chosen) {
        planSelect.value = chosen;
      }
    });
  });

  /* 5. FAQ Accordion */
  const faqTriggers = document.querySelectorAll(".faq-trigger");
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      const panel = trigger.nextElementSibling;
      trigger.setAttribute("aria-expanded", String(!expanded));
      if (panel) {
        panel.hidden = expanded;
      }
    });
  });

  /* 6. Pre-built WhatsApp Quote Form */
  const form = document.getElementById("arco-quote-form");
  if (form) {
    const nameInput = document.getElementById("arco-name");
    const businessInput = document.getElementById("arco-business");
    const locationInput = document.getElementById("arco-location");
    const messageInput = document.getElementById("arco-message");
    const feedback = document.getElementById("arco-feedback");

    const showFeedback = (text, type) => {
      if (!feedback) return;
      feedback.textContent = text;
      feedback.className = `form-feedback is-${type}`;
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = nameInput.value.trim();
      const business = businessInput.value.trim();
      const location = locationInput ? locationInput.value : "";
      const plan = planSelect ? planSelect.value : "";
      const detail = messageInput.value.trim();

      if (!name) {
        showFeedback("Por favor ingresá tu nombre para continuar.", "error");
        nameInput.focus();
        return;
      }
      if (!business) {
        showFeedback("Contanos cuál es tu negocio o profesión.", "error");
        businessInput.focus();
        return;
      }
      if (!plan) {
        showFeedback("Elegí el plan o servicio que más te interesa.", "error");
        planSelect.focus();
        return;
      }
      if (!detail) {
        showFeedback("Escribinos brevemente qué necesitás para asesorarte mejor.", "error");
        messageInput.focus();
        return;
      }

      const lines = [
        "Hola ArCo Estudio, quiero solicitar asesoramiento / presupuesto:",
        "",
        `*Nombre:* ${name}`,
        `*Negocio / Profesión:* ${business}`,
        `*Ubicación:* ${location}`,
        `*Plan de interés:* ${plan}`,
        `*Consulta:* ${detail}`
      ];

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
      showFeedback("¡Listo! Abriendo WhatsApp con tu consulta prearmada...", "success");
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }
})();
