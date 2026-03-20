# SpaceX Mission Commander

## Die Situation

Unser ehemaliger Lead-Dev „Gary“ hat das Unternehmen schlagartig verlassen, um eine KI-gesteuerte Kaffeemaschine zu
entwickeln. Er hat uns das Mission Commander Dashboard in einem – nennen wir es wohlwollend – experimentellen Zustand
hinterlassen.

## Das Szenario

Du baust ein Telemetrie-Dashboard für eine Raumfahrtbehörde. Die Flugdirektoren brauchen ein Tool, mit dem sie
vergangene SpaceX-Starts durchsuchen, nach Missionsergebnis filtern können, ob eine Crew an Bord war, und Missionen für
eine tiefere Analyse als „Favoriten“ markieren können.

## Der Status Quo

### Der Data-Layer

Die Daten kommen von dieser Launches-API von SpaceX:
https://github.com/r-spacex/SpaceX-API/blob/master/docs/launches/v5/query.md

Der API-Request ist implementiert, verhält sich aber... aggressiv. Gary hat die API-Dokumentation wohl nur überflogen
und manche Queries für die Filter sind fehlerhaft.

### Die Filter-Logik und Favoriten

Gary hat die UI für die Filter-Tabs und den Text-Filter implementiert, aber ob die Filter-Logik korrekt funktioniert,
ist uns nicht bekannt.

### Die UI

`CardLaunch.vue` ist nur rudimentär vorhanden. Es fehlen einige UI-Elemente, nur Garys Favoriten-Logik
ist bereits drin. Andere UI-Elemente sind noch nicht implementiert, aber es gibt bereits Tests dafür:
`EmptyLaunches.vue` und `ErrorLaunches.vue`.

### Die Tests

Gary hat (überraschenderweise) Unit- und Visual-Regression-Tests geschrieben. Das Problem: Sie starten nicht und sind
alle rot (failing).
Die Tests dienen dir als Spezifikation: Wenn der Test sagt „Button muss rot sein“, dann ist das deine Anforderung.

Wichtig: Ändere nichts an den Tests selbst! Sie sind die Definition of Done.

Tipp: Benutze die Filterfunktion von Vitest, um Tests zu isolieren und schneller zu debuggen.
Die Vitest UI kann auch dabei helfen Screenshots miteinander zu vergleichen.
Als Beispiel: `pnpm run test:browser CardLaunch` und `pnpm run test:browser CardLaunch --ui`

## Deine Aufgaben

Deine Mission ist es, die Features in der Mission Control Domäne zu Ende zu bauen, die Bugs zu fixen und die Tests auf
„Grün“ zu bekommen. Halte Ausschau nach Garys // TODO-Kommentaren im Code – sie geben dir Hinweise (oder führen dich in
die Irre, pass auf).

## Design System

Unsere App nimmt [shadcn-vue](https://www.shadcn-vue.com/) mit [Tailwind CSS v4](https://tailwindcss.com/) als Component
Library und Design
System.

Unser Design-Team hat die folgenden Vorgaben definiert:

| Property            | Value                                |
|---------------------|--------------------------------------|
| success states      | `bg-green-400` und `text-black`      |
| failure states      | `destructive` Varianten von Tailwind |
| Größen für `img`    | `256`x`256`                          |
| Größen für `Dialog` | `lg:max-w-4xl lg:max-h-[80vh]`       |

## Designvorgabe

![img.png](img.png)