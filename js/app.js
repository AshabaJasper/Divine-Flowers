(function () {
  const qs = (selector, scope = document) => scope.querySelector(selector);
  const qsa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  function initHeader() {
    const header = qs("[data-header]");
    const toggle = qs("[data-nav-toggle]");
    const menu = qs("[data-nav-menu]");
    const isHome = document.body.classList.contains("home-page");
    const hero = qs("[data-hero-carousel]");

    const setScrolled = () => {
      const scrolled = window.scrollY > 28;
      header.classList.toggle("is-scrolled", scrolled);

      if (isHome && hero) {
        const heroBottom = hero.offsetTop + hero.offsetHeight;
        header.classList.toggle("is-over-hero", window.scrollY < heroBottom - 96);
      }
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

  function formatJournalDate(value) {
    if (!value) return "";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;

    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(date);
  }

  function initJournal() {
    const page = qs(".journal-page");
    if (!page) return;

    const chips = qsa("[data-journal-filter]");
    const cards = qsa("[data-journal-card]");
    const search = qs("[data-journal-search]");
    const count = qs("[data-journal-count]");
    const empty = qs("[data-journal-empty]");
    const dialog = qs("[data-journal-dialog]");
    const store = qs("[data-journal-store]");
    const readerImg = qs("[data-journal-reader-img]", dialog || document);
    const readerCategory = qs("[data-journal-reader-category]", dialog || document);
    const readerMeta = qs("[data-journal-reader-meta]", dialog || document);
    const readerTitle = qs("[data-journal-reader-title]", dialog || document);
    const readerContent = qs("[data-journal-reader-content]", dialog || document);

    if (!cards.length || !dialog || !store) return;

    let activeFilter = "all";
    let searchTerm = "";

    const updateCount = (visibleTotal) => {
      if (!count) return;

      const label = visibleTotal === 1 ? "note" : "notes";
      count.textContent = `Showing ${visibleTotal} ${label}`;
    };

    const applyFilters = () => {
      const query = searchTerm.trim().toLowerCase();
      let visibleTotal = 0;

      cards.forEach((card) => {
        const category = card.dataset.category || "";
        const haystack = card.dataset.search || card.textContent || "";
        const matchesCategory = activeFilter === "all" || category === activeFilter;
        const matchesSearch = !query || haystack.toLowerCase().includes(query);
        const show = matchesCategory && matchesSearch;

        card.classList.toggle("is-hidden", !show);
        card.setAttribute("aria-hidden", String(!show));

        if (show) visibleTotal += 1;
      });

      if (empty) {
        empty.hidden = visibleTotal > 0;
      }

      updateCount(visibleTotal);
    };

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        activeFilter = chip.dataset.journalFilter || "all";
        chips.forEach((item) => item.classList.toggle("is-active", item === chip));
        applyFilters();
      });
    });

    if (search) {
      search.addEventListener("input", () => {
        searchTerm = search.value;
        applyFilters();
      });
    }

    const openArticle = (articleId) => {
      const source = qs(`#journal-${articleId}`, store);
      if (!source || !readerTitle || !readerContent) return;

      if (readerImg) {
        readerImg.src = source.dataset.image || "";
        readerImg.alt = source.dataset.imageAlt || source.dataset.title || "Journal note image";
      }

      if (readerCategory) {
        readerCategory.textContent = source.dataset.category || "Journal";
      }

      if (readerMeta) {
        const date = formatJournalDate(source.dataset.date);
        const readTime = source.dataset.read || "";
        readerMeta.innerHTML = "";

        if (date) {
          const timeEl = document.createElement("time");
          timeEl.dateTime = source.dataset.date || "";
          timeEl.textContent = date;
          readerMeta.appendChild(timeEl);
        }

        if (readTime) {
          const readEl = document.createElement("span");
          readEl.textContent = readTime;
          readerMeta.appendChild(readEl);
        }
      }

      readerTitle.textContent = source.dataset.title || "Journal note";
      readerContent.innerHTML = source.innerHTML;

      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }

      document.body.classList.add("journal-open");
    };

    const closeArticle = () => {
      dialog.close();
      document.body.classList.remove("journal-open");
    };

    qsa("[data-journal-open]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        openArticle(trigger.dataset.journalOpen);
      });
    });

    qsa("[data-journal-close]").forEach((button) => {
      button.addEventListener("click", closeArticle);
    });

    dialog.addEventListener("click", (event) => {
      const rect = dialog.getBoundingClientRect();
      const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

      if (outside) closeArticle();
    });

    dialog.addEventListener("close", () => {
      document.body.classList.remove("journal-open");
    });

    applyFilters();
  }

  function initHeroCarousel() {
    const carousel = qs("[data-hero-carousel]");
    if (!carousel) return;

    const slides = qsa("[data-hero-slide]", carousel);
    const dotsHost = qs("[data-hero-dots]", carousel);
    const prev = qs("[data-hero-prev]", carousel);
    const next = qs("[data-hero-next]", carousel);
    const label = qs("[data-hero-label]", carousel);
    const progress = qs("[data-hero-progress]", carousel);

    if (!slides.length || !dotsHost) return;

    const captions = [
      "Sunlit meadow borders",
      "Planted garden sanctuaries",
      "Orchid-inspired florals",
      "Event and wedding styling",
      "Signature orchid moments",
      "Soft seasonal bouquets",
      "Studio floral compositions",
    ];
    const intervalMs = 6500;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let index = slides.findIndex((slide) => slide.classList.contains("is-active"));
    if (index < 0) index = 0;

    let timer = null;
    let progressFrame = null;
    let progressStart = 0;

    const dots = captions.map((caption, dotIndex) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "hero-dot";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", caption);
      dot.setAttribute("aria-selected", String(dotIndex === index));
      dot.addEventListener("click", () => goTo(dotIndex));
      dotsHost.appendChild(dot);
      return dot;
    });

    const clearProgress = () => {
      if (progressFrame) {
        cancelAnimationFrame(progressFrame);
        progressFrame = null;
      }
      if (progress) {
        progress.style.width = "0";
        progress.style.transition = "none";
      }
    };

    const runProgress = () => {
      if (!progress || reducedMotion) return;

      clearProgress();
      progressStart = performance.now();
      progress.style.transition = "none";
      progress.style.width = "0";

      const step = (now) => {
        const elapsed = now - progressStart;
        const percent = Math.min(elapsed / intervalMs, 1);
        progress.style.width = `${percent * 100}%`;

        if (percent < 1) {
          progressFrame = requestAnimationFrame(step);
        }
      };

      progressFrame = requestAnimationFrame(step);
    };

    const goTo = (targetIndex) => {
      index = (targetIndex + slides.length) % slides.length;

      slides.forEach((slide, slideIndex) => {
        slide.classList.toggle("is-active", slideIndex === index);
      });

      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle("is-active", dotIndex === index);
        dot.setAttribute("aria-selected", String(dotIndex === index));
      });

      if (label) {
        label.textContent = captions[index] || "";
      }

      runProgress();
    };

    const nextSlide = () => goTo(index + 1);
    const prevSlide = () => goTo(index - 1);

    const stopAutoplay = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      clearProgress();
    };

    const startAutoplay = () => {
      stopAutoplay();
      if (reducedMotion) return;

      runProgress();
      timer = setInterval(nextSlide, intervalMs);
    };

    prev?.addEventListener("click", () => {
      prevSlide();
      startAutoplay();
    });

    next?.addEventListener("click", () => {
      nextSlide();
      startAutoplay();
    });

    carousel.addEventListener("mouseenter", stopAutoplay);
    carousel.addEventListener("mouseleave", startAutoplay);
    carousel.addEventListener("focusin", stopAutoplay);
    carousel.addEventListener("focusout", (event) => {
      if (!carousel.contains(event.relatedTarget)) {
        startAutoplay();
      }
    });

    carousel.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        nextSlide();
        startAutoplay();
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        prevSlide();
        startAutoplay();
      }
    });

    goTo(index);
    startAutoplay();
  }

  function initFloatingUi() {
    if (document.body.dataset.floatingUiReady === "true") return;
    document.body.dataset.floatingUiReady = "true";

    const progressShell = qs(".scroll-progress");
    const progressBar = progressShell ? qs("span", progressShell) : null;
    const actions = qs(".floating-actions");
    const backToTop = qs("[data-back-to-top]", actions || document);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const updateScrollUi = () => {
      const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollMax > 0 ? window.scrollY / scrollMax : 0;

      if (progressBar) {
        progressBar.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
      }

      if (backToTop) {
        backToTop.classList.toggle("is-visible", window.scrollY > 120);
      }
    };

    backToTop?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });

    window.addEventListener("scroll", updateScrollUi, { passive: true });
    updateScrollUi();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    initReveal();
    initHeroCarousel();
    initPortfolioFilters();
    initLightbox();
    initBeforeAfter();
    initQuoteForm();
    initNewsletter();
    initJournal();
    initFloatingUi();
  });
})();
