# PlayNest

A YouTube-style video platform built by **Sparsh Shukla** and **Yatharth Kashyap**.

Browse a dark, YouTube-like feed, search and filter videos, open a watch page
with a real playable video player, visit channel pages, subscribe to channels,
like or dislike, comment, jump to Up Next, build a library (history, liked,
Watch Later, playlists), and upload your own video — all client-side,
with no build step and no backend. Likes, subscriptions, comments, history,
Watch Later, playlists, the queue and URL uploads are saved in this browser
(localStorage), so they are still there after a reload on the same device.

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
  (mutually exclusive), description box, comments, Watch Later, Add to
  playlist, and a playback speed selector (0.5x to 2x) wired to the player.
  Comments you add are saved in this browser; nothing is sent to a server
- Up Next rail that switches to another video, prioritising the same category
- Working client-side search (title / channel / category) and category chips
- Sidebar views that really filter or sort the data:
  - **Home** — the full feed
  - **Trending** — videos sorted by view count
  - **Subscriptions** — only videos from channels you are subscribed to
    (PixelPlay and CinemaCut by default on first run; empty state tells you
    to browse Home). Your subscriptions are saved in this browser
  - **Library** section:
    - **History** — videos you watched, newest first, with per-item remove
      and Clear history
    - **Liked videos** — videos you liked; Unlike removes them here too
    - **Watch Later** — clock button on any card (works on mobile, not
      hover-only) or Watch Later on the watch page; remove per item
    - **Playlists** — create a playlist, add videos from cards or the watch
      page, open one to see its videos in order, remove items or delete the
      playlist, and Play all loads the first video and queues the rest
- **Channel pages** — click a channel name or avatar on a card, the watch
  page, Shorts, or the sidebar subscribed list. Each channel gets a banner,
  avatar, subscriber count, an About line, a Subscribe button that stays in
  sync everywhere, and a grid of that channel's videos
- **+ Upload** modal (proper upload flow):
  - Pick a **video file** from your device: it plays right away in this
    session, the title is prefilled from the filename (editable), and you
    can add a thumbnail file or URL, description and category. File uploads
    are session-only — browsers cannot keep a picked file after a reload,
    so they disappear then
  - Or paste a **video URL** (plus optional thumbnail URL): that upload is
    saved in this browser and is still there after a reload
  - Uploaded videos show up in Home, search, category chips, channel pages
    and Trending, they play like any other video, and uploaded ones have a
    Delete button on their card. Nothing is uploaded to a server
- **Shorts feed** — sidebar entry plus a Shorts shelf on Home. Vertical
  snap-scrolling shorts with a muted looping video each, like/comment/subscribe
  right on the card, and up/down arrow keys to move between them. Only the
  short on screen plays; liking or commenting a short updates the same counts
  and comments as the watch page. With reduced-motion settings nothing
  autoplays — press Play on the short instead
- **Miniplayer** — Minimize on the watch page (or Back while a video is
  loaded) drops the same player into a corner miniplayer and it keeps playing
  from the same spot while you browse. Expand puts it back on the watch page;
  close stops it. A "Mini window" (picture-in-picture) button also shows up,
  but only in browsers that support it
- **Play queue** — "+ Queue" on any card, or Add to queue on the watch page,
  lines videos up. The Queue button at the top opens the panel: play an item,
  remove it, or clear the whole queue. Turn Autoplay on and the next queued
  video (or the Up Next pick, if the queue is empty) starts when the current
  one ends or you press Next; turn it off and playback just stops at the end.
  The queue is saved in this browser now, along with likes, subscriptions,
  comments, history, Watch Later and playlists (localStorage key
  `playnest-v2`, same device and browser only)
- Mobile responsive down to 360px, keyboard-accessible cards and controls,
  `aria-label` / `aria-pressed` / `aria-live` attributes on interactive parts

## What's new

Short version: PlayNest grew its missing big pieces. Channels have their own
pages, Subscriptions actually feeds you, and there is a real Library —
History, Liked videos, Watch Later and Playlists with Play all. Upload now
takes a real video file (plays this session) or a video URL (saved in this
browser), and playback speed can be changed on the watch page. Still no
server: accounts, server uploads and cross-device sync are not here yet,
but your likes, subscriptions, comments, history, playlists, queue and URL
uploads now survive a reload in this browser.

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
├── script.js    # Video data, search/filter, watch, channels, library, playlists, shorts, miniplayer, queue, upload, local persistence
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
- [ ] Accounts with per-user subscriptions, likes and history synced across devices (today these persist only in this browser)
- [ ] Search suggestions, history and voice search
- [ ] Theatre mode for the watch page
- [ ] Comments with replies, edit/delete, and moderation basics
- [ ] Tests (unit for the player/feed logic, end-to-end for watch + add-video)
