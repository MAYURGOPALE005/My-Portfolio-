/* ==========================================================================
   Mayur Gopale | Portfolio
   Vanilla JavaScript, no dependencies.
   ========================================================================== */
(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. PAGE LOADER ------------------------------------------- */
  var loader = $("#loader");
  var loaderBar = $("#loaderBar");
  var loaderStart = Date.now();
  var MIN_LOADER_MS = 1100;   // keep the loader visible long enough to be seen
  var loaderDone = false;

  // Fake-but-honest progress: creeps toward 90%, jumps to 100% on window load
  var progress = 0;
  var progressTimer = setInterval(function () {
    progress = Math.min(progress + Math.random() * 12, 90);
    if (loaderBar) loaderBar.style.width = progress + "%";
  }, 160);

  function hideLoader() {
    if (loaderDone) return;
    loaderDone = true;
    clearInterval(progressTimer);
    if (loaderBar) loaderBar.style.width = "100%";
    var wait = Math.max(0, MIN_LOADER_MS - (Date.now() - loaderStart));
    setTimeout(function () {
      if (loader) loader.classList.add("is-hidden");
      document.body.classList.remove("is-loading");
      startTyping();
    }, wait + 200);
  }

  window.addEventListener("load", hideLoader);
  setTimeout(hideLoader, 5000); // safety net if an asset hangs

  /* ---------- 2. THEME TOGGLE ------------------------------------------ */
  var root = document.documentElement;
  var themeBtn = $("#themeToggle");
  var metaTheme = $('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeBtn) themeBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#080B0F" : "#F7F9F8");
  }
  applyTheme(root.getAttribute("data-theme") || "dark");

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("mg-theme", next); } catch (e) { /* ignore */ }
    });
  }

  /* ---------- 3. TYPING ANIMATION -------------------------------------- */
  var typingEl = $("#typing");
  var titles = ["Python Django Developer", "Backend Developer", "Full-Stack Python Developer", "B.Sc. IT Undergraduate"];
  var typingStarted = false;

  function startTyping() {
    if (typingStarted || !typingEl) return;
    typingStarted = true;
    if (prefersReducedMotion) { typingEl.textContent = titles[0]; return; }

    var t = 0, c = 0, deleting = false;
    function tick() {
      var word = titles[t];
      c += deleting ? -1 : 1;
      typingEl.textContent = word.slice(0, c);
      var delay = deleting ? 45 : 90;
      if (!deleting && c === word.length) { deleting = true; delay = 1600; }
      else if (deleting && c === 0) { deleting = false; t = (t + 1) % titles.length; delay = 350; }
      setTimeout(tick, delay);
    }
    typingEl.textContent = "";
    tick();
  }

  /* ---------- 4. NAVBAR: scroll state, mobile menu, active link -------- */
  var nav = $("#nav");
  var burger = $("#burger");
  var menu = $("#navMenu");
  var navLinks = $$(".nav__link");
  var sections = navLinks.map(function (a) { return $(a.getAttribute("href")); }).filter(Boolean);

  function setMenu(open) {
    if (!burger || !menu) return;
    menu.classList.toggle("is-open", open);
    nav.classList.toggle("menu-open", open);
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (burger) burger.addEventListener("click", function () { setMenu(burger.getAttribute("aria-expanded") !== "true"); });
  navLinks.forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && burger && burger.getAttribute("aria-expanded") === "true") { setMenu(false); burger.focus(); }
  });
  window.addEventListener("resize", function () { if (window.innerWidth > 860) setMenu(false); });

  var toTop = $("#toTop");
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    nav.classList.toggle("is-scrolled", y > 24);
    if (toTop) toTop.classList.toggle("is-visible", y > 600);

    // Scroll-spy: the last section whose top has passed the line under the navbar
    var line = y + window.innerHeight * 0.35;
    var current = sections[0];
    sections.forEach(function (s) { if (s.offsetTop <= line) current = s; });
    // At the very bottom of the page, highlight the last section
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1];
    navLinks.forEach(function (a) {
      var active = current && a.getAttribute("href") === "#" + current.id;
      a.classList.toggle("is-active", active);
      if (active) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  if (toTop) toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  /* ---------- 5. SCROLL REVEAL ----------------------------------------- */
  var revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    // Small stagger for siblings in the same grid
    revealEls.forEach(function (el) {
      var siblings = $$(".reveal", el.parentElement);
      el.style.transitionDelay = Math.min(siblings.indexOf(el), 4) * 80 + "ms";
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- 6. PROJECT CARD GLOW FOLLOWS THE CURSOR ------------------ */
  $$(".project").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* ---------- 7. CONTACT FORM ------------------------------------------ */
  var form = $("#contactForm");
  var statusEl = $("#formStatus");
  var CONTACT_EMAIL = "mayurgopale005@gmail.com";

  var rules = {
    name: function (v) {
      if (v.length < 2) return "Enter your name (at least 2 characters).";
      return "";
    },
    email: function (v) {
      if (!v) return "Enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Enter a valid email, like name@example.com.";
      return "";
    },
    subject: function (v) {
      if (v.length < 3) return "Enter a subject (at least 3 characters).";
      return "";
    },
    message: function (v) {
      if (v.length < 10) return "Write a message of at least 10 characters.";
      return "";
    }
  };

  function validateField(input) {
    var msg = rules[input.name](input.value.trim());
    var wrap = input.closest(".field");
    var err = $("#" + input.id + "Err");
    wrap.classList.toggle("has-error", !!msg);
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (err) err.textContent = msg;
    return !msg;
  }

  if (form) {
    var inputs = $$("input, textarea", form);
    inputs.forEach(function (input) {
      input.addEventListener("blur", function () { validateField(input); });
      input.addEventListener("input", function () {
        if (input.closest(".field").classList.contains("has-error")) validateField(input);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      statusEl.textContent = "";
      var allValid = true;
      var firstInvalid = null;
      inputs.forEach(function (input) {
        if (!validateField(input)) { allValid = false; if (!firstInvalid) firstInvalid = input; }
      });
      if (!allValid) { firstInvalid.focus(); return; }

      // No backend: open a pre-filled Gmail compose window addressed to Mayur.
      var data = {
        name: $("#name").value.trim(),
        email: $("#email").value.trim(),
        subject: $("#subject").value.trim(),
        message: $("#message").value.trim()
      };
      var body = data.message + "\n\n" + "From: " + data.name + " (" + data.email + ")";
      var url = "https://mail.google.com/mail/?view=cm&fs=1" +
        "&to=" + encodeURIComponent(CONTACT_EMAIL) +
        "&su=" + encodeURIComponent(data.subject) +
        "&body=" + encodeURIComponent(body);

      var win = window.open(url, "_blank", "noopener");
      if (win) {
        statusEl.textContent = "Gmail opened with your message. Press send there to deliver it.";
        form.reset();
      } else {
        statusEl.textContent = "Your browser blocked the Gmail window. Allow pop-ups, or email mayurgopale005@gmail.com directly.";
      }
    });
  }

  /* ---------- 8. FOOTER YEAR ------------------------------------------- */
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
