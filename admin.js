/**
 * TASKDO Admin Support Portal Client
 * Displays registered students in a spreadsheet-like table with priority
 * Mobile (WhatsApp) & Email contact icons and XLS export.
 */
(() => {
  const API_BASE_URL = ["localhost", "127.0.0.1"].includes(window.location.hostname)
    ? "http://localhost:8080/api"
    : "https://taskdo-backend-production.up.railway.app/api";
  const ADMIN_TOKEN_KEY = "taskdo_admin_token";
  const ADMIN_USER_KEY = "taskdo_admin_user";

  let allStudents = [];
  let searchTimer = null;
  let toastTimer = null;

  const loginView = document.getElementById("admin-login-view");
  const dashView = document.getElementById("admin-dashboard-view");
  const headerLogoutBtn = document.getElementById("admin-header-logout");
  const loginForm = document.getElementById("admin-login-form");
  const loginAlert = document.getElementById("admin-login-alert");
  const dashAlert = document.getElementById("admin-dash-alert");
  const searchInput = document.getElementById("admin-search-input");
  const tableBody = document.getElementById("admin-table-body");
  const resultLabel = document.getElementById("admin-result-label");
  const refreshBtn = document.getElementById("admin-refresh-btn");
  const exportBtn = document.getElementById("admin-export-btn");
  const toastEl = document.getElementById("admin-toast");

  function getToken() {
    try {
      return localStorage.getItem(ADMIN_TOKEN_KEY) || "";
    } catch {
      return "";
    }
  }

  function saveSession(token, username) {
    try {
      localStorage.setItem(ADMIN_TOKEN_KEY, token);
      localStorage.setItem(ADMIN_USER_KEY, username || "admin");
    } catch {
      // Ignore storage errors
    }
  }

  function clearSession() {
    try {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
      localStorage.removeItem(ADMIN_USER_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function showAlert(el, message, type = "error") {
    if (!el) return;
    el.textContent = message;
    el.className = `auth-alert auth-alert--${type}`;
    el.hidden = false;
  }

  function hideAlert(el) {
    if (!el) return;
    el.hidden = true;
    el.textContent = "";
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
      setTimeout(() => {
        toastEl.hidden = true;
      }, 250);
    }, 2200);
  }

  function formatDate(isoString) {
    if (!isoString) return "—";
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function toggleViews(authenticated) {
    loginView.hidden = authenticated;
    dashView.hidden = !authenticated;
    headerLogoutBtn.hidden = !authenticated;
  }

  function initPasswordToggles() {
    document.querySelectorAll("[data-toggle-password]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const input = document.getElementById(btn.getAttribute("data-toggle-password"));
        if (!input) return;
        const showing = input.type === "text";
        input.type = showing ? "password" : "text";
        btn.setAttribute("aria-pressed", String(!showing));
        btn.textContent = showing ? "Show" : "Hide";
      });
    });
  }

  async function apiFetch(path, options = {}) {
    const token = getToken();
    const headers = {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    };

    let response;
    try {
      response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
    } catch {
      throw new Error(
        "Cannot connect to the TASKDO backend right now. Please check that the server is online and try again."
      );
    }

    if (!response.ok) {
      let message = `Request failed (${response.status})`;
      try {
        const data = await response.json();
        if (data && data.error) message = data.error;
      } catch {
        // Ignore parse failure
      }
      const err = new Error(message);
      err.status = response.status;
      throw err;
    }

    return response;
  }

  function updateStats(visibleList) {
    const totalEl = document.getElementById("stat-total");
    const showingEl = document.getElementById("stat-showing");
    const collegesEl = document.getElementById("stat-colleges");
    const citiesEl = document.getElementById("stat-cities");

    const colleges = new Set(
      allStudents.map((s) => (s.college || "").trim().toLowerCase()).filter(Boolean)
    );
    const cities = new Set(
      allStudents.map((s) => (s.cityArea || "").trim().toLowerCase()).filter(Boolean)
    );

    totalEl.textContent = String(allStudents.length);
    showingEl.textContent = String(visibleList.length);
    collegesEl.textContent = String(colleges.size);
    citiesEl.textContent = String(cities.size);

    resultLabel.textContent =
      visibleList.length === allStudents.length
        ? `${allStudents.length} registered ${allStudents.length === 1 ? "student" : "students"}`
        : `Showing ${visibleList.length} of ${allStudents.length} students`;
  }

  function renderTable(students) {
    updateStats(students);

    if (!students.length) {
      const hasQuery = Boolean(searchInput.value.trim());
      tableBody.innerHTML = `
        <tr>
          <td colspan="13" class="admin-table-state">
            ${
              hasQuery
                ? "No students match your search. Try a different phone number, email, name, or college."
                : "No students registered yet. Share register.html to get your first sign-ups!"
            }
          </td>
        </tr>`;
      return;
    }

    const whatsappSvg = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.02h-.01a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.14.82.84-3.06-.19-.31a8.07 8.07 0 0 1-1.24-4.29c0-4.47 3.64-8.1 8.11-8.1a8.07 8.07 0 0 1 8.1 8.1c0 4.47-3.64 8.15-8.04 8.15zm4.44-6.06c-.24-.12-1.43-.71-1.65-.79-.22-.08-.38-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.35-1.67-.14-.24-.02-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.42-.55-.42-.14 0-.3-.02-.46-.02s-.42.06-.64.3c-.22.24-.85.83-.85 2.02 0 1.19.87 2.34.99 2.5.12.16 1.71 2.61 4.14 3.66.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.43-.58 1.63-1.15.2-.56.2-1.04.14-1.15-.06-.1-.22-.16-.46-.28z"></path></svg>`;
    const mailSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`;
    const copySvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;

    tableBody.innerHTML = students
      .map((s) => {
        const cleanPhone = String(s.phone || "").replaceAll(/\D/g, "");
        const waDigits = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
        const firstName = (s.fullName || "Student").trim().split(/\s+/)[0];
        const waMessage = encodeURIComponent(
          `Hello ${firstName}, this is TASKDO Student Support reaching out regarding your registration.`
        );
        const waHref = `https://wa.me/${waDigits}?text=${waMessage}`;
        const mailSubject = encodeURIComponent("TASKDO Student Support");
        const mailBody = encodeURIComponent(
          `Hello ${s.fullName || "Student"},\n\nThank you for registering with TASKDO!\n\nRegards,\nTASKDO Support Team`
        );
        const mailHref = `mailto:${encodeURIComponent(s.email || "")}?subject=${mailSubject}&body=${mailBody}`;

        return `
          <tr>
            <td class="col-id">${escapeHtml(s.id)}</td>
            <td class="col-priority">
              <div class="contact-cell">
                <a class="contact-value contact-value--phone" href="tel:+${escapeHtml(waDigits)}" title="Call ${escapeHtml(s.phone)}">${escapeHtml(s.phone)}</a>
                <div class="contact-icons">
                  <a class="action-icon action-icon--whatsapp" href="${waHref}" target="_blank" rel="noopener noreferrer" title="Chat on WhatsApp" aria-label="Message ${escapeHtml(s.fullName)} on WhatsApp">
                    ${whatsappSvg}
                  </a>
                  <button type="button" class="action-icon action-icon--copy" data-copy="${escapeHtml(s.phone)}" data-copy-label="Mobile number" title="Copy mobile number" aria-label="Copy mobile number">
                    ${copySvg}
                  </button>
                </div>
              </div>
            </td>
            <td class="col-priority">
              <div class="contact-cell">
                <span class="contact-value contact-value--email" title="${escapeHtml(s.email)}">${escapeHtml(s.email)}</span>
                <div class="contact-icons">
                  <a class="action-icon action-icon--email" href="${mailHref}" title="Send email" aria-label="Email ${escapeHtml(s.fullName)}">
                    ${mailSvg}
                  </a>
                  <button type="button" class="action-icon action-icon--copy" data-copy="${escapeHtml(s.email)}" data-copy-label="Email address" title="Copy email address" aria-label="Copy email address">
                    ${copySvg}
                  </button>
                </div>
              </div>
            </td>
            <td class="col-name"><strong>${escapeHtml(s.fullName)}</strong></td>
            <td><span class="username-chip">@${escapeHtml(s.username)}</span></td>
            <td class="col-age">${escapeHtml(s.age)}</td>
            <td class="col-college">
              <strong>${escapeHtml(s.college)}</strong>
              ${s.courseYear ? `<div class="admin-cell-sub">${escapeHtml(s.courseYear)}</div>` : ""}
            </td>
            <td>${escapeHtml(s.cityArea)}</td>
            <td class="col-wrap">${s.preferredServices ? escapeHtml(s.preferredServices) : `<span class="dash-muted">—</span>`}</td>
            <td class="col-wrap">${s.hobbies ? escapeHtml(s.hobbies) : `<span class="dash-muted">—</span>`}</td>
            <td class="col-wrap">${s.availability ? escapeHtml(s.availability) : `<span class="dash-muted">—</span>`}</td>
            <td class="col-date">
              ${s.vehicleAccess ? escapeHtml(s.vehicleAccess) : "—"}
              ${s.hourlyRateExpectation ? `<div class="admin-cell-sub">₹${escapeHtml(s.hourlyRateExpectation)}/hr</div>` : ""}
            </td>
            <td class="col-date">${escapeHtml(formatDate(s.createdAt))}</td>
          </tr>`;
      })
      .join("");

    tableBody.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.getAttribute("data-copy") || "";
        const label = btn.getAttribute("data-copy-label") || "Value";
        try {
          await navigator.clipboard.writeText(value);
          showToast(`${label} copied: ${value}`);
        } catch {
          showToast("Could not copy automatically.");
        }
      });
    });
  }

  function filterStudents() {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      renderTable(allStudents);
      return;
    }
    const filtered = allStudents.filter((s) =>
      [
        s.phone,
        s.email,
        s.fullName,
        s.username,
        s.college,
        s.courseYear,
        s.cityArea,
        s.preferredServices,
        s.hobbies,
        s.availability,
        s.languages,
      ].some((field) => String(field || "").toLowerCase().includes(q))
    );
    renderTable(filtered);
  }

  async function loadStudents() {
    hideAlert(dashAlert);
    tableBody.innerHTML = `<tr><td colspan="13" class="admin-table-state">Loading registered students...</td></tr>`;
    try {
      const response = await apiFetch("/admin/students");
      allStudents = await response.json();
      filterStudents();
    } catch (err) {
      if (err.status === 401 || err.status === 403) {
        clearSession();
        toggleViews(false);
        showAlert(loginAlert, "Your admin session has expired. Please sign in again.", "error");
        return;
      }
      showAlert(dashAlert, err.message, "error");
      tableBody.innerHTML = `<tr><td colspan="13" class="admin-table-state">Unable to load student records.</td></tr>`;
    }
  }

  async function exportXls() {
    hideAlert(dashAlert);
    const originalHtml = exportBtn.innerHTML;
    exportBtn.disabled = true;
    exportBtn.innerHTML = `<span class="auth-spinner" aria-hidden="true"></span><span>Exporting...</span>`;
    try {
      const q = searchInput.value.trim();
      const queryParam = q ? `?q=${encodeURIComponent(q)}` : "";
      const response = await apiFetch(`/admin/students/export${queryParam}`);
      const blob = await response.blob();

      const disposition = response.headers.get("Content-Disposition") || "";
      const match = disposition.match(/filename="?([^"]+)"?/i);
      const filename = match ? match[1] : `taskdo-students-${new Date().toISOString().slice(0, 10)}.xls`;

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);

      showToast(`Exported ${filename}`);
    } catch (err) {
      showAlert(dashAlert, err.message, "error");
    } finally {
      exportBtn.disabled = false;
      exportBtn.innerHTML = originalHtml;
    }
  }

  function handleLogout() {
    clearSession();
    allStudents = [];
    searchInput.value = "";
    toggleViews(false);
    showAlert(loginAlert, "Logged out of Admin Portal.", "success");
  }

  document.addEventListener("DOMContentLoaded", () => {
    initPasswordToggles();

    headerLogoutBtn.addEventListener("click", handleLogout);
    refreshBtn.addEventListener("click", loadStudents);
    exportBtn.addEventListener("click", exportXls);
    searchInput.addEventListener("input", () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(filterStudents, 120);
    });

    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      hideAlert(loginAlert);
      const username = loginForm.username.value.trim();
      const password = loginForm.password.value;
      if (!username || !password) {
        showAlert(loginAlert, "Please enter both admin username and password.", "error");
        return;
      }

      const submitBtn = loginForm.querySelector('button[type="submit"]');
      const origHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="auth-spinner" aria-hidden="true"></span><span>Signing in...</span>`;

      try {
        const res = await apiFetch("/admin/login", {
          method: "POST",
          body: JSON.stringify({ username, password }),
        });
        const data = await res.json();
        saveSession(data.token, data.username);
        loginForm.reset();
        toggleViews(true);
        await loadStudents();
      } catch (err) {
        showAlert(loginAlert, err.message, "error");
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origHtml;
      }
    });

    if (getToken()) {
      toggleViews(true);
      loadStudents();
    } else {
      toggleViews(false);
    }
  });
})();
