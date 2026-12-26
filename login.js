const sharedServiceId = new URLSearchParams(location.search).get("service");
if (sharedServiceId) location.replace(`portal.html?service=${encodeURIComponent(sharedServiceId)}`);

const tabs = Array.from(document.querySelectorAll("[role='tab']"));
const panels = Array.from(document.querySelectorAll("[role='tabpanel']"));
const panelTitle = document.getElementById("panel-title");

function clearFormState(form) {
  form.querySelectorAll("[aria-invalid='true']").forEach(field => field.removeAttribute("aria-invalid"));
  form.querySelectorAll(".field-error").forEach(message => {
    message.textContent = "";
    message.hidden = true;
  });
  const status = document.getElementById(`${form.id.replace("-form", "")}-status`);
  if (status) {
    status.textContent = "";
    status.hidden = true;
  }
}

function selectMode(tab) {
  const selectedPanel = tab.getAttribute("aria-controls");
  tabs.forEach(item => {
    const active = item === tab;
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
    item.classList.toggle("active", active);
  });
  panels.forEach(panel => { panel.hidden = panel.id !== selectedPanel; });
  const createMode = selectedPanel === "create-panel";
  panelTitle.textContent = createMode ? "Create your team account" : "Sign in to your account";
  clearFormState(document.getElementById("signin-form"));
  clearFormState(document.getElementById("create-form"));
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectMode(tab));
  tab.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextTab = tabs[(index + direction + tabs.length) % tabs.length];
    selectMode(nextTab);
    nextTab.focus();
  });
});

document.querySelectorAll("[data-policy-dialog]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    const dialog = document.getElementById(link.dataset.policyDialog);
    if (dialog && !dialog.open) dialog.showModal();
  });
});

document.querySelectorAll("[data-close-dialog]").forEach(button => {
  button.addEventListener("click", () => button.closest("dialog")?.close());
});

document.querySelectorAll(".policy-dialog").forEach(dialog => {
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
});

function setFieldError(form, name, message) {
  const field = form.elements.namedItem(name);
  const error = document.getElementById(`${form.id.replace("-form", "")}-${name}-error`);
  if (!field || !error) return false;
  field.setAttribute("aria-invalid", "true");
  error.textContent = message;
  error.hidden = false;
  return true;
}

function fieldValue(form, name) {
  return String(form.elements.namedItem(name)?.value || "").trim();
}

function emailError(form) {
  const email = form.elements.namedItem("email");
  if (!fieldValue(form, "email")) return setFieldError(form, "email", "Enter your email address.");
  if (email.validity.typeMismatch) return setFieldError(form, "email", "Enter an email address in the format name@example.com.");
  return false;
}

function validateForm(form, mode) {
  clearFormState(form);
  let invalid = false;
  if (mode === "create" && !fieldValue(form, "name")) {
    invalid = setFieldError(form, "name", "Enter your full name.") || invalid;
  }
  invalid = emailError(form) || invalid;
  const password = String(form.elements.namedItem("password").value || "");
  const confirm = mode === "create" ? String(form.elements.namedItem("confirm").value || "") : "";
  if (!password.trim()) {
    invalid = setFieldError(form, "password", "Enter your password.") || invalid;
  } else if (mode === "create" && password.length < 8) {
    invalid = setFieldError(form, "password", "Use at least 8 characters.") || invalid;
  }
  if (mode === "create" && confirm !== password) {
    invalid = setFieldError(form, "confirm", "Passwords do not match.") || invalid;
  }
  if (!fieldValue(form, "role")) {
    invalid = setFieldError(form, "role", "Choose your team role.") || invalid;
  }
  if (!form.elements.namedItem("terms").checked) {
    invalid = setFieldError(form, "terms", "Agree to the terms to continue.") || invalid;
  }
  if (invalid) {
    const firstInvalid = form.querySelector("[aria-invalid='true']");
    if (firstInvalid) firstInvalid.focus();
    return false;
  }
  return true;
}

document.querySelectorAll("form").forEach(form => {
  const mode = form.id === "create-form" ? "create" : "signin";
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!validateForm(form, mode)) return;
    const status = document.getElementById(`${mode}-status`);
    status.textContent = "This demo does not connect to account services. Your details were not sent and no account was created.";
    status.hidden = false;
  });
  form.addEventListener("input", event => {
    if (event.target.name) {
      event.target.removeAttribute("aria-invalid");
      const error = document.getElementById(`${form.id.replace("-form", "")}-${event.target.name}-error`);
      if (error) {
        error.textContent = "";
        error.hidden = true;
      }
    }
    const status = document.getElementById(`${mode}-status`);
    status.textContent = "";
    status.hidden = true;
  });
  form.addEventListener("change", event => {
    if (event.target.name) {
      event.target.removeAttribute("aria-invalid");
      const error = document.getElementById(`${form.id.replace("-form", "")}-${event.target.name}-error`);
      if (error) {
        error.textContent = "";
        error.hidden = true;
      }
    }
  });
});
