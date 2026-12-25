# Lichtkörper

Begehbare Spiegelkörper im Browser, in denen sich Licht bis ins Unendliche fortsetzt.

**App öffnen:** https://klimram-lab.github.io/lichtkoerper/

Am Handy lässt sie sich über das Browsermenü zum Startbildschirm hinzufügen und läuft dann auch offline (Klang erst, nachdem er einmal geladen wurde).

Nimm die Ideen, verändere sie, bau etwas Eigenes daraus. Viel Spaß damit!

## Aufbau

- `src/`: Quelltext (`geo.js` Geometrie, `world.js` Welten, `shader.js` Spiegelung und Masterfilter, `app.js`, `flight.js`, `ui.js`, `ui.html`)
- `python3 build.py` baut daraus die fertige App im Hauptordner (`index.html`, `sw.js` und weitere). Es braucht nur Python 3.
- `node test_geo.js` und `node test_trails.js` prüfen Geometrie und Lichtwege.

## Lizenz

Programmcode: MIT-Lizenz, © 2026 Günter Hageneder (siehe LICENSE).

Nicht unter MIT:
- `src/data.json`: Ausgangsdaten von George W. Hart, Virtual Polyhedra (https://georgehart.com/virtual-polyhedra/vp.html), nachgerechnet, nur nichtkommerzielle Nutzung.
- `snd/waves.mp3`: „oceanwavescrushing.wav“ von Luftrum, CC BY 4.0, bearbeitet (https://freesound.org/people/Luftrum/sounds/48412/)
- `snd/rain.mp3`: „rain ambience“ von alex36917, CC BY 4.0, bearbeitet (https://freesound.org/people/alex36917/sounds/524605/)
- `snd/birds.mp3`: kvgarlic, CC0 (https://freesound.org/people/kvgarlic/sounds/156826/)
- `snd/stream.mp3`: gluckose, CC0 (https://freesound.org/people/gluckose/sounds/333987/)
