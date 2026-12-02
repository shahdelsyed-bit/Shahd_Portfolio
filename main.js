(function () {
  "use strict";

  const data = window.PORTFOLIO;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scrollBehavior = reduceMotion ? "auto" : "smooth";

  const header = document.getElementById("site-header");
  const main = document.getElementById("main");
  const footer = document.getElementById("site-footer");
  const live = document.getElementById("live");
  const toTop = document.getElementById("to-top");

  if (!data || !header || !main || !footer) {
    document.body.classList.add("is-ready");
    const loader = document.getElementById("loader");
    if (loader) loader.classList.add("is-done");
    return;
  }

  const person = data.person;
  const contact = data.contact;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function safeUrl(url) {
    if (!url) return "";
    const value = String(url).trim();
    if (value.startsWith("mailto:") || value.startsWith("tel:")) {
      return value.replace(/"/g, "");
    }
    try {
      const parsed = new URL(value);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") return parsed.href;
    } catch (error) {
      return "";
    }
    return "";
  }

  function pad(index) {
    return String(index).padStart(2, "0");
  }

  function externalLink(href, label) {
    const url = safeUrl(href);
    if (!url) return "";
    return '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer">' +
      escapeHtml(label) + '<span class="sr-only"> (opens in a new tab)</span></a>';
  }

  function announce(message) {
    if (live) live.textContent = message;
  }

  function renderHeader() {
    const links = data.nav.map(function (item) {
      return '<a href="' + escapeHtml(item.href) + '">' + escapeHtml(item.label) + "</a>";
    }).join("");

    header.innerHTML =
      '<nav class="nav" id="nav" aria-label="Primary">' +
        '<div class="nav-inner">' +
          '<a class="brand" href="#hero">' +
            '<span class="brand-mark" aria-hidden="true">' + escapeHtml(person.initials) + "</span>" +
            '<span class="brand-name">' + escapeHtml(person.name) + "</span>" +
          "</a>" +
          '<div class="nav-links" id="nav-menu">' + links + "</div>" +
          '<button class="nav-toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu">' +
            '<span class="sr-only">Open menu</span>' +
            '<span class="nav-toggle-lines" aria-hidden="true"></span>' +
          "</button>" +
        "</div>" +
      "</nav>";
  }

  function projectVisual(project) {
    const image = safeUrl(project.image);
    if (image) {
      const alt = project.imageAlt || project.title;
      return '<div class="project-zoom"><img class="project-image" src="' + escapeHtml(image) +
        '" alt="' + escapeHtml(alt) + '" loading="lazy" decoding="async"></div>';
    }
    return '<div class="project-zoom"><div class="ph ph-' + escapeHtml(project.tone || "mist") + '">' +
      '<span class="ph-label">Image placeholder</span>' +
      '<span class="ph-title">' + escapeHtml(project.shortName || project.title) + "</span>" +
      "</div></div>";
  }

  function projectLink(project) {
    const url = safeUrl(project.caseStudy);
    if (!url) {
      return '<p class="coming-soon">' + escapeHtml(project.caseStudyLabel || "Case study coming soon") + "</p>";
    }
    return '<a class="text-link" href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer">' +
      escapeHtml(project.caseStudyLabel || "View case study") +
      '<span class="sr-only"> (opens in a new tab)</span></a>';
  }

  function renderMain() {
    const aboutRest = person.about.slice(1).map(function (paragraph) {
      return "<p>" + escapeHtml(paragraph) + "</p>";
    }).join("");

    const approach = person.approach.map(function (item) {
      return "<li>" + escapeHtml(item) + "</li>";
    }).join("");

    const services = data.services.map(function (service, index) {
      return '<article class="service reveal">' +
        '<span class="num">' + pad(index + 1) + "</span>" +
        "<h3>" + escapeHtml(service.title) + "</h3>" +
        "<p>" + escapeHtml(service.description) + "</p>" +
        "</article>";
    }).join("");

    const projects = data.projects.map(function (project, index) {
      const role = project.role
        ? '<p class="role"><span>Role</span> ' + escapeHtml(project.role) + "</p>"
        : "";
      return '<article class="project reveal">' +
        '<div class="project-copy">' +
          '<span class="num">' + pad(index + 1) + "</span>" +
          "<h3>" + escapeHtml(project.title) + "</h3>" +
          "<p>" + escapeHtml(project.description) + "</p>" +
          role +
          projectLink(project) +
        "</div>" +
        '<div class="project-visual">' + projectVisual(project) + "</div>" +
        "</article>";
    }).join("");

    const steps = data.process.map(function (step, index) {
      return '<li class="step">' +
        '<span class="step-dot" aria-hidden="true"></span>' +
        '<span class="step-num">' + pad(index + 1) + "</span>" +
        "<h3>" + escapeHtml(step.title) + "</h3>" +
        "<p>" + escapeHtml(step.description) + "</p>" +
        "</li>";
    }).join("");

    const packages = data.packages.map(function (item, index) {
      const includes = item.includes.map(function (line) {
        return "<li>" + escapeHtml(line) + "</li>";
      }).join("");
      return '<article class="package reveal">' +
        '<span class="num">' + pad(index + 1) + "</span>" +
        "<h3>" + escapeHtml(item.name) + "</h3>" +
        '<p class="price">' + escapeHtml(item.priceLabel) + "</p>" +
        "<ul>" + includes + "</ul>" +
        '<button class="btn btn-primary" type="button" data-package="' + escapeHtml(item.name) + '">Get Started</button>' +
        "</article>";
    }).join("");

    const experience = data.experience.map(function (column) {
      const items = column.items.map(function (item) {
        return '<article class="exp-item">' +
          '<p class="exp-kicker">' + escapeHtml(item.label) + "</p>" +
          "<h3>" + escapeHtml(item.title) + "</h3>" +
          "</article>";
      }).join("");
      return '<div class="exp-col reveal">' +
        "<h3 class=\"group-title\">" + escapeHtml(column.group) + "</h3>" +
        items +
        "</div>";
    }).join("");

    const packageOptions = data.packages.map(function (item) {
      return '<option value="' + escapeHtml(item.name) + '">' + escapeHtml(item.name) + "</option>";
    }).join("");

    const budgetOptions = data.budgetOptions.map(function (item) {
      return '<option value="' + escapeHtml(item) + '">' + escapeHtml(item) + "</option>";
    }).join("");

    main.innerHTML =
      '<section class="hero" id="hero">' +
        '<div class="container hero-grid">' +
          '<div class="hero-copy">' +
            '<p class="availability hero-item"><span class="status-dot" aria-hidden="true"></span>' + escapeHtml(person.availability) + "</p>" +
            '<p class="hero-name hero-item">' + escapeHtml(person.name) + "</p>" +
            '<p class="hero-role hero-item">' + escapeHtml(person.title) + "</p>" +
            '<h1 class="hero-item">' + escapeHtml(person.headline) + "</h1>" +
            '<p class="lede hero-item">' + escapeHtml(person.heroDescription) + "</p>" +
            '<div class="hero-actions hero-item">' +
              '<a class="btn btn-primary" href="#work">View My Work</a>' +
              '<a class="btn btn-secondary" href="#contact">Let\'s Collaborate</a>' +
            "</div>" +
            '<ul class="link-row hero-item">' +
              "<li>" + externalLink(data.social.linkedin, "LinkedIn") + "</li>" +
              "<li>" + externalLink(data.social.behance, "Behance") + "</li>" +
              '<li><a href="mailto:' + escapeHtml(contact.email) + '">Email</a></li>' +
            "</ul>" +
          "</div>" +
          '<figure class="portrait hero-portrait">' +
            '<div clasls="portrait-frame">' +
              '<img src="assets/images/shahd.jpg" alt="Shahd Elsayed" class="profile-photo">' +
              "<span class=\"portrait-side\" aria-hidden=\"true\">" + escapeHtml(person.name) + "</span>" +
            "</div>" +
            "<figcaption>Portrait placeholder</figcaption>" +
          "</figure>" +
        "</div>" +
        '<div class="container">' +
          '<a class="scroll-hint" href="#about"><span>Scroll</span><span class="scroll-line" aria-hidden="true"></span></a>' +
        "</div>" +
      "</section>" +

      '<section class="section bg-white" id="about">' +
        '<div class="container">' +
          '<div class="section-head reveal">' +
            '<p class="kicker"><span>01</span> About</p>' +
            '<h2>About Me</h2>' +
          "</div>" +
          '<div class="about-grid">' +
            '<div class="reveal">' +
              '<p class="about-lead">' + escapeHtml(person.about[0]) + "</p>" +
            "</div>" +
            '<div class="about-rest reveal">' +
              aboutRest +
              '<p class="approach-label">Approach</p>' +
              '<ul class="approach">' + approach + "</ul>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</section>" +

      '<section class="section bg-soft" id="services">' +
        '<div class="container">' +
          '<div class="section-head reveal">' +
            '<p class="kicker"><span>02</span> Services</p>' +
            "<h2>Services</h2>" +
            '<p class="section-intro">Six areas of design practice.</p>' +
          "</div>" +
          '<div class="service-grid">' + services + "</div>" +
        "</div>" +
      "</section>" +

      '<section class="section" id="work">' +
        '<div class="container">' +
          '<div class="section-head reveal">' +
            '<p class="kicker"><span>03</span> Work</p>' +
            "<h2>Selected Projects</h2>" +
            '<p class="section-intro">A selection of product design work. Project images will be added when the real screens are ready.</p>' +
          "</div>" +
          '<div class="project-list">' + projects + "</div>" +
        "</div>" +
      "</section>" +

      '<section class="section bg-soft" id="process">' +
        '<div class="container">' +
          '<div class="section-head reveal">' +
            '<p class="kicker"><span>04</span> Process</p>' +
            "<h2>Design Process</h2>" +
            '<p class="section-intro">Five steps, from understanding the problem to a tested prototype.</p>' +
          "</div>" +
          '<div class="process-track" id="process-track">' +
            '<div class="process-line" aria-hidden="true"><span></span></div>' +
            "<ol>" + steps + "</ol>" +
          "</div>" +
        "</div>" +
      "</section>" +

      '<section class="section bg-white" id="packages">' +
        '<div class="container">' +
          '<div class="section-head reveal">' +
            '<p class="kicker"><span>05</span> Packages</p>' +
            "<h2>Packages &amp; Pricing</h2>" +
            '<p class="section-intro">Each engagement is scoped to the product. Pricing is shared after a conversation.</p>' +
          "</div>" +
          '<div class="package-grid">' + packages + "</div>" +
        "</div>" +
      "</section>" +

      '<section class="section" id="experience">' +
        '<div class="container">' +
          '<div class="section-head reveal">' +
            '<p class="kicker"><span>06</span> Path</p>' +
            "<h2>Experience &amp; Education</h2>" +
            '<p class="section-intro">Practice, training, and study.</p>' +
          "</div>" +
          '<div class="exp-grid">' + experience + "</div>" +
        "</div>" +
      "</section>" +

      '<section class="section bg-soft" id="contact">' +
        '<div class="container">' +
          '<div class="section-head reveal">' +
            '<p class="kicker"><span>07</span> Contact</p>' +
            "<h2>Contact</h2>" +
            '<p class="section-intro">Tell me about the product you want to design.</p>' +
          "</div>" +
          '<div class="contact-grid">' +
            '<div class="contact-details reveal">' +
              "<p class=\"contact-name\">" + escapeHtml(person.name) + "</p>" +
              "<p class=\"contact-role\">" + escapeHtml(person.title) + "</p>" +
              '<ul class="detail-list">' +
                "<li><span>Email</span><a href=\"mailto:" + escapeHtml(contact.email) + "\">" + escapeHtml(contact.email) + "</a></li>" +
                "<li><span>Phone</span><a href=\"" + escapeHtml(contact.phoneHref) + "\">" + escapeHtml(contact.phone) + "</a></li>" +
                "<li><span>International</span><a href=\"" + escapeHtml(contact.phoneHref) + "\">" + escapeHtml(contact.phoneInternational) + "</a></li>" +
                "<li><span>WhatsApp</span>" + externalLink(contact.whatsapp, "Message on WhatsApp") + "</li>" +
                "<li><span>LinkedIn</span>" + externalLink(data.social.linkedin, "Shahd Elsayed") + "</li>" +
                "<li><span>Behance</span>" + externalLink(data.social.behance, "shahdelsayed30") + "</li>" +
              "</ul>" +
            "</div>" +
            '<form class="form reveal" id="contact-form" novalidate>' +
              '<div class="field">' +
                '<label for="full-name">Full name</label>' +
                '<input id="full-name" name="fullName" type="text" autocomplete="name" maxlength="80" required aria-describedby="full-name-error">' +
                '<p class="field-error" id="full-name-error"></p>' +
              "</div>" +
              '<div class="field">' +
                '<label for="email">Email</label>' +
                '<input id="email" name="email" type="email" autocomplete="email" inputmode="email" maxlength="120" required aria-describedby="email-error">' +
                '<p class="field-error" id="email-error"></p>' +
              "</div>" +
              '<div class="field">' +
                '<label for="project-type">Project type</label>' +
                '<select id="project-type" name="projectType" required aria-describedby="project-type-error package-note">' +
                  '<option value="">Select a project type</option>' +
                  packageOptions +
                  '<option value="Not sure yet">Not sure yet</option>' +
                "</select>" +
                '<p class="field-hint" id="package-note"></p>' +
                '<p class="field-error" id="project-type-error"></p>' +
              "</div>" +
              '<div class="field">' +
                '<label for="budget">Budget range <span class="optional">(optional)</span></label>' +
                '<select id="budget" name="budget">' +
                  '<option value="">Prefer not to say</option>' +
                  budgetOptions +
                "</select>" +
                '<p class="field-hint">If you have a range, mention it in the project details. No fixed prices are listed here.</p>' +
              "</div>" +
              '<div class="field">' +
                '<label for="details">Project details</label>' +
                '<textarea id="details" name="details" maxlength="2000" required aria-describedby="details-error"></textarea>' +
                '<p class="field-error" id="details-error"></p>' +
              "</div>" +
              '<p class="form-help">Compose email opens your email app with this note filled in. Nothing is sent until you send it from there.</p>' +
              '<button class="btn btn-primary" type="submit">Compose email</button>' +
              '<p class="form-status" id="form-status" role="status"></p>' +
            "</form>" +
          "</div>" +
        "</div>" +
      "</section>";
  }

  function renderFooter() {
    const year = new Date().getFullYear();
    footer.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          "<div>" +
            "<p class=\"footer-name\">" + escapeHtml(person.name) + "</p>" +
            "<p class=\"footer-role\">" + escapeHtml(person.title) + "</p>" +
          "</div>" +
          '<ul class="footer-links">' +
            "<li>" + externalLink(data.social.linkedin, "LinkedIn") + "</li>" +
            "<li>" + externalLink(data.social.behance, "Behance") + "</li>" +
            '<li><a href="mailto:' + escapeHtml(contact.email) + '">Email</a></li>' +
            "<li>" + externalLink(contact.whatsapp, "WhatsApp") + "</li>" +
          "</ul>" +
        "</div>" +
        '<div class="footer-bottom">' +
          "<p>© " + year + " " + escapeHtml(person.name) + "</p>" +
          '<a href="#hero">Back to top</a>' +
        "</div>" +
      "</div>";
  }

  function scrollToId(id) {
    if (id === "hero") {
      window.scrollTo({ top: 0, behavior: scrollBehavior });
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;
    const offset = header.offsetHeight + 12;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: top, behavior: scrollBehavior });
  }

  function closeMenu() {
    const nav = document.getElementById("nav");
    const toggle = document.getElementById("nav-toggle");
    if (!nav || !nav.classList.contains("is-open")) return;
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.querySelector(".sr-only").textContent = "Open menu";
      toggle.focus();
    }
  }

  function openMenu() {
    const nav = document.getElementById("nav");
    const toggle = document.getElementById("nav-toggle");
    nav.classList.add("is-open");
    document.body.classList.add("menu-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.querySelector(".sr-only").textContent = "Close menu";
    const firstLink = document.querySelector("#nav-menu a");
    if (firstLink) firstLink.focus();
  }

  function bindNavigation() {
    const toggle = document.getElementById("nav-toggle");
    toggle.addEventListener("click", function () {
      const nav = document.getElementById("nav");
      if (nav.classList.contains("is-open")) closeMenu();
      else openMenu();
    });

    document.addEventListener("keydown", function (event) {
      const nav = document.getElementById("nav");
      if (!nav.classList.contains("is-open")) return;
      if (event.key === "Escape") {
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;
      const nodes = Array.from(nav.querySelectorAll("a, button"));
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    document.addEventListener("click", function (event) {
      const packageButton = event.target.closest("[data-package]");
      if (packageButton) {
        applyPackage(packageButton.getAttribute("data-package"));
        return;
      }

      const anchor = event.target.closest("a[href^='#']");
      if (!anchor) return;
      const id = anchor.getAttribute("href").slice(1);
      if (!id || !document.getElementById(id)) return;
      event.preventDefault();
      closeMenu();
      scrollToId(id);
    });

    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: scrollBehavior });
    });
  }

  function applyPackage(name) {
    const select = document.getElementById("project-type");
    const note = document.getElementById("package-note");
    const nameInput = document.getElementById("full-name");
    if (!select) return;
    select.value = name;
    select.classList.add("is-chosen");
    clearField(select);
    if (note) note.textContent = "Project type set to " + name + ". You can change it.";
    announce("Project type set to " + name + ". Moved to the contact form.");
    closeMenu();
    scrollToId("contact");
    window.setTimeout(function () {
      if (nameInput) nameInput.focus({ preventScroll: true });
    }, reduceMotion ? 0 : 450);
    window.setTimeout(function () {
      select.classList.remove("is-chosen");
    }, 1600);
  }

  function setFieldError(input, message) {
    const field = input.closest(".field");
    const error = field.querySelector(".field-error");
    if (message) {
      field.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
      if (error) error.textContent = message;
    } else {
      clearField(input);
    }
  }

  function clearField(input) {
    const field = input.closest(".field");
    if (!field) return;
    field.classList.remove("is-invalid");
    input.removeAttribute("aria-invalid");
    const error = field.querySelector(".field-error");
    if (error) error.textContent = "";
  }

  function validateForm(form) {
    const name = form.fullName;
    const email = form.email;
    const projectType = form.projectType;
    const details = form.details;
    let valid = true;
    let firstInvalid = null;

    function fail(input, message) {
      setFieldError(input, message);
      valid = false;
      if (!firstInvalid) firstInvalid = input;
    }

    const nameValue = name.value.trim();
    if (nameValue.length < 2) fail(name, "Please enter your full name.");
    else clearField(name);

    const emailValue = email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) fail(email, "Please enter a valid email address.");
    else clearField(email);

    if (!projectType.value) fail(projectType, "Please choose a project type.");
    else clearField(projectType);

    if (details.value.trim().length < 10) fail(details, "Please add a short note about the project.");
    else clearField(details);

    if (firstInvalid) firstInvalid.focus();
    return valid;
  }

  function showStatus(type, message) {
    const status = document.getElementById("form-status");
    status.className = "form-status is-" + type;
    status.textContent = message;
  }

  function validateField(form, input) {
    const key = input.name;
    if (key === "fullName") {
      if (input.value.trim().length < 2) setFieldError(input, "Please enter your full name.");
      else clearField(input);
    } else if (key === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) setFieldError(input, "Please enter a valid email address.");
      else clearField(input);
    } else if (key === "projectType") {
      if (!input.value) setFieldError(input, "Please choose a project type.");
      else clearField(input);
    } else if (key === "details") {
      if (input.value.trim().length < 10) setFieldError(input, "Please add a short note about the project.");
      else clearField(input);
    }
  }

  function bindForm() {
    const form = document.getElementById("contact-form");
    ["fullName", "email", "projectType", "details"].forEach(function (key) {
      form[key].addEventListener("blur", function () {
        if (form[key].value.trim()) validateField(form, form[key]);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validateForm(form)) {
        showStatus("error", "Please check the highlighted fields.");
        announce("Please check the highlighted fields.");
        return;
      }

      const budget = form.budget.value || "Not specified";
      const subject = "Project inquiry — " + form.projectType.value;
      const body = [
        "Name: " + form.fullName.value.trim(),
        "Email: " + form.email.value.trim(),
        "Project type: " + form.projectType.value,
        "Budget: " + budget,
        "",
        form.details.value.trim()
      ].join("\n");

      const mailto = "mailto:" + contact.email +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      if (mailto.length > 1800) {
        showStatus("error", "This note is too long to open in an email draft. Please shorten it, or write directly to " + contact.email + ".");
        announce("The message is too long for an email draft.");
        return;
      }

      showStatus("success", "Your email app is opening with this message ready to send. Nothing is delivered until you send it from there.");
      announce("Email draft ready. Send it from your email app.");

      const draft = document.createElement("a");
      draft.href = mailto;
      draft.hidden = true;
      document.body.appendChild(draft);
      draft.click();
      draft.remove();
    });
  }

  function bindScroll() {
    const sections = data.nav
      .map(function (item) { return document.querySelector(item.href); })
      .filter(Boolean);
    const links = Array.from(document.querySelectorAll("#nav-menu a"));
    const track = document.getElementById("process-track");
    let frame = 0;

    function update() {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 8);
      toTop.classList.toggle("is-visible", y > 640);

      const marker = y + header.offsetHeight + 80;
      let current = "";
      sections.forEach(function (section) {
        if (section.offsetTop <= marker) current = section.id;
      });
      links.forEach(function (link) {
        const active = link.getAttribute("href") === "#" + current;
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });

      if (track) {
        const rect = track.getBoundingClientRect();
        const start = window.innerHeight * 0.75;
        const distance = rect.height + window.innerHeight * 0.25;
        const seen = start - rect.top;
        const progress = Math.min(1, Math.max(0, seen / distance));
        track.style.setProperty("--p", progress.toFixed(3));
        const steps = track.querySelectorAll(".step");
        steps.forEach(function (step, index) {
          const threshold = (index + 0.35) / steps.length;
          step.classList.toggle("is-in", progress >= threshold);
        });
      }
    }

    window.addEventListener("scroll", function () {
      if (frame) return;
      frame = window.requestAnimationFrame(function () {
        update();
        frame = 0;
      });
    }, { passive: true });
    update();
  }

  function bindReveal() {
    const items = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (item) { item.classList.add("is-in"); });
      return;
    }
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (item, index) {
      item.style.setProperty("--delay", (index % 4) * 70 + "ms");
      observer.observe(item);
    });
  }

  function finishLoader() {
    const loader = document.getElementById("loader");
    document.body.classList.add("is-ready");
    if (!loader) return;
    loader.classList.add("is-done");
    loader.setAttribute("aria-hidden", "true");
    window.setTimeout(function () {
      if (loader.parentNode) loader.remove();
    }, reduceMotion ? 0 : 700);
  }

  renderHeader();
  renderMain();
  renderFooter();
  bindNavigation();
  bindForm();
  bindScroll();
  bindReveal();

  if (reduceMotion) finishLoader();
  else window.setTimeout(finishLoader, 950);

  if (window.location.hash) {
    const id = window.location.hash.slice(1);
    window.setTimeout(function () { scrollToId(id); }, reduceMotion ? 0 : 1100);
  }
})();
