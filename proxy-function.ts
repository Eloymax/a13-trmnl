// Relais personnel pour a13-trmnl (métro + bourse)
// À déployer dans Supabase : Edge Functions > Deploy a new function > nom "proxy"
// Coller ce code, déployer, puis désactiver "Verify JWT" dans les réglages de la fonction.
const ALLOWED = ["gotraceo.fr", "query1.finance.yahoo.com"];
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
};
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const target = new URL(req.url).searchParams.get("url");
  if (!target) return new Response("url manquante", { status: 400, headers: cors });
  let host: string;
  try { host = new URL(target).hostname; } catch {
    return new Response("url invalide", { status: 400, headers: cors });
  }
  if (!ALLOWED.includes(host)) return new Response("hôte non autorisé", { status: 403, headers: cors });
  const r = await fetch(target, { headers: { "User-Agent": "a13-trmnl" } });
  return new Response(await r.text(), {
    status: r.status,
    headers: { ...cors, "Content-Type": r.headers.get("Content-Type") ?? "application/json" },
  });
});
