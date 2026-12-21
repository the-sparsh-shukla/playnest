"use strict";

/* PlayNest - a YouTube-style learning project.
   Sample videos: public test MP4s from test-videos.co.uk, media.w3.org, MDN and samplelib.com (each verified to load).
   Thumbnails: picsum.photos seeded placeholders. */

var SAMPLE = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/";

var CHANNEL_ABOUTS = {
  "PixelPlay": "Short animated clips and playful test videos, posted for anyone learning how a video site works.",
  "CinemaCut": "Trailers and short films from the world of open cinema.",
  "OceanLens": "Calm water footage and slow nature clips.",
  "NatureCut": "Close-up nature moments, from blooming flowers to drifting jellyfish.",
  "GadgetLab": "Small player-test clips we use to try playback, seeking and new features.",
  "Your Channel": "Videos you upload in this browser show up here. File uploads play this session only; URL uploads are saved in this browser."
};
var CHANNEL_COLORS = ["#6d5cff", "#065fd4", "#0f9d58", "#e8710a", "#c2185b", "#00897b", "#5e35b1", "#3949ab"];
function channelHash(name) {
  var h = 0, str = String(name || "?");
  for (var i = 0; i < str.length; i++) h = ((h * 31) + str.charCodeAt(i)) >>> 0;
  return h;
}
function channelColor(name) { return CHANNEL_COLORS[channelHash(name) % CHANNEL_COLORS.length]; }
function channelSubs(name) {
  if (CHANNEL_SUBS[name]) return CHANNEL_SUBS[name];
  var n = 12 + (channelHash(name) % 840);
  return n + "K subscribers";
}
function channelAbout(name) {
  if (CHANNEL_ABOUTS[name]) return CHANNEL_ABOUTS[name];
  return "Videos from " + name + " on PlayNest.";
}
var CHANNEL_SUBS = {
  "PixelPlay": "842K subscribers",
  "CinemaCut": "1.2M subscribers",
  "OceanLens": "64K subscribers",
  "NatureCut": "410K subscribers",
  "GadgetLab": "2.1M subscribers",
  "Your Channel": "1 subscriber"
};

var videos = [
  {
    id: "big-buck-bunny",
    title: "Big Buck Bunny - Animated Short (10s 720p Clip)",
    channel: "PixelPlay",
    category: "Animation",
    views: 2400000,
    ageDays: 12,
    duration: "0:10",
    likes: 48200,
    dislikes: 312,
    src: "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_2MB.mp4",
    thumb: "https://picsum.photos/seed/playnest-bunny/640/360",
    description: "A gentle giant rabbit takes on three bullying rodents in this beloved open animated short, shown here as a 10-second 720p clip.\n\nSample media: Big_Buck_Bunny_720_10s_2MB.mp4 from test-videos.co.uk (the Blender open movie Big Buck Bunny).",
    comments: [
      { author: "@meera.codes", text: "The forest scene at the start is gorgeous. Instant classic.", ago: "3 days ago" },
      { author: "@arjunbuilds", text: "Played perfectly here. The up-next switch works great.", ago: "1 week ago" }
    ]
  },
  {
    id: "jellyfish",
    title: "Jellyfish - Drifting Through Blue Water (10s Clip)",
    channel: "OceanLens",
    category: "Nature",
    views: 860000,
    ageDays: 34,
    duration: "0:10",
    likes: 18900,
    dislikes: 140,
    src: "https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_2MB.mp4",
    thumb: "https://picsum.photos/seed/playnest-jelly/640/360",
    description: "Jellyfish drifting through blue water in a calm 10-second clip. Hypnotic demo footage.\n\nSample media: Jellyfish_720_10s_2MB.mp4 from test-videos.co.uk.",
    comments: [
      { author: "@filmfiend", text: "So calm. Perfect playback test.", ago: "5 days ago" },
      { author: "@studio.nina", text: "For a learning demo this is a great test video.", ago: "2 weeks ago" }
    ]
  },
  {
    id: "sintel",
    title: "Sintel - Fantasy Short Film (10s 720p Clip)",
    channel: "CinemaCut",
    category: "Film",
    views: 5100000,
    ageDays: 58,
    duration: "0:10",
    likes: 121000,
    dislikes: 890,
    src: "https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_2MB.mp4",
    thumb: "https://picsum.photos/seed/playnest-sintel/640/360",
    description: "A lonely young woman searches for the baby dragon she once rescued, in this 10-second 720p clip from the open fantasy film Sintel.\n\nSample media: Sintel_720_10s_2MB.mp4 from test-videos.co.uk.",
    comments: [
      { author: "@dragonfan99", text: "That ending still gets me every single time.", ago: "2 days ago" },
      { author: "@priyasharma", text: "Cinematography in a browser player looks lovely.", ago: "1 week ago" }
    ]
  },
  {
    id: "flower-bloom",
    title: "Flower in Bloom - CC0 Nature Timelapse",
    channel: "NatureCut",
    category: "Nature",
    views: 390000,
    ageDays: 21,
    duration: "0:05",
    likes: 9800,
    dislikes: 64,
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    thumb: "https://picsum.photos/seed/playnest-flower/640/360",
    description: "A flower opens in close-up in this short CC0 timelapse, from the MDN interactive examples.\n\nSample media: flower.mp4 from interactive-examples.mdn.mozilla.net (Mozilla MDN).",
    comments: [
      { author: "@garden.gita", text: "Tiny video, beautiful detail.", ago: "4 days ago" },
      { author: "@loftloft", text: "Watching this on a tiny demo player feels surreal.", ago: "6 days ago" }
    ]
  },
  {
    id: "sintel-trailer",
    title: "Sintel - Official Trailer",
    channel: "CinemaCut",
    category: "Film",
    views: 1200000,
    ageDays: 7,
    duration: "Trailer",
    likes: 22100,
    dislikes: 410,
    src: "https://media.w3.org/2010/05/sintel/trailer.mp4",
    thumb: "https://picsum.photos/seed/playnest-sintel-trailer/640/360",
    description: "The official trailer for Sintel, the open fantasy short film. A girl, a dragon, and an epic quest in miniature.\n\nSample media: trailer.mp4 from media.w3.org (W3C).",
    comments: [
      { author: "@quickclips", text: "That trailer alone feels like a full film.", ago: "1 day ago" }
    ]
  },
  {
    id: "bunny-trailer",
    title: "Big Buck Bunny - Official Trailer",
    channel: "PixelPlay",
    category: "Animation",
    views: 980000,
    ageDays: 9,
    duration: "Trailer",
    likes: 18750,
    dislikes: 298,
    src: "https://media.w3.org/2010/05/bunny/trailer.mp4",
    thumb: "https://picsum.photos/seed/playnest-bunny-trailer/640/360",
    description: "The official trailer for Big Buck Bunny, the open-source animated comedy about a rabbit, three rodents, and sweet revenge.\n\nSample media: trailer.mp4 from media.w3.org (W3C).",
    comments: [
      { author: "@movienightmia", text: "Classic. This feature made my whole evening.", ago: "2 days ago" }
    ]
  },
  {
    id: "sample-5s",
    title: "Sample Clip - 5 Second Player Test",
    channel: "GadgetLab",
    category: "Tech",
    views: 1750000,
    ageDays: 16,
    duration: "0:05",
    likes: 31200,
    dislikes: 260,
    src: "https://download.samplelib.com/mp4/sample-5s.mp4",
    thumb: "https://picsum.photos/seed/playnest-sample5/640/360",
    description: "A five-second sample clip used to test the player, switching, and Up Next. Small file, fast load.\n\nSample media: sample-5s.mp4 from download.samplelib.com.",
    comments: [
      { author: "@gadgetguru", text: "Short and loads instantly. Great player test.", ago: "3 days ago" },
      { author: "@dev.diya", text: "Great choice for a player test - loads fast.", ago: "1 week ago" }
    ]
  },
  {
    id: "sample-10s",
    title: "Sample Clip - 10 Second Player Test",
    channel: "GadgetLab",
    category: "Tech",
    views: 640000,
    ageDays: 28,
    duration: "0:10",
    likes: 11900,
    dislikes: 188,
    src: "https://download.samplelib.com/mp4/sample-10s.mp4",
    thumb: "https://picsum.photos/seed/playnest-sample10/640/360",
    description: "A ten-second sample clip for testing playback controls and seeking.\n\nSample media: sample-10s.mp4 from download.samplelib.com.",
    comments: [
      { author: "@speedy", text: "Short and sweet.", ago: "5 days ago" }
    ]
  },
  {
    id: "sample-15s",
    title: "Sample Clip - 15 Second Player Test",
    channel: "GadgetLab",
    category: "Tech",
    views: 720000,
    ageDays: 4,
    duration: "0:15",
    likes: 15400,
    dislikes: 340,
    src: "https://download.samplelib.com/mp4/sample-15s.mp4",
    thumb: "https://picsum.photos/seed/playnest-sample15/640/360",
    description: "A fifteen-second sample clip for testing playback, likes, and comments.\n\nSample media: sample-15s.mp4 from download.samplelib.com.",
    comments: [
      { author: "@pwnedbylag", text: "Played smoothly start to finish.", ago: "12 hours ago" }
    ]
  },
  {
    id: "sample-30s",
    title: "Sample Clip - 30 Second Player Test",
    channel: "GadgetLab",
    category: "Tech",
    views: 2100000,
    ageDays: 45,
    duration: "0:30",
    likes: 39800,
    dislikes: 620,
    src: "https://download.samplelib.com/mp4/sample-30s.mp4",
    thumb: "https://picsum.photos/seed/playnest-sample30/640/360",
    description: "A thirty-second sample clip, the longest player test in this demo feed.\n\nSample media: sample-30s.mp4 from download.samplelib.com.",
    comments: [
      { author: "@trailhead_tom", text: "Good range for testing the seek bar.", ago: "1 week ago" },
      { author: "@engine_era", text: "Solid demo footage for a video player.", ago: "2 weeks ago" }
    ]
  }
];

var state = {
  view: "home",
  category: "All",
  query: "",
  subscribed: new Set(["PixelPlay", "CinemaCut"]),
  liked: new Set(),
  disliked: new Set(),
  currentId: null,
  queue: [],
  autoplay: true,
  mini: false,
  shortsBuilt: false,
  currentShortId: null,
  history: [],
  watchLater: new Set(),
  playlists: [],
  currentChannel: null,
  currentPlaylistId: null,
  playlistVideoId: null,
  extraComments: {}
};

