# KIA – AHA, OJ, AJ | Bengtsfors kommun

En statisk, mobilanpassad webbplats som fungerar som presentationsstöd, minnesstöd och pedagogiskt beslutsstöd för KIA-rapportering. Webbplatsen är inte ett rapporteringssystem och samlar inte in eller lagrar personuppgifter.

## Säkerhet – läs detta först

Projektets äldre källmaterial innehåller KIA-användarnamn och lösenord. Dessa källdokument får **aldrig** läggas i Git, GitHub Pages, `docs/` eller någon annan publik katalog. `.gitignore` blockerar källmaterialet i projektroten, men kontrollera alltid vad som faktiskt ska läggas till innan en publicering.

Publicera endast innehållet i `docs/` samt de projektfiler som uttryckligen är avsedda för repot, till exempel den här README-filen och `.gitignore`.

Inloggningsuppgifter till KIA ska alltid hänvisas till kommunens interna rutiner, närmaste chef eller systemansvarig.

## Köra lokalt

Webbplatsen behöver ingen byggprocess. Starta valfri lokal webbserver i projektmappen och öppna `docs/` som webbrot. Exempel med Python:

```text
python -m http.server 8000 --directory docs
```

Öppna sedan `http://localhost:8000/`.

## Publicera med GitHub Pages

1. Skapa ett publikt GitHub-repository.
2. Lägg till de säkra projektfilerna. Kontrollera särskilt att inget källdokument med inloggningsuppgifter är staged eller spårat.
3. Pusha till standardgrenen, vanligtvis `main`.
4. Öppna **Settings → Pages** i GitHub.
5. Välj **Deploy from a branch**, grenen `main` och mappen `/docs`.
6. Spara och invänta GitHub Pages-adressen.

Alla interna sökvägar är relativa och fungerar därför även när sidan ligger under en repository-sökväg, till exempel `https://username.github.io/kia/`.

## Ändra länkar

Externa länkar finns i `docs/js/config.js`:

- `municipalityUrl` – Bengtsfors kommuns officiella webbplats.
- `whistleblowerUrl` – kommunens officiella sida om visselblåsning.
- `kiaUrl` – ska vara tom tills en säker publik KIA-länk har bekräftats.

Om `kiaUrl` är tom visas texten ”Gå till KIA via kommunens interna länk” utan någon påhittad URL.

## Byta utbildningsmaterial

Säkra publiceringskopior ligger i `docs/assets/material/`.

- Byt PowerPoint-filen men behåll filnamnet `kia-aha-oj-aj-bengtsfors.pptx`, eller uppdatera länken i `docs/index.html`.
- Byt PDF-versionen av presentationen på motsvarande sätt.
- Byt Word-filen men behåll filnamnet `talmanus-kia-aha-oj-aj-bengtsfors.docx`, eller uppdatera länken.
- Uppdatera HTML-versionen i `docs/talmanus.html` om talmanuset ändras.

Säkerhetsgranska alltid nytt material före publicering. Sök efter användarnamn, lösenord, personnummer, namn, e-postadresser, kommentarer, anteckningar och dokumentmetadata som inte ska vara offentliga.

## Struktur

```text
docs/
  index.html
  talmanus.html
  css/style.css
  js/app.js
  js/config.js
  assets/logo/
  assets/material/
  manifest.webmanifest
  service-worker.js
  .nojekyll
```

## Faktaunderlag

`KIA Rapport.pdf` har använts som primärt underlag vid konflikter. Kommunens officiella webbplats är auktoritativ källa för visselblåsarfunktionen. För aktuella officiella rutiner gäller alltid Bengtsfors kommuns webbplats och interna styrdokument.
