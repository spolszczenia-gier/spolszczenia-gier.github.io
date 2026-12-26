(() => {
  "use strict";

  let adres = ((window.KONFIGURACJA || {}).wsparcie || "").trim();
  if (adres) {
    if (!adres.startsWith("https://")) adres = "https://" + adres.replace(/^http:\/\//, "");
    const link = document.getElementById("kawa-link");
    link.href = adres;
    link.hidden = false;
    document.getElementById("kawa-wkrotce").hidden = true;
  }

  // null = brak danych (błąd sieci, limit, brak wydania); wtedy zostają linki z HTML
  async function wydanie(sciezka) {
    const klucz = "wydanie:" + sciezka;
    try {
      const zapis = sessionStorage.getItem(klucz);
      if (zapis) return JSON.parse(zapis);
    } catch { /* pamięć niedostępna */ }
    try {
      const odp = await fetch(`https://api.github.com/repos/${sciezka}`,
        { headers: { Accept: "application/vnd.github+json" } });
      if (!odp.ok) return null;
      const json = await odp.json();
      const d = Array.isArray(json) ? json[0] : json;
      if (!d) return null;
      const dane = {
        wersja: d.tag_name, data: d.published_at, strona: d.html_url,
        pliki: (d.assets || []).map(a => ({ nazwa: a.name, adres: a.browser_download_url }))
      };
      try { sessionStorage.setItem(klucz, JSON.stringify(dane)); } catch { /* jw. */ }
      return dane;
    } catch {
      return null;
    }
  }

  function uzupelnij(gra, dane) {
    const fragment = gra.dataset.plik;
    const plik = dane.pliki.find(p => p.nazwa.endsWith(".zip") && p.nazwa.includes(fragment));
    const przycisk = gra.querySelector(".pobierz");
    if (!plik) {
      // wydanie bez pasującej paczki: odsyłamy do strony wydania, bez numeru wersji
      przycisk.href = dane.strona;
      return;
    }
    przycisk.href = plik.adres;
    przycisk.querySelector(".napis").textContent = "Pobierz spolszczenie";
    gra.querySelector(".nowosci").href = dane.strona;
    const data = new Date(dane.data).toLocaleDateString("pl-PL",
      { day: "numeric", month: "long", year: "numeric" });
    gra.querySelector(".wersja").textContent = `Wersja ${dane.wersja.replace(/^v/, "")} · ${data}`;
  }

  const zapytania = new Map();
  document.querySelectorAll(".gra[data-repo]").forEach(async gra => {
    // „latest” pomija wersje testowe, dlatego przy data-beta bierzemy pierwsze z listy wydań
    const sciezka = gra.dataset.repo + ("beta" in gra.dataset ? "/releases?per_page=1" : "/releases/latest");
    if (!zapytania.has(sciezka)) zapytania.set(sciezka, wydanie(sciezka));
    const dane = await zapytania.get(sciezka);
    if (dane) uzupelnij(gra, dane);
  });

  // Wyszukiwarka i tematy
  const gry = [...document.querySelectorAll(".gra")];
  const tematy = [...document.querySelectorAll(".temat")];
  const kategorie = [...document.querySelectorAll(".kategoria")];
  const formularz = document.getElementById("narzedzia");
  const pole = document.getElementById("szukaj");
  const pasek = formularz.querySelector(".tematy");
  const wynik = formularz.querySelector(".wynik");
  const wyczysc = formularz.querySelector(".wyczysc");
  let wybrany = "";

  // bez wielkości liter i polskich znaków: „wilkolak” znajduje „Wilkołak”
  const uprosc = s => s.toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const opisy = new Map(gry.map(g => [g, uprosc([
    ...g.querySelectorAll("h4, .tagi li, .tresc > p:not(.wersja, .linki)"),
    g.closest(".temat").querySelector("h3"),
    g.closest(".kategoria").querySelector("h2")
  ].map(e => e.textContent).join(" "))]));

  function pokaz() {
    const slowa = uprosc(pole.value).split(/\s+/).filter(Boolean);
    gry.forEach(g => {
      g.hidden = (wybrany !== "" && g.closest(".temat").id !== wybrany)
        || !slowa.every(s => opisy.get(g).includes(s));
    });
    [...tematy, ...kategorie].forEach(b => { b.hidden = !b.querySelector(".gra:not([hidden])"); });
    pasek.querySelectorAll("button").forEach(b =>
      b.setAttribute("aria-pressed", String(b.value === wybrany)));
    const ile = gry.filter(g => !g.hidden).length;
    const zawezone = slowa.length > 0 || wybrany !== "";
    wynik.textContent = !zawezone ? "" : ile ? `Widoczne gry: ${ile} z ${gry.length}` : "Nie znaleziono takiej gry.";
    wyczysc.hidden = ile > 0;
  }

  function wszystkie() {
    wybrany = "";
    pole.value = "";
    pokaz();
  }

  [["", "Wszystkie"], ...tematy.map(t => [t.id, t.querySelector("h3").textContent])].forEach(([id, nazwa]) => {
    const b = Object.assign(document.createElement("button"), { type: "button", value: id, textContent: nazwa });
    b.addEventListener("click", () => { wybrany = id; pokaz(); });
    pasek.append(b);
  });
  pole.addEventListener("input", pokaz);
  formularz.addEventListener("submit", e => e.preventDefault());
  wyczysc.addEventListener("click", () => { wszystkie(); pole.focus(); });
  // link do ukrytej gry ma ją pokazać
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    const cel = a && document.getElementById(a.hash.slice(1));
    if (cel && cel.closest("[hidden]")) wszystkie();
  });
  pokaz();
  formularz.hidden = false;
})();