var STORAGE_KEY = "playnest-v2";
function storageGet() { try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; } }
function storageSet(v) { try { window.localStorage.setItem(STORAGE_KEY, v); } catch (e) {} }
function asArray(v) { return Array.isArray(v) ? v : []; }
function asStringArray(v) { return asArray(v).filter(function (x) { return typeof x === "string" && x; }); }
function sanitizePersistedVideo(v) {
  if (!v || typeof v !== "object" || !v.id || !v.src) return null;
  return {
    id: String(v.id), title: String(v.title || "Untitled video"), channel: String(v.channel || "Your Channel"),
    category: String(v.category || "Other"), views: Number(v.views) || 0, ageDays: Number(v.ageDays) || 0,
    duration: String(v.duration || "New"), likes: Number(v.likes) || 0, dislikes: Number(v.dislikes) || 0,
    src: String(v.src), thumb: String(v.thumb || ""), description: String(v.description || ""),
    comments: asArray(v.comments).filter(function (c) { return c && typeof c.text === "string"; }).map(function (c) {
      return { author: String(c.author || "@you"), text: String(c.text), ago: String(c.ago || "just now") };
    }),
    custom: true, uploaded: true, persist: true
  };
}
function loadPersisted() {
  var raw = storageGet(); if (!raw) return;
  var data; try { data = JSON.parse(raw); } catch (e) { return; }
  if (!data || typeof data !== "object") return;
  var customs = asArray(data.customVideos).map(sanitizePersistedVideo).filter(Boolean);
  var seen = {};
  customs.forEach(function (v) { if (!seen[v.id] && !findVideo(v.id)) { seen[v.id] = true; videos.unshift(v); } });
  // unshift reversed the saved order; restore newest-first by sorting customs to front in saved order:
  // (saved order was already newest-first, and unshift appends each in order, so reverse the front segment)
  if (customs.length) {
    var front = videos.splice(0, customs.length).reverse();
    videos.splice.apply(videos, [0, 0].concat(front));
  }
  if (Array.isArray(data.subscribed)) state.subscribed = new Set(asStringArray(data.subscribed));
  state.liked = new Set(asStringArray(data.liked).filter(function (id) { return !!findVideo(id); }));
  state.disliked = new Set(asStringArray(data.disliked).filter(function (id) { return !!findVideo(id); }));
  state.liked.forEach(function (id) { var v = findVideo(id); if (v && !v.custom) v.likes += 1; });
  state.disliked.forEach(function (id) { var v = findVideo(id); if (v && !v.custom) v.dislikes += 1; });
  state.history = asStringArray(data.history).filter(function (id) { return !!findVideo(id); });
  state.watchLater = new Set(asStringArray(data.watchLater).filter(function (id) { return !!findVideo(id); }));
  state.queue = asStringArray(data.queue).filter(function (id) { return !!findVideo(id); });
  if (typeof data.autoplay === "boolean") state.autoplay = data.autoplay;
  if (data.extraComments && typeof data.extraComments === "object") {
    state.extraComments = data.extraComments;
    Object.keys(state.extraComments).forEach(function (id) {
      var v = findVideo(id); if (!v || v.persist) return;
      asArray(state.extraComments[id]).forEach(function (c) {
        if (c && typeof c.text === "string") v.comments.push({ author: String(c.author || "@you"), text: String(c.text), ago: String(c.ago || "just now") });
      });
    });
  }
  state.playlists = asArray(data.playlists).filter(function (pl) { return pl && pl.id && typeof pl.name === "string"; }).map(function (pl) {
    return { id: String(pl.id), name: pl.name, videos: asStringArray(pl.videos).filter(function (id) { return !!findVideo(id); }) };
  });
}
function savePersisted() {
  try {
    var data = {
      subscribed: Array.from(state.subscribed), liked: Array.from(state.liked), disliked: Array.from(state.disliked),
      history: state.history.slice(), watchLater: Array.from(state.watchLater),
      playlists: state.playlists.map(function (pl) { return { id: pl.id, name: pl.name, videos: pl.videos.slice() }; }),
      queue: state.queue.slice(), autoplay: !!state.autoplay,
      customVideos: videos.filter(function (v) { return !!v.persist; }).map(function (v) {
        return { id: v.id, title: v.title, channel: v.channel, category: v.category, views: v.views, ageDays: v.ageDays,
          duration: v.duration, likes: v.likes, dislikes: v.dislikes, src: v.src, thumb: v.thumb,
          description: v.description, comments: v.comments, custom: true, uploaded: true, persist: true };
      }),
      extraComments: state.extraComments
    };
    storageSet(JSON.stringify(data));
  } catch (e) {}
}
function addCommentTo(v, text) {
  var c = { author: "@you", text: text, ago: "just now" };
  v.comments.push(c);
  if (!v.persist) {
    if (!state.extraComments[v.id]) state.extraComments[v.id] = [];
    state.extraComments[v.id].push(c);
  }
  savePersisted();
}
loadPersisted();

var els = {};

function byId(id) { return document.getElementById(id); }
function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function formatViews(n) {
  if (n >= 1000000) { var m = n / 1000000; return (m >= 10 ? Math.round(m) : m.toFixed(1).replace(/\.0$/, "")) + "M"; }
  if (n >= 1000) { var k = n / 1000; return (k >= 10 ? Math.round(k) : k.toFixed(1).replace(/\.0$/, "")) + "K"; }
  return String(n);
}
function formatAge(days) {
  if (days <= 0) return "just now";
  if (days === 1) return "1 day ago";
  if (days < 30) return days + " days ago";
  if (days < 365) { var mo = Math.round(days / 30); return mo + (mo === 1 ? " month ago" : " months ago"); }
  var y = Math.round(days / 365); return y + (y === 1 ? " year ago" : " years ago");
}
function initials(name) {
  var parts = String(name || "?").trim().split(/\s+/).filter(Boolean);
  var out = "";
  for (var i = 0; i < parts.length && out.length < 2; i++) out += parts[i][0].toUpperCase();
  return out || "?";
}
function findVideo(id) {
  for (var i = 0; i < videos.length; i++) if (videos[i].id === id) return videos[i];
  return null;
}
function categories() {
  var seen = { "All": true }, list = ["All"];
  videos.forEach(function (v) { if (!seen[v.category]) { seen[v.category] = true; list.push(v.category); } });
  return list;
}
function getVisibleVideos() {
  var list = videos.slice();
  if (state.view === "subscriptions") list = list.filter(function (v) { return state.subscribed.has(v.channel); });
  if (state.view === "liked" || state.view === "library") list = list.filter(function (v) { return state.liked.has(v.id); });
  if (state.view === "watchlater") list = list.filter(function (v) { return state.watchLater.has(v.id); });
  if (state.view === "trending") list.sort(function (a, b) { return b.views - a.views; });
  if (state.category !== "All") list = list.filter(function (v) { return v.category === state.category; });
  var q = state.query.trim().toLowerCase();
  if (q) {
    list = list.filter(function (v) {
      return v.title.toLowerCase().indexOf(q) !== -1 ||
             v.channel.toLowerCase().indexOf(q) !== -1 ||
             v.category.toLowerCase().indexOf(q) !== -1;
    });
  }
  return list;
}
function viewLabel() {
  if (state.view === "shorts") return "Shorts";
  if (state.view === "trending") return "Trending";
  if (state.view === "subscriptions") return "Subscriptions";
  if (state.view === "liked" || state.view === "library") return "Liked videos";
  if (state.view === "watchlater") return "Watch Later";
  if (state.view === "history") return "History";
  if (state.view === "playlists" || state.view === "playlist") return "Playlists";
  if (state.view === "channel") return "Channel";
  return "Home";
}
function recordHistory(id) {
  if (!findVideo(id)) return;
  state.history = state.history.filter(function (x) { return x !== id; });
  state.history.unshift(id);
  if (state.history.length > 50) state.history.length = 50;
  savePersisted();
}
function removeFromHistory(id) {
  state.history = state.history.filter(function (x) { return x !== id; });
  savePersisted();
  if (state.view === "history") renderLibrary();
}
function clearHistory() {
  state.history = [];
  savePersisted();
  if (state.view === "history") renderLibrary();
}
function syncWatchLaterButtons() {
  document.querySelectorAll("[data-watchlater-add]").forEach(function (b) {
    var on = state.watchLater.has(b.getAttribute("data-watchlater-add"));
    b.setAttribute("aria-pressed", String(on));
    b.classList.toggle("is-saved", on);
    if (b.classList.contains("card-action-label")) b.textContent = on ? "Saved" : "Watch Later";
  });
  if (els.watchLaterBtn && state.currentId) {
    var on2 = state.watchLater.has(state.currentId);
    els.watchLaterBtn.setAttribute("aria-pressed", String(on2));
    els.watchLaterBtn.textContent = on2 ? "Saved to Watch Later" : "Watch Later";
  }
}
function toggleWatchLater(id) {
  if (!findVideo(id)) return;
  if (state.watchLater.has(id)) state.watchLater.delete(id); else state.watchLater.add(id);
  savePersisted();
  syncWatchLaterButtons();
  if (state.view === "watchlater") renderLibrary();
}
function findPlaylist(id) {
  for (var i = 0; i < state.playlists.length; i++) if (state.playlists[i].id === id) return state.playlists[i];
  return null;
}
function createPlaylist(name, videoId) {
  var clean = String(name || "").trim();
  if (!clean) return null;
  var pl = { id: "pl-" + Date.now() + "-" + Math.floor(Math.random() * 100000), name: clean, videos: [] };
  state.playlists.unshift(pl);
  if (videoId && findVideo(videoId)) pl.videos.push(videoId);
  savePersisted();
  return pl;
}
function addVideoToPlaylist(playlistId, videoId) {
  var pl = findPlaylist(playlistId);
  if (!pl || !findVideo(videoId)) return false;
  if (pl.videos.indexOf(videoId) === -1) pl.videos.push(videoId);
  savePersisted();
  return true;
}
function removeVideoFromPlaylist(playlistId, videoId) {
  var pl = findPlaylist(playlistId);
  if (!pl) return;
  pl.videos = pl.videos.filter(function (x) { return x !== videoId; });
  savePersisted();
  if (state.view === "playlist") renderLibrary();
}
function deletePlaylist(playlistId) {
  state.playlists = state.playlists.filter(function (pl) { return pl.id !== playlistId; });
  savePersisted();
  if (state.view === "playlist" && state.currentPlaylistId === playlistId) { state.view = "playlists"; state.currentPlaylistId = null; }
  if (state.view === "playlists" || state.view === "playlist") renderLibrary();
}
function playPlaylist(playlistId) {
  var pl = findPlaylist(playlistId);
  if (!pl) return false;
  var ids = pl.videos.filter(function (id) { return !!findVideo(id); });
  if (!ids.length) return false;
  state.queue = ids.slice(1);
  savePersisted();
  updateQueueUI();
  openWatch(ids[0]);
  return true;
}
function deleteUploadedVideo(id) {
  var idx = -1, v = null;
  for (var i = 0; i < videos.length; i++) if (videos[i].id === id) { idx = i; v = videos[i]; break; }
  if (!v || !v.uploaded) return false;
  if (typeof URL !== "undefined" && URL.revokeObjectURL) {
    [v.src, v.thumb].forEach(function (u) { if (u && String(u).indexOf("blob:") === 0) { try { URL.revokeObjectURL(u); } catch (e) {} } });
  }
  videos.splice(idx, 1);
  state.liked.delete(id); state.disliked.delete(id); state.watchLater.delete(id);
  state.history = state.history.filter(function (x) { return x !== id; });
  state.queue = state.queue.filter(function (x) { return x !== id; });
  state.playlists.forEach(function (pl) { pl.videos = pl.videos.filter(function (x) { return x !== id; }); });
  if (state.extraComments[id]) delete state.extraComments[id];
  var wasCurrent = state.currentId === id;
  savePersisted();
  state.shortsBuilt = false;
  renderShortsShelf(); renderChips();
  if (wasCurrent) closeMiniplayer();
  if (state.view === "channel" && state.currentChannel) renderChannelPage(state.currentChannel);
  else if (els.libraryView && !els.libraryView.hidden) renderLibrary();
  else if (els.feedView && !els.feedView.hidden) renderFeed();
  updateQueueUI();
  return true;
}
function handleCardAction(e) {
  var t = e.target;
  if (!t || !t.closest) return false;
  var del = t.closest("[data-delete-video]");
  if (del) { deleteUploadedVideo(del.getAttribute("data-delete-video")); return true; }
  var wl = t.closest("[data-watchlater-add]");
  if (wl) { toggleWatchLater(wl.getAttribute("data-watchlater-add")); return true; }
  var pl = t.closest("[data-playlist-add]");
  if (pl) { openPlaylistPicker(pl.getAttribute("data-playlist-add")); return true; }
  var ch = t.closest("[data-channel-link]");
  if (ch) { openChannelPage(ch.getAttribute("data-channel-link")); return true; }
  return false;
}

