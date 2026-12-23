/**
 * ============================================================================
 * SAMYAK IT SOLUTIONS — SHARED LAYOUT, NAVIGATION, MODALS & INTERACTIONS
 * ============================================================================
 */
(function () {
  const cfg = window.SAMYAK_CONFIG;
  const esc = cfg.escapeHtml;

  function getActivePage() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path.toLowerCase();
  }

  function renderHeader() {
    const mount = document.getElementById("header-mount");
    if (!mount) return;
    const active = getActivePage();

    const marqueeItems = `
      <span class="top-marquee-item"><i class="fa-solid fa-location-dot"></i> <strong>Vijay Nagar, Indore:</strong> PU-4, MZ-5, Plot No. 7, Sagun Tower, Indore (MP) - 452010</span>
      <span class="top-marquee-item"><i class="fa-solid fa-phone"></i> <strong>Counselling Helpline:</strong> <a href="${esc(cfg.institute.phoneHref)}">${esc(cfg.institute.phoneFormatted)}</a> • <a href="${esc(cfg.getWhatsAppUrl())}" target="_blank" rel="noopener noreferrer">WhatsApp Desk</a></span>
      <span class="top-marquee-item"><i class="fa-solid fa-route"></i> <strong>City Relocation Continuity:</strong> Shifting to another city? Ask our desk about resuming your course at another Samyak branch at the same fees</span>
      <span class="top-marquee-item"><i class="fa-solid fa-graduation-cap"></i> <strong>30 Career Tracks:</strong> 20 Technical &amp; 10 Non-Technical Courses • <a href="skill-quiz.html">Try Skill Quiz</a></span>
    `;

    mount.innerHTML = `
      <div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>
      <header class="site-header" id="siteHeader">
        <div class="top-marquee-bar" role="region" aria-label="Institute Highlights">
          <div class="top-marquee-track">
            <span class="top-marquee-group">${marqueeItems}</span>
            <span class="top-marquee-group top-marquee-dup" aria-hidden="true">${marqueeItems}</span>
          </div>
        </div>
        <div class="container nav-wrap">
          <a href="index.html" class="brand-link" aria-label="${esc(cfg.institute.name)} Home">
            <img
              src="${esc(cfg.institute.logoPath)}"
              alt="${esc(cfg.institute.name)} Logo"
              class="brand-logo"
              onerror="this.onerror=null;this.src='${esc(cfg.institute.fallbackLogoPath)}';"
            />
            <span class="brand-text">
              <span class="brand-name">${esc(cfg.institute.name)}</span>
              <span class="brand-sub">Vijay Nagar, Indore • Course Discovery</span>
            </span>
          </a>

          <nav class="desktop-nav" aria-label="Primary Navigation">
            <a href="index.html" class="nav-link ${active === "index.html" || active === "" ? "active" : ""}">Home</a>

            <div class="nav-dropdown">
              <a href="index.html#course-explorer" class="nav-link ${active === "course.html" ? "active" : ""}" aria-haspopup="true">
                Courses <i class="fa-solid fa-chevron-down" style="font-size:0.72rem;"></i>
              </a>
              <div class="nav-dropdown-menu" role="menu">
                <a href="index.html?dept=technical#course-explorer" class="dropdown-item" role="menuitem">
                  <i class="fa-solid fa-laptop-code"></i> Technical Courses (20)
                </a>
                <a href="index.html?dept=non-technical#course-explorer" class="dropdown-item" role="menuitem">
                  <i class="fa-solid fa-briefcase"></i> Non-Technical Courses (10)
                </a>
                <a href="index.html#course-quiz" class="dropdown-item" role="menuitem">
                  <i class="fa-solid fa-compass"></i> Course Finder Quiz
                </a>
                <a href="skill-quiz.html" class="dropdown-item" role="menuitem">
                  <i class="fa-solid fa-award"></i> Skill Practice Quiz
                </a>
                <a href="index.html#brochures" class="dropdown-item" role="menuitem">
                  <i class="fa-solid fa-file-pdf"></i> Download Brochures
                </a>
              </div>
            </div>

            <a href="index.html?dept=technical#course-explorer" class="nav-link">Technical</a>
            <a href="index.html?dept=non-technical#course-explorer" class="nav-link">Non-Technical</a>
            <a href="skill-quiz.html" class="nav-link ${active === "skill-quiz.html" ? "active" : ""}">Skill Quiz</a>
            <a href="about.html" class="nav-link ${active === "about.html" ? "active" : ""}">About Us</a>
            <a href="trainers.html" class="nav-link ${active === "trainers.html" ? "active" : ""}">Trainers</a>
            <a href="contact.html" class="nav-link ${active === "contact.html" ? "active" : ""}">Contact</a>
          </nav>

          <div class="nav-actions">
            <button type="button" class="btn btn-primary btn-sm" data-open-enquiry="General Counselling">
              <i class="fa-solid fa-paper-plane"></i> Enquire Now
            </button>
            <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Open navigation menu" aria-expanded="false">
              <i class="fa-solid fa-bars"></i>
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
        <div class="mobile-backdrop" id="mobileBackdrop"></div>
        <div class="mobile-panel" role="dialog" aria-label="Mobile Navigation">
          <div class="mobile-panel-head">
            <strong style="font-family:var(--font-display);">${esc(cfg.institute.shortName)}</strong>
            <button type="button" class="btn btn-secondary btn-sm" id="mobileCloseBtn" aria-label="Close menu">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
          <a href="index.html" class="mobile-nav-link">Home <i class="fa-solid fa-chevron-right"></i></a>
          <a href="index.html?dept=technical#course-explorer" class="mobile-nav-link">Technical Courses (20) <i class="fa-solid fa-chevron-right"></i></a>
          <a href="index.html?dept=non-technical#course-explorer" class="mobile-nav-link">Non-Technical Courses (10) <i class="fa-solid fa-chevron-right"></i></a>
          <a href="index.html#course-quiz" class="mobile-nav-link">Course Finder Quiz <i class="fa-solid fa-chevron-right"></i></a>
          <a href="skill-quiz.html" class="mobile-nav-link">Skill Practice Quiz <i class="fa-solid fa-chevron-right"></i></a>
          <a href="about.html" class="mobile-nav-link">About Us <i class="fa-solid fa-chevron-right"></i></a>
          <a href="trainers.html" class="mobile-nav-link">Our Trainers <i class="fa-solid fa-chevron-right"></i></a>
          <a href="contact.html" class="mobile-nav-link">Contact <i class="fa-solid fa-chevron-right"></i></a>
          <div style="margin-top:1rem;display:grid;gap:0.65rem;">
            <button type="button" class="btn btn-primary btn-block" data-open-enquiry="General Counselling">
              <i class="fa-solid fa-paper-plane"></i> Enquire Now
            </button>
            <a href="${esc(cfg.institute.phoneHref)}" class="btn btn-secondary btn-block">
              <i class="fa-solid fa-phone"></i> Call ${esc(cfg.institute.phoneDisplay)}
            </a>
            <a href="${esc(cfg.getWhatsAppUrl())}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-block">
              <i class="fa-brands fa-whatsapp"></i> WhatsApp Counselling
            </a>
          </div>
        </div>
      </div>
    `;
  }

  function renderFooterAndFloats() {
    const mount = document.getElementById("footer-mount");
    if (!mount) return;
    const year = new Date().getFullYear();
    const waDefault = cfg.getWhatsAppUrl();

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.9rem;">
                <img
                  src="${esc(cfg.institute.logoPath)}"
                  alt="${esc(cfg.institute.name)} Logo"
                  class="brand-logo"
                  onerror="this.onerror=null;this.src='${esc(cfg.institute.fallbackLogoPath)}';"
                />
                <div>
                  <strong style="color:#ffffff;font-family:var(--font-display);font-size:1.05rem;">${esc(cfg.institute.name)}</strong>
                  <div style="font-size:0.8rem;color:#94a3b8;">Course Discovery &amp; Student Counselling</div>
                </div>
              </div>
              <p style="font-size:0.9rem;color:#cbd5e1;">
                Helping learners explore technical and non-technical career paths through practical training, structured roadmaps, and personalized counselling.
              </p>
              <div class="social-row">
                <a href="${esc(cfg.institute.socials.linkedin.url)}" target="_blank" rel="noopener noreferrer" class="social-icon" aria-label="${esc(cfg.institute.socials.linkedin.label)}" title="Replace with official LinkedIn URL"><i class="fa-brands fa-linkedin-in"></i></a>
                <a href="${esc(cfg.institute.socials.instagram.url)}" target="_blank" rel="noopener noreferrer" class="social-icon" aria-label="${esc(cfg.institute.socials.instagram.label)}" title="Replace with official Instagram URL"><i class="fa-brands fa-instagram"></i></a>
                <a href="${esc(cfg.institute.socials.facebook.url)}" target="_blank" rel="noopener noreferrer" class="social-icon" aria-label="${esc(cfg.institute.socials.facebook.label)}" title="Replace with official Facebook URL"><i class="fa-brands fa-facebook-f"></i></a>
                <a href="${esc(cfg.institute.socials.youtube.url)}" target="_blank" rel="noopener noreferrer" class="social-icon" aria-label="${esc(cfg.institute.socials.youtube.label)}" title="Replace with official YouTube URL"><i class="fa-brands fa-youtube"></i></a>
              </div>
            </div>

            <div>
              <h3 class="footer-title">Quick Navigation</h3>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="index.html#course-explorer">Course Explorer</a></li>
                <li><a href="index.html#course-quiz">Course Recommendation Quiz</a></li>
                <li><a href="skill-quiz.html">Skill Practice Quiz</a></li>
                <li><a href="about.html">About Us</a></li>
                <li><a href="trainers.html">Our Trainers</a></li>
                <li><a href="contact.html">Contact &amp; Campus Map</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-title">Course Categories</h3>
              <ul class="footer-links">
                <li><a href="index.html?dept=technical&cat=Data+%26+AI#course-explorer">Data Science, AI &amp; Analytics</a></li>
                <li><a href="index.html?dept=technical&cat=Web+Development#course-explorer">Full Stack &amp; MERN Web</a></li>
                <li><a href="index.html?dept=technical&cat=Programming#course-explorer">Python, Java, C &amp; C++</a></li>
                <li><a href="index.html?dept=technical&cat=Cloud+%26+Security#course-explorer">Cloud &amp; Cyber Security</a></li>
                <li><a href="index.html?dept=non-technical&cat=Accounting+%26+Finance#course-explorer">Tally Prime, GST &amp; Finance</a></li>
                <li><a href="index.html?dept=non-technical&cat=Marketing+%26+HR#course-explorer">Digital Marketing &amp; HR</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-title">Visit &amp; Connect</h3>
              <p style="font-size:0.88rem;color:#cbd5e1;margin-bottom:0.65rem;">
                <i class="fa-solid fa-location-dot" style="color:var(--cyan-400);margin-right:0.35rem;"></i>
                ${esc(cfg.institute.address)}
              </p>
              <p style="font-size:0.9rem;margin-bottom:0.85rem;">
                <a href="${esc(cfg.institute.phoneHref)}" style="color:#ffffff;font-weight:700;">
                  <i class="fa-solid fa-phone" style="color:var(--cyan-400);margin-right:0.35rem;"></i>
                  ${esc(cfg.institute.phoneFormatted)}
                </a>
              </p>
              <div style="display:flex;flex-wrap:wrap;gap:0.55rem;">
                <a href="${esc(cfg.institute.phoneHref)}" class="btn btn-primary btn-sm"><i class="fa-solid fa-phone"></i> Call Now</a>
                <a href="${esc(waDefault)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm" id="footerWaBtn"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; ${year} ${esc(cfg.institute.name)} All rights reserved.</span>
            <span>Career roadmaps and indicative salary ranges are informational; no job or salary guarantee is implied.</span>
          </div>
        </div>
      </footer>

      <div class="floating-actions" aria-label="Quick Contact Actions">
        <button type="button" class="fab-btn fab-top" id="backToTopBtn" aria-label="Back to top" title="Back to top">
          <i class="fa-solid fa-arrow-up"></i>
        </button>
        <button type="button" class="fab-btn fab-fx" id="motionFxToggleBtn" aria-label="Toggle flying scroll and cursor fog effects" title="Toggle Motion & Cursor Fog FX">
          <i class="fa-solid fa-wand-magic-sparkles"></i>
        </button>
        <a href="${esc(cfg.institute.phoneHref)}" class="fab-btn fab-call" aria-label="Call Samyak IT Solutions" title="Call ${esc(cfg.institute.phoneDisplay)}">
          <i class="fa-solid fa-phone"></i>
        </a>
        <a href="${esc(waDefault)}" target="_blank" rel="noopener noreferrer" class="fab-btn fab-whatsapp" id="floatingWaBtn" aria-label="Chat on WhatsApp" title="WhatsApp Counselling">
          <i class="fa-brands fa-whatsapp"></i>
        </a>
      </div>

      <div class="modal-overlay" id="enquiryModal" aria-hidden="true" role="dialog" aria-labelledby="enquiryModalTitle">
        <div class="modal-box narrow">
          <button type="button" class="modal-close" id="closeEnquiryModal" aria-label="Close enquiry dialog">
            <i class="fa-solid fa-xmark"></i>
          </button>
          <span class="eyebrow"><i class="fa-solid fa-headset"></i> Student Counselling</span>
          <h2 id="enquiryModalTitle" style="font-size:1.55rem;margin-bottom:0.35rem;">Request Course Counselling</h2>
          <p style="font-size:0.92rem;margin-bottom:1.15rem;">Share your details and our team at Vijay Nagar, Indore will help you choose the right learning roadmap.</p>
          <form class="samyak-enquiry-form" data-form-type="Modal Counselling Enquiry" novalidate>
            <input type="checkbox" name="botcheck" class="form-honeypot" tabindex="-1" autocomplete="off" aria-hidden="true" />
            <div class="form-grid">
              <div class="form-group">
                <label for="modalName">Student Name *</label>
                <input id="modalName" name="student_name" type="text" class="form-control" required placeholder="Your full name" />
              </div>
              <div class="form-group">
                <label for="modalPhone">Mobile Number (10 digits) *</label>
                <input id="modalPhone" name="mobile_number" type="tel" class="form-control" required placeholder="e.g. 9876543210" />
              </div>
              <div class="form-group">
                <label for="modalEmail">Email Address *</label>
                <input id="modalEmail" name="email" type="email" class="form-control" required placeholder="you@example.com" />
              </div>
              <div class="form-group">
                <label for="modalQualification">Qualification *</label>
                <input id="modalQualification" name="qualification" type="text" class="form-control" required placeholder="e.g. B.Tech / B.Com / 12th" />
              </div>
              <div class="form-group">
                <label for="modalCourse">Course Interested In *</label>
                <input id="modalCourse" name="course_name" type="text" class="form-control" required value="General Counselling" />
              </div>
              <div class="form-group">
                <label for="modalMode">Preferred Learning Mode *</label>
                <select id="modalMode" name="learning_mode" class="form-control" required>
                  <option value="">Select mode</option>
                  <option value="Offline (Vijay Nagar, Indore)">Offline (Vijay Nagar, Indore)</option>
                  <option value="Live Online">Live Online</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>
              <div class="form-group full">
                <label for="modalMessage">Message / Questions</label>
                <textarea id="modalMessage" name="message" rows="3" class="form-control" placeholder="Share your career goal or preferred batch timing"></textarea>
              </div>
            </div>
            <div style="margin-top:1rem;">
              <button type="submit" class="btn btn-primary btn-block">
                <i class="fa-solid fa-paper-plane"></i> Submit Counselling Enquiry
              </button>
            </div>
            <div class="form-status" role="status" aria-live="polite"></div>
          </form>
        </div>
      </div>
    `;
  }

  function bindGlobalInteractions() {
    const header = document.getElementById("siteHeader");
    const progress = document.getElementById("scrollProgress");
    const backTop = document.getElementById("backToTopBtn");

    window.addEventListener("scroll", () => {
      const y = window.scrollY || 0;
      if (header) header.classList.toggle("scrolled", y > 20);
      if (backTop) backTop.classList.toggle("visible", y > 420);
      if (progress) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = docH > 0 ? `${Math.min(100, (y / docH) * 100)}%` : "0%";
      }
    }, { passive: true });

    if (backTop) {
      backTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const drawer = document.getElementById("mobileDrawer");
    const openBtn = document.getElementById("mobileMenuBtn");
    const closeBtn = document.getElementById("mobileCloseBtn");
    const backdrop = document.getElementById("mobileBackdrop");

    function setDrawer(open) {
      if (!drawer) return;
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      if (openBtn) openBtn.setAttribute("aria-expanded", String(open));
    }

    if (openBtn) openBtn.addEventListener("click", () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    if (backdrop) backdrop.addEventListener("click", () => setDrawer(false));
    if (drawer) {
      drawer.querySelectorAll("a, button[data-open-enquiry]").forEach((el) => {
        el.addEventListener("click", () => setDrawer(false));
      });
    }

    const modal = document.getElementById("enquiryModal");
    const closeModalBtn = document.getElementById("closeEnquiryModal");
    const modalCourseInput = document.getElementById("modalCourse");

    function openEnquiryModal(courseTitle) {
      if (!modal) return;
      if (modalCourseInput) modalCourseInput.value = courseTitle || "General Counselling";
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      const firstInput = modal.querySelector("#modalName");
      if (firstInput) setTimeout(() => firstInput.focus(), 60);
    }

    function closeEnquiryModal() {
      if (!modal) return;
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-enquiry]");
      if (trigger) {
        e.preventDefault();
        openEnquiryModal(trigger.getAttribute("data-open-enquiry"));
      }
      const faqBtn = e.target.closest(".faq-trigger");
      if (faqBtn) {
        const item = faqBtn.closest(".faq-item");
        if (item) {
          const isOpen = item.classList.toggle("open");
          faqBtn.setAttribute("aria-expanded", String(isOpen));
        }
      }
    });

    if (closeModalBtn) closeModalBtn.addEventListener("click", closeEnquiryModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeEnquiryModal();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        setDrawer(false);
        closeEnquiryModal();
      }
    });
  }

  function initOptionalLibs() {
    if (window.AOS && typeof window.AOS.init === "function") {
      window.AOS.init({
        duration: 600,
        once: true,
        offset: 50,
        disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
      });
    }

    const typedEl = document.getElementById("heroTyped");
    if (typedEl && window.Typed && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      new window.Typed("#heroTyped", {
        strings: [
          "Data Science, AI & Machine Learning",
          "Full Stack & MERN Web Development",
          "Python, Java, C/C++ & DSA",
          "Cloud Computing, Cyber Security & QA",
          "Tally Prime, GST, Finance & Digital Marketing"
        ],
        typeSpeed: 42,
        backSpeed: 24,
        backDelay: 1700,
        loop: true
      });
    } else if (typedEl) {
      typedEl.textContent = "Technical & Non-Technical Career Tracks";
    }
  }

  function initMotionAndCursorFog() {
    const FX_KEY = "samyak_motion_fx";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let fxEnabled = !reduced;
    try {
      const saved = localStorage.getItem(FX_KEY);
      if (saved === "off") fxEnabled = false;
      else if (saved === "on" && !reduced) fxEnabled = true;
    } catch {}

    const fxBtn = document.getElementById("motionFxToggleBtn");

    function syncMotionClass() {
      document.body.classList.toggle("motion-fx-on", fxEnabled);
      if (fxBtn) {
        fxBtn.classList.toggle("fx-off", !fxEnabled);
        fxBtn.title = fxEnabled ? "Motion & Cursor Fog: ON (Click to turn off)" : "Motion & Cursor Fog: OFF (Click to enable)";
        fxBtn.setAttribute("aria-pressed", String(fxEnabled));
      }
      const fogCanvas = document.getElementById("cursorFogCanvas");
      if (fogCanvas) fogCanvas.style.display = fxEnabled ? "block" : "none";
      if (!fxEnabled) {
        document.querySelectorAll(".fly-item").forEach((el) => el.classList.add("is-visible"));
      }
    }

    // 1. Flying Scroll-Reveal Engine
    const FLY_SELECTORS = [
      ".feature-card",
      ".course-card",
      ".roadmap-stage",
      ".tech-card",
      ".project-card",
      ".career-role-card",
      ".company-card",
      ".trainer-card",
      ".brochure-card",
      ".info-spec-item",
      ".about-block-card",
      ".journey-step-card",
      ".quiz-card",
      ".form-card"
    ].join(", ");

    const DIRECTIONS = ["up", "left", "right", "zoom"];
    let observer = null;

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );
    }

    function scanReveals(scope = document) {
      const nodes = scope.querySelectorAll(FLY_SELECTORS);
      nodes.forEach((el, idx) => {
        if (!el.classList.contains("fly-item")) {
          el.classList.add("fly-item");
          if (!el.dataset.fly) {
            // Alternate gentle directional entrances
            el.dataset.fly = el.classList.contains("roadmap-stage")
              ? idx % 2 === 0 ? "left" : "right"
              : DIRECTIONS[idx % DIRECTIONS.length];
          }
          el.style.setProperty("--fly-delay", `${(idx % 4) * 65}ms`);
        }
        if (!fxEnabled || !observer) {
          el.classList.add("is-visible");
          return;
        }
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
          el.classList.add("is-visible");
        } else {
          observer.observe(el);
        }
      });
    }

    window.SAMYAK_REVEAL = { scan: scanReveals };

    // Auto-scan dynamically rendered grids
    const watchTargets = ["coursesGrid", "courseDetailRoot", "trainersGrid", "testimonialsMount"];
    watchTargets.forEach((id) => {
      const node = document.getElementById(id);
      if (node && "MutationObserver" in window) {
        new MutationObserver(() => scanReveals(node)).observe(node, { childList: true, subtree: true });
      }
    });

    // 2. Luminous Samyak-Logo Cursor Fog / Smoke Trail
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    let canvas = document.getElementById("cursorFogCanvas");
    if (!canvas && !isCoarsePointer) {
      canvas = document.createElement("canvas");
      canvas.id = "cursorFogCanvas";
      canvas.setAttribute("aria-hidden", "true");
      document.body.appendChild(canvas);
    }

    if (canvas && !isCoarsePointer) {
      const ctx = canvas.getContext("2d");
      const LOGO_FOG_COLORS = [
        [34, 197, 94],   // Emerald Green
        [250, 204, 21],  // Golden Yellow
        [21, 128, 61],   // Forest Green
        [244, 244, 245]  // Soft Mist White
      ];
      const puffs = [];
      let w = 0;
      let h = 0;
      let colorCursor = 0;
      let lastX = -999;
      let lastY = -999;
      let pointerX = -999;
      let pointerY = -999;
      let auraX = -999;
      let auraY = -999;
      let rafId = null;

      function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      resizeCanvas();
      window.addEventListener("resize", resizeCanvas, { passive: true });

      function spawnFog(x, y, speed) {
        const count = speed > 18 ? 2 : 1;
        for (let i = 0; i < count; i++) {
          if (puffs.length > 75) puffs.shift();
          const rgb = LOGO_FOG_COLORS[colorCursor % LOGO_FOG_COLORS.length];
          colorCursor++;
          puffs.push({
            x: x + (Math.random() - 0.5) * 14,
            y: y + (Math.random() - 0.5) * 14,
            vx: (Math.random() - 0.5) * 0.75,
            vy: -0.35 - Math.random() * 0.85,
            radius: 18 + Math.random() * 14,
            maxRadius: 68 + Math.random() * 34,
            alpha: 0.16,
            life: 0,
            maxLife: 44 + Math.random() * 20,
            rgb
          });
        }
      }

      function renderFog() {
        if (!fxEnabled) {
          ctx.clearRect(0, 0, w, h);
          rafId = null;
          return;
        }
        ctx.clearRect(0, 0, w, h);

        // Soft ambient aura following pointer
        if (pointerX > -100) {
          auraX += (pointerX - auraX) * 0.14;
          auraY += (pointerY - auraY) * 0.14;
          const aura = ctx.createRadialGradient(auraX, auraY, 0, auraX, auraY, 90);
          aura.addColorStop(0, "rgba(34, 197, 94, 0.1)");
          aura.addColorStop(0.5, "rgba(250, 204, 21, 0.05)");
          aura.addColorStop(1, "rgba(9, 9, 11, 0)");
          ctx.fillStyle = aura;
          ctx.beginPath();
          ctx.arc(auraX, auraY, 90, 0, Math.PI * 2);
          ctx.fill();
        }

        for (let i = puffs.length - 1; i >= 0; i--) {
          const p = puffs[i];
          p.life++;
          if (p.life >= p.maxLife) {
            puffs.splice(i, 1);
            continue;
          }
          const t = p.life / p.maxLife;
          p.x += p.vx + Math.sin(p.life * 0.12) * 0.35;
          p.y += p.vy;
          p.radius = 18 + (p.maxRadius - 18) * (1 - Math.pow(1 - t, 2));
          const fade = p.alpha * (1 - t);

          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
          grad.addColorStop(0, `rgba(${p.rgb[0]}, ${p.rgb[1]}, ${p.rgb[2]}, ${fade.toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(${p.rgb[0]}, ${p.rgb[1]}, ${p.rgb[2]}, ${(fade * 0.4).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${p.rgb[0]}, ${p.rgb[1]}, ${p.rgb[2]}, 0)`);

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        if (puffs.length > 0 || pointerX > -100) {
          rafId = requestAnimationFrame(renderFog);
        } else {
          rafId = null;
        }
      }

      window.addEventListener("mousemove", (e) => {
        if (!fxEnabled) return;
        pointerX = e.clientX;
        pointerY = e.clientY;
        if (auraX < -100) {
          auraX = pointerX;
          auraY = pointerY;
        }
        const dx = pointerX - lastX;
        const dy = pointerY - lastY;
        const dist = Math.hypot(dx, dy);
        if (dist >= 8) {
          spawnFog(pointerX, pointerY, dist);
          lastX = pointerX;
          lastY = pointerY;
        }
        if (!rafId) rafId = requestAnimationFrame(renderFog);
      }, { passive: true });
    }

    if (fxBtn) {
      fxBtn.addEventListener("click", () => {
        fxEnabled = !fxEnabled;
        try { localStorage.setItem(FX_KEY, fxEnabled ? "on" : "off"); } catch {}
        syncMotionClass();
        if (fxEnabled) scanReveals();
      });
    }

    // Keyboard '/' quick search focus shortcut
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) {
        const target = document.getElementById("courseSearchInput") || document.getElementById("heroSearchInput");
        if (target) {
          e.preventDefault();
          target.focus();
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    });

    syncMotionClass();
    scanReveals();
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooterAndFloats();
    bindGlobalInteractions();
    initOptionalLibs();
    initMotionAndCursorFog();
  });
})();
