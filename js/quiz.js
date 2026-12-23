/**
 * ============================================================================
 * SAMYAK IT SOLUTIONS — TRANSPARENT RULE-BASED COURSE RECOMMENDATION QUIZ
 * ============================================================================
 */
(function () {
  const cfg = window.SAMYAK_CONFIG;
  const esc = cfg.escapeHtml;

  const INTEREST_MAP = {
    data_ai: {
      categories: ["Data & AI", "Data & BI", "Data & Databases"],
      label: "Data, Analytics & AI"
    },
    web_software: {
      categories: ["Web Development", "Programming"],
      label: "Software & Web Development"
    },
    cloud_qa: {
      categories: ["Cloud & Security", "Testing & DSA"],
      label: "Cloud, Cyber Security & Testing"
    },
    finance_accounts: {
      categories: ["Accounting & Finance", "Office & Finance"],
      label: "Accounting, Banking & Finance"
    },
    marketing_hr_comm: {
      categories: ["Marketing & HR", "Office & Soft Skills"],
      label: "Digital Marketing, HR & Communication"
    }
  };

  function scoreCourse(course, answers) {
    let score = 0;
    const reasons = [];

    const interestInfo = INTEREST_MAP[answers.interest];
    if (interestInfo && interestInfo.categories.includes(course.category)) {
      score += 45;
      reasons.push(`Matches your interest in ${interestInfo.label}`);
    }

    // Skill-level matching
    const levelText = (course.courseInfo?.level || "").toLowerCase();
    if (answers.skill === "beginner") {
      if (levelText.includes("absolute") || levelText.includes("beginner")) {
        score += 20;
        reasons.push("Beginner-friendly starting curve");
      }
      if (["python-programming", "c-programming", "frontend-development", "data-analytics", "ms-office", "tally-prime", "digital-marketing"].includes(course.slug)) {
        score += 12;
      }
    } else if (answers.skill === "coding") {
      if (levelText.includes("intermediate") || ["dsa-problem-solving", "machine-learning", "generative-ai", "mern-stack-development", "backend-development"].includes(course.slug)) {
        score += 22;
        reasons.push("Builds on your existing programming familiarity");
      }
    } else if (answers.skill === "office") {
      if (["power-bi", "data-analytics", "advanced-excel-technical", "advanced-excel", "financial-modelling", "gst-accounting", "software-testing"].includes(course.slug)) {
        score += 18;
        reasons.push("Great upgrade from basic office & computer skills");
      }
    }

    // Goal alignment
    if (answers.goal === "tech_ai" && ["data-science", "data-analytics", "generative-ai", "artificial-intelligence", "cloud-computing"].includes(course.slug)) {
      score += 20;
      reasons.push("Aligned with modern AI & analytics careers");
    } else if (answers.goal === "software_dev" && ["full-stack-web-development", "mern-stack-development", "java-programming", "python-programming", "dsa-problem-solving"].includes(course.slug)) {
      score += 20;
      reasons.push("Strong foundation for software development roles");
    } else if (answers.goal === "finance_office" && ["tally-prime", "gst-accounting", "financial-modelling", "banking-finance", "advanced-excel"].includes(course.slug)) {
      score += 20;
      reasons.push("Direct fit for accounts, banking & corporate finance");
    } else if (answers.goal === "growth_softskills" && ["digital-marketing", "hr-management", "business-communication", "personality-development"].includes(course.slug)) {
      score += 20;
      reasons.push("Directly strengthens career growth, marketing or people skills");
    }

    // Qualification gentle boost
    if (answers.qualification === "commerce" && course.department === "non-technical") {
      score += 10;
    } else if (answers.qualification === "cs_it" && course.department === "technical") {
      score += 10;
    }

    return {
      course,
      score,
      reason: reasons.slice(0, 2).join(" • ") || "Well-rounded curriculum matching your profile"
    };
  }

  function initQuiz() {
    const form = document.getElementById("courseQuizForm");
    const out = document.getElementById("quizResults");
    if (!form || !out) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const answers = {
        qualification: form.qualification.value,
        interest: form.interest.value,
        skill: form.skill.value,
        goal: form.goal.value
      };

      let courses = window.SAMYAK_COURSES_CACHE || [];
      if (!courses.length) {
        try {
          const data = await cfg.fetchJson("data/courses.json");
          courses = data.courses || [];
        } catch {
          out.innerHTML = `<div class="notice-box">Unable to load course data for recommendations right now.</div>`;
          return;
        }
      }

      const ranked = courses
        .map((c) => scoreCourse(c, answers))
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);

      out.innerHTML = `
        <div style="margin-top:1.5rem;">
          <p style="color:#bae6fd;font-size:0.9rem;margin-bottom:0.85rem;">
            <i class="fa-solid fa-circle-info"></i> Top 3 suggested tracks based on transparent curriculum matching rules (not a formal psychometric career assessment):
          </p>
          <div class="quiz-results-grid">
            ${ranked
              .map(
                (item, idx) => `
                  <div class="quiz-result-card">
                    <span class="eyebrow" style="margin-bottom:0.2rem;">Match #${idx + 1} • ${esc(item.course.category)}</span>
                    <h3 style="font-size:1.1rem;margin-bottom:0.2rem;">${esc(item.course.name)}</h3>
                    <p style="color:var(--text-secondary);">${esc(item.reason)}</p>
                    <div style="margin-top:auto;display:flex;gap:0.5rem;padding-top:0.5rem;">
                      <a href="course.html?course=${encodeURIComponent(item.course.slug)}" class="btn btn-primary btn-sm" style="flex:1;">Explore</a>
                      <button type="button" class="btn btn-secondary btn-sm" data-open-enquiry="${esc(item.course.name)}">Enquire</button>
                    </div>
                  </div>
                `
              )
              .join("")}
          </div>
        </div>
      `;
    });
  }

  document.addEventListener("DOMContentLoaded", initQuiz);
})();
