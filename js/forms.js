/**
 * ============================================================================
 * SAMYAK IT SOLUTIONS — WEB3FORMS ENQUIRY & VALIDATION ENGINE
 * ============================================================================
 */
(function () {
  const cfg = window.SAMYAK_CONFIG;
  const recentSubmissions = new Map();
  const DUPLICATE_COOLDOWN_MS = 30000;

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || "").trim());
  }

  function normalizeIndianMobile(raw) {
    let digits = String(raw || "").replace(/[\s\-+()]/g, "");
    if (digits.startsWith("91") && digits.length === 12) {
      digits = digits.slice(2);
    } else if (digits.startsWith("0") && digits.length === 11) {
      digits = digits.slice(1);
    }
    return digits;
  }

  function isValidIndianMobile(raw) {
    const digits = normalizeIndianMobile(raw);
    return /^[6-9]\d{9}$/.test(digits);
  }

  function setStatus(statusEl, type, html) {
    if (!statusEl) return;
    statusEl.className = `form-status show ${type}`;
    statusEl.innerHTML = html;
  }

  function validateForm(form) {
    const required = form.querySelectorAll("[required]");
    for (const field of required) {
      const val = String(field.value || "").trim();
      const labelEl = field.id ? form.querySelector(`label[for="${field.id}"]`) : null;
      const label = (labelEl ? labelEl.textContent : field.name || "required field").replace(/\*/g, "").trim();

      if (!val) {
        field.focus();
        return `Please fill in ${label}.`;
      }
      if (field.type === "email" && !isValidEmail(val)) {
        field.focus();
        return "Please enter a valid email address (for example: name@domain.com).";
      }
      if (
        (field.type === "tel" || field.name.includes("mobile") || field.name.includes("phone")) &&
        !isValidIndianMobile(val)
      ) {
        field.focus();
        return "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.";
      }
    }
    return null;
  }

  async function handleSubmit(form) {
    const statusEl = form.querySelector(".form-status");
    const submitBtn = form.querySelector('button[type="submit"]');
    if (form.dataset.submitting === "true") return;

    // Honeypot check
    const hp = form.querySelector('input[name="botcheck"]');
    if (hp && hp.checked) {
      return;
    }

    const validationError = validateForm(form);
    if (validationError) {
      setStatus(statusEl, "error", `<i class="fa-solid fa-circle-exclamation"></i> ${cfg.escapeHtml(validationError)}`);
      return;
    }

    const fd = new FormData(form);
    const email = String(fd.get("email") || "").trim().toLowerCase();
    const courseName = String(fd.get("course_name") || "General Enquiry").trim();
    const dedupeKey = `${email}|${courseName}|${form.dataset.formType || "enquiry"}`;
    const prevTs = recentSubmissions.get(dedupeKey);
    if (prevTs && Date.now() - prevTs < DUPLICATE_COOLDOWN_MS) {
      setStatus(
        statusEl,
        "warning",
        `<i class="fa-solid fa-clock"></i> Your enquiry for <strong>${cfg.escapeHtml(courseName)}</strong> was just submitted. Please wait a moment before sending another request.`
      );
      return;
    }

    // Never show fake success when Web3Forms Access Key is not configured
    const key = String(cfg.web3formsAccessKey || "").trim();
    if (!key || key === "YOUR_ACCESS_KEY") {
      const waLink = cfg.getWhatsAppUrl(courseName !== "General Counselling" ? courseName : "");
      setStatus(
        statusEl,
        "warning",
        `<strong>Web3Forms Access Key not configured yet:</strong> All fields validated cleanly, but live email delivery requires replacing <code>WEB3FORMS_ACCESS_KEY</code> in <code>js/config.js</code>.<br/>Meanwhile, connect immediately via <a href="${cfg.escapeHtml(waLink)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">WhatsApp</a> or call <a href="${cfg.escapeHtml(cfg.institute.phoneHref)}" style="text-decoration:underline;font-weight:700;">${cfg.escapeHtml(cfg.institute.phoneDisplay)}</a>.`
      );
      return;
    }

    const payload = {
      access_key: key,
      subject: `New Samyak Enquiry: ${courseName} (${form.dataset.formType || "Website"})`,
      from_name: "Samyak IT Solutions Website",
      course_name: courseName,
      source_page: window.location.href,
      form_type: form.dataset.formType || "Website Enquiry"
    };

    fd.forEach((value, k) => {
      if (k !== "botcheck") {
        payload[k] = String(value).trim();
      }
    });
    if (payload.mobile_number) {
      payload.mobile_number = normalizeIndianMobile(payload.mobile_number);
    }

    form.dataset.submitting = "true";
    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Submitting...`;
    }

    try {
      const res = await fetch(cfg.web3formsEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        recentSubmissions.set(dedupeKey, Date.now());
        setStatus(
          statusEl,
          "success",
          `<i class="fa-solid fa-circle-check"></i> Thank you! Your enquiry for <strong>${cfg.escapeHtml(courseName)}</strong> has been received. Our counselling team will reach out shortly.`
        );
        const preservedCourse = form.querySelector('input[name="course_name"][readonly]')?.value;
        form.reset();
        if (preservedCourse) {
          const ro = form.querySelector('input[name="course_name"][readonly]');
          if (ro) ro.value = preservedCourse;
        }
      } else {
        const msg = data.message || `Submission failed (HTTP ${res.status}).`;
        setStatus(
          statusEl,
          "error",
          `<i class="fa-solid fa-triangle-exclamation"></i> Could not send enquiry: ${cfg.escapeHtml(msg)} Please call ${cfg.escapeHtml(cfg.institute.phoneDisplay)} or message us on WhatsApp.`
        );
      }
    } catch (err) {
      setStatus(
        statusEl,
        "error",
        `<i class="fa-solid fa-wifi"></i> Network error while submitting your enquiry. Please check your connection or connect via WhatsApp / Phone (${cfg.escapeHtml(cfg.institute.phoneDisplay)}).`
      );
    } finally {
      form.dataset.submitting = "false";
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    }
  }

  document.addEventListener("submit", (e) => {
    const form = e.target.closest(".samyak-enquiry-form");
    if (!form) return;
    e.preventDefault();
    handleSubmit(form);
  });
})();
