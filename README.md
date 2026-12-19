# PlayNest

A YouTube-style video platform built by **Sparsh Shukla** and **Yatharth Kashyap**.

Browse a dark, YouTube-like feed, search and filter videos, open a watch page
with a real playable video player, subscribe to channels, like or dislike,
comment, jump to Up Next, and add your own demo video card — all client-side,
with no build step and no backend.

> Learning project inspired by YouTube. This project is not affiliated with
> YouTube or Google, and it does not copy YouTube's logo. It only uses a plain
> text wordmark ("PlayNest") of its own.

## Features

- YouTube-like dark UI: top bar with logo, live search box and Upload button,
  collapsible sidebar, responsive video-card feed grid
- Data-driven feed (a JavaScript array in `script.js`): every card shows a
  thumbnail, duration badge, title, channel, views and age
- Watch view: real playable `<video>` element, title, view stats, channel row
  with a working Subscribe/Subscribed toggle, Like/Dislike toggles with counts
  (mutually exclusive), description box, and comments you can read and add to
  locally (stored in-memory for the session, nothing is sent to a server)
- Up Next rail that switches to another video, prioritising the same category
- Working client-side search (title / channel / category) and category chips
- Sidebar views that really filter or sort the data:
  - **Home** — the full feed
  - **Trending** — videos sorted by view count
  - **Subscriptions** — only channels you are subscribed to
    (PixelPlay and CinemaCut are subscribed by default for the demo)
  - **Liked videos** — videos you have liked
- **+ Upload** modal: add a custom video card with a title, channel name,
  thumbnail URL, video (MP4) URL and category. It appears at the front of the
  feed immediately. This is a local demo addition only — no file is uploaded.
- Mobile responsive down to 360px, keyboard-accessible cards and controls,
  `aria-label` / `aria-pressed` / `aria-live` attributes on interactive parts

## Sample media

All sample videos are public test MP4s, each verified to load (HTTP 200/206
with range requests) when the demo was built:

- [test-videos.co.uk](https://test-videos.co.uk/) — Big Buck Bunny, Jellyfish
  and Sintel (10s, 720p H.264 clips)
- [media.w3.org](https://media.w3.org/) — the official Sintel and Big Buck
  Bunny trailers
- [MDN interactive examples](https://interactive-examples.mdn.mozilla.net/) —
  `flower.mp4` (CC0)
- [samplelib.com](https://samplelib.com/) — `sample-5s.mp4`, `sample-10s.mp4`,
  `sample-15s.mp4` and `sample-30s.mp4` player-test clips

Thumbnails are seeded placeholders from `picsum.photos`
(`https://picsum.photos/seed/<name>/640/360`).

## How to run locally

No build step, no dependencies to install:

```bash
# Option 1: just open the file in a browser
open index.html        # macOS
# or double-click index.html

# Option 2: serve it statically (recommended, closest to production)
python3 -m http.server 8000
# then visit http://localhost:8000/
```

## Project structure

```
playnest/
├── index.html   # Page structure: top bar, sidebar, feed, watch view, upload modal
├── style.css    # Dark YouTube-like theme, responsive layout (360px+)
├── script.js    # Video data, search/filter, watch view, subscribe/like/comments, add-video
└── README.md    # This file
```

## Tech stack

- Plain HTML5, CSS3 and vanilla JavaScript — no frameworks, no build step
- HTML5 `<video>` for playback of the public sample MP4s
- GitHub Pages-ready static hosting

## Contributors

Built together by:

- **Sparsh Shukla** — [@the-sparsh-shukla](https://github.com/the-sparsh-shukla)
- **Yatharth Kashyap** — [@yatharthkashyap22-lab](https://github.com/yatharthkashyap22-lab)

Yatharth is a collaborator on this repository (invited with write access from
day one) and is credited as co-author on the initial commit.

## Roadmap / next steps

- [ ] Real backend with accounts, channels, uploads and comments stored server-side
- [ ] Video upload pipeline with file storage / streaming (replace sample MP4s)
- [ ] Per-user subscriptions, likes and watch history persisted across sessions
- [ ] Search suggestions, history and voice search
- [ ] Shorts-style vertical feed and a watch-page theatre mode
- [ ] Comments with replies, edit/delete, and moderation basics
- [ ] Tests (unit for the player/feed logic, end-to-end for watch + add-video)
