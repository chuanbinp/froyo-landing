(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  /* ---------- Header shadow on scroll ---------- */
  const header = $(".site-header");

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---------- Mobile navigation ---------- */
  const menuToggle = $(".menu-toggle");
  const nav = $("#primary-nav");
  const narrowViewport = window.matchMedia("(max-width: 960px)");

  const closeMenu = ({ returnFocus = false } = {}) => {
    if (!nav || !menuToggle) return;
    nav.classList.remove("is-open");
    menuToggle.classList.remove("is-active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("nav-open");
    if (returnFocus) menuToggle.focus();
  };

  const openMenu = () => {
    if (!nav || !menuToggle) return;
    nav.classList.add("is-open");
    menuToggle.classList.add("is-active");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
    document.body.classList.add("nav-open");
    const firstLink = $("a", nav);
    if (firstLink) firstLink.focus({ preventScroll: true });
  };

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      if (isOpen) closeMenu();
      else openMenu();
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        closeMenu({ returnFocus: true });
      }
    });

    narrowViewport.addEventListener("change", (event) => {
      if (!event.matches) closeMenu();
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealElements = $$(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  }

  /* ---------- Highlight the current section in the nav ---------- */
  const navLinks = $$(".nav__list a");
  const watchedSections = ["menu", "builder", "story", "visit"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const setCurrentSection = (id) => {
    navLinks.forEach((link) => {
      if (link.getAttribute("href") === `#${id}`) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };

  if ("IntersectionObserver" in window && watchedSections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrentSection(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    watchedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* ---------- Build-a-cup ---------- */
  const builderGroups = $$("[data-group]");
  const ticketCup = $("#ticket-cup");
  const ticketTitle = $("#ticket-heading");
  const ticketItems = $("#ticket-items");
  const ticketTotal = $("#ticket-total");
  const builderStatus = $("#builder-status");
  const builderMessage = $("#builder-message");
  const builderReset = $("#builder-reset");

  const DEFAULT_MESSAGE = "First three toppings are on us. Extra toppings are 80¢ each.";
  const BASE_PRICE = 7.5;
  const EXTRA_TOPPING_PRICE = 0.8;
  const MAX_TOPPINGS = 5;

  let messageTimer;

  const readChip = (chip) => ({
    value: chip.dataset.value,
    label: chip.dataset.label,
    price: Number(chip.dataset.price || 0),
    color: chip.dataset.color || ""
  });

  const getGroup = (name) => $(`[data-group="${name}"]`);

  const readBuilderState = () => {
    const selected = (name) => $(".chip.is-selected", getGroup(name));
    return {
      swirl: readChip(selected("swirl")),
      toppings: $$(".chip.is-selected", getGroup("topping")).map(readChip),
      drizzle: readChip(selected("drizzle"))
    };
  };

  const formatPrice = (amount) => `$${amount.toFixed(2)}`;

  const setBuilderMessage = (text, isAlert = false) => {
    if (!builderMessage) return;
    window.clearTimeout(messageTimer);
    builderMessage.textContent = text;
    builderMessage.classList.toggle("is-alert", isAlert);

    if (isAlert) {
      messageTimer = window.setTimeout(() => {
        builderMessage.textContent = DEFAULT_MESSAGE;
        builderMessage.classList.remove("is-alert");
      }, 3200);
    }
  };

  const makeTicketRow = (label, value) => {
    const item = document.createElement("li");
    const key = document.createElement("span");
    const val = document.createElement("strong");
    key.textContent = label;
    val.textContent = value;
    item.append(key, val);
    return item;
  };

  const updateTicket = () => {
    if (!ticketTitle || !ticketItems || !ticketTotal) return;

    const state = readBuilderState();
    const extraToppings = Math.max(0, state.toppings.length - 3);
    const total = BASE_PRICE + state.swirl.price + extraToppings * EXTRA_TOPPING_PRICE;
    const count = state.toppings.length;
    const toppingLabel = count === 0 ? "no toppings" : `${count} topping${count === 1 ? "" : "s"}`;
    const toppingText = count ? state.toppings.map((topping) => topping.label).join(", ") : "No toppings yet";

    ticketTitle.textContent = `${state.swirl.label} + ${toppingLabel}`;
    ticketItems.replaceChildren(
      makeTicketRow("Swirl", state.swirl.label),
      makeTicketRow("Toppings", toppingText),
      makeTicketRow("Drizzle", state.drizzle.label)
    );
    ticketTotal.textContent = formatPrice(total);

    if (ticketCup) ticketCup.style.setProperty("--scoop", state.swirl.color || "#fff7e7");

    if (builderStatus) {
      builderStatus.textContent = `${state.swirl.label} with ${toppingLabel}, ${state.drizzle.label} drizzle. Total ${formatPrice(total)}.`;
    }
  };

  if (builderGroups.length) {
    builderGroups.forEach((group) => {
      group.addEventListener("click", (event) => {
        const chip = event.target.closest(".chip");
        if (!chip || !group.contains(chip)) return;

        const type = group.dataset.group;

        if (type === "topping") {
          const selectedToppings = $$(".chip.is-selected", group);

          if (chip.classList.contains("is-selected")) {
            chip.classList.remove("is-selected");
            chip.setAttribute("aria-pressed", "false");
          } else {
            if (selectedToppings.length >= MAX_TOPPINGS) {
              setBuilderMessage("Five's our limit — swap one out for another.", true);
              return;
            }
            chip.classList.add("is-selected");
            chip.setAttribute("aria-pressed", "true");
          }

          setBuilderMessage(DEFAULT_MESSAGE);
        } else {
          $$(".chip", group).forEach((option) => {
            const isChosen = option === chip;
            option.classList.toggle("is-selected", isChosen);
            option.setAttribute("aria-pressed", String(isChosen));
          });
        }

        updateTicket();
      });
    });

    if (builderReset) {
      builderReset.addEventListener("click", () => {
        const defaultValues = {
          swirl: "tart",
          topping: ["strawberries", "coconut"],
          drizzle: "honey"
        };

        builderGroups.forEach((group) => {
          const type = group.dataset.group;
          $$(".chip", group).forEach((chip) => {
            const wanted = defaultValues[type];
            const isDefault = Array.isArray(wanted) ? wanted.includes(chip.dataset.value) : chip.dataset.value === wanted;
            chip.classList.toggle("is-selected", isDefault);
            chip.setAttribute("aria-pressed", String(isDefault));
          });
        });

        setBuilderMessage(DEFAULT_MESSAGE);
        updateTicket();
      });
    }

    updateTicket();
  }

  /* ---------- Soft Club sign-up ---------- */
  const clubForm = $("#club-form");
  const clubEmail = $("#club-email");
  const clubError = $("#club-error");
  const clubSuccess = $("#club-success");
  const clubFields = $("#club-fields");

  if (clubForm && clubEmail && clubError && clubSuccess && clubFields) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    clubForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = clubEmail.value.trim();

      if (!emailPattern.test(email)) {
        clubError.hidden = false;
        clubSuccess.hidden = true;
        clubEmail.setAttribute("aria-invalid", "true");
        clubEmail.focus();
        return;
      }

      clubEmail.removeAttribute("aria-invalid");
      clubError.hidden = true;
      clubForm.reset();
      clubSuccess.hidden = false;
    });

    clubEmail.addEventListener("input", () => {
      clubSuccess.hidden = true;
      if (clubEmail.getAttribute("aria-invalid") === "true") {
        clubEmail.removeAttribute("aria-invalid");
        clubError.hidden = true;
      }
    });

    // Enable controls only after the submit-prevention handler is installed.
    // The input also has no name, so it cannot be serialized into a GET URL.
    clubFields.disabled = false;
  }

  /* ---------- Footer year ---------- */
  const footerYear = $("#footer-year");
  if (footerYear) footerYear.textContent = String(new Date().getFullYear());
})();
