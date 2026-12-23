/**
 * ============================================================================
 * SAMYAK IT SOLUTIONS — DYNAMIC COURSE DETAIL PAGE RENDERER (course.html)
 * ============================================================================
 */
(function () {
  const cfg = window.SAMYAK_CONFIG;
  const esc = cfg.escapeHtml;
  const RECENT_KEY = "samyak_recently_viewed";

  const STAGE_ICONS = [
    "fa-solid fa-seedling",
    "fa-solid fa-code",
    "fa-solid fa-square-root-variable",
    "fa-solid fa-database",
    "fa-solid fa-table-cells",
    "fa-solid fa-chart-column",
    "fa-solid fa-gears",
    "fa-solid fa-brain",
    "fa-solid fa-wand-magic-sparkles",
    "fa-solid fa-rocket"
  ];

  const CAREER_ICONS = [
    "fa-solid fa-user-tie",
    "fa-solid fa-laptop-code",
    "fa-solid fa-chart-line",
    "fa-solid fa-gears",
    "fa-solid fa-compass"
  ];

  const PROJECT_ICONS = [
    "fa-solid fa-rocket",
    "fa-solid fa-chart-pie",
    "fa-solid fa-cubes",
    "fa-solid fa-diagram-project",
    "fa-solid fa-bolt"
  ];

  const TONES = ["tone-blue", "tone-violet", "tone-cyan", "tone-emerald", "tone-amber", "tone-rose"];
  const TECH_GRADS = ["tech-g0", "tech-g1", "tech-g2", "tech-g3", "tech-g4", "tech-g5"];

  function getPhaseLabel(index, total) {
    if (index === 0) return { label: "Phase 1 • Foundation", icon: "fa-solid fa-flag" };
    if (index === total - 1) return { label: "Capstone • Job-Ready", icon: "fa-solid fa-trophy" };
    if (index < Math.ceil(total * 0.45)) return { label: "Core Fundamentals", icon: "fa-solid fa-layer-group" };
    if (index < Math.ceil(total * 0.8)) return { label: "Applied Skills & Tools", icon: "fa-solid fa-screwdriver-wrench" };
    return { label: "Advanced Practice", icon: "fa-solid fa-bolt" };
  }

  function recordRecentCourse(slug) {
    try {
      const prev = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]").filter((s) => s !== slug);
      const updated = [slug, ...prev].slice(0, 6);
      localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage failures in private browsing
    }
  }

  function renderMissingCourse(allCourses, requestedSlug) {
    const root = document.getElementById("courseDetailRoot");
    if (!root) return;
    document.title = "Course Not Found | Samyak IT Solutions Pvt. Ltd.";

    const suggestions = (allCourses || []).slice(0, 6);
    root.innerHTML = `
      <section class="section">
        <div class="container" style="max-width:780px;text-align:center;">
          <span class="eyebrow"><i class="fa-solid fa-circle-question"></i> Course Lookup</span>
          <h1 class="section-title">We couldn't find "${esc(requestedSlug || "that course")}"</h1>
          <p class="section-subtitle" style="margin-bottom:2rem;">
            The requested course URL may have changed or been mistyped. Explore all 30 technical and non-technical courses below or talk to our counsellors.
          </p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.8rem;margin-bottom:2.5rem;">
            <a href="index.html#course-explorer" class="btn btn-primary">Browse All 30 Courses</a>
            <a href="${esc(cfg.getWhatsAppUrl())}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">WhatsApp Counselling</a>
          </div>
          ${
            suggestions.length
              ? `<div class="recent-strip" style="justify-content:center;">
                  ${suggestions
                    .map(
                      (c) => `<a class="recent-chip" href="course.html?course=${encodeURIComponent(c.slug)}">${esc(c.name)}</a>`
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>
      </section>
    `;
  }

  function updateSeoMeta(course) {
    document.title = `${course.name} Course in Indore | Samyak IT Solutions Pvt. Ltd.`;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", `${course.name} at Samyak IT Solutions Pvt. Ltd., Vijay Nagar, Indore: ${course.shortDescription}`);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", `${course.name} | Samyak IT Solutions Pvt. Ltd.`);
  }

  function renderCoursePage(course, allCourses, trainers) {
    const root = document.getElementById("courseDetailRoot");
    if (!root) return;

    updateSeoMeta(course);
    recordRecentCourse(course.slug);

    const waCourseUrl = cfg.getWhatsAppUrl(course.name);
    const deptLabel = course.department === "technical" ? "Technical Department" : "Non-Technical Department";
    const matchedTrainers = (trainers || []).filter(
      (t) => (t.coursesTaught || []).includes(course.slug) || (course.trainerIds || []).includes(t.id)
    );
    const related = (course.relatedSlugs || [])
      .map((s) => allCourses.find((c) => c.slug === s))
      .filter(Boolean);

    const floatWa = document.getElementById("floatingWaBtn");
    const footerWa = document.getElementById("footerWaBtn");
    if (floatWa) floatWa.href = waCourseUrl;
    if (footerWa) footerWa.href = waCourseUrl;

    const stages = course.roadmap || [];
    const techList = course.techStack || [];
    const projectList = course.projects || [];
    const totalTopics = stages.reduce((acc, st) => acc + (st.topics ? st.topics.length : 0), 0);
    const totalSubtopics = stages.reduce(
      (acc, st) => acc + (st.topics ? st.topics.reduce((a, tp) => a + (tp.subtopics ? tp.subtopics.length : 0), 0) : 0),
      0
    );
    const impContent = course.importantContent || {};

    root.innerHTML = `
      <!-- 1. COLORFUL COURSE HERO + KPI STRIP -->
      <section class="course-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="index.html"><i class="fa-solid fa-house"></i> Home</a>
            <i class="fa-solid fa-chevron-right" style="font-size:0.7rem;"></i>
            <a href="index.html?dept=${esc(course.department)}#course-explorer">${esc(deptLabel)}</a>
            <i class="fa-solid fa-chevron-right" style="font-size:0.7rem;"></i>
            <span>${esc(course.name)}</span>
          </nav>

          <div class="course-hero-grid">
            <div>
              <span class="hero-badge">
                <i class="fa-solid fa-sparkles"></i> ${esc(deptLabel)} • ${esc(course.category)}
              </span>
              <h1 class="course-hero-title">${esc(course.name)}</h1>
              <p class="hero-subtitle" style="margin-bottom:1.35rem;">
                ${esc(course.tagline)} ${esc(course.shortDescription)}
              </p>
              <div class="skill-tags" style="margin-bottom:1.5rem;">
                ${(course.keySkills || [])
                  .map((sk) => `<span class="skill-tag" style="background:rgba(255,255,255,0.14);color:#e0f2fe;border:1px solid rgba(255,255,255,0.18);"><i class="fa-solid fa-check" style="color:var(--cyan-400);margin-right:0.3rem;"></i>${esc(sk)}</span>`)
                  .join("")}
              </div>
              <div class="hero-ctas" style="margin-bottom:0;">
                <a href="#learning-roadmap" class="btn btn-primary">
                  <i class="fa-solid fa-route"></i> Explore Roadmap
                </a>
                <a href="#course-enquiry" class="btn btn-outline-light">
                  <i class="fa-solid fa-paper-plane"></i> Enquire Now
                </a>
                <a href="${esc(cfg.institute.phoneHref)}" class="btn btn-outline-light">
                  <i class="fa-solid fa-phone"></i> Call Now
                </a>
                <a href="${esc(waCourseUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
                  <i class="fa-brands fa-whatsapp"></i> WhatsApp Counselling
                </a>
                <button type="button" class="btn btn-outline-light" id="copyCourseLinkBtn">
                  <i class="fa-solid fa-share-nodes"></i> Share Course
                </button>
              </div>
            </div>

            <div class="course-hero-media-wrap">
              <div class="course-hero-media">
                <img
                  src="${esc(course.image)}"
                  alt="${esc(course.name)} practical training program"
                  onerror="this.onerror=null;this.src='${esc(course.fallbackImage || "assets/images/course-fallback.svg")}';"
                />
              </div>
              <div class="hero-media-pill">
                <i class="fa-solid fa-laptop-code"></i>
                <span>Practical Labs + ${projectList.length} Portfolio Projects</span>
              </div>
            </div>
          </div>

          <div class="course-kpi-strip">
            <div class="course-kpi-card">
              <span class="course-kpi-icon kpi-cyan"><i class="fa-solid fa-route"></i></span>
              <div>
                <strong>${stages.length} Stages • ${totalTopics} Topics</strong>
                <span>${totalSubtopics}+ Detailed Sub-Topics</span>
              </div>
            </div>
            <div class="course-kpi-card">
              <span class="course-kpi-icon kpi-violet"><i class="fa-solid fa-microchip"></i></span>
              <div>
                <strong>${techList.length} Tools &amp; Tech</strong>
                <span>Hands-On Stack</span>
              </div>
            </div>
            <div class="course-kpi-card">
              <span class="course-kpi-icon kpi-emerald"><i class="fa-solid fa-diagram-project"></i></span>
              <div>
                <strong>${projectList.length} Projects</strong>
                <span>Portfolio Deliverables</span>
              </div>
            </div>
            <div class="course-kpi-card">
              <span class="course-kpi-icon kpi-amber"><i class="fa-solid fa-signal"></i></span>
              <div>
                <strong>${esc(course.courseInfo.level)}</strong>
                <span>Skill Track</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- STICKY ICON SUB-NAV -->
      <div class="course-subnav" aria-label="Course Sections">
        <div class="container course-subnav-links">
          <a href="#about-course"><i class="fa-solid fa-circle-info"></i> About</a>
          <a href="#important-content"><i class="fa-solid fa-star"></i> Key Content</a>
          <a href="#learning-roadmap"><i class="fa-solid fa-route"></i> Roadmap &amp; Topics</a>
          <a href="#tech-stack"><i class="fa-solid fa-microchip"></i> Tech Stack</a>
          <a href="#practical-projects"><i class="fa-solid fa-rocket"></i> Projects</a>
          <a href="#career-scope"><i class="fa-solid fa-briefcase"></i> Careers &amp; Scope</a>
          <a href="#hiring-companies"><i class="fa-solid fa-building"></i> Companies</a>
          <a href="#course-trainers"><i class="fa-solid fa-chalkboard-user"></i> Trainers</a>
          <a href="#course-info"><i class="fa-solid fa-sliders"></i> Info</a>
          <a href="#course-faqs"><i class="fa-solid fa-circle-question"></i> FAQs</a>
          <a href="#course-enquiry"><i class="fa-solid fa-paper-plane"></i> Enquire</a>
        </div>
      </div>

      <!-- 2. ABOUT THE COURSE (COLORFUL ICON CARDS) -->
      <section class="section" id="about-course">
        <div class="container">
          <div class="section-header left" style="margin-bottom:2rem;">
            <span class="eyebrow"><i class="fa-solid fa-compass"></i> Course Overview</span>
            <h2 class="section-title">About the ${esc(course.name)} Course</h2>
          </div>

          <div class="about-card-grid">
            <article class="about-block-card">
              <div class="about-head">
                <span class="about-icon tone-blue"><i class="fa-solid fa-lightbulb"></i></span>
                <h3 style="margin:0;">What is ${esc(course.name)}?</h3>
              </div>
              <p style="margin:0;">${esc(course.about.whatIs)}</p>

              <div class="about-head" style="margin-top:0.5rem;">
                <span class="about-icon tone-violet"><i class="fa-solid fa-arrow-trend-up"></i></span>
                <h3 style="margin:0;">Why Should You Learn It?</h3>
              </div>
              <p style="margin:0;">${esc(course.about.whyLearn)}</p>
            </article>

            <article class="about-block-card">
              <div class="about-head">
                <span class="about-icon tone-emerald"><i class="fa-solid fa-users"></i></span>
                <h3 style="margin:0;">Who Should Learn It?</h3>
              </div>
              <ul style="display:grid;gap:0.55rem;color:var(--text-secondary);">
                ${(course.about.whoShouldLearn || [])
                  .map((w) => `<li><i class="fa-solid fa-circle-check" style="color:var(--emerald-600);margin-right:0.5rem;"></i>${esc(w)}</li>`)
                  .join("")}
              </ul>

              <div class="about-head" style="margin-top:0.35rem;">
                <span class="about-icon tone-amber"><i class="fa-solid fa-key"></i></span>
                <h3 style="margin:0;">Prerequisites</h3>
              </div>
              <p style="margin:0;">${esc(course.about.prerequisites)}</p>

              <div class="about-head" style="margin-top:0.35rem;">
                <span class="about-icon tone-cyan"><i class="fa-solid fa-puzzle-piece"></i></span>
                <h3 style="margin:0;">Problems This Domain Solves</h3>
              </div>
              <p style="margin:0;">${esc(course.about.problemsSolved)}</p>
            </article>
          </div>
        </div>
      </section>

      <!-- IMPORTANT CONTENT & KEY FOCUS AREAS -->
      <section class="section section-soft" id="important-content" style="padding-top:3.25rem;padding-bottom:3.5rem;">
        <div class="container">
          <div class="section-header left" style="margin-bottom:1.75rem;">
            <span class="eyebrow"><i class="fa-solid fa-star"></i> Important Content &amp; Takeaways</span>
            <h2 class="section-title">What Matters Most in ${esc(course.name)}</h2>
            <p class="section-subtitle">Key concepts, practical priorities, and common mistakes to avoid as you learn.</p>
          </div>

          <div class="important-grid">
            <article class="important-card imp-green">
              <div class="about-head">
                <span class="about-icon tone-emerald"><i class="fa-solid fa-check-double"></i></span>
                <h3 style="margin:0;font-size:1.08rem;">Must-Know Core Concepts</h3>
              </div>
              <ul class="important-list">
                ${(impContent.coreConcepts || [])
                  .map((pt) => `<li><i class="fa-solid fa-circle-check"></i><span>${esc(pt)}</span></li>`)
                  .join("")}
              </ul>
            </article>

            <article class="important-card imp-dark">
              <div class="about-head">
                <span class="about-icon tone-blue"><i class="fa-solid fa-laptop-code"></i></span>
                <h3 style="margin:0;font-size:1.08rem;">Practical &amp; Interview Focus</h3>
              </div>
              <ul class="important-list">
                ${(impContent.practicalFocus || [])
                  .map((pt) => `<li><i class="fa-solid fa-bolt"></i><span>${esc(pt)}</span></li>`)
                  .join("")}
              </ul>
            </article>

            <article class="important-card imp-yellow">
              <div class="about-head">
                <span class="about-icon tone-amber"><i class="fa-solid fa-triangle-exclamation"></i></span>
                <h3 style="margin:0;font-size:1.08rem;">Common Mistakes to Avoid</h3>
              </div>
              <ul class="important-list">
                ${(impContent.commonPitfalls || [])
                  .map((pt) => `<li><i class="fa-solid fa-shield-halved"></i><span>${esc(pt)}</span></li>`)
                  .join("")}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <!-- 3. VISUAL COLORFUL LEARNING ROADMAP -->
      <section class="section" id="learning-roadmap">
        <div class="container">
          <div class="roadmap-header-bar">
            <div>
              <span class="eyebrow"><i class="fa-solid fa-map-location-dot"></i> Interactive Syllabus Roadmap</span>
              <h2 class="section-title" style="margin-bottom:0.35rem;">${esc(course.name)} Learning Roadmap (${stages.length} Stages • ${totalTopics} Topics)</h2>
              <p class="section-subtitle" style="margin:0;">Expand any stage to inspect every topic and sub-topic covered from foundations to capstone projects.</p>
            </div>

            <div style="display:flex;flex-wrap:wrap;gap:0.55rem;align-items:center;">
              <button type="button" class="btn btn-secondary btn-sm" id="toggleAllTopicsBtn" data-expanded="false">
                <i class="fa-solid fa-folder-open"></i> Expand All Topics
              </button>
              <div class="roadmap-view-toggle" role="group" aria-label="Roadmap layout toggle">
                <button type="button" class="roadmap-toggle-btn active" data-roadmap-view="timeline">
                  <i class="fa-solid fa-timeline"></i> Timeline View
                </button>
                <button type="button" class="roadmap-toggle-btn" data-roadmap-view="grid">
                  <i class="fa-solid fa-table-cells-large"></i> Milestone Grid
                </button>
              </div>
            </div>
          </div>

          <div class="roadmap-journey-bar" aria-label="Course Learning Phases">
            <div class="journey-step-card">
              <span class="about-icon tone-blue"><i class="fa-solid fa-flag"></i></span>
              <div><strong>1. Foundations</strong><span>Logic &amp; Core Concepts</span></div>
            </div>
            <div class="journey-step-card">
              <span class="about-icon tone-violet"><i class="fa-solid fa-layer-group"></i></span>
              <div><strong>2. Core Stack</strong><span>Language &amp; Tools</span></div>
            </div>
            <div class="journey-step-card">
              <span class="about-icon tone-cyan"><i class="fa-solid fa-screwdriver-wrench"></i></span>
              <div><strong>3. Applied Practice</strong><span>Workflows &amp; Labs</span></div>
            </div>
            <div class="journey-step-card">
              <span class="about-icon tone-emerald"><i class="fa-solid fa-trophy"></i></span>
              <div><strong>4. Portfolio &amp; Career</strong><span>${projectList.length} Real Projects</span></div>
            </div>
          </div>

          <div class="roadmap-progress-rail" aria-label="Quick stage jump">
            ${stages
              .map(
                (st) => `
                  <a href="#roadmap-stage-${esc(st.stage)}" class="roadmap-step-pill">
                    <span style="color:var(--blue-600);">#${esc(st.stage)}</span>
                    <span>${esc(st.title)}</span>
                  </a>
                `
              )
              .join("")}
          </div>

          <div class="roadmap-timeline" id="roadmapTimeline">
            ${stages
              .map((st, idx) => {
                const colorClass = `stage-c${idx % 6}`;
                const iconClass = STAGE_ICONS[idx % STAGE_ICONS.length];
                const phase = getPhaseLabel(idx, stages.length);
                const topics = st.topics || [];
                const subCount = topics.reduce((a, tp) => a + (tp.subtopics ? tp.subtopics.length : 0), 0);
                const defaultOpen = idx < 2;
                return `
                  <article class="roadmap-stage ${colorClass} ${defaultOpen ? "topics-open" : ""}" id="roadmap-stage-${esc(st.stage)}">
                    <span class="roadmap-stage-dot">${esc(st.stage)}</span>
                    <div class="roadmap-stage-top">
                      <span class="roadmap-phase-tag"><i class="${phase.icon}"></i> ${phase.label}</span>
                      <span style="font-size:0.8rem;font-weight:700;color:var(--text-muted);">
                        <i class="${iconClass}"></i> Stage ${esc(st.stage)} of ${stages.length}
                      </span>
                    </div>
                    <h3 style="font-size:1.14rem;margin-bottom:0.35rem;">${esc(st.title)}</h3>
                    <p style="margin-bottom:0.75rem;font-size:0.94rem;">${esc(st.description)}</p>
                    <div class="skill-tags" style="margin-bottom:0.85rem;">
                      ${(st.skills || [])
                        .map((s) => `<span class="skill-tag"><i class="fa-solid fa-check" style="color:var(--blue-600);margin-right:0.25rem;"></i>${esc(s)}</span>`)
                        .join("")}
                    </div>
                    ${
                      topics.length
                        ? `<div class="stage-topics-wrap">
                            <button type="button" class="stage-topics-toggle" aria-expanded="${defaultOpen ? "true" : "false"}">
                              <span><i class="fa-solid fa-list-check"></i> Detailed Topics &amp; Sub-Topics (${topics.length} Topics • ${subCount} Sub-Topics)</span>
                              <i class="fa-solid fa-chevron-down"></i>
                            </button>
                            <div class="stage-topics-panel">
                              <div class="stage-topics-grid">
                                ${topics
                                  .map(
                                    (tp) => `
                                      <div class="topic-box">
                                        <h4><i class="fa-solid fa-bookmark"></i> ${esc(tp.topic)}</h4>
                                        <ul>
                                          ${(tp.subtopics || []).map((sub) => `<li>${esc(sub)}</li>`).join("")}
                                        </ul>
                                      </div>
                                    `
                                  )
                                  .join("")}
                              </div>
                            </div>
                          </div>`
                        : ""
                    }
                  </article>
                `;
              })
              .join("")}
          </div>
        </div>
      </section>

      <!-- 4. COLORFUL TECHNOLOGY STACK -->
      <section class="section" id="tech-stack">
        <div class="container">
          <div class="section-header left" style="margin-bottom:2rem;">
            <span class="eyebrow"><i class="fa-solid fa-screwdriver-wrench"></i> Tools &amp; Ecosystem</span>
            <h2 class="section-title">Technology &amp; Skill Stack</h2>
            <p class="section-subtitle">Core tools, languages, and workflows practiced during the ${esc(course.name)} program.</p>
          </div>

          <div class="tech-grid">
            ${techList
              .map((t, idx) => {
                const grad = TECH_GRADS[idx % TECH_GRADS.length];
                return `
                  <div class="tech-card">
                    <span class="tech-icon-badge ${grad}">
                      <i class="${esc(t.icon)}"></i>
                    </span>
                    <div>
                      <strong style="display:block;font-size:0.98rem;">${esc(t.name)}</strong>
                      <span style="font-size:0.83rem;color:var(--text-secondary);">${esc(t.role)}</span>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      </section>

      <!-- 5. PRACTICAL PROJECTS -->
      <section class="section section-soft" id="practical-projects">
        <div class="container">
          <div class="section-header left" style="margin-bottom:2rem;">
            <span class="eyebrow"><i class="fa-solid fa-diagram-project"></i> Hands-On Portfolio</span>
            <h2 class="section-title">Practical Projects You Will Build</h2>
          </div>

          <div class="projects-grid">
            ${projectList
              .map((p, idx) => {
                const pIcon = PROJECT_ICONS[idx % PROJECT_ICONS.length];
                const tone = TONES[idx % TONES.length];
                return `
                  <article class="project-card">
                    <div class="project-card-head">
                      <span class="project-num-badge"><i class="${pIcon}"></i> Project #${idx + 1}</span>
                      <span class="about-icon ${tone}" style="width:36px;height:36px;border-radius:10px;font-size:0.95rem;"><i class="${pIcon}"></i></span>
                    </div>
                    <h3 style="font-size:1.15rem;margin-bottom:0.2rem;">${esc(p.title)}</h3>
                    <p style="font-size:0.92rem;margin-bottom:0.3rem;">${esc(p.description)}</p>
                    <div class="skill-tags" style="margin-bottom:0.4rem;">
                      ${(p.skills || []).map((s) => `<span class="skill-tag">${esc(s)}</span>`).join("")}
                    </div>
                    <div class="project-outcome">
                      <i class="fa-solid fa-bullseye"></i> Outcome: ${esc(p.outcome)}
                    </div>
                  </article>
                `;
              })
              .join("")}
          </div>
        </div>
      </section>

      <!-- 6 & 7. CAREER OPPORTUNITIES + FUTURE SCOPE & SALARY INSIGHTS -->
      <section class="section" id="career-scope">
        <div class="container">
          <div class="grid-2" style="align-items:start;">
            <div>
              <span class="eyebrow"><i class="fa-solid fa-briefcase"></i> Career Pathways</span>
              <h2 class="section-title">Career Opportunities</h2>
              <p style="margin-bottom:1.25rem;">Roles typically aligned with ${esc(course.name)} capabilities:</p>
              <div style="display:grid;gap:0.85rem;">
                ${(course.careers || [])
                  .map((r, idx) => {
                    const tone = TONES[idx % TONES.length];
                    const cIcon = CAREER_ICONS[idx % CAREER_ICONS.length];
                    return `
                      <div class="career-role-card">
                        <span class="about-icon ${tone}"><i class="${cIcon}"></i></span>
                        <div>
                          <h3 style="font-size:1.03rem;margin-bottom:0.2rem;">${esc(r.role)}</h3>
                          <p style="font-size:0.88rem;margin:0;">${esc(r.focus)}</p>
                        </div>
                      </div>
                    `;
                  })
                  .join("")}
              </div>
            </div>

            <div class="salary-card">
              <span class="eyebrow"><i class="fa-solid fa-chart-line"></i> Industry Insights</span>
              <h3>Future Scope &amp; Indicative Salary Insights (India)</h3>
              <p><i class="fa-solid fa-fire" style="color:var(--cyan-400);margin-right:0.4rem;"></i><strong>Industry Demand:</strong> ${esc(course.scopeAndSalary.demand)}</p>
              <p><i class="fa-solid fa-stairs" style="color:var(--cyan-400);margin-right:0.4rem;"></i><strong>Career Growth:</strong> ${esc(course.scopeAndSalary.growth)}</p>
              <p><i class="fa-solid fa-seedling" style="color:var(--cyan-400);margin-right:0.4rem;"></i><strong>Entry-Level Focus:</strong> ${esc(course.scopeAndSalary.entryLevel)}</p>
              <p><i class="fa-solid fa-award" style="color:var(--cyan-400);margin-right:0.4rem;"></i><strong>Experienced Track:</strong> ${esc(course.scopeAndSalary.experiencedLevel)}</p>

              <div class="salary-bands">
                <div class="salary-band">
                  <span style="font-size:0.82rem;color:#cbd5e1;"><i class="fa-solid fa-indian-rupee-sign"></i> Entry-Level Range (India)</span>
                  <strong>${esc(course.scopeAndSalary.salaryIndiaIndicative.entry)}</strong>
                </div>
                <div class="salary-band">
                  <span style="font-size:0.82rem;color:#cbd5e1;"><i class="fa-solid fa-indian-rupee-sign"></i> Experienced Range (India)</span>
                  <strong>${esc(course.scopeAndSalary.salaryIndiaIndicative.mid)}</strong>
                </div>
              </div>

              <div class="salary-disclaimer">
                <i class="fa-solid fa-circle-exclamation"></i> <strong>Important Disclaimer:</strong> ${esc(course.scopeAndSalary.salaryIndiaIndicative.disclaimer)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 8. HIRING COMPANIES (WITH EXPLICIT NON-AFFILIATION NOTICE) -->
      <section class="section section-soft" id="hiring-companies">
        <div class="container">
          <div class="section-header left" style="margin-bottom:1.75rem;">
            <span class="eyebrow"><i class="fa-solid fa-building"></i> Market Awareness</span>
            <h2 class="section-title">Example Organizations Hiring in This Domain</h2>
            <p class="section-subtitle">Illustrative employers across India that regularly hire professionals with ${esc(course.name)} skills.</p>
          </div>

          <div class="companies-grid" style="margin-bottom:1.15rem;">
            ${(course.hiringCompanies || [])
              .map((co, idx) => {
                const grad = TECH_GRADS[idx % TECH_GRADS.length];
                return `
                  <div class="company-card">
                    <span class="company-monogram ${grad}">${esc(co.name.slice(0, 2).toUpperCase())}</span>
                    <div>
                      <strong style="display:block;">${esc(co.name)}</strong>
                      <span style="font-size:0.84rem;color:var(--text-secondary);">${esc(co.sector)}</span>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>

          <div class="notice-box">
            <i class="fa-solid fa-scale-balanced"></i> <strong>Transparency Notice:</strong> These companies are listed solely as examples of industry demand for this skill set. Samyak IT Solutions Pvt. Ltd. does not claim official partnership, endorsement, or guaranteed direct recruitment with these organizations.
          </div>
        </div>
      </section>

      <!-- 9. TRAINER PROFILES -->
      <section class="section" id="course-trainers">
        <div class="container">
          <div class="section-header left" style="margin-bottom:1.75rem;">
            <span class="eyebrow"><i class="fa-solid fa-chalkboard-user"></i> Faculty &amp; Mentorship</span>
            <h2 class="section-title">Trainers for ${esc(course.name)}</h2>
          </div>

          <div class="grid-2">
            ${matchedTrainers
              .map(
                (t) => `
                  <article class="trainer-card">
                    <div class="trainer-top">
                      <img src="${esc(t.photo)}" alt="${esc(t.name)}" class="trainer-avatar" onerror="this.onerror=null;this.src='assets/images/trainer-placeholder.svg';" />
                      <div>
                        ${t.isPlaceholder ? `<span class="placeholder-pill">Editable Placeholder Profile</span>` : ""}
                        <h3 style="font-size:1.1rem;margin:0.25rem 0 0.15rem;">${esc(t.name)}</h3>
                        <p style="font-size:0.88rem;margin:0;color:var(--blue-600);font-weight:600;">${esc(t.designation)}</p>
                      </div>
                    </div>
                    <p style="font-size:0.9rem;margin:0;"><strong>Experience:</strong> ${esc(t.experience)}</p>
                    <p style="font-size:0.9rem;margin:0;"><strong>Specializations:</strong> ${esc((t.specializations || []).join(", "))}</p>
                    <div class="skill-tags" style="margin-bottom:0;">
                      ${(t.skills || []).map((s) => `<span class="skill-tag">${esc(s)}</span>`).join("")}
                    </div>
                    <p style="font-size:0.88rem;margin:0;">${esc(t.bio)}</p>
                    ${
                      t.linkedin
                        ? `<a href="${esc(t.linkedin)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="align-self:flex-start;"><i class="fa-brands fa-linkedin"></i> LinkedIn Profile</a>`
                        : `<span style="font-size:0.82rem;color:var(--text-muted);"><i class="fa-brands fa-linkedin"></i> LinkedIn URL to be added in <code>data/trainers.json</code></span>`
                    }
                  </article>
                `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- 10. COURSE INFORMATION & BROCHURE -->
      <section class="section section-soft" id="course-info">
        <div class="container">
          <div class="section-header left" style="margin-bottom:1.75rem;">
            <span class="eyebrow"><i class="fa-solid fa-sliders"></i> Program Details</span>
            <h2 class="section-title">Course Information</h2>
          </div>

          <div class="info-spec-grid" style="margin-bottom:1.35rem;">
            <div class="info-spec-item">
              <span class="about-icon tone-blue"><i class="fa-solid fa-clock"></i></span>
              <div><small>Duration</small><strong>${esc(course.courseInfo.duration)}</strong></div>
            </div>
            <div class="info-spec-item">
              <span class="about-icon tone-cyan"><i class="fa-solid fa-laptop-house"></i></span>
              <div><small>Learning Mode</small><strong>${esc(course.courseInfo.learningMode)}</strong></div>
            </div>
            <div class="info-spec-item">
              <span class="about-icon tone-violet"><i class="fa-solid fa-signal"></i></span>
              <div><small>Course Level</small><strong>${esc(course.courseInfo.level)}</strong></div>
            </div>
            <div class="info-spec-item">
              <span class="about-icon tone-emerald"><i class="fa-solid fa-user-graduate"></i></span>
              <div><small>Eligibility</small><strong>${esc(course.courseInfo.eligibility)}</strong></div>
            </div>
            <div class="info-spec-item">
              <span class="about-icon tone-amber"><i class="fa-solid fa-key"></i></span>
              <div><small>Prerequisites</small><strong>${esc(course.courseInfo.prerequisites)}</strong></div>
            </div>
            <div class="info-spec-item">
              <span class="about-icon tone-rose"><i class="fa-solid fa-certificate"></i></span>
              <div><small>Certificate Information</small><strong>${esc(course.courseInfo.certificate)}</strong></div>
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;align-items:center;">
            <a href="${esc(course.brochure)}" download class="btn btn-primary btn-sm">
              <i class="fa-solid fa-file-arrow-down"></i> Download Department Brochure (PDF)
            </a>
            <button type="button" class="btn btn-secondary btn-sm" id="printSyllabusBtn">
              <i class="fa-solid fa-print"></i> Print / Save Roadmap
            </button>
            <span style="font-size:0.86rem;color:var(--text-muted);">Fees and upcoming batch timings are shared transparently during 1-on-1 counselling.</span>
          </div>
        </div>
      </section>

      <!-- 11. FAQs -->
      <section class="section" id="course-faqs">
        <div class="container" style="max-width:900px;">
          <div class="section-header" style="margin-bottom:2rem;">
            <span class="eyebrow"><i class="fa-solid fa-circle-question"></i> Common Questions</span>
            <h2 class="section-title">${esc(course.name)} Frequently Asked Questions</h2>
          </div>

          <div class="faq-list">
            ${(course.faqs || [])
              .map(
                (f, i) => `
                  <div class="faq-item ${i === 0 ? "open" : ""}">
                    <button type="button" class="faq-trigger" aria-expanded="${i === 0 ? "true" : "false"}">
                      <span><i class="fa-solid fa-circle-question" style="color:var(--blue-600);margin-right:0.5rem;"></i>${esc(f.q)}</span>
                      <i class="fa-solid fa-chevron-down"></i>
                    </button>
                    <div class="faq-panel">${esc(f.a)}</div>
                  </div>
                `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- 12. COURSE-SPECIFIC ENQUIRY FORM -->
      <section class="section section-soft" id="course-enquiry">
        <div class="container" style="max-width:860px;">
          <div class="form-card">
            <span class="eyebrow"><i class="fa-solid fa-paper-plane"></i> Course-Specific Counselling</span>
            <h2 class="section-title" style="font-size:1.8rem;">Enquire for ${esc(course.name)}</h2>
            <p style="margin-bottom:1.4rem;">Submit this form to get the detailed syllabus walkthrough, batch mode options, and counselling for <strong>${esc(course.name)}</strong>.</p>

            <form class="samyak-enquiry-form" data-form-type="Course Detail Page Enquiry" novalidate>
              <input type="checkbox" name="botcheck" class="form-honeypot" tabindex="-1" autocomplete="off" aria-hidden="true" />
              <div class="form-grid">
                <div class="form-group">
                  <label for="cStudentName">Student Name *</label>
                  <input id="cStudentName" name="student_name" type="text" class="form-control" required placeholder="Full name" />
                </div>
                <div class="form-group">
                  <label for="cMobile">Mobile Number (10 digits) *</label>
                  <input id="cMobile" name="mobile_number" type="tel" class="form-control" required placeholder="e.g. 9876543210" />
                </div>
                <div class="form-group">
                  <label for="cEmail">Email Address *</label>
                  <input id="cEmail" name="email" type="email" class="form-control" required placeholder="you@example.com" />
                </div>
                <div class="form-group">
                  <label for="cQualification">Qualification *</label>
                  <input id="cQualification" name="qualification" type="text" class="form-control" required placeholder="e.g. B.Tech CSE / B.Com / 12th" />
                </div>
                <div class="form-group">
                  <label for="cCollege">College / Organization *</label>
                  <input id="cCollege" name="college_organization" type="text" class="form-control" required placeholder="College or company name" />
                </div>
                <div class="form-group">
                  <label for="cCourseName">Course Name (Selected) *</label>
                  <input id="cCourseName" name="course_name" type="text" class="form-control" required readonly value="${esc(course.name)}" />
                </div>
                <div class="form-group full">
                  <label for="cMode">Preferred Learning Mode *</label>
                  <select id="cMode" name="learning_mode" class="form-control" required>
                    <option value="">Select preferred mode</option>
                    <option value="Offline (Vijay Nagar, Indore)">Offline Classroom (Vijay Nagar, Indore)</option>
                    <option value="Live Online">Live Online</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
                <div class="form-group full">
                  <label for="cMessage">Message</label>
                  <textarea id="cMessage" name="message" rows="3" class="form-control" placeholder="Any specific questions about modules, prerequisites, or schedule?"></textarea>
                </div>
              </div>
              <div style="margin-top:1.15rem;display:flex;flex-wrap:wrap;gap:0.75rem;">
                <button type="submit" class="btn btn-primary" style="flex:1 1 240px;">
                  <i class="fa-solid fa-paper-plane"></i> Submit ${esc(course.name)} Enquiry
                </button>
                <a href="${esc(waCourseUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
                  <i class="fa-brands fa-whatsapp"></i> Ask on WhatsApp
                </a>
              </div>
              <div class="form-status" role="status" aria-live="polite"></div>
            </form>
          </div>
        </div>
      </section>

      <!-- RELATED COURSES -->
      ${
        related.length
          ? `<section class="section">
              <div class="container">
                <div class="section-header left" style="margin-bottom:1.75rem;">
                  <span class="eyebrow"><i class="fa-solid fa-compass"></i> Keep Exploring</span>
                  <h2 class="section-title">Related Courses</h2>
                </div>
                <div class="courses-grid">
                  ${related
                    .map(
                      (rc) => `
                        <article class="course-card">
                          <div class="course-card-media">
                            <img src="${esc(rc.image)}" alt="${esc(rc.name)}" loading="lazy" onerror="this.onerror=null;this.src='${esc(rc.fallbackImage || "assets/images/course-fallback.svg")}';" />
                            <span class="course-cat-badge">${esc(rc.category)}</span>
                          </div>
                          <div class="course-card-body">
                            <h3 class="course-card-title">${esc(rc.name)}</h3>
                            <p class="course-card-desc">${esc(rc.shortDescription)}</p>
                            <div class="course-card-footer">
                              <a href="course.html?course=${encodeURIComponent(rc.slug)}" class="btn btn-primary btn-sm">Explore Details</a>
                            </div>
                          </div>
                        </article>
                      `
                    )
                    .join("")}
                </div>
              </div>
            </section>`
          : ""
      }
    `;

    bindCourseInteractions();
  }

  function bindCourseInteractions() {
    const timeline = document.getElementById("roadmapTimeline");
    const toggleBtns = document.querySelectorAll("[data-roadmap-view]");
    if (timeline && toggleBtns.length) {
      toggleBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const mode = btn.dataset.roadmapView;
          toggleBtns.forEach((b) => b.classList.toggle("active", b === btn));
          timeline.classList.toggle("grid-view", mode === "grid");
        });
      });
    }

    // Per-stage topic accordion & Expand All toggle
    document.querySelectorAll(".stage-topics-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".roadmap-stage");
        if (!card) return;
        const open = card.classList.toggle("topics-open");
        btn.setAttribute("aria-expanded", String(open));
      });
    });

    const toggleAllBtn = document.getElementById("toggleAllTopicsBtn");
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        const nextOpen = toggleAllBtn.dataset.expanded !== "true";
        toggleAllBtn.dataset.expanded = String(nextOpen);
        toggleAllBtn.innerHTML = nextOpen
          ? `<i class="fa-solid fa-folder-minus"></i> Collapse All Topics`
          : `<i class="fa-solid fa-folder-open"></i> Expand All Topics`;
        document.querySelectorAll(".roadmap-stage").forEach((card) => {
          card.classList.toggle("topics-open", nextOpen);
          const tBtn = card.querySelector(".stage-topics-toggle");
          if (tBtn) tBtn.setAttribute("aria-expanded", String(nextOpen));
        });
      });
    }

    document.querySelectorAll(".roadmap-step-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const targetId = pill.getAttribute("href")?.slice(1);
        const targetEl = targetId ? document.getElementById(targetId) : null;
        if (targetEl) {
          targetEl.classList.add("topics-open");
          const tBtn = targetEl.querySelector(".stage-topics-toggle");
          if (tBtn) tBtn.setAttribute("aria-expanded", "true");
          document.querySelectorAll(".roadmap-stage.stage-highlight").forEach((el) => el.classList.remove("stage-highlight"));
          targetEl.classList.add("stage-highlight");
          setTimeout(() => targetEl.classList.remove("stage-highlight"), 1800);
        }
      });
    });

    const copyBtn = document.getElementById("copyCourseLinkBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          copyBtn.innerHTML = `<i class="fa-solid fa-check"></i> Link Copied!`;
          setTimeout(() => {
            copyBtn.innerHTML = `<i class="fa-solid fa-share-nodes"></i> Share Course`;
          }, 2000);
        } catch {
          copyBtn.innerHTML = `<i class="fa-solid fa-link"></i> Copy URL from Address Bar`;
        }
      });
    }

    const printBtn = document.getElementById("printSyllabusBtn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    if (window.SAMYAK_REVEAL && typeof window.SAMYAK_REVEAL.scan === "function") {
      window.SAMYAK_REVEAL.scan(document.getElementById("courseDetailRoot") || document);
    }
  }

  async function init() {
    const root = document.getElementById("courseDetailRoot");
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const slug = (params.get("course") || params.get("id") || "").trim();

    try {
      const [coursesData, trainersData] = await Promise.all([
        cfg.fetchJson("data/courses.json"),
        cfg.fetchJson("data/trainers.json")
      ]);
      const allCourses = coursesData.courses || [];
      const trainers = trainersData.trainers || [];
      const course = allCourses.find((c) => c.slug === slug);

      if (!course) {
        renderMissingCourse(allCourses, slug);
        return;
      }
      renderCoursePage(course, allCourses, trainers);
    } catch (err) {
      root.innerHTML = `
        <section class="section">
          <div class="container">
            <div class="notice-box">
              <strong>Could not load course details:</strong> ${esc(err.message)}.
              Make sure you are running the site over HTTP/HTTPS (GitHub Pages, Netlify, or a local dev server).
            </div>
          </div>
        </section>
      `;
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
