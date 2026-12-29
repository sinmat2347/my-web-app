/* Resolve the authenticated user before the planner initializes. */
window.afAuthPromise = (async () => {
  try {
    const config = window.ALabanzaFlowSupabaseConfig;
    if (!window.supabase || !config) throw new Error("Supabase client could not load.");
    window.afSupabase = window.supabase.createClient(config.url, config.anonKey);
    const { data: { session }, error } = await window.afSupabase.auth.getSession();
    if (error) throw error;
    if (!session) { location.replace("index.html"); return null; }
    return session.user;
  } catch (error) {
    console.error("AlabanzaFlow authentication check failed.", error);
    const app = document.getElementById("app");
    if (app) app.innerHTML = `<main style="max-width:620px;margin:12vh auto;padding:28px;font:16px system-ui"><h1>Could not verify your account</h1><p>Refresh the page. If this continues, return to sign in and try again.</p><a href="index.html">Return to sign in</a></main>`;
    return null;
  }
})();
