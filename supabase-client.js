// Supabase browser client (v2)
(function(){
  const cfg = window.SUPABASE_CONFIG || {};
  if (cfg.url && cfg.anonKey && !cfg.url.includes('YOUR-PROJECT')) {
    window.sb = window.supabase.createClient(cfg.url, cfg.anonKey);
    window.sbReady = true;
  } else {
    console.error('Supabase configuration missing or invalid.');
    window.sbReady = false;
  }
})();