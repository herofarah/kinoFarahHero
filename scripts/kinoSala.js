const kinoSala = (() => {
  let projekcije = [];
  let trenutniIndex = 0;
  let rezervacije = {};

  function init(podaci) {
    projekcije = podaci.projekcije;

    const spaseno = localStorage.getItem('kino_rezervacije');
    if (spaseno) {
      rezervacije = JSON.parse(spaseno);
    } else {
      projekcije.forEach((_, i) => {
        rezervacije[i] = [];
      });
    }

    prikazi(trenutniIndex);
    podesiConfirmDugme();
  }

  function prikazi(index) {
    const kontejner = document.getElementById("sala");
    if (!kontejner) return;
    kontejner.innerHTML = "";

    const proj = projekcije[index];
    const svaRezervisana = (rezervacije[index] || []).map((r) => `${r.red}-${r.broj}`);

    const statusMap = {};
    proj.sjedista.forEach((sj) => {
      statusMap[`${sj.red}-${sj.broj}`] = sj.status;
    });
    svaRezervisana.forEach((key) => {
      statusMap[key] = "rezervisano";
    });

    const platnoWrap = document.createElement("div");
    platnoWrap.className = "screen-wrap";
    platnoWrap.innerHTML = `
      <div class="screen-label">Platno</div>
      <div class="screen"></div>
    `;
    kontejner.appendChild(platnoWrap);

    const grid = document.createElement("div");
    grid.className = "seat-grid";

    proj.redovi.forEach((red) => {
      const row = document.createElement("div");
      row.className = "seat-row";

      const rowLabel = document.createElement("div");
      rowLabel.className = "row-label";
      rowLabel.textContent = red;
      row.appendChild(rowLabel);

      const seatsGroup = document.createElement("div");
      seatsGroup.className = "seats";

      for (let k = 1; k <= proj.kolone; k++) {
        const key = `${red}-${k}`;
        const status = statusMap[key] || "slobodno";

        const sjediste = document.createElement("div");

        let cssStatus = "free";
        if (status === "zauzeto") cssStatus = "taken";
        if (status === "rezervisano") cssStatus = "selected";

        sjediste.className = `seat ${cssStatus}`;
        sjediste.textContent = k;

        if (status === "slobodno" || status === "rezervisano") {
          sjediste.style.cursor = "pointer";
          sjediste.addEventListener("click", () => {
            klikNaSjediste(index, red, k);
          });
        }

        seatsGroup.appendChild(sjediste);
      }
      row.appendChild(seatsGroup);
      grid.appendChild(row);
    });

    kontejner.appendChild(grid);

    const legenda = document.createElement("div");
    legenda.className = "legend";
    legenda.innerHTML = `
      <div class="legend-item"><div class="legend-swatch free"></div>Slobodno</div>
      <div class="legend-item"><div class="legend-swatch taken"></div>Zauzeto</div>
      <div class="legend-item"><div class="legend-swatch selected"></div>Odabrano</div>
    `;
    kontejner.appendChild(legenda);

    const nav = document.createElement("div");
    nav.style.display = "flex";
    nav.style.justifyContent = "space-between";
    nav.style.marginTop = "30px";

    const btnPrev = document.createElement("button");
    btnPrev.className = "btn-back";
    btnPrev.style.width = "45%";
    btnPrev.innerHTML = "&#8592; Prethodna";
    btnPrev.disabled = index === 0;
    btnPrev.style.opacity = index === 0 ? "0.4" : "1";
    btnPrev.addEventListener("click", () => {
      if (trenutniIndex > 0) {
        trenutniIndex--;
        prikazi(trenutniIndex);
      }
    });

    const btnNext = document.createElement("button");
    btnNext.className = "btn-back";
    btnNext.style.width = "45%";
    btnNext.innerHTML = "Sljedeća &#8594;";
    btnNext.disabled = index === projekcije.length - 1;
    btnNext.style.opacity = index === projekcije.length - 1 ? "0.4" : "1";
    btnNext.addEventListener("click", () => {
      if (trenutniIndex < projekcije.length - 1) {
        trenutniIndex++;
        prikazi(trenutniIndex);
      }
    });

    nav.appendChild(btnPrev);
    nav.appendChild(btnNext);
    kontejner.appendChild(nav);

    azurirajSummary();
  }

  function klikNaSjediste(projIndex, red, broj) {
    if (!rezervacije[projIndex]) rezervacije[projIndex] = [];

    const postojeciIndex = rezervacije[projIndex].findIndex(
      (r) => r.red === red && r.broj === broj
    );

    if (postojeciIndex === -1) {
      rezervacije[projIndex].push({ red, broj });
    } else {
      rezervacije[projIndex].splice(postojeciIndex, 1);
    }

    localStorage.setItem('kino_rezervacije', JSON.stringify(rezervacije));
    prikazi(projIndex);
  }

  function azurirajSummary() {
    const lista = document.getElementById("summary-lista");
    const cijena = document.getElementById("summary-cijena");
    const brSjedista = document.getElementById("summary-br");
    const filmChipTitle = document.getElementById("chip-film");
    const filmChipVrijeme = document.getElementById("chip-vrijeme");
    const filmChipPoster = document.getElementById("chip-poster");

    if (!lista) return;

    const proj = projekcije[trenutniIndex];
    const rezervisana = rezervacije[trenutniIndex] || [];

    if (filmChipTitle) filmChipTitle.textContent = proj.film;
    if (filmChipVrijeme) filmChipVrijeme.textContent = proj.sala + " · " + proj.vrijeme;
    if (filmChipPoster) filmChipPoster.src = proj.poster;

    lista.innerHTML = "";
    if (rezervisana.length === 0) {
      lista.innerHTML = '<li class="summary-prazno">Nijedno sjedište nije odabrano</li>';
    } else {
      const sorted = [...rezervisana].sort((a, b) => a.red.localeCompare(b.red) || a.broj - b.broj);
      sorted.forEach((sj) => {
        const li = document.createElement("li");
        li.textContent = `Red ${sj.red}, Sjedište ${sj.broj}`;
        lista.appendChild(li);
      });
    }

    const br = rezervisana.length;
    if (brSjedista) brSjedista.textContent = `${br} × 10 KM`;
    if (cijena) cijena.textContent = `${br * 10} KM`;
  }

  function podesiConfirmDugme() {
    const btn = document.querySelector('.btn-confirm');
    if (btn) {
      btn.addEventListener('click', () => {
        const br = (rezervacije[trenutniIndex] || []).length;
        if (br > 0) {
          alert(`Uspješno ste rezervisali ${br} sjedišta!`);
        } else {
          alert("Izaberite barem jedno sjedište.");
        }
      });
    }
  }

  return { init };
})();