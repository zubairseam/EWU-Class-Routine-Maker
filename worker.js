const DATA = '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';
export default {
 async fetch(request, env) {
  const url = new URL(request.url);
  if (url.pathname === "/api/visit") {
   try {
    if (request.method === "POST") {
     let body = {};
     try { body = await request.json(); } catch {}
     const visitorId = typeof body.visitorId === "string" ? body.visitorId : "";
     if (!/^[a-zA-Z0-9-]{16,64}$/.test(visitorId)) {
      return Response.json({error:"Invalid visitor ID"}, {status:400});
     }
     await env.DB.prepare("UPDATE stats SET visits = visits + 1 WHERE id = 1").run();
     await env.DB.prepare("INSERT OR IGNORE INTO unique_visitors (visitor_id) VALUES (?)").bind(visitorId).run();
    } else if (request.method !== "GET") {
     return new Response("Method Not Allowed", {status:405,headers:{Allow:"GET, POST"}});
    }
    const row = await env.DB.prepare("SELECT visits FROM stats WHERE id = 1").first();
    const unique = await env.DB.prepare("SELECT COUNT(*) AS total FROM unique_visitors").first();
    return Response.json({totalVisits:row?.visits ?? 0, uniqueVisitors:unique?.total ?? 0}, {
     headers: {"Cache-Control":"no-store"}
    });
   } catch (error) {
    return Response.json({error:"Visitor counter unavailable"}, {status:500});
   }
  }
  const bin = Uint8Array.from(atob(DATA), c => c.charCodeAt(0));
  const stream = new Blob([bin]).stream().pipeThrough(new DecompressionStream("gzip"));
  let html = await new Response(stream).text();
  const widget = `
<style>
#ewu-visitor-counter{position:fixed;right:16px;bottom:16px;z-index:99999;display:flex;gap:12px;align-items:center;padding:10px 14px;border:1px solid rgba(100,116,139,.25);border-radius:14px;background:rgba(255,255,255,.94);color:#172554;box-shadow:0 8px 28px rgba(15,23,42,.12);font:600 12px/1.4 system-ui,sans-serif;backdrop-filter:blur(10px)}
#ewu-visitor-counter .metric{display:flex;gap:5px;align-items:center;white-space:nowrap}
#ewu-visitor-counter .value{font-weight:800;color:#2563eb}
@media(max-width:480px){#ewu-visitor-counter{right:10px;bottom:10px;padding:8px 10px;gap:8px;font-size:11px}}
</style>
<div id="ewu-visitor-counter" aria-label="Website visitor statistics">
 <span class="metric">👁 <span>Visits</span> <span class="value" id="ewu-total-visits">—</span></span>
 <span aria-hidden="true">·</span>
 <span class="metric">👥 <span>Visitors</span> <span class="value" id="ewu-unique-visitors">—</span></span>
</div>
<script>
(async function(){
 try {
  let id = localStorage.getItem("ewu_routine_visitor_id");
  if (!id) {
   id = (crypto.randomUUID ? crypto.randomUUID() : "v-"+Date.now()+"-"+Math.random().toString(36).slice(2));
   localStorage.setItem("ewu_routine_visitor_id", id);
  }
  const response = await fetch("/api/visit", {
   method:"POST", headers:{"Content-Type":"application/json"},
   body:JSON.stringify({visitorId:id})
  });
  if (!response.ok) throw new Error("Counter request failed");
  const data = await response.json();
  document.getElementById("ewu-total-visits").textContent = Number(data.totalVisits).toLocaleString();
  document.getElementById("ewu-unique-visitors").textContent = Number(data.uniqueVisitors).toLocaleString();
 } catch (e) {
  document.getElementById("ewu-total-visits").textContent = "—";
  document.getElementById("ewu-unique-visitors").textContent = "—";
 }
})();
</script>`;
  if (html.includes("</body>")) html = html.replace("</body>", widget + "</body>");
  else html += widget;
  return new Response(html, {headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300"}});
 }
};