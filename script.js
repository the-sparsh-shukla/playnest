"use strict";

/* PlayNest - a YouTube-style learning project.
   Sample videos: public test MP4s from test-videos.co.uk, media.w3.org, MDN and samplelib.com (each verified to load).
   Thumbnails: picsum.photos seeded placeholders. */

var SAMPLE = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/";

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
  currentShortId: null
};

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
  if (state.view === "library") list = list.filter(function (v) { return state.liked.has(v.id); });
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
  if (state.view === "library") return "Liked videos";
  return "Home";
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
    return '<li><span class="dot" aria-hidden="true">' + esc(initials(n)) + "</span><span>" + esc(n) + "</span></li>";
  }).join("");
}

function cardHtml(v) {
  return '<article class="card" tabindex="0" role="button" data-video-id="' + esc(v.id) + '" aria-label="Watch ' + esc(v.title) + '">' +
    '<div class="thumb-wrap"><img class="thumb" src="' + esc(v.thumb) + '" alt="" loading="lazy">' +
    '<button type="button" class="card-queue-btn" data-queue-add="' + esc(v.id) + '" aria-label="Add ' + esc(v.title) + ' to queue">+ Queue</button>' +
    '<span class="duration">' + esc(v.duration) + "</span></div>" +
    '<div class="card-body"><div class="channel-avatar" aria-hidden="true">' + esc(initials(v.channel)) + "</div>" +
    '<div><h3 class="card-title">' + esc(v.title) + "</h3>" +
    '<p class="card-meta">' + esc(v.channel) + "<br>" + formatViews(v.views) + " views &bull; " + formatAge(v.ageDays) + "</p></div></div></article>";
}

function updateNavHighlight() {
  document.querySelectorAll(".nav-item").forEach(function (btn) {
    var on = btn.getAttribute("data-view") === state.view;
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
  if (state.view === "subscriptions" && state.subscribed.size === 0) {
    byId("emptyText").textContent = "You have no subscriptions yet. Open any video and press Subscribe.";
  } else if (state.view === "library" && state.liked.size === 0) {
    byId("emptyText").textContent = "Videos you like will show up here. Open a video and press Like.";
  } else {
    byId("emptyText").textContent = "Try a different search or category.";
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
  updateQueueUI();
  return true;
}
function removeFromQueue(id) {
  var i = state.queue.indexOf(id);
  if (i !== -1) { state.queue.splice(i, 1); updateQueueUI(); }
}
function clearQueue() { state.queue = []; updateQueueUI(); }
function movePlayerTo(slot) {
  if (!els.player || !slot) return;
  if (els.player.parentNode !== slot) slot.appendChild(els.player);
}
function renderWatchMeta(v) {
  els.watchTitle.textContent = v.title;
  els.watchStats.textContent = formatViews(v.views) + " views \u2022 " + formatAge(v.ageDays) + " \u2022 " + v.category;
  els.watchChannel.textContent = v.channel;
  els.watchChannelSub.textContent = CHANNEL_SUBS[v.channel] || "subscriber count unavailable";
  els.watchChannelAvatar.textContent = initials(v.channel);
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
  if (els.feedView) els.feedView.hidden = false;
  if (!state.mini) document.title = "PlayNest \u2014 YouTube-style video platform";
}
function showFeed() { showFeedView(); }
function setView(view) {
  state.view = view;
  if (view === "shorts") {
    openShorts();
  } else {
    showFeedView();
    renderFeed();
  }
  if (els.sidebar) els.sidebar.classList.remove("open");
  updateNavHighlight();
  try { window.scrollTo(0, 0); } catch (e) {}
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
  renderSubscribedList();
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
    '<div class="short-overlay"><p class="short-channel">@' + esc(v.channel) + " \u2022 " + esc(CHANNEL_SUBS[v.channel] || "") + '</p><p class="short-title">' + esc(v.title) + "</p></div>" +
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
  renderLikeButtons(v);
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
   "queuePanel", "queueList", "queueEmpty", "queueClearBtn", "queueCloseBtn", "autoplayToggle"].forEach(function (id) { els[id] = byId(id); });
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
    if (!els.watchView.hidden || state.view === "shorts") {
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
    var q = e.target.closest ? e.target.closest("[data-queue-add]") : null;
    if (q) { addToQueue(q.getAttribute("data-queue-add")); return; }
    var t = e.target.closest ? e.target.closest("[data-video-id]") : null;
    if (t) openWatch(t.getAttribute("data-video-id"));
  }
  els.feed.addEventListener("click", cardOpenHandler);
  els.feed.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    if (e.target.closest && e.target.closest("[data-queue-add]")) return;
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
    renderLikeButtons(v);
  });
  els.dislikeBtn.addEventListener("click", function () {
    var v = findVideo(state.currentId);
    if (!v) return;
    if (state.disliked.has(v.id)) { state.disliked.delete(v.id); v.dislikes = Math.max(0, v.dislikes - 1); }
    else {
      state.disliked.add(v.id); v.dislikes += 1;
      if (state.liked.has(v.id)) { state.liked.delete(v.id); v.likes = Math.max(0, v.likes - 1); }
    }
    renderLikeButtons(v);
  });

  els.commentForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = findVideo(state.currentId);
    var text = els.commentInput.value.trim();
    if (!v || !text) return;
    v.comments.push({ author: "@you", text: text, ago: "just now" });
    els.commentInput.value = "";
    renderComments(v);
    try { els.commentInput.focus(); } catch (err) {}
  });

  byId("uploadBtn").addEventListener("click", openModal);
  byId("modalCloseBtn").addEventListener("click", closeModal);
  byId("modalCancelBtn").addEventListener("click", closeModal);
  els.uploadModal.addEventListener("click", function (e) { if (e.target === els.uploadModal) closeModal(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !els.uploadModal.hidden) closeModal();
  });

  els.uploadForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var title = els.uploadTitle.value.trim();
    var videoUrl = els.uploadVideo.value.trim();
    if (!title || !videoUrl) return;
    var channel = els.uploadChannel.value.trim() || "Your Channel";
    if (!CHANNEL_SUBS[channel]) CHANNEL_SUBS[channel] = "1 subscriber";
    var thumb = els.uploadThumb.value.trim();
    var id = "custom-" + Date.now();
    if (!thumb) thumb = "https://picsum.photos/seed/playnest-" + id + "/640/360";
    videos.unshift({
      id: id,
      title: title,
      channel: channel,
      category: els.uploadCategory.value || "Other",
      views: 0,
      ageDays: 0,
      duration: "New",
      likes: 0,
      dislikes: 0,
      src: videoUrl,
      thumb: thumb,
      description: els.uploadDescription.value.trim() || "Added locally in this demo with the Add-video dialog. No file was uploaded to a server.",
      comments: []
    });
    els.uploadForm.reset();
    closeModal();
    state.shortsBuilt = false;
    renderShortsShelf();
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
      vid.comments.push({ author: "@you", text: text, ago: "just now" });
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
    openShorts: openShorts, updateQueueUI: updateQueueUI
  };
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
