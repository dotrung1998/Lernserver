# Lernserver

Dieses Repository bündelt die Lernseiten von drei Kursen auf einer Adresse:
<https://dotrung1998.github.io/Lernserver/>

Die Startseite `index.html` ist der Hub. Sie hat eine Karte pro Kurs. Jede Karte
führt zu einer Unterseite. Die Lernseiten selbst liegen unverändert in diesem
Repository. Die Dateien sind nicht bearbeitet, gekürzt oder umbenannt.

## Seiten

| Ordner | Kurs | Hochschule | Quelle |
|---|---|---|---|
| `iv/` | Informationsvisualisierung | JLU | Repository `dotrung1998/JLU_Informationsvisualisierung`, Branch `gh-pages`, Datei `index.html`, veröffentlicht als `iv/index.html` |
| `projektplanung/` | Projektplanung (Data Analytics) | JLU | Repository `dotrung1998/JLU_Projektplannung`, Branch `main`, Datei `lernserver.html`, veröffentlicht als `projektplanung/index.html` |
| `thm/` | Softwaretechnik | THM | Repository `dotrung1998/THM_Softwaretechnik`, Branch `main`, Datei `06_lernseite/index.html`, veröffentlicht als `thm/index.html` |

Die Dateien in `iv/` und `projektplanung/` sind eigenständig. Alle Bilder liegen
dort als `data:` URI im HTML. Diese Seiten brauchen keine weiteren Dateien.

## Materialordner der THM Seite

Die THM Lernseite verlinkt 182 Ziele eine Ebene über `06_lernseite/`. Damit diese
Links funktionieren, liegen die fünf Ordner im Wurzelverzeichnis dieses
Repositories, unverändert aus `dotrung1998/THM_Softwaretechnik`, Branch `main`:

| Ordner | Links von `thm/index.html` | Inhalt |
|---|---|---|
| `01_vorlesungen/` | 124 | Foliensätze als PDF, `notizen.html` |
| `02_uebungen/` | 46 | Übungsblätter |
| `00_site/` | 5 | Website Ausgabe der Vorlesungen |
| `03_repo_material/` | 3 | Repository Material |
| `04_quellen/` | 4 | Quellen |

Ein Link wie `../01_vorlesungen/` zeigt von `thm/index.html` auf
`/01_vorlesungen/` in diesem Repository. Darum müssen die Ordner im Wurzelverzeichnis
bleiben. Wer die THM Lernseite in einen anderen Ordner legt, muss diese Ordner
mit verschieben.

## Seite aktualisieren

1. Neue Fassung der Seite in der Quelle erzeugen.
2. Die Quelldatei in den passenden Ordner kopieren.
   Bei `iv/` und `projektplanung/` den neuen Inhalt als `index.html` speichern.
   Bei `thm/` den neuen Inhalt als `thm/index.html` speichern.
3. Bei der THM Seite zusätzlich die fünf Materialordner aus der Quelle neu kopieren.
4. `git add`, `git commit` und `git push` auf `main`.
5. GitHub Pages baut die Seite automatisch neu. Der Build dauert meist unter einer Minute.

Beispiel für die THM Seite:

```sh
cp 06_lernseite/index.html ../Lernserver/thm/index.html
cp -R 01_vorlesungen 02_uebungen 00_site 03_repo_material 04_quellen ../Lernserver/
cd ../Lernserver
git add -A && git commit -m "THM Lernseite aktualisieren" && git push
```

## Technik

Die Seite läuft über GitHub Pages aus dem Branch `main` und dem Wurzelverzeichnis.
Die Datei `.nojekyll` schaltet Jekyll ab. So werden alle Dateien unverändert
ausgeliefert, auch Ordner mit Unterstrich im Namen wie `00_site/`.

## Bekannte Grenzen

- `01_vorlesungen/`, `02_uebungen/`, `00_site/`, `03_repo_material/` und `04_quellen/`
  haben keine `index.html`. Eine Adresse wie `/01_vorlesungen/` liefert darum 404.
  Die Links der Lernseite zeigen direkt auf Dateien und funktionieren.
- Der Link `../03_repo_material/thm_wk-1208_softwaretechnik-uebungen/` zeigt auf
  einen Ordner ohne `index.html`. Dieser eine Link liefert 404.
- Die sechs Foliendateien unter `00_site/thm_wk-1208_softwaretechnik/v.../index.html`
  laden ihre Assets über absolute Pfade wie `/thm_wk-1208_softwaretechnik/...`.
  Auf GitHub Pages zeigt dieser Pfad auf die Domain Wurzel. Die Seiten erscheinen
  darum ohne CSS und JavaScript. Die Ursache liegt in der Quelle, die Dateien wurden
  unverändert übernommen.
