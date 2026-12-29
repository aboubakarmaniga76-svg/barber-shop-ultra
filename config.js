const CONFIG = {
  SUPABASE_URL: "https://VOTRE-PROJET.supabase.co",
  SUPABASE_KEY: "VOTRE_CLE_PUBLIQUE", // clé anon / publishable, JAMAIS la clé secrète
  // Facultatif (e-mail) : laisser vide pour désactiver
  EMAILJS: { service: "", template: "", publicKey: "" }
};
const db = supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_KEY);
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const HEURES = Array.from({length:30}, (_, i) =>
  String(8 + Math.floor(i/2)).padStart(2,"0") + (i%2 ? ":30" : ":00"));
const today = () => new Date().toISOString().slice(0,10); // Côte d'Ivoire = UTC
