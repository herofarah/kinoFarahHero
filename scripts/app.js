const podaci = {
  projekcije: [
    {
      film: "Kill Bill",
      vrijeme: "20:30",
      sala: "Sala 1",
      redovi: ["A", "B", "C", "D", "E", "F", "G", "H"],
      kolone: 10,
      poster:
        "https://resizing.flixster.com/RDZe6rzQh-0nZ3VH718YmvPgvHc=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzdmNjRjOGZkLWMxMzYtNGVlYi1iMzUyLTA0YjdlN2E2N2M2ZS5qcGc=",
      sjedista: [
        { red: "A", broj: 7, status: "zauzeto" },
        { red: "B", broj: 9, status: "zauzeto" },
        { red: "B", broj: 8, status: "zauzeto" },
        { red: "C", broj: 6, status: "zauzeto" },
        { red: "D", broj: 10, status: "zauzeto" },
        { red: "D", broj: 4, status: "zauzeto" },
        { red: "E", broj: 8, status: "zauzeto" },
        { red: "E", broj: 7, status: "zauzeto" },
        { red: "F", broj: 5, status: "zauzeto" },
        { red: "G", broj: 3, status: "zauzeto" },
      ],
    },
    {
      film: "Hamnet",
      vrijeme: "18:00",
      sala: "Sala 2",
      redovi: ["A", "B", "C", "D", "E", "F"],
      kolone: 9,
      poster:
        "https://upload.wikimedia.org/wikipedia/en/thumb/1/1f/Hamnet_film_poster.jpeg/250px-Hamnet_film_poster.jpeg",
      sjedista: [
        { red: "A", broj: 3, status: "zauzeto" },
        { red: "A", broj: 4, status: "zauzeto" },
        { red: "B", broj: 6, status: "zauzeto" },
        { red: "C", broj: 2, status: "zauzeto" },
        { red: "D", broj: 7, status: "zauzeto" },
        { red: "D", broj: 8, status: "zauzeto" },
        { red: "E", broj: 1, status: "zauzeto" },
        { red: "F", broj: 5, status: "zauzeto" },
      ],
    },
    {
      film: "Svadba",
      vrijeme: "16:15",
      sala: "Sala 3",
      redovi: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
      kolone: 9,
      poster:
        "https://cinestarcinemas.ba/remote/185.155.226.145/movies/Svadba/svadba_556x800_hr.jpg",
      sjedista: [
        { red: "A", broj: 5, status: "zauzeto" },
        { red: "B", broj: 2, status: "zauzeto" },
        { red: "B", broj: 3, status: "zauzeto" },
        { red: "C", broj: 8, status: "zauzeto" },
        { red: "D", broj: 4, status: "zauzeto" },
        { red: "E", broj: 6, status: "zauzeto" },
        { red: "E", broj: 7, status: "zauzeto" },
        { red: "F", broj: 9, status: "zauzeto" },
        { red: "G", broj: 1, status: "zauzeto" },
      ],
    },
    {
      film: "Djavo nosi Pradu 2",
      vrijeme: "21:00",
      sala: "Sala 1",
      redovi: ["A", "B", "C", "D", "E", "F", "G", "H"],
      kolone: 10,
      poster:
        "https://m.media-amazon.com/images/M/MV5BZmM3ZDU3ODItZmY5Yi00OTQ2LWE5OTctZTA5NDBhMWJkOGY3XkEyXkFqcGc@._V1_.jpg",
      sjedista: [
        { red: "A", broj: 1, status: "zauzeto" },
        { red: "A", broj: 2, status: "zauzeto" },
        { red: "B", broj: 5, status: "zauzeto" },
        { red: "C", broj: 3, status: "zauzeto" },
        { red: "C", broj: 4, status: "zauzeto" },
        { red: "D", broj: 9, status: "zauzeto" },
        { red: "E", broj: 10, status: "zauzeto" },
        { red: "F", broj: 6, status: "zauzeto" },
        { red: "G", broj: 8, status: "zauzeto" },
        { red: "H", broj: 2, status: "zauzeto" },
      ],
    },
    {
      film: "David",
      vrijeme: "14:00",
      sala: "Sala 2",
      redovi: ["A", "B", "C", "D", "E"],
      kolone: 9,
      poster:
        "https://m.media-amazon.com/images/M/MV5BODczZDkzMDgtYzRjMi00YWNkLWJhNzMtNGNiMzQxNzE1ZDc3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      sjedista: [
        { red: "A", broj: 6, status: "zauzeto" },
        { red: "B", broj: 4, status: "zauzeto" },
        { red: "C", broj: 7, status: "zauzeto" },
        { red: "C", broj: 8, status: "zauzeto" },
        { red: "D", broj: 2, status: "zauzeto" },
        { red: "E", broj: 5, status: "zauzeto" },
      ],
    },
  ],
};

function validirajPodatke(podaci) {
  const validniStatusi = ["slobodno", "zauzeto", "rezervisano"];
  if (!podaci.projekcije || podaci.projekcije.length === 0) return false;
  for (const proj of podaci.projekcije) {
    for (const sj of proj.sjedista) {
      if (!validniStatusi.includes(sj.status)) return false;
    }
  }
  return true;
}

document.addEventListener("DOMContentLoaded", () => {
  if (validirajPodatke(podaci)) {
    if (typeof kinoSala !== 'undefined') {
      kinoSala.init(podaci);
    } else {
      console.error("Greška: kinoSala.js nije pronađen!");
    }
  } else {
    const salaDiv = document.getElementById("sala");
    if (salaDiv) {
      salaDiv.innerHTML = '<p class="greska">Podaci nisu validni!</p>';
    }
  }
});