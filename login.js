const sharedServiceId = new URLSearchParams(location.search).get("service");
if (sharedServiceId) location.replace(`portal.html?service=${encodeURIComponent(sharedServiceId)}`);

const config = window.ALabanzaFlowSupabaseConfig;
if (!window.supabase || !config) {
  document.querySelectorAll("form").forEach(form => {
    const status = document.getElementById(`${form.id.replace("-form", "")}-status`);
    if (status) { status.textContent = "Account services could not load. Refresh this page and try again."; status.hidden = false; }
  });
  throw new Error("Supabase client configuration is missing.");
}
const supabaseClient = window.supabase.createClient(config.url, config.anonKey);

const tabs = Array.from(document.querySelectorAll("[role='tab']"));
const panels = Array.from(document.querySelectorAll("[role='tabpanel']"));
const panelTitle = document.getElementById("panel-title");
function clearFormState(form) {
  form.querySelectorAll("[aria-invalid='true']").forEach(field => field.removeAttribute("aria-invalid"));
  form.querySelectorAll(".field-error").forEach(message => { message.textContent = ""; message.hidden = true; });
  const status = document.getElementById(`${form.id.replace("-form", "")}-status`);
  if (status) { status.textContent = ""; status.hidden = true; }
}
function selectMode(tab) {
  const selectedPanel = tab.getAttribute("aria-controls");
  tabs.forEach(item => { const active = item === tab; item.setAttribute("aria-selected", String(active)); item.tabIndex = active ? 0 : -1; item.classList.toggle("active", active); });
  panels.forEach(panel => { panel.hidden = panel.id !== selectedPanel; });
  const createMode = selectedPanel === "create-panel";
  panelTitle.textContent = createMode ? "Create your team account" : "Sign in to your account";
  clearFormState(document.getElementById("signin-form")); clearFormState(document.getElementById("create-form"));
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectMode(tab));
  tab.addEventListener("keydown", event => { if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return; event.preventDefault(); const direction = event.key === "ArrowRight" ? 1 : -1; const nextTab = tabs[(index + direction + tabs.length) % tabs.length]; selectMode(nextTab); nextTab.focus(); });
});
document.querySelectorAll("[data-policy-dialog]").forEach(link => link.addEventListener("click", event => { event.preventDefault(); const dialog = document.getElementById(link.dataset.policyDialog); if (dialog && !dialog.open) dialog.showModal(); }));
document.querySelectorAll("[data-close-dialog]").forEach(button => button.addEventListener("click", () => button.closest("dialog")?.close()));
document.querySelectorAll(".policy-dialog").forEach(dialog => dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); }));
function setFieldError(form, name, message) { const field = form.elements.namedItem(name); const error = document.getElementById(`${form.id.replace("-form", "")}-${name}-error`); if (!field || !error) return false; field.setAttribute("aria-invalid", "true"); error.textContent = message; error.hidden = false; return true; }
function fieldValue(form, name) { return String(form.elements.namedItem(name)?.value || "").trim(); }
function validateForm(form, mode) {
  clearFormState(form); let invalid = false;
  if (mode === "create" && !fieldValue(form, "name")) invalid = setFieldError(form, "name", "Enter your full name.") || invalid;
  const email = form.elements.namedItem("email");
  if (!fieldValue(form, "email")) invalid = setFieldError(form, "email", "Enter your email address.") || invalid;
  else if (email.validity.typeMismatch) invalid = setFieldError(form, "email", "Enter a valid email address.") || invalid;
  const password = String(form.elements.namedItem("password").value || "");
  const confirm = mode === "create" ? String(form.elements.namedItem("confirm").value || "") : "";
  if (!password.trim()) invalid = setFieldError(form, "password", "Enter your password.") || invalid;
  else if (mode === "create" && password.length < 8) invalid = setFieldError(form, "password", "Use at least 8 characters.") || invalid;
  if (mode === "create" && confirm !== password) invalid = setFieldError(form, "confirm", "Passwords do not match.") || invalid;
  if (mode === "create" && !fieldValue(form, "role")) invalid = setFieldError(form, "role", "Choose your team role.") || invalid;
  if (mode === "create" && fieldValue(form, "role") === "director" && !fieldValue(form, "church_name")) invalid = setFieldError(form, "church_name", "Enter your church name.") || invalid;
  if (!form.elements.namedItem("terms").checked) invalid = setFieldError(form, "terms", "Agree to the terms to continue.") || invalid;
  if (invalid) { form.querySelector("[aria-invalid='true']")?.focus(); return false; }
  return true;
}
function setStatus(mode, message, isError = false) { const status = document.getElementById(`${mode}-status`); status.textContent = message; status.hidden = false; status.classList.toggle("error", isError); }
function friendlyError(error) {
  const message = String(error?.message || "Something went wrong.");
  if (/invalid login credentials/i.test(message)) return "Email or password is incorrect.";
  if (/already registered|user already exists/i.test(message)) return "An account with this email already exists. Please sign in.";
  if (/email not confirmed/i.test(message)) return "Please confirm your email using the link we sent, then sign in.";
  return message;
}
async function finishLogin(user) {
  const metadata = user.user_metadata || {};
  const role = metadata.role || "member";
  if (role === "director" && metadata.church_name && !metadata.church_id) {
    const { data: churchId, error } = await supabaseClient.rpc("create_church", { church_name: metadata.church_name });
    if (error) throw error;
    const { error: updateError } = await supabaseClient.auth.updateUser({ data: { church_id: churchId } });
    if (updateError) throw updateError;
  }
  location.assign("portal.html");
}

document.querySelectorAll("form").forEach(form => {
  const mode = form.id === "create-form" ? "create" : "signin";
  form.addEventListener("submit", async event => {
    event.preventDefault(); if (!validateForm(form, mode)) return;
    const submit = form.querySelector("button[type='submit']"); submit.disabled = true; submit.textContent = mode === "create" ? "Creating account…" : "Signing in…";
    try {
      const email = fieldValue(form, "email"); const password = String(form.elements.namedItem("password").value || "");
      if (mode === "signin") {
        const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) throw error;
        await finishLogin(data.user);
      } else {
        const role = fieldValue(form, "role");
        const { data, error } = await supabaseClient.auth.signUp({
          email, password,
          options: { emailRedirectTo: new URL("portal.html", location.href).toString(), data: { full_name: fieldValue(form, "name"), role, church_name: fieldValue(form, "church_name") || null } }
        });
        if (error) throw error;
        if (data.session && data.user) await finishLogin(data.user);
        else setStatus(mode, "Account created. Check your email and confirm your address. Then return here to sign in. If you are the director, your church workspace will be created at your first sign-in.");
      }
    } catch (error) { setStatus(mode, friendlyError(error), true); }
    finally { submit.disabled = false; submit.textContent = mode === "create" ? "Create account" : "Sign in"; }
  });
  form.addEventListener("input", event => { if (event.target.name) { event.target.removeAttribute("aria-invalid"); const error = document.getElementById(`${form.id.replace("-form", "")}-${event.target.name}-error`); if (error) { error.textContent = ""; error.hidden = true; } } const status = document.getElementById(`${mode}-status`); status.textContent = ""; status.hidden = true; });
  form.addEventListener("change", event => { if (event.target.name) { event.target.removeAttribute("aria-invalid"); const error = document.getElementById(`${form.id.replace("-form", "")}-${event.target.name}-error`); if (error) { error.textContent = ""; error.hidden = true; } } });
});

(async () => {
  const { data: { session } } = await supabaseClient.auth.getSession();
  if (session) location.replace("portal.html");
})();
