/**
 * TASKDO Student Authentication Client
 * Connects login.html, register.html, dashboard.html and header auth buttons
 * to the Spring Boot backend (taskdo-backend).
 */
const TASKDO_AUTH = (() => {
  const API_BASE_URL = ["localhost", "127.0.0.1"].includes(window.location.hostname)
    ? "http://localhost:8080/api"
    : "https://taskdo-backend-production.up.railway.app/api";
  const TOKEN_KEY = "taskdo_auth_token";
  const USER_KEY = "taskdo_student";

  function getToken() {
    try {
      return localStorage.getItem(TOKEN_KEY) || "";
    } catch {
      return "";
    }
  }

  function getStoredStudent() {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveSession(token, student) {
    try {
      if (token) localStorage.setItem(TOKEN_KEY, token);
      if (student) localStorage.setItem(USER_KEY, JSON.stringify(student));
    } catch {
      // Ignore storage quota errors
    }
  }

  function clearSession() {
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  function isLoggedIn() {
    return Boolean(getToken());
  }

  async function apiRequest(path, options = {}) {
    const token = getToken();
    const headers = {
      Accept: "application/json",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    };

    let response;
    try {
      response = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers,
      });
    } catch {
      const err = new Error(
        "Cannot connect to the TASKDO server right now. Please try again in a moment."
      );
      err.isNetworkError = true;
      throw err;
    }

    let data = null;
    const text = await response.text();
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = { error: text };
      }
    }

    if (!response.ok) {
      const err = new Error(
        (data && data.error) ||
          (response.status === 401
            ? "Your session has expired. Please log in again."
            : "Something went wrong. Please try again.")
      );
      err.status = response.status;
      err.field = data && data.field;
      err.fields = data && data.fields;
      throw err;
    }

    return data;
  }

  function showAlert(el, message, type = "error") {
    if (!el) return;
    el.textContent = message;
    el.className = `auth-alert auth-alert--${type}`;
    el.hidden = false;
    el.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function hideAlert(el) {
    if (!el) return;
    el.hidden = true;
    el.textContent = "";
  }

  function setButtonLoading(button, loading, loadingText) {
    if (!button) return;
    if (loading) {
      button.dataset.originalHtml = button.innerHTML;
      button.disabled = true;
      button.innerHTML = `<span class="auth-spinner" aria-hidden="true"></span><span>${loadingText}</span>`;
    } else {
      button.disabled = false;
      if (button.dataset.originalHtml) {
        button.innerHTML = button.dataset.originalHtml;
      }
    }
  }

  function clearFieldErrors(form) {
    if (!form) return;
    form.querySelectorAll(".field-error").forEach((el) => {
      el.textContent = "";
      el.hidden = true;
    });
    form.querySelectorAll(".is-invalid").forEach((el) => {
      el.classList.remove("is-invalid");
      el.removeAttribute("aria-invalid");
    });
  }

  function showFieldError(form, fieldName, message) {
    if (!form || !fieldName) return false;
    const input = form.querySelector(`[name="${fieldName}"]`);
    const errEl = form.querySelector(`[data-error-for="${fieldName}"]`);
    if (input) {
      input.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
    }
    if (errEl) {
      errEl.textContent = message;
      errEl.hidden = false;
      return true;
    }
    return false;
  }

  function initPasswordToggles() {
    document.querySelectorAll("[data-toggle-password]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-toggle-password");
        const input = document.getElementById(targetId);
        if (!input) return;
        const showing = input.type === "text";
        input.type = showing ? "password" : "text";
        btn.setAttribute("aria-pressed", String(!showing));
        btn.setAttribute("aria-label", showing ? "Show password" : "Hide password");
        btn.textContent = showing ? "Show" : "Hide";
      });
    });
  }

  function renderHeaderAuth() {
    const containers = document.querySelectorAll("[data-auth-nav]");
    if (!containers.length) return;

    const student = getStoredStudent();
    const loggedIn = isLoggedIn();
    const firstName =
      student && student.fullName ? student.fullName.trim().split(/\s+/)[0] : "Student";

    containers.forEach((container) => {
      if (loggedIn) {
        container.innerHTML = `
          <a class="header-auth-btn header-auth-btn--profile" href="dashboard.html" title="Open student dashboard">
            <span class="header-auth-avatar" aria-hidden="true">${escapeHtml(firstName.charAt(0).toUpperCase())}</span>
            <span>${escapeHtml(firstName)}</span>
          </a>
          <button type="button" class="header-auth-btn header-auth-btn--ghost" data-auth-logout>
            Log out
          </button>
        `;
      } else {
        container.innerHTML = `
          <a class="header-auth-btn header-auth-btn--ghost" href="login.html">Log in</a>
          <a class="header-auth-btn header-auth-btn--primary" href="register.html">Sign up</a>
        `;
      }
    });

    document.querySelectorAll("[data-auth-logout]").forEach((btn) => {
      btn.addEventListener("click", () => {
        clearSession();
        renderHeaderAuth();
        if (document.body.dataset.page === "dashboard") {
          window.location.href = "login.html?loggedOut=1";
        }
      });
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function formatDate(isoString) {
    if (!isoString) return "Today";
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return "Today";
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  function initRegisterPage() {
    const form = document.getElementById("register-form");
    if (!form) return;

    if (isLoggedIn()) {
      window.location.href = "dashboard.html";
      return;
    }

    const alertEl = document.getElementById("auth-alert");
    const submitBtn = form.querySelector('button[type="submit"]');
    const passwordInput = form.querySelector('[name="password"]');
    const strengthFill = document.getElementById("password-strength-fill");
    const strengthText = document.getElementById("password-strength-text");

    if (passwordInput && strengthFill && strengthText) {
      passwordInput.addEventListener("input", () => {
        const val = passwordInput.value;
        let score = 0;
        if (val.length >= 6) score++;
        if (val.length >= 10) score++;
        if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
        if (/\d/.test(val)) score++;
        if (/[^A-Za-z0-9]/.test(val)) score++;

        const levels = [
          { pct: 0, label: "Use at least 6 characters", cls: "" },
          { pct: 25, label: "Weak password", cls: "is-weak" },
          { pct: 50, label: "Fair password", cls: "is-fair" },
          { pct: 75, label: "Good password", cls: "is-good" },
          { pct: 100, label: "Strong password", cls: "is-strong" },
        ];
        const idx = val.length === 0 ? 0 : Math.min(4, Math.max(1, score - 1));
        strengthFill.style.width = `${levels[idx].pct}%`;
        strengthFill.className = `password-strength-fill ${levels[idx].cls}`;
        strengthText.textContent = levels[idx].label;
      });
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      hideAlert(alertEl);
      clearFieldErrors(form);

      const fullName = form.fullName.value.trim();
      const username = form.username.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const ageRaw = form.age.value.trim();
      const age = Number(ageRaw);
      const college = form.college.value.trim();
      const cityArea = form.cityArea.value.trim();
      const password = form.password.value;
      const confirmPassword = form.confirmPassword.value;
      const ageConfirm = form.ageConfirm.checked;

      let valid = true;
      if (fullName.length < 2) {
        showFieldError(form, "fullName", "Please enter your full name.");
        valid = false;
      }
      if (!/^[a-zA-Z0-9._-]{3,30}$/.test(username)) {
        showFieldError(
          form,
          "username",
          "Use 3–30 characters (letters, numbers, dots, underscores, or hyphens)."
        );
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFieldError(form, "email", "Please enter a valid email address.");
        valid = false;
      }
      if (!/^(\+91[-\s]?)?[6-9]\d{9}$/.test(phone)) {
        showFieldError(form, "phone", "Enter a valid 10-digit Indian mobile number.");
        valid = false;
      }
      if (!ageRaw || Number.isNaN(age) || age < 18 || age > 100) {
        showFieldError(form, "age", "Students must be at least 18 years old to join TASKDO.");
        valid = false;
      }
      if (college.length < 2) {
        showFieldError(form, "college", "Please enter your college or university name.");
        valid = false;
      }
      if (cityArea.length < 2) {
        showFieldError(form, "cityArea", "Please enter your city and area.");
        valid = false;
      }
      if (password.length < 6) {
        showFieldError(form, "password", "Password must be at least 6 characters long.");
        valid = false;
      }
      if (password !== confirmPassword) {
        showFieldError(form, "confirmPassword", "Passwords do not match.");
        valid = false;
      }
      if (!ageConfirm) {
        showFieldError(form, "ageConfirm", "Please confirm you are a college student aged 18+.");
        valid = false;
      }

      if (!valid) {
        showAlert(alertEl, "Please fix the highlighted fields before creating your account.", "error");
        return;
      }

      setButtonLoading(submitBtn, true, "Creating account...");
      try {
        const result = await apiRequest("/auth/register", {
          method: "POST",
          body: JSON.stringify({
            fullName,
            username,
            email,
            phone,
            password,
            age,
            college,
            cityArea,
          }),
        });
        saveSession(result.token, result.student);
        renderHeaderAuth();
        showAlert(alertEl, "Account created! Redirecting to your student dashboard...", "success");
        setTimeout(() => {
          window.location.href = "dashboard.html?welcome=1";
        }, 700);
      } catch (err) {
        if (err.fields && typeof err.fields === "object") {
          Object.entries(err.fields).forEach(([field, msg]) => showFieldError(form, field, msg));
        } else if (err.field) {
          showFieldError(form, err.field, err.message);
        }
        showAlert(alertEl, err.message, "error");
      } finally {
        setButtonLoading(submitBtn, false);
      }
    });
  }

  function initLoginPage() {
    const form = document.getElementById("login-form");
    if (!form) return;

    const alertEl = document.getElementById("auth-alert");
    const params = new URLSearchParams(window.location.search);

    if (params.get("loggedOut") === "1") {
      showAlert(alertEl, "You have been logged out safely.", "success");
    } else if (isLoggedIn()) {
      window.location.href = "dashboard.html";
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      hideAlert(alertEl);
      clearFieldErrors(form);

      const identifier = form.identifier.value.trim();
      const password = form.password.value;

      let valid = true;
      if (!identifier) {
        showFieldError(form, "identifier", "Please enter your username or email.");
        valid = false;
      }
      if (!password) {
        showFieldError(form, "password", "Please enter your password.");
        valid = false;
      }
      if (!valid) return;

      setButtonLoading(submitBtn, true, "Logging in...");
      try {
        const result = await apiRequest("/auth/login", {
          method: "POST",
          body: JSON.stringify({ identifier, password }),
        });
        saveSession(result.token, result.student);
        renderHeaderAuth();
        showAlert(alertEl, "Login successful! Opening your dashboard...", "success");
        setTimeout(() => {
          window.location.href = "dashboard.html";
        }, 500);
      } catch (err) {
        showAlert(alertEl, err.message, "error");
      } finally {
        setButtonLoading(submitBtn, false);
      }
    });
  }

  function renderChips(containerId, csv, fallbackText) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const items = String(csv || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (!items.length) {
      el.innerHTML = `<span class="dash-muted">${escapeHtml(fallbackText)}</span>`;
      return;
    }
    el.innerHTML = items.map((item) => `<span class="dash-mini-chip">${escapeHtml(item)}</span>`).join("");
  }

  function calculateCompletion(student) {
    const checks = [
      Boolean(student.fullName),
      Boolean(student.phone),
      Boolean(student.email),
      Boolean(student.age),
      Boolean(student.college),
      Boolean(student.cityArea),
      Boolean(student.courseYear),
      Boolean(student.languages),
      Boolean(student.availability),
      Boolean(student.preferredServices),
      Boolean(student.hobbies),
      Boolean(student.vehicleAccess),
      Boolean(student.hourlyRateExpectation),
      Boolean(student.emergencyContact),
      Boolean(student.bio),
    ];
    const done = checks.filter(Boolean).length;
    return Math.round((done / checks.length) * 100);
  }

  function setCheckboxGroup(form, inputName, csv) {
    const selected = new Set(
      String(csv || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    );
    form.querySelectorAll(`input[name="${inputName}"]`).forEach((box) => {
      box.checked = selected.has(box.value);
    });
  }

  function getCheckboxGroup(form, inputName) {
    return Array.from(form.querySelectorAll(`input[name="${inputName}"]:checked`))
      .map((box) => box.value)
      .join(", ");
  }

  function populateDashboard(student) {
    const setText = (id, value, mutedIfEmpty = false) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = value || "—";
      if (mutedIfEmpty) {
        el.classList.toggle("dash-muted", !value);
      }
    };

    const fullName = student.fullName || "Student";
    const initial = fullName.trim().charAt(0).toUpperCase() || "S";
    setText("dash-avatar", initial);
    setText("dash-name", fullName);
    setText("dash-username", `@${student.username || "student"}`);
    setText("dash-age-pill", `${student.age || 18} yrs · 18+ Student`);
    setText("dash-email", student.email);
    setText("dash-phone", student.phone);
    setText("dash-college", student.college);
    setText("dash-course", student.courseYear || "Add your course & year");
    setText("dash-city", student.cityArea);
    setText("dash-languages", student.languages || "Not added yet");
    setText("dash-vehicle", student.vehicleAccess || "Travel mode not set");
    setText(
      "dash-rate",
      student.hourlyRateExpectation
        ? `₹${student.hourlyRateExpectation}/hr (expected)`
        : "Flexible / To be discussed"
    );
    setText(
      "dash-hobbies",
      student.hobbies || "Share hobbies like chess, music, gardening...",
      !student.hobbies
    );
    setText(
      "dash-bio",
      student.bio || "Write a short intro so families can get to know you.",
      !student.bio
    );
    setText("dash-joined", formatDate(student.createdAt));

    renderChips("dash-services-chips", student.preferredServices, "Select services on the right");
    renderChips("dash-availability-chips", student.availability, "Select when you're free");

    const pct = calculateCompletion(student);
    const pctEl = document.getElementById("dash-completion-pct");
    const fillEl = document.getElementById("dash-completion-fill");
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;

    const form = document.getElementById("profile-form");
    if (form) {
      form.fullName.value = student.fullName || "";
      form.phone.value = student.phone || "";
      form.age.value = student.age || "";
      form.gender.value = student.gender || "";
      form.college.value = student.college || "";
      form.courseYear.value = student.courseYear || "";
      form.cityArea.value = student.cityArea || "";
      form.languages.value = student.languages || "";
      form.vehicleAccess.value = student.vehicleAccess || "";
      form.hourlyRateExpectation.value = student.hourlyRateExpectation || "";
      form.hobbies.value = student.hobbies || "";
      form.bio.value = student.bio || "";
      form.emergencyContact.value = student.emergencyContact || "";

      setCheckboxGroup(form, "serviceOption", student.preferredServices);
      setCheckboxGroup(form, "availabilityOption", student.availability);

      const bioCount = document.getElementById("bio-char-count");
      if (bioCount) bioCount.textContent = `${(student.bio || "").length} / 600 characters`;
    }
  }

  async function initDashboardPage() {
    if (document.body.dataset.page !== "dashboard") return;

    if (!isLoggedIn()) {
      window.location.href = "login.html";
      return;
    }

    const alertEl = document.getElementById("dash-alert");
    const params = new URLSearchParams(window.location.search);
    if (params.get("welcome") === "1") {
      showAlert(
        alertEl,
        "Welcome to TASKDO! Complete your hobbies, skills, and availability below to finish your student profile.",
        "success"
      );
    }

    const cached = getStoredStudent();
    if (cached) {
      populateDashboard(cached);
    }

    try {
      const freshStudent = await apiRequest("/student/me");
      saveSession(null, freshStudent);
      populateDashboard(freshStudent);
      renderHeaderAuth();
    } catch (err) {
      if (err.status === 401 || err.status === 403) {
        clearSession();
        window.location.href = "login.html";
        return;
      }
      showAlert(alertEl, err.message, "error");
    }

    const logoutBtn = document.getElementById("dash-logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        clearSession();
        window.location.href = "login.html?loggedOut=1";
      });
    }

    const form = document.getElementById("profile-form");
    if (form) {
      const bioEl = form.querySelector('[name="bio"]');
      const bioCount = document.getElementById("bio-char-count");
      if (bioEl && bioCount) {
        bioEl.addEventListener("input", () => {
          bioCount.textContent = `${bioEl.value.length} / 600 characters`;
        });
      }

      const saveBtn = form.querySelector('button[type="submit"]');
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        hideAlert(alertEl);
        clearFieldErrors(form);

        const rateRaw = form.hourlyRateExpectation.value.trim();
        const payload = {
          fullName: form.fullName.value.trim(),
          phone: form.phone.value.trim(),
          age: Number(form.age.value.trim()),
          gender: form.gender.value.trim(),
          college: form.college.value.trim(),
          courseYear: form.courseYear.value.trim(),
          cityArea: form.cityArea.value.trim(),
          languages: form.languages.value.trim(),
          vehicleAccess: form.vehicleAccess.value.trim(),
          hourlyRateExpectation: rateRaw ? Number(rateRaw) : null,
          preferredServices: getCheckboxGroup(form, "serviceOption"),
          availability: getCheckboxGroup(form, "availabilityOption"),
          hobbies: form.hobbies.value.trim(),
          bio: form.bio.value.trim(),
          emergencyContact: form.emergencyContact.value.trim(),
        };

        setButtonLoading(saveBtn, true, "Saving profile...");
        try {
          const updated = await apiRequest("/student/me", {
            method: "PUT",
            body: JSON.stringify(payload),
          });
          saveSession(null, updated);
          populateDashboard(updated);
          renderHeaderAuth();
          showAlert(alertEl, "Your complete student profile has been saved!", "success");
        } catch (err) {
          if (err.fields && typeof err.fields === "object") {
            Object.entries(err.fields).forEach(([field, msg]) => showFieldError(form, field, msg));
          } else if (err.field) {
            showFieldError(form, err.field, err.message);
          }
          showAlert(alertEl, err.message, "error");
        } finally {
          setButtonLoading(saveBtn, false);
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeaderAuth();
    initPasswordToggles();
    initRegisterPage();
    initLoginPage();
    initDashboardPage();
  });

  return {
    API_BASE_URL,
    getToken,
    getStoredStudent,
    isLoggedIn,
    clearSession,
    renderHeaderAuth,
  };
})();
