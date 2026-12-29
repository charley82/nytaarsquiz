# Nytårsquizzen

Quiz til TV og telefoner. Ren statisk side, klar til GitHub Pages.

| Side | Til hvem |
| --- | --- |
| `index.html` | TV'et: QR-kode, lobby, spørgsmål, stilling og vindere |
| `spil.html` | Gæsternes telefoner. QR-koden peger hertil |
| `styr.html#din-nøgle` | Kun værten |

## Udgivelse

Settings → Pages → Deploy from a branch → `main` og `/ (root)`.

## Ret spørgsmål

Alt ligger i `questions.js`. Det rigtige svar skrives altid først. Svarene blandes automatisk.
Tid og point står i `config.js`.

## Sådan hænger det sammen

Værtens side er motoren og skal være åben under quizzen. Siderne taler sammen gennem to
gratis, åbne MQTT-servere på én gang. Alt fra værten er underskrevet med en nøgle, som kun
værten har, så ingen andre kan styre spillet. Navne og svar er ikke hemmelige, så brug fornavne.

Værtsnøglen må aldrig lægges i dette repo.
