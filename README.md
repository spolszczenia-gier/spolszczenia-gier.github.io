# Tomevar – spolszczenia gier

Strona: https://spolszczenia-gier.github.io/

Zwykły HTML, CSS i JavaScript, bez budowania. Każda zmiana na gałęzi `main` publikuje się sama po chwili.

## Jak zmieniać

- **Gra:** skopiuj blok `<article class="gra">` w `index.html`; zmień `id`, teksty, linki, `data-repo`
  i `data-plik` (stały fragment nazwy ZIP-a; pusty = dowolny ZIP). Wersję i link do pliku strona pobiera z najnowszego wydania.
  Gra wydana tylko jako *pre-release* potrzebuje `data-beta`; usuń je po pierwszym pełnym wydaniu.
- **Obrazek:** plik 16:9 (najlepiej WebP, ok. 1280×720) w `obrazki/` i jego ścieżka w `src`. Bez własnej grafiki: `obrazki/domyslny.svg`.
  Okładki i zrzuty z gier tylko za zgodą właściciela praw.
- **Tagi:** `<li>` w liście `tagi`. Ten sam tag pisz zawsze tak samo.
- **Temat i kategoria:** kategoria (np. Świat Mroku) zawiera tematy (np. Wampir: Maskarada), a temat gry. Skopiuj blok
  `<div class="temat">` albo `<div class="kategoria">` i nadaj własne `id`. Przyciski tematów i wyszukiwarka tworzą się same.
- **Postaw kawę:** adres profilu w `konfiguracja.js`.
