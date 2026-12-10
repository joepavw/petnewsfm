# PetNewsFM

Statische Astro-Website für die PetNewsFM-Podcasts und redaktionelle Beiträge. Die Podcast- und Beitragsinhalte stehen in `src/content.ts`. Die Vorschaubilder der Podcasts stammen aus den jeweiligen Podigee-Feeds. Das Studiofoto wurde für diesen Entwurf generiert.

## Lokal öffnen

Mit Node.js 24 und npm im Projektordner:

```sh
npm ci
npm run dev
```

Die Adresse für die Vorschau erscheint im Terminal. `npm run build` erzeugt die statische Website in `dist/`. `npm run preview` zeigt diesen Build lokal an.

## GitHub Pages

Den Projektinhalt in ein GitHub-Repository mit Hauptbranch `main` übernehmen. In **Settings → Pages → Build and deployment** als Quelle **GitHub Actions** wählen. Anschließend den Workflow **PetNewsFM auf GitHub Pages** manuell starten oder einen Commit auf `main` pushen. Der Workflow übernimmt Domain und Pfad der Website aus den Pages-Einstellungen.

Vor einer öffentlichen Veröffentlichung die beiden redaktionellen Entwürfe, den Kontakt und die erforderlichen Anbieter- und Datenschutzhinweise mit dem Betreiber abstimmen. Die Website verlinkt auf die Folgen bei Podigee und lädt keine Podcast-Player von Drittanbietern.
