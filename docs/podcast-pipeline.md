# Automatische Podcast-Produktion

Die Website verarbeitet eine öffentliche JSON-Datei je veröffentlichter Podigee-Episode in `src/podcast-data/<showId>-<episodeId>.json`. Das bestehende redaktionelle Archiv bleibt erhalten. Der Dateiname und `episode.id` sind stabil; erneute Läufe aktualisieren dieselbe Datei statt Duplikate zu erstellen. `episode.id` ist beispielsweise die Zeichenkette aus Podigee-ID und Episoden-ID, nicht die Folgennummer. `showId`: napfgespraeche, betreutes-fuettern, greenologen.

## Reihenfolge
1. Nur veröffentlichte, öffentliche Episoden übernehmen; Titel, Beschreibung, URL und Datum von Podigee. Zunächst nur `episode` eintragen, wenn das Transkript fehlt.
2. Vollständiges Transkript abrufen und seinen SHA-256 berechnen. Transkript, personenbezogene Angaben und interner Audit gehören **nicht** in dieses öffentliche Repository.
3. PetNewsFM-Faktencheck und Headline Meta Editor anwenden. Primärquellen öffnen, Evidenz, Grenzen, Finanzierung, Interessenkonflikte und Korrekturen prüfen; unbelegte Behauptungen nicht veröffentlichen. Bei ungelösten Gesundheits- oder anderen hochriskanten Aussagen nur interne Entwürfe. Der öffentliche Faktencheck ist eine kurze sachliche Einordnung, keine angebliche menschliche Prüfung. Urheber/Redaktionszuordnung korrekt angeben; keine fingierte persönliche Autorenschaft.
4. Artikel und Episode in derselben Datei aktualisieren. SEO-Titel, Meta Description, Tags, direkte Antwort auf die Hauptfrage, thematische Überschriften, verständliche Einordnung und sichtbare Quellen. Canonical, Open Graph, Twitter und JSON-LD werden aus diesen Daten gerendert. Kein Rankingversprechen.
5. Wissenschaftliches Erklärvideo aus dem geprüften Beitrag (passende CI, Anthrazit), Sprechertext und Untertitel vorbereiten. Nur ein tatsächlich veröffentlichtes, überprüft abspielbares Video mit vollständigen Metadaten ergänzen. MP4 nicht in Git einchecken. Noch ohne bestätigten Hosting-Pfad und Sprecherfreigabe bleibt das Feld video weg.
6. Git-Commit auf main atomar, Konflikte prüfen; Workflow- und Deployment-Ergebnis kontrollieren. GitHub Pages muss in Settings → Pages → Build and deployment → GitHub Actions aktiviert sein. Vor Livegang Kontakt/Impressum/Datenschutz und bisherige Entwürfe abstimmen.

## Datenvertrag
```json
{
  "schemaVersion": 1,
  "episode": {
    "id": "<podcastId>:<episodeId>",
    "showId": "napfgespraeche",
    "show": "Napfgespräche",
    "number": "<original>",
    "title": "<original>",
    "description": "<original or faithful summary>",
    "url": "<https Podigee episode link>",
    "publishedAt": "<ISO 8601 timestamp>",
    "articleSlug": "<unique-lowercase-kebab-case>"
  },
  "transcriptSha256": "<64 lowercase hex characters>",
  "article": {
    "slug": "<same as episode.articleSlug>",
    "episodeId": "<same as episode.id>",
    "category": "<editorial category>",
    "title": "<heading>",
    "seoTitle": "<SEO title>",
    "summary": "<visible concise direct answer>",
    "metaDescription": "<truthful search snippet>",
    "author": "PetNewsFM-Redaktion",
    "datePublished": "<ISO 8601 timestamp>",
    "dateModified": "<ISO 8601 timestamp>",
    "paragraphs": ["<intro>"],
    "sections": [{"heading":"<question or topic>","paragraphs":["<evidence-based answer>"]}],
    "sources": [{"title":"<verified primary source>","url":"<https stable original source URL>","date":"<publication date>","doi":"<optional>","evidence":"<hoch/moderat/gering/unzureichend>","note":"<essential caveat and interests if relevant>"}],
    "tags": ["<topic>"],
    "factcheck": {"checkedAt":"<ISO 8601 timestamp>","summary":"<what is supported, limits, and corrections>"},
    "related": "Podcastfolge anhören",
    "url": "<same as episode.url>"
  }
}
```
For an episode-only record omit `episode.articleSlug`, `transcriptSha256`, and `article`. Optional `article.image` (HTTPS), `imageAlt`, and `video` fields: title, description, thumbnailUrl, uploadDate (ISO timestamp), duration (ISO 8601 e.g. PT2M30S), contentUrl (direct HTTPS video file) or embedUrl (https://www.youtube-nocookie.com/embed/VIDEO_ID). Use only verified public URLs, no private Library links. The video player and VideoObject are rendered only for a complete video entry.
