const $ = id => document.getElementById(id);
const EMI = /@([a-z0-9-]+\.)*emi\.ac\.ma$/i;
const db = SUPABASE_URL ? supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
let user = db ? null : { id: "demo" }, needs = [];
const say = t => $("msg").textContent = t;
const local = () => { try { return JSON.parse(localStorage.getItem("needs")) || []; } catch { return []; } };
const save = a => { try { localStorage.setItem("needs", JSON.stringify(a)); } catch {} };

async function load() {
  if (!db) needs = local();
  else if (user) {
    const { data, error } = await db.from("needs").select("*").eq("resolved", false).order("created_at", { ascending: false });
    if (error) return say("Chargement impossible : " + error.message);
    needs = data;
  } else needs = [];
  render();
}
function el(tag, text, parent) { const e = document.createElement(tag); e.textContent = text; parent.append(e); return e; }
function render() {
  const q = $("q").value.toLowerCase(), list = $("list");
  list.textContent = "";
  const shown = needs.filter(n => !n.resolved && [n.title, n.details, n.category].join(" ").toLowerCase().includes(q));
  if (!shown.length) el("p", user ? "Aucune demande pour le moment." : "Connectez-vous pour voir les demandes.", list);
  for (const n of shown) {
    const a = el("article", "", list); a.className = "box";
    el("small", `${n.category}, par ${n.name}, le ${new Date(n.created_at).toLocaleDateString("fr-FR")}`, a);
    el("h3", n.title, a); el("p", n.details, a);
    const link = el("a", "Je peux aider", a); link.className = "btn";
    const c = n.contact.trim();
    if (c.includes("@")) link.href = "mailto:" + encodeURIComponent(c).replace("%40", "@") + "?subject=" + encodeURIComponent("Aji nt3awno : " + n.title);
    else { link.href = "https://wa.me/" + c.replace(/\D/g, "").replace(/^00/, "").replace(/^0/, "212"); link.target = "_blank"; link.rel = "noopener"; }
    if (n.user_id === user.id) el("button", "Marquer comme résolu", a).onclick = async () => {
      if (!db) save(local().map(x => x.id === n.id ? { ...x, resolved: true } : x));
      else { const { error } = await db.from("needs").update({ resolved: true }).eq("id", n.id); if (error) return say(error.message); }
      load();
    };
  }
}
function setUser(u) {
  user = u;
  $("login").hidden = !!u; $("post").hidden = !u;
  load();
}
$("q").oninput = render;
$("login").onsubmit = async e => {
  e.preventDefault();
  const email = $("email").value.trim();
  if (!EMI.test(email)) return say("Utilisez votre adresse email EMI.");
  const { error } = await db.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } });
  say(error ? error.message : "Lien envoyé. Vérifiez votre boîte mail.");
};
$("post").onsubmit = async e => {
  e.preventDefault();
  const form = e.target, n = Object.fromEntries(new FormData(form));
  if (!n.contact.includes("@") && n.contact.replace(/\D/g, "").length < 9) return say("Numéro ou email invalide.");
  const button = form.querySelector("button"); button.disabled = true;
  if (!db) save([{ ...n, id: Date.now(), user_id: "demo", created_at: new Date().toISOString() }, ...local()]);
  else {
    const { error } = await db.from("needs").insert(n);
    if (error) { button.disabled = false; return say("Échec : " + error.message); }
  }
  button.disabled = false; form.reset(); say("Demande publiée."); load();
};
if (db) db.auth.onAuthStateChange((_, s) => setTimeout(() => setUser(s?.user ?? null)));
else { setUser(user); say("Mode démo : les demandes restent sur cet appareil."); }
