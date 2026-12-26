# Strona ze spolszczeniami

Statyczna strona (HTML, CSS, JavaScript), bez budowania. Publikowana przez GitHub Pages: https://spolszczenia-gier.github.io/

- **Gra:** skopiować blok `<article class="gra">` w `index.html`; zmienić `id`, teksty, linki, `data-repo`
  i `data-plik` (stały fragment nazwy ZIP-a; pusty = dowolny ZIP).
- **Obrazek:** plik 16:9 (najlepiej WebP, ok. 1280×720) w `obrazki/` i jego ścieżka w `src`. Bez własnej grafiki: `obrazki/domyslny.svg`.
  Okładki i zrzuty z gier tylko za zgodą właściciela praw.
- **Tagi:** `<li>` w liście `tagi`. Ten sam tag pisać zawsze tak samo. Używane: Fikcja interaktywna, Powieść wizualna, Wampiry,
  Wilkołaki, Trylogia New York, Z dodatkami, Windows, Linux, Steam Deck, macOS, W przygotowaniu.
- **Temat i kategoria:** kategoria (np. Świat Mroku) zawiera tematy (np. Wampir: Maskarada), a temat gry. Skopiować blok
  `<div class="temat">` albo `<div class="kategoria">` i nadać własne `id`; kolor kategorii opcjonalnie w `styl.css`.
- Przyciski tematów i wyszukiwarka tworzą się same. Szukają w tytułach, opisach, tagach, tematach i kategoriach.
- **Kawa:** adres `https://…` w `konfiguracja.js`. Bez adresu sekcja pokazuje „Link do wpłat pojawi się wkrótce”.
- **Publikacja:** repozytorium publiczne → *Settings → Pages → Deploy from a branch* → gałąź `main`, katalog `/`.

## Do uzupełnienia

- adres profilu w portalu wpłat (`konfiguracja.js`);
- obrazek `og:image`;
- wydanie dla Night Road (bez niego strona nie pokazuje wersji).
