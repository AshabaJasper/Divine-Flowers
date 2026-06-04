(function () {
  const qs = (selector, scope = document) => scope.querySelector(selector);
  const qsa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  function initHeader() {
    const header = qs("[data-header]");
    const toggle = qs("[data-nav-toggle]");
    const menu = qs("[data-nav-menu]");

    const setScrolled = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 28);
    };

    window.addEventListener("scroll", setScrolled, { passive: true });
    setScrolled();

    if (!toggle || !menu) return;

    toggle.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("is-open");
      document.body.classList.toggle("menu-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    qsa("a", menu).forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("is-open");
        document.body.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initReveal() {
    const items = qsa(".reveal");

    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px 120px 0px" }
    );

    items.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
      observer.observe(item);
    });
  }

  function initPortfolioFilters() {
    const chips = qsa("[data-filter]");
    const cards = qsa(".project-card");

    if (!chips.length || !cards.length) return;

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const filter = chip.dataset.filter;

        chips.forEach((item) => item.classList.toggle("is-active", item === chip));

        cards.forEach((card) => {
          const tags = (card.dataset.tags || "").split(" ");
          const show = filter === "all" || tags.includes(filter);
          card.classList.toggle("is-hidden", !show);
          card.setAttribute("aria-hidden", String(!show));
        });
      });
    });
  }

  function initLightbox() {
    const dialog = qs("[data-lightbox-dialog]");
    const image = qs("[data-lightbox-img]", dialog || document);
    const title = qs("[data-lightbox-title]", dialog || document);
    const close = qs("[data-lightbox-close]", dialog || document);

    if (!dialog || !image || !title || !close) return;

    qsa("[data-lightbox]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        image.src = trigger.dataset.lightbox;
        image.alt = trigger.dataset.title || "Project preview";
        title.textContent = trigger.dataset.title || "";

        if (typeof dialog.showModal === "function") {
          dialog.showModal();
        } else {
          dialog.setAttribute("open", "");
        }
      });
    });

    close.addEventListener("click", () => dialog.close());

    dialog.addEventListener("click", (event) => {
      const rect = dialog.getBoundingClientRect();
      const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

      if (outside) dialog.close();
    });
  }

  function initBeforeAfter() {
    qsa("[data-before-after]").forEach((comparison) => {
      const range = qs("[data-before-range]", comparison);
      const afterLayer = qs("[data-after-layer]", comparison);
      const handle = qs("[data-before-handle]", comparison);

      if (!range || !afterLayer || !handle) return;

      const update = () => {
        const value = `${range.value}%`;
        afterLayer.style.width = value;
        handle.style.left = value;
      };

      range.addEventListener("input", update);
      range.addEventListener("change", update);
      update();
    });
  }

  function setFieldError(field, hasError) {
    field.toggleAttribute("aria-invalid", hasError);
  }

  function initQuoteForm() {
    const form = qs("[data-quote-form]");
    const status = qs("[data-form-status]");

    if (!form || !status) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const honeypot = qs("#website", form);
      if (honeypot && honeypot.value) return;

      const requiredFields = qsa("[required]", form);
      let firstInvalid = null;

      requiredFields.forEach((field) => {
        const invalid =
          field.type === "checkbox"
            ? !field.checked
            : !String(field.value || "").trim() || !field.checkValidity();

        setFieldError(field, invalid);

        if (invalid && !firstInvalid) {
          firstInvalid = field;
        }
      });

      if (firstInvalid) {
        status.textContent = "Please complete the highlighted required fields.";
        firstInvalid.focus();
        return;
      }

      status.textContent = "Thank you. This demo request is ready to connect to live form handling.";
      form.reset();
    });
  }

  function initNewsletter() {
    const form = qs("[data-newsletter-form]");
    const note = qs("[data-newsletter-note]");

    if (!form || !note) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = qs("input[type='email']", form);

      if (!input.checkValidity()) {
        note.textContent = "Please enter a valid email address.";
        input.focus();
        return;
      }

      note.textContent = "Thank you. Newsletter signup is ready for provider integration.";
      form.reset();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    initReveal();
    initPortfolioFilters();
    initLightbox();
    initBeforeAfter();
    initQuoteForm();
    initNewsletter();
  });
})();
