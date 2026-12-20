# Dame-Duell

Spring über Steine, schlage in Serie und hol dir die Krone.

**[Jetzt im Browser spielen](https://godmodeai2025.github.io/dame-duell/)** · Für zwei Personen einschließlich Host

[![Titelbild von Dame-Duell](vorschau.jpg)](https://godmodeai2025.github.io/dame-duell/)

## Einen Raum eröffnen

1. Wähle **Raum erstellen** und gib deinen Spielnamen ein.
2. Wähle **Direkt** oder **Relay** und öffne den Raum. Lass den Host-Tab offen.
3. Teile den Link, den QR-Code oder den Raumcode privat. Gäste öffnen den Link oder wählen **Mit Code beitreten**. Erst **Beitreten** startet die Verbindung.
4. Sobald alle Plätze besetzt sind, klickst du auf **Partie starten**. Für eine Revanche stimmen nach dem Ende alle zu.

**Direkt** verwendet WebRTC. PeerJS Cloud und Google STUN vermitteln die Verbindung. Wer einen eigenen TURN-Server betreibt, kann ihn optional eintragen. Kommt keine Verbindung zustande, schließt der Host den Raum und erstellt mit **Relay** einen neuen. Die neue Einladung enthält eine längere Adresse. Am bequemsten ist der Link. Für Relay benötigt ihr WebAssembly und einen erreichbaren öffentlichen Dienst von n0.

## Am selben Gerät und offline

Speichere auf der Spielseite unter **Regeln → Ohne Internet spielen** die HTML-Datei oder lade `index.html` aus diesem Repository. Öffne sie im aktuellen Browser und wähle **Am Gerät** oder **Gegen Computer**. Du brauchst weder ein Konto noch eine Installation. Das Titelbild, die Schriften, die Regeln und der Computergegner stecken in der Datei. Das separate Vorschaubild dient zum Teilen des Links.

Ziehe einen Stein oder tippe erst den Stein und dann das Ziel an. Bei Schlagpflicht zeigt eine Markierung die verfügbaren Steine. **Brett drehen** ändert nur deine Ansicht.

Tab führt ins Spielfeld. Mit den Pfeiltasten navigierst du über die Felder. Ein weiterer Tab verlässt das Brett. Enter und Leertaste bestätigen. Escape schließt Dialoge. Der Ton ist am Anfang aus.

## Spielregeln

### Rot beginnt

Ihr habt je zwölf Steine. Wähle einen Stein und ein markiertes Ziel oder ziehe ihn. Ein einfacher Stein zieht ein dunkles Feld schräg nach vorn.

### Schlagpflicht

Springe vorwärts über einen angrenzenden gegnerischen Stein auf ein freies Feld. Gibt es einen Schlag, musst du schlagen. Bei mehreren Möglichkeiten wählst du selbst. Kann derselbe Stein weiterschlagen, setzt du die Serie fort. Übersprungene Felder bleiben bis zum Ende der Serie gesperrt.

### Dame mit Krone

Ein Stein wird auf der letzten Reihe zur Dame. Damit endet sein Zug. Eine Dame kann auf freien Diagonalen beliebig weit ziehen und in beide Richtungen schlagen. Sie darf hinter dem gegnerischen Stein ein freies Landefeld wählen.

### Sieg oder Remis

Wer den letzten gegnerischen Stein schlägt oder die Gegenseite blockiert, gewinnt. Die dritte gleiche Stellung oder 50 einzelne Damenzüge ohne Schlag bedeuten remis. Online könnt ihr euch auch auf ein Remis einigen.

## Verbindung und Datenschutz

Wenn die Verbindung ausfällt, pausiert die Runde. Der Gast kann im selben Tab erneut verbinden oder mit derselben Einladung zurückkehren. Bleibt ein Platz leer, kann der Host die Runde beenden und den Warteraum neu öffnen. Wird der Host-Tab geschlossen oder neu geladen, endet der Raum. Die Partie wird nicht dauerhaft gespeichert.

Im Menü **Browser testen** kannst du Grafik und lokale Datenübertragung prüfen. Ob die Geräte in zwei verschiedenen Netzen einander erreichen, zeigt erst die gemeinsame Partie.

[Technik, Grenzen und WebMCP](docs/ARCHITEKTUR.md) · [Prüfungen ausführen](docs/TESTS.md) · [Hinweise zu eingebetteten Komponenten](THIRD_PARTY.txt)
