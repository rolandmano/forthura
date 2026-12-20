# Forthura közösségi funkciók

## Élesítés Supabase-szel

1. A Forthura Supabase-projektjében alkalmazd a [közösségi migrációt](../supabase/migrations/20261219180000_forthura_community.sql).
2. Töltsd ki az `index.html`-ben a `forthura-supabase-url` és `forthura-supabase-key` mezőket a projekt URL-jével és az `sb_publishable_` kezdetű nyilvános kulccsal.
3. Ellenőrizd a nyilvános kulccsal az online számlálót, a hozzászólásokat és az olvasásszámot, majd tedd közzé az oldalt GitHub Pages-en.

A böngésző csak a nyilvános adatbázis-függvényeket hívja. A hozzászólások a nevükkel és az időpontjukkal jelennek meg. A látogatói azonosítók a táblákban maradnak. Új képregény közzétételekor az URL-ben használt azonosítót is add hozzá egy migrációban a `forthura_private.issues` táblához.

Az előtérben megnyitott oldal 30 másodpercenként küld jelzést. Egy böngésző több lapja egy látogatónak számít. Az utolsó jelzés után 90 másodpercig látszik online. Az elolvasást az utolsó oldal sikeres betöltésekor rögzíti az oldal. Ugyanabban a böngészőprofilban egy képregényrész egyszer számít.

## Helyi próba

Helyi indítás Node.js 24-gyel a `forthura` mappából.

```powershell
node community/server.mjs
```

A weboldal a [http://127.0.0.1:8787/](http://127.0.0.1:8787/) címen nyílik meg. A helyi HTTP-s kiszolgáló a `forthura-api` mezőben megadott `/api` végpontot használja, és a hozzászólásokat meg az olvasásokat a `community/data/comments.sqlite` fájlba menti. Az éles HTTPS-oldal a Supabase-projekthez kapcsolódik.
