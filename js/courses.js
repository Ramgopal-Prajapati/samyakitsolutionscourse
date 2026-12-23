/**
 * ============================================================================
 * SAMYAK IT SOLUTIONS — COURSE EXPLORER, SEARCH, FILTERS & RECENTLY VIEWED
 * ============================================================================
 */
(function () {
  const cfg = window.SAMYAK_CONFIG;
  const esc = cfg.escapeHtml;
  const RECENT_KEY = "samyak_recently_viewed";

  let allCourses = [];
  let activeDept = "all";
  let activeCategory = "all";
  let searchQuery = "";

  function getFilteredCourses() {
    return allCourses.filter((c) => {
      if (activeDept !== "all" && c.department !== activeDept) return false;
      if (activeCategory !== "all" && c.category !== activeCategory) return false;
      if (searchQuery) {
        const haystack = [
          c.name,
          c.category,
          c.department,
          c.tagline,
          c.shortDescription,
          ...(c.keySkills || [])
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(searchQuery)) return false;
      }
      return true;
    });
  }

  function renderCategoryPills() {
    const wrap = document.getElementById("categoryPills");
    if (!wrap) return;
    const scoped = activeDept === "all" ? allCourses : allCourses.filter((c) => c.department === activeDept);
    const categories = ["all", ...Array.from(new Set(scoped.map((c) => c.category)))];
    if (!categories.includes(activeCategory)) activeCategory = "all";

    wrap.innerHTML = categories
      .map(
        (cat) => `
          <button type="button" class="category-pill ${cat === activeCategory ? "active" : ""}" data-cat="${esc(cat)}">
            ${cat === "all" ? "All Categories" : esc(cat)}
          </button>
        `
      )
      .join("");
  }

  function renderCourseCards() {
    const grid = document.getElementById("coursesGrid");
    const countEl = document.getElementById("courseResultCount");
    if (!grid) return;

    const list = getFilteredCourses();
    if (countEl) {
      countEl.textContent = `Showing ${list.length} of ${allCourses.length} courses`;
    }

    if (!list.length) {
      grid.innerHTML = `
        <div class="notice-box" style="grid-column:1 / -1;text-align:center;padding:2.5rem;">
          <h3 style="margin-bottom:0.4rem;">No matching courses found</h3>
          <p style="margin-bottom:1rem;">Try clearing your search or switching departments, or talk to our counsellors for custom guidance.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="resetFiltersBtn">Reset All Filters</button>
        </div>
      `;
      const resetBtn = document.getElementById("resetFiltersBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          activeDept = "all";
          activeCategory = "all";
          searchQuery = "";
          const input = document.getElementById("courseSearchInput");
          if (input) input.value = "";
          syncDeptTabs();
          renderCategoryPills();
          renderCourseCards();
        });
      }
      return;
    }

    const selectedCompare = window.SAMYAK_COMPARE ? window.SAMYAK_COMPARE.getSelected() : [];

    grid.innerHTML = list
      .map((c) => {
        const isChecked = selectedCompare.includes(c.slug);
        const deptLabel = c.department === "technical" ? "Technical" : "Non-Technical";
        const detailUrl = `course.html?course=${encodeURIComponent(c.slug)}`;
        return `
          <article class="course-card">
            <div class="course-card-media">
              <img
                src="${esc(c.image)}"
                alt="${esc(c.name)} training at Samyak IT Solutions Pvt. Ltd."
                loading="lazy"
                onerror="this.onerror=null;this.src='${esc(c.fallbackImage || "assets/images/course-fallback.svg")}';"
              />
              <span class="course-dept-badge">${esc(deptLabel)}</span>
              <span class="course-cat-badge">${esc(c.category)}</span>
            </div>
            <div class="course-card-body">
              <h3 class="course-card-title"><a href="${detailUrl}">${esc(c.name)}</a></h3>
              <p class="course-card-desc">${esc(c.shortDescription)}</p>
              <div class="skill-tags">
                ${(c.keySkills || [])
                  .slice(0, 5)
                  .map((sk) => `<span class="skill-tag">${esc(sk)}</span>`)
                  .join("")}
              </div>
              <div style="font-size:0.8rem;font-weight:600;color:var(--text-muted);margin-bottom:0.85rem;">
                <i class="fa-solid fa-layer-group" style="color:var(--blue-600);margin-right:0.3rem;"></i>
                ${(c.roadmap || []).length} Stages • ${(c.roadmap || []).reduce((a, s) => a + (s.topics ? s.topics.length : 0), 0)} Topics • ${(c.projects || []).length} Projects
              </div>
              <div class="course-card-footer">
                <label class="compare-toggle">
                  <input type="checkbox" data-compare-slug="${esc(c.slug)}" ${isChecked ? "checked" : ""} />
                  <span>Add to Compare</span>
                </label>
                <div class="course-card-actions">
                  <a href="${detailUrl}" class="btn btn-primary btn-sm">
                    Explore Details
                  </a>
                  <button type="button" class="btn btn-secondary btn-sm" data-open-enquiry="${esc(c.name)}">
                    Enquire Now
                  </button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
    if (window.SAMYAK_REVEAL && typeof window.SAMYAK_REVEAL.scan === "function") {
      window.SAMYAK_REVEAL.scan(grid);
    }
  }

  function syncDeptTabs() {
    document.querySelectorAll(".dept-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.dept === activeDept);
    });
  }

  function renderRecentlyViewed() {
    const section = document.getElementById("recentlyViewedSection");
    const strip = document.getElementById("recentlyViewedStrip");
    if (!section || !strip) return;

    let slugs = [];
    try {
      slugs = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
    } catch {
      slugs = [];
    }
    const items = slugs
      .map((s) => allCourses.find((c) => c.slug === s))
      .filter(Boolean);

    if (!items.length) {
      section.style.display = "none";
      return;
    }

    section.style.display = "block";
    strip.innerHTML = items
      .map(
        (c) => `
          <a href="course.html?course=${encodeURIComponent(c.slug)}" class="recent-chip">
            <i class="fa-solid fa-clock-rotate-left" style="color:var(--blue-600);"></i>
            <span>${esc(c.name)}</span>
          </a>
        `
      )
      .join("");
  }

  function applyUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const dept = params.get("dept");
    const cat = params.get("cat");
    const q = params.get("search");
    if (dept === "technical" || dept === "non-technical") {
      activeDept = dept;
    }
    if (cat) {
      activeCategory = cat;
    }
    if (q) {
      searchQuery = q.trim().toLowerCase();
      const input = document.getElementById("courseSearchInput");
      if (input) input.value = q;
    }
  }

  function bindExplorerEvents() {
    document.querySelectorAll(".dept-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDept = btn.dataset.dept || "all";
        activeCategory = "all";
        syncDeptTabs();
        renderCategoryPills();
        renderCourseCards();
      });
    });

    const catWrap = document.getElementById("categoryPills");
    if (catWrap) {
      catWrap.addEventListener("click", (e) => {
        const pill = e.target.closest(".category-pill");
        if (!pill) return;
        activeCategory = pill.dataset.cat || "all";
        renderCategoryPills();
        renderCourseCards();
      });
    }

    const searchInput = document.getElementById("courseSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value.trim().toLowerCase();
        renderCourseCards();
      });
    }

    const heroSearchForm = document.getElementById("heroSearchForm");
    const heroSearchInput = document.getElementById("heroSearchInput");
    if (heroSearchForm && heroSearchInput) {
      heroSearchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const term = heroSearchInput.value.trim();
        searchQuery = term.toLowerCase();
        if (searchInput) searchInput.value = term;
        activeDept = "all";
        activeCategory = "all";
        syncDeptTabs();
        renderCategoryPills();
        renderCourseCards();
        const explorer = document.getElementById("course-explorer");
        if (explorer) explorer.scrollIntoView({ behavior: "smooth" });
      });
    }
  }

  async function init() {
    const grid = document.getElementById("coursesGrid");
    if (!grid) return;

    try {
      const data = await cfg.fetchJson("data/courses.json");
      allCourses = data.courses || [];
      window.SAMYAK_COURSES_CACHE = allCourses;
      document.dispatchEvent(new CustomEvent("samyak:coursesLoaded", { detail: allCourses }));

      applyUrlParams();
      syncDeptTabs();
      renderCategoryPills();
      renderCourseCards();
      renderRecentlyViewed();
      bindExplorerEvents();
    } catch (err) {
      grid.innerHTML = `
        <div class="notice-box" style="grid-column:1 / -1;">
          <strong>Unable to load course catalog:</strong> ${esc(err.message)}.
          If you opened this HTML file directly via <code>file://</code>, please serve the folder with a local web server (see README.md).
        </div>
      `;
    }
  }

  document.addEventListener("DOMContentLoaded", init);
  document.addEventListener("samyak:compareUpdated", renderCourseCards);
})();
