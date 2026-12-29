const CONFIG = {
  SUPABASE_URL: "https://hrjojslzpnpvzvplusfk.supabase.co",
  SUPABASE_KEY: "sb_publishable_RuzuO9VyFETe1TPy4KJGXQ_0PCgFOfJ",
  EMAILJS: { service: "", template: "", publicKey: "" }
};
const db = supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_KEY, {
  global: { fetch: (u, o = {}) => {
    const h = new Headers(o.headers);
    if (h.get("Authorization") === "Bearer " + CONFIG.SUPABASE_KEY) h.delete("Authorization");
    return fetch(u, { ...o, headers: h });
  } }
});
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const HEURES = Array.from({length:30}, (_, i) =>
  String(8 + Math.floor(i/2)).padStart(2,"0") + (i%2 ? ":30" : ":00"));
const today = () => new Date().toISOString().slice(0,10);