function renderChips() {
  els.chips.innerHTML = categories().map(function (c) {
    var active = state.category === c ? " active" : "";
    return '<button type="button" class="chip-btn' + active + '" data-category="' + esc(c) + '" aria-pressed="' + (state.category === c) + '">' + esc(c) + "</button>";
  }).join("");
}

function renderSubscribedList() {
  var names = Array.from(state.subscribed);
  if (!names.length) {
    els.subscribedList.innerHTML = '<li style="color:#aaa">No subscriptions yet</li>';
    return;
  }
  els.subscribedList.innerHTML = names.map(function (n) {
    return '<li><button type="button" class="subscribed-channel-btn" data-subscribed-channel="' + esc(n) + '" aria-label="Open ' + esc(n) + ' channel page"><span class="dot" style="background:' + esc(channelColor(n)) + '" aria-hidden="true">' + esc(initials(n)) + "</span><span>" + esc(n) + "</span></button></li>";
  }).join("");
}

function cardHtml(v) {
  var saved = state.watchLater.has(v.id);
  var actions = '<span class="card-actions">' +
    '<button type="button" class="card-action-btn" data-watchlater-add="' + esc(v.id) + '" aria-pressed="' + saved + '" aria-label="Save ' + esc(v.title) + ' to Watch Later" title="Watch Later">&#128340;</button>' +
    '<button type="button" class="card-action-btn" data-playlist-add="' + esc(v.id) + '" aria-label="Add ' + esc(v.title) + ' to a playlist" title="Add to playlist">&#9776;</button>' +
    (v.uploaded ? '<button type="button" class="card-action-btn card-delete-btn" data-delete-video="' + esc(v.id) + '" aria-label="Delete uploaded video ' + esc(v.title) + '" title="Delete">&#128465;</button>' : "") +
    "</span>";
  return '<article class="card" tabindex="0" role="button" data-video-id="' + esc(v.id) + '" aria-label="Watch ' + esc(v.title) + '">' +
    '<div class="thumb-wrap"><img class="thumb" src="' + esc(v.thumb) + '" alt="" loading="lazy">' +
    '<button type="button" class="card-queue-btn" data-queue-add="' + esc(v.id) + '" aria-label="Add ' + esc(v.title) + ' to queue">+ Queue</button>' +
    actions +
    '<span class="duration">' + esc(v.duration) + "</span></div>" +
    '<div class="card-body"><button type="button" class="channel-avatar card-channel-btn" style="background:' + esc(channelColor(v.channel)) + '" data-channel-link="' + esc(v.channel) + '" aria-label="Open ' + esc(v.channel) + ' channel page">' + esc(initials(v.channel)) + "</button>" +
    '<div><h3 class="card-title">' + esc(v.title) + "</h3>" +
    '<p class="card-meta"><button type="button" class="card-channel-link" data-channel-link="' + esc(v.channel) + '" aria-label="Open ' + esc(v.channel) + ' channel page">' + esc(v.channel) + "</button><br>" + formatViews(v.views) + " views &bull; " + formatAge(v.ageDays) + "</p></div></div></article>";
}

function updateNavHighlight() {
  document.querySelectorAll(".nav-item").forEach(function (btn) {
    var dv = btn.getAttribute("data-view");
    var on = dv === state.view || (dv === "playlists" && state.view === "playlist");
    btn.classList.toggle("active", on);
    if (on) btn.setAttribute("aria-current", "page"); else btn.removeAttribute("aria-current");
  });
}

function renderFeed() {
  var visible = getVisibleVideos();
  els.feed.innerHTML = visible.map(cardHtml).join("");
  els.feed.hidden = visible.length === 0;
  els.emptyState.hidden = visible.length !== 0;
  var bits = [viewLabel()];
  if (state.category !== "All") bits.push(state.category);
  if (state.query.trim()) bits.push('results for "' + state.query.trim() + '"');
  els.resultInfo.textContent = visible.length + (visible.length === 1 ? " video" : " videos") + " - " + bits.join(" / ");
  var resetBtn = byId("emptyResetBtn");
  if (state.view === "subscriptions" && state.subscribed.size === 0) {
    byId("emptyText").textContent = "You have no subscriptions yet. Open any video and press Subscribe.";
    if (resetBtn) resetBtn.textContent = "Browse Home videos";
  } else if ((state.view === "liked" || state.view === "library") && state.liked.size === 0) {
    byId("emptyText").textContent = "Videos you like will show up here. Open a video and press Like.";
    if (resetBtn) resetBtn.textContent = "Browse Home videos";
  } else {
    byId("emptyText").textContent = "Try a different search or category.";
    if (resetBtn) resetBtn.textContent = "Show all videos";
  }
  // refresh nav highlight
  document.querySelectorAll(".nav-item").forEach(function (btn) {
    var on = btn.getAttribute("data-view") === state.view;
    btn.classList.toggle("active", on);
    if (on) btn.setAttribute("aria-current", "page"); else btn.removeAttribute("aria-current");
  });
}

function renderLikeButtons(v) {
  var liked = state.liked.has(v.id), disliked = state.disliked.has(v.id);
  els.likeBtn.setAttribute("aria-pressed", String(liked));
  els.dislikeBtn.setAttribute("aria-pressed", String(disliked));
  els.likeBtn.textContent = (liked ? "\uD83D\uDC4D " : "\uD83D\uDC4D ") + formatViews(v.likes);
  els.dislikeBtn.textContent = "\uD83D\uDC4E " + formatViews(v.dislikes);
  document.querySelectorAll("[data-short-like]").forEach(function (b) {
    if (b.getAttribute("data-short-like") === v.id) {
      b.setAttribute("aria-pressed", String(state.liked.has(v.id)));
      b.textContent = "\uD83D\uDC4D " + formatViews(v.likes);
    }
  });
}
function renderSubscribeButton(channel) {
  var on = state.subscribed.has(channel);
  els.subscribeBtn.setAttribute("aria-pressed", String(on));
  els.subscribeBtn.textContent = on ? "Subscribed" : "Subscribe";
}
function renderComments(v) {
  els.commentsHeading.textContent = "Comments (" + v.comments.length + ")";
  els.commentList.innerHTML = v.comments.map(function (c) {
    return '<li class="comment-item"><div class="channel-avatar" aria-hidden="true">' + esc(initials(c.author.replace(/^@/, ""))) + "</div>" +
      '<div><p class="comment-author">' + esc(c.author) + "<span>" + esc(c.ago || "just now") + "</span></p>" +
      '<p class="comment-text">' + esc(c.text) + "</p></div></li>";
  }).join("");
}
function renderUpNext(current) {
  var others = videos.filter(function (v) { return v.id !== current.id; });
  others.sort(function (a, b) {
    var aSame = a.category === current.category ? 0 : 1;
    var bSame = b.category === current.category ? 0 : 1;
    if (aSame !== bSame) return aSame - bSame;
    return b.views - a.views;
  });
  els.upNextList.innerHTML = others.map(function (v) {
    return '<button type="button" class="up-next-item" data-video-id="' + esc(v.id) + '" aria-label="Play next: ' + esc(v.title) + '">' +
      '<span class="thumb-wrap"><img class="thumb" src="' + esc(v.thumb) + '" alt="" loading="lazy"><span class="duration">' + esc(v.duration) + "</span></span>" +
      "<span><span class=\"up-next-title\">" + esc(v.title) + "</span>" +
      '<span class="up-next-meta">' + esc(v.channel) + "<br>" + formatViews(v.views) + " views &bull; " + formatAge(v.ageDays) + "</span></span></button>";
  }).join("");
}

function reducedMotion() {
  return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}
