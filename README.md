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

You can also add inline chords like `[G]Write your [C]lyrics [D]here`, and label sections on their own line like `[Verse]` or `[Chorus]`.

Leave a blank line between verses.
```

3. **Optional fields:** You can remove any field you don't need (`year`, `youtube`, `soundcloud`, `cover_image`, `tags`). Only `title` is required.
