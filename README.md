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

Begge quizzer ligger i `questions.js`: `QUESTIONS` er den store, `KIDS` er børnequizzen. Værten vælger mellem dem i lobbyen. Det rigtige svar skrives altid først. Svarene blandes automatisk.
Tid og point står i `config.js`.

## Lyd

TV-siden spiller musik og fyrværkeri. Tryk OK på TV'et én gang for at slå lyden til. Filerne i `lyd/` er lavet til
denne quiz og er ikke taget fra andre.

## Sådan hænger det sammen

Værtens side er motoren og skal være åben under quizzen. Siderne taler sammen gennem to
gratis, åbne MQTT-servere på én gang. Alt fra værten er underskrevet med en nøgle, som kun
værten har, så ingen andre kan styre spillet. Navne og svar er ikke hemmelige, så brug fornavne.

Værtsnøglen må aldrig lægges i dette repo.