function playerHasSrc() {
  return !!(els.player && (els.player.getAttribute("src") || els.player.currentSrc));
}
function pauseAllShorts() {
  document.querySelectorAll(".short-video").forEach(function (v) {
    try { v.pause(); } catch (e) {}
  });
}
function updateMiniPlayBtn() {
  if (!els.miniPlayPauseBtn || !els.player) return;
  var paused = els.player.paused;
  els.miniPlayPauseBtn.innerHTML = paused ? "&#9654;" : "&#10073;&#10073;";
  els.miniPlayPauseBtn.setAttribute("aria-label", paused ? "Play video" : "Pause video");
}
function syncQueueButtons() {
  document.querySelectorAll("[data-queue-add]").forEach(function (b) {
    var inQ = state.queue.indexOf(b.getAttribute("data-queue-add")) !== -1;
    b.classList.toggle("in-queue", inQ);
    b.textContent = inQ ? "In queue" : "+ Queue";
  });
  if (els.addQueueBtn && state.currentId) {
    var inCurrent = state.queue.indexOf(state.currentId) !== -1;
    els.addQueueBtn.setAttribute("aria-pressed", String(inCurrent));
    els.addQueueBtn.textContent = inCurrent ? "In queue" : "Add to queue";
  }
}
function updateQueueUI() {
  if (els.queueCount) els.queueCount.textContent = String(state.queue.length);
  if (els.queueBtn) els.queueBtn.setAttribute("aria-expanded", String(els.queuePanel && !els.queuePanel.hidden));
  if (els.queueList) {
    els.queueList.innerHTML = state.queue.map(function (id) {
      var v = findVideo(id);
      if (!v) return "";
      return '<div class="queue-item"><button type="button" class="queue-play" data-queue-play="' + esc(v.id) + '" aria-label="Play now: ' + esc(v.title) + '"><span class="queue-play-title">' + esc(v.title) + '</span><span class="queue-play-meta">' + esc(v.channel) + " \u2022 " + esc(v.duration) + '</span></button><button type="button" class="icon-btn queue-remove" data-queue-remove="' + esc(v.id) + '" aria-label="Remove ' + esc(v.title) + ' from queue">&#215;</button></div>';
    }).join("");
  }
  if (els.queueEmpty) els.queueEmpty.hidden = state.queue.length !== 0;
  if (els.queueClearBtn) els.queueClearBtn.disabled = state.queue.length === 0;
  syncQueueButtons();
}
function addToQueue(id) {
  if (!findVideo(id)) return false;
  if (state.queue.indexOf(id) !== -1) return false;
  state.queue.push(id);
  savePersisted();
  updateQueueUI();
  return true;
}
function removeFromQueue(id) {
  var i = state.queue.indexOf(id);
  if (i !== -1) { state.queue.splice(i, 1); savePersisted(); updateQueueUI(); }
}
function clearQueue() { state.queue = []; savePersisted(); updateQueueUI(); }
function movePlayerTo(slot) {
  if (!els.player || !slot) return;
  if (els.player.parentNode !== slot) slot.appendChild(els.player);
}
function renderWatchMeta(v) {
  els.watchTitle.textContent = v.title;
  els.watchStats.textContent = formatViews(v.views) + " views \u2022 " + formatAge(v.ageDays) + " \u2022 " + v.category;
  els.watchChannel.textContent = v.channel;
  els.watchChannel.setAttribute("aria-label", "Open " + v.channel + " channel page");
  els.watchChannelSub.textContent = channelSubs(v.channel);
  els.watchChannelAvatar.textContent = initials(v.channel);
  els.watchChannelAvatar.style.background = channelColor(v.channel);
  els.watchChannelAvatar.setAttribute("aria-label", "Open " + v.channel + " channel page");
  syncWatchLaterButtons();
  els.watchDescription.textContent = v.description || "No description yet.";
  renderLikeButtons(v);
  renderSubscribeButton(v.channel);
  renderComments(v);
  renderUpNext(v);
}
function loadVideo(id, stayMini) {
  var v = findVideo(id);
  if (!v) return;
  state.currentId = id;
  recordHistory(id);
  if (els.speedSelect) { try { els.player.playbackRate = parseFloat(els.speedSelect.value || "1") || 1; } catch (e) {} }
  var mini = !!stayMini && state.mini;
  movePlayerTo(mini ? els.miniSlot : els.watchSlot);
  els.player.src = v.src;
  els.player.poster = v.thumb || "";
  els.player.setAttribute("aria-label", "Playing: " + v.title);
  if (typeof els.player.load === "function") { try { els.player.load(); } catch (e) {} }
  if (typeof els.player.play === "function") {
    var p = els.player.play();
    if (p && typeof p.catch === "function") p.catch(function () {});
  }
  renderWatchMeta(v);
  if (mini) {
    state.mini = true;
    if (els.miniplayer) els.miniplayer.hidden = false;
    if (els.miniTitle) els.miniTitle.textContent = v.title;
    document.body.classList.add("mini-open");
  } else {
    state.mini = false;
    if (els.miniplayer) els.miniplayer.hidden = true;
    document.body.classList.remove("mini-open");
    els.feedView.hidden = true;
    if (els.shortsView) els.shortsView.hidden = true;
    if (els.channelView) els.channelView.hidden = true;
    if (els.libraryView) els.libraryView.hidden = true;
    els.watchView.hidden = false;
    pauseAllShorts();
    document.title = v.title + " - PlayNest";
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  updateMiniPlayBtn();
  syncQueueButtons();
}
function openWatch(id) { loadVideo(id, false); }
function stopPlayerInWatchSlot() {
  if (els.player && els.watchSlot && els.player.parentNode === els.watchSlot) {
    try { els.player.pause(); } catch (e) {}
    els.player.removeAttribute("src");
    if (typeof els.player.load === "function") { try { els.player.load(); } catch (e) {} }
    if (!state.mini) state.currentId = null;
  }
}
function showFeedView() {
  pauseAllShorts();
  stopPlayerInWatchSlot();
  if (els.watchView) els.watchView.hidden = true;
  if (els.shortsView) els.shortsView.hidden = true;
  if (els.channelView) els.channelView.hidden = true;
  if (els.libraryView) els.libraryView.hidden = true;
  if (els.feedView) els.feedView.hidden = false;
  if (!state.mini) document.title = "PlayNest \u2014 YouTube-style video platform";
}
function showFeed() { showFeedView(); }
function setView(view) {
  if (view === "shorts") {
    openShorts();
    return;
  }
  if (view === "history" || view === "liked" || view === "watchlater" || view === "playlists") {
    openLibrary(view);
    return;
  }
  state.view = view;
  showFeedView();
  renderFeed();
  if (els.sidebar) els.sidebar.classList.remove("open");
  updateNavHighlight();
  try { window.scrollTo(0, 0); } catch (e) {}
}
function hideMainViews() {
  if (els.feedView) els.feedView.hidden = true;
  if (els.watchView) els.watchView.hidden = true;
  if (els.shortsView) els.shortsView.hidden = true;
  if (els.channelView) els.channelView.hidden = true;
  if (els.libraryView) els.libraryView.hidden = true;
}
function openChannelPage(channel) {
  if (!channel) return;
  state.currentChannel = channel;
  state.view = "channel";
  pauseAllShorts();
  stopPlayerInWatchSlot();
  hideMainViews();
  if (els.channelView) els.channelView.hidden = false;
  if (document.title !== undefined) document.title = channel + " - PlayNest";
  renderChannelPage(channel);
  updateNavHighlight();
  if (els.sidebar) els.sidebar.classList.remove("open");
  try { window.scrollTo(0, 0); } catch (e) {}
}
function renderChannelPage(channel) {
  if (!els.channelPage) return;
  var mine = videos.filter(function (v) { return v.channel === channel; });
  var on = state.subscribed.has(channel);
  var color = channelColor(channel);
  var html = '<div class="channel-banner" style="background:linear-gradient(120deg,' + esc(color) + ',#161616)">' +
    '<div class="channel-head"><div class="channel-avatar-large" style="background:' + esc(color) + '" aria-hidden="true">' + esc(initials(channel)) + '</div>' +
    "<div><h1>" + esc(channel) + '</h1><p class="channel-sub-lg">' + esc(channelSubs(channel)) + " \u2022 " + mine.length + (mine.length === 1 ? " video" : " videos") + "</p>" +
    '<p class="channel-about">' + esc(channelAbout(channel)) + "</p></div>" +
    '<button type="button" class="subscribe-btn channel-subscribe-btn" data-channel-subscribe="' + esc(channel) + '" aria-pressed="' + on + '">' + (on ? "Subscribed" : "Subscribe") + "</button></div></div>";
  if (mine.length) {
    html += '<div class="feed channel-grid">' + mine.map(cardHtml).join("") + "</div>";
  } else {
    html += '<div class="empty-state"><h2>No videos yet</h2><p>This channel has no videos in this browser yet.</p><button type="button" class="chip-btn" data-channel-upload="1">Upload a video</button></div>';
  }
  els.channelPage.innerHTML = html;
}
function libraryRowHtml(v, actions) {
  return '<div class="library-row"><button type="button" class="library-thumb" data-library-open="' + esc(v.id) + '" aria-label="Play ' + esc(v.title) + '"><img class="thumb" src="' + esc(v.thumb) + '" alt="" loading="lazy"><span class="duration">' + esc(v.duration) + "</span></button>" +
    '<div class="library-row-body"><p class="library-row-title">' + esc(v.title) + '</p><p class="card-meta">' + esc(v.channel) + "<br>" + formatViews(v.views) + " views &bull; " + formatAge(v.ageDays) + "</p>" +
    '<div class="library-row-actions">' + actions + "</div></div></div>";
}
function watchLaterActionHtml(v) {
  var on = state.watchLater.has(v.id);
  return '<button type="button" class="action-btn plain" data-watchlater-add="' + esc(v.id) + '" aria-pressed="' + on + '">' + (on ? "Saved" : "Watch Later") + "</button>";
}
function openLibrary(mode, playlistId) {
  state.view = mode;
  if (mode === "playlist") state.currentPlaylistId = playlistId || state.currentPlaylistId;
  pauseAllShorts();
  stopPlayerInWatchSlot();
  hideMainViews();
  if (els.libraryView) els.libraryView.hidden = false;
  renderLibrary();
  updateNavHighlight();
  if (els.sidebar) els.sidebar.classList.remove("open");
  try { window.scrollTo(0, 0); } catch (e) {}
}
function renderLibrary() {
  if (!els.libraryPage) return;
  var mode = state.view;
  var html = "";
  function head(title, sub, extra) {
    return '<div class="library-head"><div><h1>' + esc(title) + "</h1>" + (sub ? '<p class="library-sub">' + esc(sub) + "</p>" : "") + "</div>" + (extra || "") + "</div>";
  }
  function empty(title, text) {
    return '<div class="empty-state"><h2>' + esc(title) + "</h2><p>" + esc(text) + '</p><button type="button" class="chip-btn" data-library-browse="1">Browse Home videos</button></div>';
  }
  if (mode === "history") {
    var extra = state.history.length ? '<button type="button" class="action-btn plain" data-clear-history="1">Clear history</button>' : "";
    html += head("History", "Videos you watched in this browser, newest first.", extra);
    if (!state.history.length) html += empty("Nothing watched yet", "Open a video and it will show up here.");
    else html += '<div class="library-list">' + state.history.map(function (id) {
      var v = findVideo(id); if (!v) return "";
      return libraryRowHtml(v, '<button type="button" class="action-btn plain" data-library-open="' + esc(v.id) + '">Play</button>' + watchLaterActionHtml(v) + '<button type="button" class="action-btn plain" data-history-remove="' + esc(v.id) + '">Remove</button>');
    }).join("") + "</div>";
  } else if (mode === "liked") {
    html += head("Liked videos", "Videos you liked. Unlike one and it leaves this list.");
    var likedVids = videos.filter(function (v) { return state.liked.has(v.id); });
    if (!likedVids.length) html += empty("No liked videos yet", "Open a video and press Like.");
    else html += '<div class="library-list">' + likedVids.map(function (v) {
      return libraryRowHtml(v, '<button type="button" class="action-btn plain" data-library-open="' + esc(v.id) + '">Play</button>' + watchLaterActionHtml(v) + '<button type="button" class="action-btn plain" data-unlike="' + esc(v.id) + '">Unlike</button>');
    }).join("") + "</div>";
  } else if (mode === "watchlater") {
    html += head("Watch Later", "Videos you saved to watch later.");
    var wlVids = videos.filter(function (v) { return state.watchLater.has(v.id); });
    if (!wlVids.length) html += empty("Nothing saved yet", "Use the clock button on any card, or Watch Later on the watch page.");
    else html += '<div class="library-list">' + wlVids.map(function (v) {
      return libraryRowHtml(v, '<button type="button" class="action-btn plain" data-library-open="' + esc(v.id) + '">Play</button><button type="button" class="action-btn plain" data-watchlater-add="' + esc(v.id) + '" aria-pressed="true">Remove</button>');
    }).join("") + "</div>";
  } else if (mode === "playlists") {
    html += head("Playlists", "Your playlists, saved in this browser.");
    html += '<form id="libraryCreateForm" class="library-create-form"><label class="sr-only" for="libraryNewPlaylist">New playlist name</label><input id="libraryNewPlaylist" type="text" maxlength="60" placeholder="New playlist name" autocomplete="off"><button type="submit" class="upload-btn">Create playlist</button></form>';
    if (!state.playlists.length) html += empty("No playlists yet", "Create one above, or use Add to playlist on any video.");
    else html += '<div class="playlist-cards">' + state.playlists.map(function (pl) {
      var first = pl.videos.length ? findVideo(pl.videos[0]) : null;
      return '<div class="playlist-card">' + (first ? '<button type="button" class="playlist-card-main" data-playlist-open="' + esc(pl.id) + '" aria-label="Open playlist ' + esc(pl.name) + '"><img class="thumb" src="' + esc(first.thumb) + '" alt="" loading="lazy"><span class="playlist-count">' + pl.videos.length + " videos</span></button>" : '<button type="button" class="playlist-card-main playlist-card-empty" data-playlist-open="' + esc(pl.id) + '" aria-label="Open playlist ' + esc(pl.name) + '"><span class="playlist-count">' + pl.videos.length + " videos</span></button>") +
        '<p class="playlist-card-name">' + esc(pl.name) + '</p><div class="library-row-actions"><button type="button" class="action-btn plain" data-playlist-open="' + esc(pl.id) + '">Open</button><button type="button" class="action-btn plain" data-playlist-playall="' + esc(pl.id) + '">Play all</button><button type="button" class="action-btn plain" data-playlist-delete="' + esc(pl.id) + '">Delete</button></div></div>';
    }).join("") + "</div>";
  } else if (mode === "playlist") {
    var pl2 = findPlaylist(state.currentPlaylistId);
    if (!pl2) { state.view = "playlists"; renderLibrary(); return; }
    html += head(pl2.name, pl2.videos.length + (pl2.videos.length === 1 ? " video" : " videos") + " in this playlist.", '<button type="button" class="action-btn plain" data-library-back="1">&larr; All playlists</button>');
    if (pl2.videos.length) html += '<div class="library-row-actions playlist-playall-row"><button type="button" class="upload-btn" data-playlist-playall="' + esc(pl2.id) + '">Play all</button></div>';
    if (!pl2.videos.length) html += empty("This playlist is empty", "Add videos with Add to playlist on any card.");
    else html += '<div class="library-list">' + pl2.videos.map(function (id, i) {
      var v = findVideo(id); if (!v) return "";
      return libraryRowHtml(v, '<span class="library-index">' + (i + 1) + '.</span><button type="button" class="action-btn plain" data-library-open="' + esc(v.id) + '">Play</button><button type="button" class="action-btn plain" data-playlist-remove-item="' + esc(v.id) + '" data-playlist-id="' + esc(pl2.id) + '">Remove</button>');
    }).join("") + "</div>";
  } else {
    html += head("Library", "");
    html += empty("Pick a section", "Use History, Liked videos, Watch Later or Playlists in the sidebar.");
  }
  els.libraryPage.innerHTML = html;
}
function openPlaylistPicker(videoId) {
  var v = findVideo(videoId);
  if (!v || !els.playlistModal) return;
  state.playlistVideoId = videoId;
  if (els.playlistPickerVideo) els.playlistPickerVideo.textContent = "Save \u201C" + v.title + "\u201D to a playlist.";
  renderPlaylistPicker();
  els.playlistModal.hidden = false;
  if (els.playlistModalCloseBtn) { try { els.playlistModalCloseBtn.focus(); } catch (e) {} }
}
function closePlaylistPicker() {
  if (els.playlistModal) els.playlistModal.hidden = true;
}
function renderPlaylistPicker() {
  if (!els.playlistPickerList) return;
  if (!state.playlists.length) {
    els.playlistPickerList.innerHTML = '<p class="modal-note">No playlists yet. Create one below and this video will be added to it.</p>';
    return;
  }
  els.playlistPickerList.innerHTML = state.playlists.map(function (pl) {
    var v = findVideo(state.playlistVideoId);
    var has = v && pl.videos.indexOf(v.id) !== -1;
    return '<button type="button" class="playlist-pick-btn" data-picker-add="' + esc(pl.id) + '" aria-pressed="' + has + '"><span>' + esc(pl.name) + '</span><span class="playlist-pick-meta">' + pl.videos.length + (pl.videos.length === 1 ? " video" : " videos") + (has ? " \u2022 added" : "") + "</span></button>";
  }).join("");
}
function minimizePlayer() {
  if (!state.currentId || !playerHasSrc()) return;
  var v = findVideo(state.currentId);
  if (!v) return;
  movePlayerTo(els.miniSlot);
  state.mini = true;
  state.view = "home";
  if (els.miniplayer) els.miniplayer.hidden = false;
  if (els.miniTitle) els.miniTitle.textContent = v.title;
  document.body.classList.add("mini-open");
  pauseAllShorts();
  if (els.watchView) els.watchView.hidden = true;
  if (els.shortsView) els.shortsView.hidden = true;
  if (els.channelView) els.channelView.hidden = true;
  if (els.libraryView) els.libraryView.hidden = true;
  if (els.feedView) els.feedView.hidden = false;
  renderFeed();
  updateNavHighlight();
  updateMiniPlayBtn();
}
function expandMiniplayer() {
  if (!state.mini || !state.currentId) return;
  var v = findVideo(state.currentId);
  if (!v) return;
  movePlayerTo(els.watchSlot);
  state.mini = false;
  if (els.miniplayer) els.miniplayer.hidden = true;
  document.body.classList.remove("mini-open");
  if (els.feedView) els.feedView.hidden = true;
  if (els.shortsView) els.shortsView.hidden = true;
  if (els.channelView) els.channelView.hidden = true;
  if (els.libraryView) els.libraryView.hidden = true;
  els.watchView.hidden = false;
  renderWatchMeta(v);
  document.title = v.title + " - PlayNest";
  try { window.scrollTo(0, 0); } catch (e) {}
  updateMiniPlayBtn();
  syncQueueButtons();
}
function closeMiniplayer() {
  if (els.player) {
    try { els.player.pause(); } catch (e) {}
    els.player.removeAttribute("src");
    if (typeof els.player.load === "function") { try { els.player.load(); } catch (e) {} }
  }
  movePlayerTo(els.watchSlot);
  state.mini = false;
  state.currentId = null;
  if (els.miniplayer) els.miniplayer.hidden = true;
  document.body.classList.remove("mini-open");
  if (els.miniTitle) els.miniTitle.textContent = "No video playing";
  updateMiniPlayBtn();
}
function upNextFirstId() {
  var cur = findVideo(state.currentId);
  if (!cur) return videos.length ? videos[0].id : null;
  var others = videos.filter(function (v) { return v.id !== cur.id; });
  others.sort(function (a, b) {
    var aSame = a.category === cur.category ? 0 : 1;
    var bSame = b.category === cur.category ? 0 : 1;
    if (aSame !== bSame) return aSame - bSame;
    return b.views - a.views;
  });
  return others.length ? others[0].id : null;
}
function playNext() {
  var nextId = null;
  while (state.queue.length) {
    var cand = state.queue.shift();
    if (cand && cand !== state.currentId && findVideo(cand)) { nextId = cand; break; }
  }
  updateQueueUI();
  if (!nextId) nextId = upNextFirstId();
  if (!nextId) return false;
  loadVideo(nextId, state.mini);
  return true;
}
function togglePiP() {
  if (!els.player) return;
  try {
    if (document.pictureInPictureElement) {
      var q = document.exitPictureInPicture();
      if (q && typeof q.catch === "function") q.catch(function () {});
      return;
    }
    if (typeof els.player.requestPictureInPicture === "function") {
      var r = els.player.requestPictureInPicture();
      if (r && typeof r.catch === "function") r.catch(function () {});
    }
  } catch (e) {}
}
function toggleSubscribeChannel(channel) {
  if (!channel) return;
  if (state.subscribed.has(channel)) state.subscribed.delete(channel);
  else state.subscribed.add(channel);
  savePersisted();
  renderSubscribedList();
  document.querySelectorAll("[data-channel-subscribe]").forEach(function (b) {
    if (b.getAttribute("data-channel-subscribe") === channel) {
      var onC = state.subscribed.has(channel);
      b.setAttribute("aria-pressed", String(onC));
      b.textContent = onC ? "Subscribed" : "Subscribe";
    }
  });
  document.querySelectorAll("[data-short-subscribe]").forEach(function (b) {
    if (b.getAttribute("data-short-subscribe") === channel) {
      var on = state.subscribed.has(channel);
      b.setAttribute("aria-pressed", String(on));
      b.textContent = on ? "Subscribed" : "Subscribe";
    }
  });
  var cur = findVideo(state.currentId);
  if (cur && cur.channel === channel) renderSubscribeButton(channel);
  if (state.view === "subscriptions" && els.feedView && !els.feedView.hidden) renderFeed();
}
var shortsObserver = null;
function shortCommentsHtml(v) {
  var list = v.comments.length
    ? '<ul class="short-comment-list">' + v.comments.map(function (c) {
        return '<li class="comment-item"><div class="channel-avatar" aria-hidden="true">' + esc(initials(c.author.replace(/^@/, ""))) + "</div>" +
          '<div><p class="comment-author">' + esc(c.author) + "<span>" + esc(c.ago || "just now") + "</span></p>" +
          '<p class="comment-text">' + esc(c.text) + "</p></div></li>";
      }).join("") + "</ul>"
    : '<p class="short-no-comments">No comments yet. Be the first.</p>';
  return "<h4>Comments (" + v.comments.length + ")</h4>" + list +
    '<form class="short-comment-form" data-short-comment-form="' + esc(v.id) + '">' +
    '<input type="text" placeholder="Add a comment..." maxlength="300" autocomplete="off" aria-label="Add a comment">' +
    '<button type="submit" class="upload-btn">Post</button></form>';
}
function shortCardHtml(v) {
  var sub = state.subscribed.has(v.channel);
  return '<article class="short" data-short-id="' + esc(v.id) + '">' +
    '<div class="short-card" data-short-card="' + esc(v.id) + '">' +
    '<video class="short-video" data-short-video="' + esc(v.id) + '" src="' + esc(v.src) + '" poster="' + esc(v.thumb) + '" muted loop playsinline preload="metadata" aria-label="Short video: ' + esc(v.title) + '"></video>' +
    '<button type="button" class="short-play-btn" data-short-play="' + esc(v.id) + '" aria-label="Play short: ' + esc(v.title) + '">\u25B6 Play</button>' +
    '<div class="short-overlay"><button type="button" class="short-channel short-channel-btn" data-short-channel="' + esc(v.channel) + '" aria-label="Open ' + esc(v.channel) + ' channel page">@' + esc(v.channel) + " \u2022 " + esc(channelSubs(v.channel)) + '</button><p class="short-title">' + esc(v.title) + "</p></div>" +
    '<div class="short-rail">' +
    '<button type="button" class="short-rail-btn" data-short-like="' + esc(v.id) + '" aria-pressed="' + state.liked.has(v.id) + '" aria-label="Like this short">\uD83D\uDC4D ' + formatViews(v.likes) + "</button>" +
    '<button type="button" class="short-rail-btn" data-short-comments="' + esc(v.id) + '" aria-expanded="false" aria-label="Comments for this short">\uD83D\uDCAC ' + v.comments.length + "</button>" +
    '<button type="button" class="short-rail-btn short-sub-btn" data-short-subscribe="' + esc(v.channel) + '" aria-pressed="' + sub + '" aria-label="Subscribe to ' + esc(v.channel) + '">' + (sub ? "Subscribed" : "Subscribe") + "</button>" +
    '<button type="button" class="short-rail-btn" data-short-open="' + esc(v.id) + '" aria-label="Open full video: ' + esc(v.title) + '">Watch</button>' +
    "</div>" +
    '<div class="short-comments" data-short-comments-panel="' + esc(v.id) + '" hidden>' + shortCommentsHtml(v) + "</div>" +
    "</div></article>";
}
function findShortVideoEl(id) {
  var found = null;
  document.querySelectorAll(".short-video").forEach(function (el) {
    if (el.getAttribute("data-short-video") === id) found = el;
  });
  return found;
}
function bindShortVideos() {
  document.querySelectorAll(".short-video").forEach(function (vid) {
    var card = vid.closest ? vid.closest(".short-card") : null;
    var playBtn = card ? card.querySelector(".short-play-btn") : null;
    vid.addEventListener("play", function () {
      if (card) card.classList.add("is-playing");
      if (playBtn) playBtn.textContent = "\u275A\u275A Pause";
    });
    vid.addEventListener("pause", function () {
      if (card) card.classList.remove("is-playing");
      if (playBtn) playBtn.textContent = "\u25B6 Play";
    });
  });
}
function setupShortsObserver() {
  if (shortsObserver) { try { shortsObserver.disconnect(); } catch (e) {} shortsObserver = null; }
  if (!window.IntersectionObserver) return;
  shortsObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var card = entry.target;
      var vid = card.querySelector(".short-video");
      if (!vid) return;
      if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
        state.currentShortId = card.getAttribute("data-short-id");
        document.querySelectorAll(".short-video").forEach(function (o) {
          if (o !== vid) { try { o.pause(); } catch (e) {} }
        });
        if (!document.hidden && !reducedMotion() && !card.hasAttribute("data-user-paused")) {
          var p = vid.play();
          if (p && typeof p.catch === "function") p.catch(function () {});
        }
      } else if (entry.intersectionRatio < 0.3) {
        try { vid.pause(); } catch (e) {}
        card.removeAttribute("data-user-paused");
      }
    });
  }, { root: els.shortsList, threshold: [0, 0.3, 0.55, 0.75] });
  document.querySelectorAll(".short").forEach(function (c) { shortsObserver.observe(c); });
}
function renderShorts() {
  if (!els.shortsList) return;
  pauseAllShorts();
  els.shortsList.innerHTML = videos.map(shortCardHtml).join("");
  els.shortsList.scrollTop = 0;
  state.shortsBuilt = true;
  state.currentShortId = videos.length ? videos[0].id : null;
  bindShortVideos();
  setupShortsObserver();
  pauseAllShorts();
}
function toggleShortPlay(id) {
  var vid = findShortVideoEl(id);
  if (!vid) return;
  var card = vid.closest ? vid.closest(".short-card") : null;
  if (vid.paused) {
    if (card) card.removeAttribute("data-user-paused");
    document.querySelectorAll(".short-video").forEach(function (o) {
      if (o !== vid) { try { o.pause(); } catch (e) {} }
    });
    var p = vid.play();
    if (p && typeof p.catch === "function") p.catch(function () {});
  } else {
    try { vid.pause(); } catch (e) {}
    if (card) card.setAttribute("data-user-paused", "true");
  }
}
function toggleShortLike(id) {
  var v = findVideo(id);
  if (!v) return;
  if (state.liked.has(v.id)) { state.liked.delete(v.id); v.likes = Math.max(0, v.likes - 1); }
  else {
    state.liked.add(v.id); v.likes += 1;
    if (state.disliked.has(v.id)) { state.disliked.delete(v.id); v.dislikes = Math.max(0, v.dislikes - 1); }
  }
  savePersisted();
  renderLikeButtons(v);
  if (state.view === "liked" && els.libraryView && !els.libraryView.hidden) renderLibrary();
}
function toggleShortComments(id) {
  var panel = null, btn = null;
  document.querySelectorAll("[data-short-comments-panel]").forEach(function (p) {
    if (p.getAttribute("data-short-comments-panel") === id) panel = p;
  });
  document.querySelectorAll("[data-short-comments]").forEach(function (b) {
    if (b.getAttribute("data-short-comments") === id) btn = b;
  });
  if (!panel) return;
  var v = findVideo(id);
  var opening = panel.hidden;
  if (opening && v) panel.innerHTML = shortCommentsHtml(v);
  panel.hidden = !opening;
  if (btn) btn.setAttribute("aria-expanded", String(opening));
  if (opening) {
    var inp = panel.querySelector("input");
    if (inp) { try { inp.focus({ preventScroll: true }); } catch (e) { try { inp.focus(); } catch (e2) {} } }
  }
}
function renderShortsShelf() {
  if (!els.shortsShelfList) return;
  els.shortsShelfList.innerHTML = videos.map(function (v) {
    return '<button type="button" class="shorts-shelf-item" data-short-open="' + esc(v.id) + '" aria-label="Open shorts starting with ' + esc(v.title) + '"><img class="thumb short-thumb" src="' + esc(v.thumb) + '" alt="" loading="lazy"><span class="shorts-shelf-title">' + esc(v.title) + "</span></button>";
  }).join("");
}
function openShorts(startId) {
  state.view = "shorts";
  pauseAllShorts();
  stopPlayerInWatchSlot();
  if (els.feedView) els.feedView.hidden = true;
  if (els.watchView) els.watchView.hidden = true;
  if (els.channelView) els.channelView.hidden = true;
  if (els.libraryView) els.libraryView.hidden = true;
  if (els.shortsView) els.shortsView.hidden = false;
  document.title = "Shorts - PlayNest";
  updateNavHighlight();
  if (els.sidebar) els.sidebar.classList.remove("open");
  if (!state.shortsBuilt || !els.shortsList.querySelector(".short")) renderShorts();
  var targetId = startId || state.currentShortId || (videos.length ? videos[0].id : null);
  if (targetId) {
    var card = null;
    document.querySelectorAll(".short").forEach(function (c) {
      if (c.getAttribute("data-short-id") === targetId) card = c;
    });
    if (card) {
      var behavior = (reducedMotion() || startId) ? "auto" : "smooth";
      var doScroll = function () {
        try { card.scrollIntoView({ behavior: behavior, block: "start" }); }
        catch (e) { try { card.scrollIntoView(); } catch (e2) {} }
      };
      if (window.requestAnimationFrame) window.requestAnimationFrame(doScroll); else doScroll();
    }
  }
}
function resetFilters() {
  state.query = ""; state.category = "All"; state.view = "home";
  els.searchInput.value = "";
  renderChips(); setView("home");
}

