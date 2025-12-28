/* Menu page renderer from assets/data/menu.json */
(async function(){
  const catList = document.querySelector("[data-categories]");
  const content = document.querySelector("[data-menu-content]");
  if(!catList || !content) return;

  const res = await fetch("./assets/data/menu.json");
  const data = await res.json();

  function renderSidebar(){
    catList.innerHTML = "";
    data.categories.forEach((c, idx)=>{
      const b = document.createElement("button");
      b.className = "sidebtn" + (idx===0 ? " active" : "");
      b.textContent = c.name;
      b.addEventListener("click", ()=>{
        document.querySelectorAll(".sidebtn").forEach(x=>x.classList.remove("active"));
        b.classList.add("active");
        document.querySelector(`[data-cat='${idx}']`)?.scrollIntoView({behavior:"smooth", block:"start"});
      });
      catList.appendChild(b);
    });
  }

  function renderContent(){
    content.innerHTML = "";
    data.categories.forEach((c, idx)=>{
      const sec = document.createElement("section");
      sec.className = "cat reveal";
      sec.setAttribute("data-cat", String(idx));
      sec.innerHTML = `
        <h3>${c.name}</h3>
        <p class="desc">${c.desc}</p>
        <div class="items">
          ${c.items.map(it => `
            <div class="item">
              <div class="top">
                <b>${it.name}</b>
                <span class="price">${it.price}</span>
              </div>
              <p>${it.desc}</p>
            </div>
          `).join("")}
        </div>
      `;
      content.appendChild(sec);
    });

    const notes = document.createElement("div");
    notes.className = "note reveal";
    notes.innerHTML = `<b>Notes</b><div style="height:8px"></div>${data.notes.map(n=>`• ${n}`).join("<br>")}`;
    content.appendChild(notes);
  }

  renderSidebar();
  renderContent();

  // Trigger reveal observer (created in main.js)
  setTimeout(()=> document.querySelectorAll(".reveal").forEach(x=>x.classList.add("in")), 50);
})();
