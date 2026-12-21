/* Mengisi galeri dan catatan data samaran di halaman studi kasus, berdasarkan js/data.js */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const slug = document.body.dataset.slug;
const p = D.projects.find(x => x.slug === slug);
$(".brand").textContent = D.initials;
$("#foot").textContent = "© " + new Date().getFullYear() + " " + D.name;
if (p) {
  $("#masked").innerHTML = p.masked ? '<p class="masked">Data pada halaman ini telah disamarkan.</p>' : "";
  const g = p.gallery || [];
  $("#galsec").hidden = !g.length;
  $("#gallery").innerHTML = g.map(([f, c]) => `<figure><img src="../img/proyek/${esc(slug)}/${esc(f)}" alt="${esc(c)}" loading="lazy"><figcaption>${esc(c)}</figcaption></figure>`).join("");
}
