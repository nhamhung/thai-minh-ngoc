const data = portfolio;
const select = (selector) => document.querySelector(selector);
const wrap = (tag, text, className = "") =>
  `<${tag} class="${className}">${text}</${tag}>`;
const label = (text) => wrap("p", text, "label");
const heading = (title) => wrap("h2", title);
const paragraphs = (lines) => lines.map((line) => wrap("p", line)).join("");
const links = (items) =>
  items
    .map(([name, url]) => `<a class="link" href="${url}">${name} ↗</a>`)
    .join("");
const stats = (items) =>
  wrap(
    "dl",
    items
      .map(([n, text]) => `<div><dt>${text}</dt><dd>${n}</dd></div>`)
      .join(""),
    "stats",
  );
const rows = (items) =>
  items
    .map(
      ([title, role, text, photo, alt]) =>
        `<article>${photo ? `<img src="${photo}" alt="${alt}">` : ""}<h3>${title}</h3><p class="role">${role}</p><p>${text}</p></article>`,
    )
    .join("");

select(".brand").innerHTML =
  '<span class="mark" aria-hidden="true">✳</span>' + data.brand;
select("nav").innerHTML =
  data.sections.map((s) => `<a href="#${s.id}">${s.nav}</a>`).join("") +
  '<a class="pill" href="#cv">CV ↓</a>';
select(".intro").innerHTML = `
  <p class="place"><i></i>${data.location}</p>
  <h1>${data.name.join("<br>")}<span>.</span></h1>
  <p class="lead">${data.intro}</p>
  <div class="actions"><a href="#${data.sections[0].id}" class="pill">Explore my work ↓</a>
  ${data.cv ? `<a href="${data.cv}" class="link" download>Download CV ↓</a>` : ""}</div>`;
select("canvas").setAttribute("aria-label", data.illustration);
drawScene(select("canvas"));
select(".ribbon div").innerHTML = data.interests
  .map((i) => wrap("span", i))
  .join("");

const render = {
  introduction: (s) => wrap("div", paragraphs(s.paragraphs), "columns"),
  projects: (s) =>
    s.items
      .map(
        (p) => `<article class="project">
    <div class="project-copy"><h3>${p.title}</h3><p class="role">${p.role} · ${p.date}</p>
    <h4>${p.question}</h4>${paragraphs(p.paragraphs)}${links(p.links)}</div>
    <button class="poster" data-caption="${p.title}"><img src="${p.image}" alt="${p.alt}" width="720" height="480"><span>${p.caption} ↗</span></button>
    </article>`,
      )
      .join(""),
  research: (s) => `<p class="role">${s.subtitle}</p>
    <div class="papers">${s.papers.map(p => `<article>
      <p class="label">${p.role}</p>
      <h3>${p.title}</h3>
      <p>${p.summary}</p>
      <p class="citation">${p.authors}<br><cite>${p.citation}</cite></p>
    </article>`).join("")}</div>`,
  journey: (
    s,
  ) => `<div class="split"><div>${rows(s.items)}</div><aside>${stats(s.stats)}
    ${s.lists.map(([title, text]) => wrap("h4", title) + wrap("p", text)).join("")}</aside></div>`,
  awards: (s) =>
    s.items
      .map(
        ([award, event, date, detail]) =>
          `<details><summary><strong>${award}</strong><span>${event}</span><time>${date}</time></summary><p>${detail}</p></details>`,
      )
      .join(""),
  community: (s) => wrap("div", rows(s.items), "columns"),
};
select("#sections").innerHTML = data.sections
  .map(
    (s) =>
      `<section id="${s.id}" class="${s.kind}"><div class="wrap">${label(s.nav)}${heading(s.title)}${render[s.kind](s)}</div></section>`,
  )
  .join("");
select("footer div").innerHTML = `
  <div class="profile"><img src="assets/portrait.webp" alt="Thái Minh Ngọc">
  <div>${label("Curriculum vitae")}<h2>Thái Minh Ngọc<span>.</span></h2>
  <a class="link" href="${data.cv}" download>Download CV (PDF) ↓</a></div></div>
  <div class="foot"><span>${data.brand} · ${data.location}</span><a href="#about">Back to top ↑</a></div>`;

const anchors = { journal: "research", home: "about", work: "projects", journey: "experience" };
function followAnchor() {
  const id = location.hash.slice(1);
  document.getElementById(anchors[id] || id)?.scrollIntoView({behavior: "instant"});
}
window.addEventListener("hashchange", followAnchor);
if (location.hash) followAnchor();

const menu = select("#menu");
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "Close ×" : "Menu";
  select("nav").classList.toggle("open", open);
}
menu.onclick = () => toggleMenu(menu.getAttribute("aria-expanded") !== "true");
select("nav").onclick = () => toggleMenu(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && select("nav").classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
const dialog = select("dialog");
document.querySelectorAll(".poster").forEach((button) => {
  button.onclick = () => {
    const image = button.querySelector("img");
    select("dialog img").src = image.src;
    select("dialog img").alt = image.alt;
    select("#caption").textContent = button.dataset.caption;
    dialog.showModal();
  };
});
select("#close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
