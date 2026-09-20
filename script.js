(() => {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pageName = location.pathname.split("/").pop()?.replace(".html", "") || "index";
  const pageKey = pageName === "index" || pageName === "" ? "home" : pageName;
  const progress = document.querySelector(".scroll-progress");
  const header = document.querySelector(".site-header");
  const menu = document.querySelector(".mobile-menu");
  const menuToggle = document.querySelector(".menu-toggle");
  const modal = document.querySelector(".contact-modal");
  const hero = document.querySelector(".hero");
  const mainContent = document.querySelector("main");
  let lastFocused = null;
  let scrollFrame = 0;

  document.body.classList.add(`page-${pageKey}`);

  if (pageKey !== "home") {
    document.querySelectorAll('nav a[href$="#work"]').forEach((link) => link.setAttribute("aria-current", "page"));
  }

  if (menu && menuToggle) {
    menu.id = "mobile-menu";
    menuToggle.setAttribute("aria-controls", menu.id);
    menuToggle.setAttribute("aria-label", "Open navigation");
  }

  const pageLabels = {
    branding: "01",
    posters: "02",
    album: "03",
    marketing: "04"
  };
  const pageHero = document.querySelector(".page-hero");
  if (pageHero && pageLabels[pageKey]) pageHero.dataset.page = pageLabels[pageKey];

  document.querySelectorAll(".work-stack, .case-grid").forEach((gallery) => {
    const galleryTitle = gallery.closest(".case-section")?.querySelector("h2")?.textContent.trim();
    gallery.setAttribute("role", "region");
    gallery.setAttribute("tabindex", "0");
    gallery.setAttribute("aria-label", gallery.classList.contains("work-stack") ? "Selected work" : `${galleryTitle || "Project"} gallery`);
  });

  function updateScrollState() {
    scrollFrame = 0;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    if (header) header.classList.toggle("scrolled", scrollY > 24);
  }

  function requestScrollUpdate() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollState);
  }

  addEventListener("scroll", requestScrollUpdate, { passive: true });
  addEventListener("resize", requestScrollUpdate, { passive: true });
  updateScrollState();

  function syncInertState() {
    const menuOpen = Boolean(menu?.classList.contains("is-open"));
    const modalOpen = Boolean(modal?.classList.contains("is-open"));
    if (mainContent) mainContent.inert = menuOpen || modalOpen;
    if (header) header.inert = modalOpen;
    if (menu) menu.inert = !menuOpen || modalOpen;
    if (modal) modal.inert = !modalOpen;
  }

  function closeMenu(restoreFocus = false) {
    if (!menu) return;
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    if (menuToggle) {
      menuToggle.textContent = "Menu";
      menuToggle.setAttribute("aria-label", "Open navigation");
      if (restoreFocus) menuToggle.focus();
    }
    syncInertState();
  }

  function openMenu() {
    if (!menu) return;
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
    menuToggle?.setAttribute("aria-expanded", "true");
    if (menuToggle) {
      menuToggle.textContent = "Close";
      menuToggle.setAttribute("aria-label", "Close navigation");
    }
    syncInertState();
    menu.querySelector("a")?.focus();
  }

  menuToggle?.addEventListener("click", () => {
    if (menu?.classList.contains("is-open")) closeMenu();
    else openMenu();
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      closeMenu();
      if (event.detail === 0) {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    });
  });

  function openModal(trigger) {
    if (!modal) return;
    lastFocused = trigger || document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    syncInertState();
    modal.querySelector(".contact-close")?.focus();
  }

  function closeModal() {
    if (!modal?.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    syncInertState();
    lastFocused?.focus?.();
  }

  document.addEventListener("click", (event) => {
    const openTrigger = event.target.closest("[data-contact-open]");
    if (openTrigger) {
      event.preventDefault();
      openModal(openTrigger);
    }
    if (event.target.closest("[data-contact-close]")) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modal?.classList.contains("is-open")) closeModal();
      else if (menu?.classList.contains("is-open")) closeMenu(true);
      return;
    }

    if (event.key === "Tab" && modal?.classList.contains("is-open")) {
      trapFocus(event, [...modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')]);
    } else if (event.key === "Tab" && menu?.classList.contains("is-open")) {
      trapFocus(event, [menuToggle, ...menu.querySelectorAll('a[href], button:not([disabled])')].filter(Boolean));
    }
  });

  function trapFocus(event, items) {
    const focusable = items.filter((item) => !item.inert && item.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  syncInertState();

  const desktopQuery = matchMedia("(min-width: 1101px)");
  desktopQuery.addEventListener?.("change", (event) => {
    if (event.matches) closeMenu();
  });

  const revealItems = document.querySelectorAll("[data-reveal]");
  if (reducedMotion) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else if (revealItems.length && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  if (hero && !reducedMotion && matchMedia("(pointer: fine)").matches) {
    let pointerFrame = 0;
    let pointerX = 62;
    let pointerY = 38;

    hero.addEventListener("pointermove", (event) => {
      const bounds = hero.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width) * 100;
      pointerY = ((event.clientY - bounds.top) / bounds.height) * 100;
      if (pointerFrame) return;
      pointerFrame = requestAnimationFrame(() => {
        hero.style.setProperty("--cursor-x", `${pointerX.toFixed(2)}%`);
        hero.style.setProperty("--cursor-y", `${pointerY.toFixed(2)}%`);
        pointerFrame = 0;
      });
    }, { passive: true });
  }

  const sectionLinks = [...document.querySelectorAll('.desktop-nav a[href^="#"]')];
  if (sectionLinks.length && "IntersectionObserver" in window) {
    const sections = sectionLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);
    const navigationObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      sectionLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${visible.target.id}`;
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.1, 0.4] });
    sections.forEach((section) => navigationObserver.observe(section));
  }

  document.querySelectorAll("video[data-autoplay]").forEach((video) => {
    if (reducedMotion || !("IntersectionObserver" in window)) {
      video.pause();
      return;
    }
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      });
    }, { threshold: 0.18 });
    videoObserver.observe(video);
  });
})();
