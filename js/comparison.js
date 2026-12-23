/**
 * ============================================================================
 * SAMYAK IT SOLUTIONS — COURSE COMPARISON TOOL
 * ============================================================================
 */
(function () {
  const cfg = window.SAMYAK_CONFIG;
  const esc = cfg.escapeHtml;
  const MAX_COMPARE = 3;
  let selectedSlugs = [];

  function getCourses() {
    return window.SAMYAK_COURSES_CACHE || [];
  }

  function updateDock() {
    const dock = document.getElementById("compareDock");
    const text = document.getElementById("compareDockText");
    const openBtn = document.getElementById("openCompareModalBtn");
    if (!dock) return;

    if (!selectedSlugs.length) {
      dock.classList.remove("show");
      return;
    }

    const courses = getCourses();
    const names = selectedSlugs
      .map((s) => courses.find((c) => c.slug === s)?.name || s)
      .join(" vs ");

    if (text) text.textContent = `${selectedSlugs.length}/${MAX_COMPARE} selected: ${names}`;
    if (openBtn) openBtn.disabled = selectedSlugs.length < 2;
    dock.classList.add("show");
  }

  function openCompareModal() {
    const modal = document.getElementById("compareModal");
    const body = document.getElementById("compareModalBody");
    if (!modal || !body) return;

    const courses = getCourses();
    const items = selectedSlugs.map((s) => courses.find((c) => c.slug === s)).filter(Boolean);
    if (items.length < 2) return;

    const rows = [
      { label: "Department", fn: (c) => (c.department === "technical" ? "Technical" : "Non-Technical") },
      { label: "Category", fn: (c) => esc(c.category) },
      { label: "Level", fn: (c) => esc(c.courseInfo?.level || "Beginner to Intermediate") },
      { label: "Duration (Editable)", fn: (c) => esc(c.courseInfo?.duration || "Confirm at counselling") },
      { label: "Prerequisites", fn: (c) => esc(c.about?.prerequisites || "None") },
      { label: "Key Skills", fn: (c) => (c.keySkills || []).map((s) => `<span class="skill-tag">${esc(s)}</span>`).join(" ") },
      { label: "Sample Roles", fn: (c) => (c.careers || []).slice(0, 3).map((r) => esc(r.role)).join(", ") },
      { label: "Detailed Syllabus", fn: (c) => {
        const st = (c.roadmap || []).length;
        const tp = (c.roadmap || []).reduce((a, s) => a + (s.topics ? s.topics.length : 0), 0);
        return `${st} Stages • ${tp} Topics`;
      }},
      { label: "Projects Count", fn: (c) => `${(c.projects || []).length} Practical Projects` }
    ];

    body.innerHTML = `
      <div class="compare-table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th>Attribute</th>
              ${items.map((c) => `<th>${esc(c.name)}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (r) => `
                  <tr>
                    <td><strong>${esc(r.label)}</strong></td>
                    ${items.map((c) => `<td>${r.fn(c)}</td>`).join("")}
                  </tr>
                `
              )
              .join("")}
            <tr>
              <td><strong>Actions</strong></td>
              ${items
                .map(
                  (c) => `
                    <td>
                      <div style="display:grid;gap:0.45rem;">
                        <a href="course.html?course=${encodeURIComponent(c.slug)}" class="btn btn-primary btn-sm">Explore Details</a>
                        <button type="button" class="btn btn-secondary btn-sm" data-open-enquiry="${esc(c.name)}">Enquire</button>
                      </div>
                    </td>
                  `
                )
                .join("")}
            </tr>
          </tbody>
        </table>
      </div>
    `;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeCompareModal() {
    const modal = document.getElementById("compareModal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  window.SAMYAK_COMPARE = {
    getSelected: () => [...selectedSlugs],
    clear: () => {
      selectedSlugs = [];
      updateDock();
      document.dispatchEvent(new CustomEvent("samyak:compareUpdated"));
    }
  };

  document.addEventListener("change", (e) => {
    const cb = e.target.closest("input[data-compare-slug]");
    if (!cb) return;
    const slug = cb.dataset.compareSlug;
    if (cb.checked) {
      if (selectedSlugs.length >= MAX_COMPARE) {
        cb.checked = false;
        alert(`You can compare up to ${MAX_COMPARE} courses at a time.`);
        return;
      }
      if (!selectedSlugs.includes(slug)) selectedSlugs.push(slug);
    } else {
      selectedSlugs = selectedSlugs.filter((s) => s !== slug);
    }
    updateDock();
  });

  document.addEventListener("DOMContentLoaded", () => {
    const openBtn = document.getElementById("openCompareModalBtn");
    const clearBtn = document.getElementById("clearCompareBtn");
    const closeBtn = document.getElementById("closeCompareModal");
    const modal = document.getElementById("compareModal");

    if (openBtn) openBtn.addEventListener("click", openCompareModal);
    if (clearBtn) clearBtn.addEventListener("click", () => window.SAMYAK_COMPARE.clear());
    if (closeBtn) closeBtn.addEventListener("click", closeCompareModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeCompareModal();
      });
    }
  });
})();
