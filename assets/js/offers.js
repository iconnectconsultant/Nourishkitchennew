/* Offers page renderer from assets/data/offers.json */
(async function(){
  const wrap = document.querySelector("[data-offers]");
  if(!wrap) return;

  const res = await fetch("./assets/data/offers.json");
  const data = await res.json();

  wrap.innerHTML = data.offers.map(o=>`
    <article class="offer reveal">
      <span class="tag">${o.tag}</span>
      <h3>${o.title}</h3>
      <p>${o.desc}</p>
    </article>
  `).join("");

  setTimeout(()=> document.querySelectorAll(".reveal").forEach(x=>x.classList.add("in")), 50);
})();
