# Songs by Neil Banks

A simple Jekyll website for sharing songs, audio/video embeds, and lyrics, deployed automatically to GitHub Pages.

## How to Add a New Song

1. Create a new file in the `_songs` folder, named with lowercase letters and hyphens, ending in `.md` (for example: `_songs/my-new-song.md`).
2. Copy and paste this template at the top of the file:

```markdown
---
title: "My New Song"
year: 2026
youtube: "https://www.youtube.com/watch?v=..."
soundcloud: "https://soundcloud.com/..."
cover_image: "/assets/images/my-cover.jpg"
tags:
  - folk
  - acoustic
---
Write your lyrics here.
Each new line will appear on its own line.

You can also add inline chords like `[G]Write your [C]lyrics [D]here`, and label sections on their own line like `[Verse 1]` or `[Chorus]`.

Leave a blank line between verses.
```

3. **Optional fields:** You can remove any field you don't need (`year`, `youtube`, `soundcloud`, `cover_image`, `tags`). Only `title` is required.
4. Commit and push your changes to the `main` branch. GitHub Actions will automatically rebuild and publish the site.

## GitHub Pages Setup

1. Push this repository to GitHub.
2. Go to **Settings > Pages** in your GitHub repository.
3. Under **Build and deployment > Source**, select **GitHub Actions**.
4. If you are using a custom domain (like `neilbanks.uk`), set `url: "https://neilbanks.uk"` in `_config.yml`. If you are using a project URL (`https://username.github.io/repo-name`), set `baseurl: "/repo-name"` in `_config.yml`.
