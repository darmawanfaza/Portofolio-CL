const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let lens = "da", cat = "Semua";

/* Ilustrasi garis kontur, mengikuti palet */
(function(){
  const base = "M-120 600 C 180 560, 360 400, 540 350 S 840 260, 1120 40";
  let h = "";
  for (let i = 0; i < 13; i++) h += `<path d="${base}" transform="translate(${i*8},${-i*34+120})" fill="none" stroke="${i%2?'#2B7574':'#12484C'}" stroke-width="${2+i*.5}" opacity="${.9-i*.045}"/>`;
  h += `<path d="${base}" transform="translate(60,-260)" fill="none" stroke="#E2E2E0" stroke-width="30" opacity=".9"/>`;
  h += `<path d="${base}" transform="translate(60,-215)" fill="none" stroke="#861211" stroke-width="20"/>`;
  h += `<path d="${base}" transform="translate(60,-185)" fill="none" stroke="#861211" stroke-width="5" opacity=".7"/>`;
  $("#art").innerHTML = h;
})();

function renderHero(){
  const L = D.lenses[lens];
  $("#name").textContent = D.name;
  $("#role").textContent = L.role;
  $("#photo").innerHTML = D.photo ? `<img src="${esc(D.photo)}" alt="Foto ${esc(D.name)}" onerror="this.replaceWith(D.initials)">` : esc(D.initials);
  $("#sum").textContent = L.sum;
}

function renderProjects(){
  const cats = ["Semua", ...new Set(D.projects.map(p => p.c))];
  $("#chips").innerHTML = cats.map(c => `<button aria-pressed="${c===cat}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
  document.querySelectorAll("#chips button").forEach(b => b.onclick = () => { cat = b.dataset.c; renderProjects(); });
  const list = D.projects.filter(p => cat === "Semua" || p.c === cat)
    .sort((a,b) => (a.lens[0]===lens?0:a.lens.includes(lens)?1:2) - (b.lens[0]===lens?0:b.lens.includes(lens)?1:2));
  $("#cards").innerHTML = list.map((p,i) => `
    <article class="card ${i===0?'feat':''}">
      ${p.img&&p.slug?`<img class="thumb" src="img/proyek/${esc(p.slug)}/${esc(p.img)}" alt="${esc(p.t)}" loading="lazy">`:""}
      <span class="cat">${esc(p.c)}</span>
      <h3>${esc(p.t)}</h3><p>${esc(p.d)}</p>
      <div class="tg">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
      <details class="det">
        <summary><span class="s-open">Lihat detail</span><span class="s-close">Tutup detail</span></summary>
        <dl>
          <dt>Masalah</dt><dd>${esc(p.masalah)}</dd><dt>Peran</dt><dd>${esc(p.peran)}</dd>
          <dt>Pendekatan</dt><dd>${esc(p.pendekatan)}</dd><dt>Hasil</dt><dd>${esc(p.hasil)}</dd>
        </dl>
      </details>
      ${p.slug?`<a class="case-link" href="proyek/${esc(p.slug)}.html">Baca studi kasus →</a>`:""}
    </article>`).join("");
}

function renderSkills(active){
  const keys = Object.keys(D.skills); active = active || keys[0];
  $("#tabs").innerHTML = keys.map(k => `<button role="tab" aria-selected="${k===active}" data-k="${esc(k)}">${esc(k)}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b => b.onclick = () => renderSkills(b.dataset.k));
  const lv = ["","Dasar","Cukup","Menengah","Mahir","Ahli"];
  $("#skills").innerHTML = D.skills[active].map(([n,s,l]) => `
    <div class="sk"><div>${esc(n)}<small>${esc(s)}</small></div>
    ${l?`<em class="lv">${lv[l]}</em>`:""}</div>`).join("");
}

function renderStatic(){
  $("#brand").textContent = D.initials;
  const job = j => `<article class="job"><p class="per">${esc(j.per)}</p><div><h3>${esc(j.role)}</h3><p class="meta">${esc(j.org)}</p><ul>${j.pts.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div></article>`;
  $("#exp").innerHTML = D.exp.map(job).join("") + (D.other && D.other.length ? `<details class="det other"><summary><span class="s-open">Lihat pengalaman lain</span><span class="s-close">Tutup pengalaman lain</span></summary>${D.other.map(job).join("")}</details>` : "");
  $("#edu").innerHTML = D.edu.map(e => `<div class="row"><b>${esc(e.t)}</b>${esc(e.s)}<span class="meta"> | ${esc(e.p)}${e.n?' | '+esc(e.n):''}</span></div>`).join("");
  $("#cert").innerHTML = D.cert.map(c => `<div class="row"><b>${esc(c.t)}</b>${esc(c.s)}<span class="meta"> | ${esc(c.p)}</span>${c.n?`<br><span class="meta">${esc(c.n)}</span>`:""} ${c.u?`<a href="${esc(c.u)}" target="_blank" rel="noopener">Lihat kredensial</a>`:""}</div>`).join("");
  $("#links").innerHTML = D.contact.map(([l,v,u]) => `<a href="${esc(u)}" target="_blank" rel="noopener"><small>${esc(l)}</small>${esc(v)}</a>`).join("");
  $("#foot").textContent = "© " + new Date().getFullYear() + " " + D.name;
  document.title = "Portofolio | " + D.name;
  const items = [["pengalaman","Pengalaman"],["proyek","Proyek"],["keahlian","Keahlian"],["pendidikan","Pendidikan"],["kontak","Kontak"]];
  $("#nav").innerHTML = items.map(([id,l]) => `<a href="#${id}">${l}</a>`).join("");
  const links = [...document.querySelectorAll("#nav a")];
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-40% 0px -55% 0px" });
  items.forEach(([id]) => io.observe(document.getElementById(id)));
}

renderStatic(); renderHero(); renderProjects(); renderSkills();

/* Saat dicetak atau disimpan sebagai PDF, buka semua detail proyek */
addEventListener("beforeprint", () => document.querySelectorAll("details").forEach(d => d.open = true));