function openModal() {
  els.uploadModal.hidden = false;
  try { els.uploadTitle.focus(); } catch (e) {}
}
function closeModal() {
  els.uploadModal.hidden = true;
}

function init() {
  ["feed", "emptyState", "chips", "resultInfo", "feedView", "watchView", "player",
   "watchTitle", "watchStats", "watchChannel", "watchChannelSub", "watchChannelAvatar",
   "watchDescription", "likeBtn", "dislikeBtn", "subscribeBtn", "commentForm", "commentInput",
   "commentList", "commentsHeading", "upNextList", "sidebar", "subscribedList", "searchForm",
   "searchInput", "uploadModal", "uploadForm", "uploadTitle", "uploadChannel", "uploadThumb",
   "uploadVideo", "uploadCategory", "uploadDescription",
   "shortsView", "shortsList", "shortsShelfList", "watchSlot", "miniSlot", "miniplayer",
   "miniTitle", "miniPlayPauseBtn", "miniNextBtn", "miniExpandBtn", "miniCloseBtn",
   "minimizeBtn", "addQueueBtn", "nextBtn", "pipBtn", "queueBtn", "queueCount",
   "queuePanel", "queueList", "queueEmpty", "queueClearBtn", "queueCloseBtn", "autoplayToggle",
   "channelView", "libraryView", "channelPage", "libraryPage", "channelBackBtn",
   "watchLaterBtn", "watchPlaylistBtn", "speedSelect",
   "playlistModal", "playlistModalCloseBtn", "playlistModalCancelBtn", "playlistPickerVideo",
   "playlistPickerList", "playlistCreateForm", "newPlaylistName",
   "uploadFile", "uploadThumbFile"].forEach(function (id) { els[id] = byId(id); });
  if (els.autoplayToggle) els.autoplayToggle.checked = !!state.autoplay;
  // elements referenced by camelCase keys above that differ in id casing
  els.searchInput = byId("searchInput");

  byId("menuBtn").addEventListener("click", function () {
    var mobile = window.matchMedia && window.matchMedia("(max-width: 760px)").matches;
    if (mobile) {
      var open = els.sidebar.classList.toggle("open");
      byId("menuBtn").setAttribute("aria-expanded", String(open));
    } else {
      var collapsed = els.sidebar.classList.toggle("collapsed");
      byId("menuBtn").setAttribute("aria-expanded", String(!collapsed));
    }
  });
  byId("logoBtn").addEventListener("click", resetFilters);
  byId("emptyResetBtn").addEventListener("click", resetFilters);
  byId("backBtn").addEventListener("click", function () {
    if (state.currentId && playerHasSrc()) { minimizePlayer(); }
    else { showFeedView(); renderFeed(); }
  });

  document.querySelectorAll(".nav-item").forEach(function (btn) {
    btn.addEventListener("click", function () { setView(btn.getAttribute("data-view")); });
  });

  els.chips.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-category]") : null;
    if (!btn) return;
    state.category = btn.getAttribute("data-category");
    renderChips(); renderFeed();
  });

  els.searchInput.addEventListener("input", function () {
    state.query = els.searchInput.value;
    var inSpecial = (els.channelView && !els.channelView.hidden) || (els.libraryView && !els.libraryView.hidden);
    if (!els.watchView.hidden || state.view === "shorts" || inSpecial) {
      state.view = "home";
      showFeedView();
      updateNavHighlight();
    }
    renderFeed();
  });
  els.searchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    state.query = els.searchInput.value;
    state.view = "home";
    showFeedView(); renderFeed(); updateNavHighlight();
  });

  function cardOpenHandler(e) {
    if (handleCardAction(e)) return;
    var q = e.target.closest ? e.target.closest("[data-queue-add]") : null;
    if (q) { addToQueue(q.getAttribute("data-queue-add")); return; }
    var t = e.target.closest ? e.target.closest("[data-video-id]") : null;
    if (t) openWatch(t.getAttribute("data-video-id"));
  }
  els.feed.addEventListener("click", cardOpenHandler);
  els.feed.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    if (e.target.closest && e.target.closest("[data-queue-add],[data-watchlater-add],[data-playlist-add],[data-delete-video],[data-channel-link]")) return;
    var t = e.target.closest ? e.target.closest("[data-video-id]") : null;
    if (t) { e.preventDefault(); openWatch(t.getAttribute("data-video-id")); }
  });
  els.upNextList.addEventListener("click", cardOpenHandler);

  els.subscribeBtn.addEventListener("click", function () {
    var v = findVideo(state.currentId);
    if (!v) return;
    toggleSubscribeChannel(v.channel);
  });

  els.likeBtn.addEventListener("click", function () {
    var v = findVideo(state.currentId);
    if (!v) return;
    if (state.liked.has(v.id)) { state.liked.delete(v.id); v.likes = Math.max(0, v.likes - 1); }
    else {
      state.liked.add(v.id); v.likes += 1;
      if (state.disliked.has(v.id)) { state.disliked.delete(v.id); v.dislikes = Math.max(0, v.dislikes - 1); }
    }
    savePersisted();
    renderLikeButtons(v);
    if (state.view === "liked") renderLibrary();
  });
  els.dislikeBtn.addEventListener("click", function () {
    var v = findVideo(state.currentId);
    if (!v) return;
    if (state.disliked.has(v.id)) { state.disliked.delete(v.id); v.dislikes = Math.max(0, v.dislikes - 1); }
    else {
      state.disliked.add(v.id); v.dislikes += 1;
      if (state.liked.has(v.id)) { state.liked.delete(v.id); v.likes = Math.max(0, v.likes - 1); }
    }
    savePersisted();
    renderLikeButtons(v);
  });

  els.commentForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = findVideo(state.currentId);
    var text = els.commentInput.value.trim();
    if (!v || !text) return;
    addCommentTo(v, text);
    els.commentInput.value = "";
    renderComments(v);
    try { els.commentInput.focus(); } catch (err) {}
  });

  if (els.channelBackBtn) els.channelBackBtn.addEventListener("click", function () {
    state.view = "home";
    showFeedView();
    renderFeed();
    updateNavHighlight();
    try { window.scrollTo(0, 0); } catch (e) {}
  });
  function openCurrentChannel() { var v = findVideo(state.currentId); if (v) openChannelPage(v.channel); }
  if (els.watchChannel) els.watchChannel.addEventListener("click", openCurrentChannel);
  if (els.watchChannelAvatar) els.watchChannelAvatar.addEventListener("click", openCurrentChannel);
  if (els.subscribedList) els.subscribedList.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-subscribed-channel]") : null;
    if (b) openChannelPage(b.getAttribute("data-subscribed-channel"));
  });
  if (els.watchLaterBtn) els.watchLaterBtn.addEventListener("click", function () {
    if (state.currentId) toggleWatchLater(state.currentId);
  });
  if (els.watchPlaylistBtn) els.watchPlaylistBtn.addEventListener("click", function () {
    if (state.currentId) openPlaylistPicker(state.currentId);
  });
  if (els.speedSelect) els.speedSelect.addEventListener("change", function () {
    if (els.player) { try { els.player.playbackRate = parseFloat(els.speedSelect.value || "1") || 1; } catch (e) {} }
  });
  if (els.playlistModalCloseBtn) els.playlistModalCloseBtn.addEventListener("click", closePlaylistPicker);
  if (els.playlistModalCancelBtn) els.playlistModalCancelBtn.addEventListener("click", closePlaylistPicker);
  if (els.playlistModal) els.playlistModal.addEventListener("click", function (e) { if (e.target === els.playlistModal) closePlaylistPicker(); });
  if (els.playlistPickerList) els.playlistPickerList.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-picker-add]") : null;
    if (!b) return;
    if (addVideoToPlaylist(b.getAttribute("data-picker-add"), state.playlistVideoId)) {
      renderPlaylistPicker();
      if (state.view === "playlist" && els.libraryView && !els.libraryView.hidden) renderLibrary();
    }
  });
  if (els.playlistCreateForm) els.playlistCreateForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = els.newPlaylistName ? els.newPlaylistName.value.trim() : "";
    if (!name) return;
    var pl = createPlaylist(name, state.playlistVideoId);
    if (els.newPlaylistName) els.newPlaylistName.value = "";
    if (pl) { closePlaylistPicker(); if (state.view === "playlists" && els.libraryView && !els.libraryView.hidden) renderLibrary(); }
  });
  if (els.channelPage) els.channelPage.addEventListener("click", function (e) {
    var sub = e.target.closest ? e.target.closest("[data-channel-subscribe]") : null;
    if (sub) { toggleSubscribeChannel(sub.getAttribute("data-channel-subscribe")); return; }
    var up = e.target.closest ? e.target.closest("[data-channel-upload]") : null;
    if (up) { openModal(); return; }
    cardOpenHandler(e);
  });
  if (els.channelPage) els.channelPage.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    if (e.target.closest && e.target.closest("[data-queue-add],[data-watchlater-add],[data-playlist-add],[data-delete-video],[data-channel-link],[data-channel-subscribe]")) return;
    var t = e.target.closest ? e.target.closest("[data-video-id]") : null;
    if (t) { e.preventDefault(); openWatch(t.getAttribute("data-video-id")); }
  });
  if (els.libraryPage) els.libraryPage.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (handleCardAction(e)) { if (state.view === "watchlater") renderLibrary(); syncWatchLaterButtons(); return; }
    var b;
    b = t.closest("[data-library-open]"); if (b) { openWatch(b.getAttribute("data-library-open")); return; }
    b = t.closest("[data-library-browse]"); if (b) { setView("home"); return; }
    b = t.closest("[data-library-back]"); if (b) { openLibrary("playlists"); return; }
    b = t.closest("[data-clear-history]"); if (b) { clearHistory(); return; }
    b = t.closest("[data-history-remove]"); if (b) { removeFromHistory(b.getAttribute("data-history-remove")); return; }
    b = t.closest("[data-unlike]"); if (b) {
      var uv = findVideo(b.getAttribute("data-unlike"));
      if (uv && state.liked.has(uv.id)) { state.liked.delete(uv.id); uv.likes = Math.max(0, uv.likes - 1); savePersisted(); renderLikeButtons(uv); }
      renderLibrary(); return;
    }
    b = t.closest("[data-playlist-open]"); if (b) { openLibrary("playlist", b.getAttribute("data-playlist-open")); return; }
    b = t.closest("[data-playlist-playall]"); if (b) { playPlaylist(b.getAttribute("data-playlist-playall")); return; }
    b = t.closest("[data-playlist-delete]"); if (b) { deletePlaylist(b.getAttribute("data-playlist-delete")); return; }
    b = t.closest("[data-playlist-remove-item]"); if (b) { removeVideoFromPlaylist(b.getAttribute("data-playlist-id"), b.getAttribute("data-playlist-remove-item")); return; }
  });
  if (els.libraryPage) els.libraryPage.addEventListener("submit", function (e) {
    var form = e.target.closest ? e.target.closest("#libraryCreateForm") : null;
    if (!form) return;
    e.preventDefault();
    var inp = byId("libraryNewPlaylist");
    var name = inp ? inp.value.trim() : "";
    if (!name) return;
    createPlaylist(name, null);
    renderLibrary();
  });

  byId("uploadBtn").addEventListener("click", openModal);
  byId("modalCloseBtn").addEventListener("click", closeModal);
  byId("modalCancelBtn").addEventListener("click", closeModal);
  els.uploadModal.addEventListener("click", function (e) { if (e.target === els.uploadModal) closeModal(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !els.uploadModal.hidden) closeModal();
    if (e.key === "Escape" && els.playlistModal && !els.playlistModal.hidden) closePlaylistPicker();
  });
  if (els.uploadFile) els.uploadFile.addEventListener("change", function () {
    var f = els.uploadFile.files && els.uploadFile.files[0];
    if (f && els.uploadTitle && !els.uploadTitle.value.trim()) {
      els.uploadTitle.value = f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim() || f.name;
    }
  });

  els.uploadForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var title = els.uploadTitle.value.trim();
    var videoUrl = els.uploadVideo.value.trim();
    var file = (els.uploadFile && els.uploadFile.files && els.uploadFile.files[0]) || null;
    if (!title) { try { els.uploadTitle.focus(); } catch (err) {} return; }
    if (!file && !videoUrl) {
      if (els.uploadVideo) { try { els.uploadVideo.focus(); } catch (err) {} }
      return;
    }
    var channel = els.uploadChannel.value.trim() || "Your Channel";
    if (!CHANNEL_SUBS[channel]) CHANNEL_SUBS[channel] = channelSubs(channel);
    var id = "custom-" + Date.now();
    var thumbFile = (els.uploadThumbFile && els.uploadThumbFile.files && els.uploadThumbFile.files[0]) || null;
    var thumb = "";
    if (thumbFile) thumb = URL.createObjectURL(thumbFile);
    else thumb = els.uploadThumb.value.trim();
    if (!thumb) thumb = "https://picsum.photos/seed/playnest-" + id + "/640/360";
    var src = file ? URL.createObjectURL(file) : videoUrl;
    var persist = !file;
    var desc = els.uploadDescription.value.trim();
    if (!desc) desc = persist
      ? "Uploaded with the PlayNest upload dialog. This URL upload is saved in this browser, so it stays after a reload on this device."
      : "Picked from your device with the PlayNest upload dialog. File uploads play in this browser session only and are gone after a reload.";
    videos.unshift({
      id: id, title: title, channel: channel,
      category: els.uploadCategory.value || "Other",
      views: 0, ageDays: 0, duration: "New", likes: 0, dislikes: 0,
      src: src, thumb: thumb, description: desc, comments: [],
      custom: true, uploaded: true, persist: persist
    });
    els.uploadForm.reset();
    closeModal();
    savePersisted();
    state.shortsBuilt = false;
    renderShortsShelf();
    renderChips();
    state.query = ""; els.searchInput.value = "";
    state.category = "All"; renderChips();
    setView("home");
  });

  if (els.minimizeBtn) els.minimizeBtn.addEventListener("click", function () { minimizePlayer(); });
  if (els.addQueueBtn) els.addQueueBtn.addEventListener("click", function () {
    if (state.currentId) addToQueue(state.currentId);
  });
  if (els.nextBtn) els.nextBtn.addEventListener("click", function () { playNext(); });
  if (els.pipBtn) els.pipBtn.addEventListener("click", function () { togglePiP(); });
  if (els.miniPlayPauseBtn) els.miniPlayPauseBtn.addEventListener("click", function () {
    if (!els.player) return;
    if (els.player.paused) { var p = els.player.play(); if (p && typeof p.catch === "function") p.catch(function () {}); }
    else { try { els.player.pause(); } catch (e) {} }
  });
  if (els.miniNextBtn) els.miniNextBtn.addEventListener("click", function () { playNext(); });
  if (els.miniExpandBtn) els.miniExpandBtn.addEventListener("click", function () { expandMiniplayer(); });
  if (els.miniCloseBtn) els.miniCloseBtn.addEventListener("click", function () { closeMiniplayer(); });
  if (els.queueBtn) els.queueBtn.addEventListener("click", function () {
    if (!els.queuePanel) return;
    els.queuePanel.hidden = !els.queuePanel.hidden;
    updateQueueUI();
    if (!els.queuePanel.hidden && els.queueCloseBtn) { try { els.queueCloseBtn.focus(); } catch (e) {} }
  });
  if (els.queueCloseBtn) els.queueCloseBtn.addEventListener("click", function () {
    if (els.queuePanel) els.queuePanel.hidden = true;
    updateQueueUI();
    if (els.queueBtn) { try { els.queueBtn.focus(); } catch (e) {} }
  });
  if (els.queueClearBtn) els.queueClearBtn.addEventListener("click", function () { clearQueue(); });
  if (els.autoplayToggle) els.autoplayToggle.addEventListener("change", function () {
    state.autoplay = !!els.autoplayToggle.checked;
    savePersisted();
  });
  if (els.queueList) els.queueList.addEventListener("click", function (e) {
    var playB = e.target.closest ? e.target.closest("[data-queue-play]") : null;
    if (playB) {
      var pid = playB.getAttribute("data-queue-play");
      removeFromQueue(pid);
      if (els.queuePanel) els.queuePanel.hidden = true;
      updateQueueUI();
      openWatch(pid);
      return;
    }
    var remB = e.target.closest ? e.target.closest("[data-queue-remove]") : null;
    if (remB) removeFromQueue(remB.getAttribute("data-queue-remove"));
  });
  if (els.player) {
    els.player.addEventListener("ended", function () {
      if (state.autoplay) { if (!playNext()) updateMiniPlayBtn(); }
      else updateMiniPlayBtn();
    });
    els.player.addEventListener("play", function () { updateMiniPlayBtn(); });
    els.player.addEventListener("pause", function () { updateMiniPlayBtn(); });
  }
  if (els.shortsList) {
    els.shortsList.addEventListener("click", function (e) {
      var likeB = e.target.closest ? e.target.closest("[data-short-like]") : null;
      if (likeB) { toggleShortLike(likeB.getAttribute("data-short-like")); return; }
      var subB = e.target.closest ? e.target.closest("[data-short-subscribe]") : null;
      if (subB) { toggleSubscribeChannel(subB.getAttribute("data-short-subscribe")); return; }
      var chB = e.target.closest ? e.target.closest("[data-short-channel]") : null;
      if (chB) { openChannelPage(chB.getAttribute("data-short-channel")); return; }
      var comB = e.target.closest ? e.target.closest("[data-short-comments]") : null;
      if (comB) { toggleShortComments(comB.getAttribute("data-short-comments")); return; }
      var openB = e.target.closest ? e.target.closest("[data-short-open]") : null;
      if (openB) { openWatch(openB.getAttribute("data-short-open")); return; }
      var playB2 = e.target.closest ? e.target.closest("[data-short-play]") : null;
      if (playB2) { toggleShortPlay(playB2.getAttribute("data-short-play")); return; }
      var vidEl = e.target.closest ? e.target.closest(".short-video") : null;
      if (vidEl) toggleShortPlay(vidEl.getAttribute("data-short-video"));
    });
    els.shortsList.addEventListener("submit", function (e) {
      var form = e.target.closest ? e.target.closest("[data-short-comment-form]") : null;
      if (!form) return;
      e.preventDefault();
      var vid = findVideo(form.getAttribute("data-short-comment-form"));
      var input = form.querySelector("input");
      var text = input ? input.value.trim() : "";
      if (!vid || !text) return;
      addCommentTo(vid, text);
      var panel = form.closest ? form.closest(".short-comments") : null;
      if (panel) panel.innerHTML = shortCommentsHtml(vid);
      document.querySelectorAll("[data-short-comments]").forEach(function (b) {
        if (b.getAttribute("data-short-comments") === vid.id) b.textContent = "\uD83D\uDCAC " + vid.comments.length;
      });
      if (state.currentId === vid.id && els.watchView && !els.watchView.hidden) renderComments(vid);
      var newInput = panel ? panel.querySelector("input") : null;
      if (newInput) { try { newInput.focus({ preventScroll: true }); } catch (err) { try { newInput.focus(); } catch (e2) {} } }
    });
    els.shortsList.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      var t = e.target;
      var tag = t && t.tagName ? String(t.tagName).toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select" || (t && t.isContentEditable)) return;
      var cards = Array.prototype.slice.call(els.shortsList.querySelectorAll(".short"));
      if (!cards.length) return;
      var idx = -1;
      cards.forEach(function (c, i) { if (c.getAttribute("data-short-id") === state.currentShortId) idx = i; });
      if (idx === -1) idx = Math.round(els.shortsList.scrollTop / Math.max(1, els.shortsList.clientHeight));
      var next = e.key === "ArrowDown" ? Math.min(cards.length - 1, idx + 1) : Math.max(0, idx - 1);
      e.preventDefault();
      try { cards[next].scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" }); }
      catch (err) { try { cards[next].scrollIntoView(); } catch (e2) {} }
    });
  }
  if (els.shortsShelfList) els.shortsShelfList.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-short-open]") : null;
    if (b) openShorts(b.getAttribute("data-short-open"));
  });
  var openShortsBtnEl = byId("openShortsBtn");
  if (openShortsBtnEl) openShortsBtnEl.addEventListener("click", function () { openShorts(); });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { pauseAllShorts(); return; }
    if (state.view !== "shorts" || !state.currentShortId || reducedMotion()) return;
    var vid = findShortVideoEl(state.currentShortId);
    if (!vid) return;
    var card = vid.closest ? vid.closest(".short-card") : null;
    if (card && card.hasAttribute("data-user-paused")) return;
    pauseAllShorts();
    var p = vid.play();
    if (p && typeof p.catch === "function") p.catch(function () {});
  });
  if (els.pipBtn && document.pictureInPictureEnabled && els.player && typeof els.player.requestPictureInPicture === "function") {
    els.pipBtn.hidden = false;
  }

  renderChips();
  renderSubscribedList();
  renderFeed();
  renderShortsShelf();
  updateQueueUI();

  window.PlayNest = {
    videos: videos, state: state, getVisibleVideos: getVisibleVideos,
    openWatch: openWatch, setView: setView, resetFilters: resetFilters,
    formatViews: formatViews, formatAge: formatAge,
    loadVideo: loadVideo, addToQueue: addToQueue, playNext: playNext,
    minimizePlayer: minimizePlayer, expandMiniplayer: expandMiniplayer,
    closeMiniplayer: closeMiniplayer, renderShorts: renderShorts,
    openShorts: openShorts, updateQueueUI: updateQueueUI,
    openChannelPage: openChannelPage, renderChannelPage: renderChannelPage,
    openLibrary: openLibrary, renderLibrary: renderLibrary,
    toggleWatchLater: toggleWatchLater, openPlaylistPicker: openPlaylistPicker,
    closePlaylistPicker: closePlaylistPicker, createPlaylist: createPlaylist,
    addVideoToPlaylist: addVideoToPlaylist, playPlaylist: playPlaylist,
    deleteUploadedVideo: deleteUploadedVideo, clearHistory: clearHistory,
    channelSubs: channelSubs, channelColor: channelColor, savePersisted: savePersisted
  };
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
