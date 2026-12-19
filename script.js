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
  currentId: null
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
    '<span class="duration">' + esc(v.duration) + "</span></div>" +
    '<div class="card-body"><div class="channel-avatar" aria-hidden="true">' + esc(initials(v.channel)) + "</div>" +
    '<div><h3 class="card-title">' + esc(v.title) + "</h3>" +
    '<p class="card-meta">' + esc(v.channel) + "<br>" + formatViews(v.views) + " views &bull; " + formatAge(v.ageDays) + "</p></div></div></article>";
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

function openWatch(id) {
  var v = findVideo(id);
  if (!v) return;
  state.currentId = id;
  els.player.src = v.src;
  els.player.poster = v.thumb || "";
  els.player.setAttribute("aria-label", "Playing: " + v.title);
  if (typeof els.player.load === "function") { try { els.player.load(); } catch (e) {} }
  if (typeof els.player.play === "function") {
    var p = els.player.play();
    if (p && typeof p.catch === "function") p.catch(function () {});
  }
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
  els.feedView.hidden = true;
  els.watchView.hidden = false;
  document.title = v.title + " - PlayNest";
  try { window.scrollTo(0, 0); } catch (e) {}
}

function showFeed() {
  try { els.player.pause(); } catch (e) {}
  els.player.removeAttribute("src");
  if (typeof els.player.load === "function") { try { els.player.load(); } catch (e) {} }
  els.watchView.hidden = true;
  els.feedView.hidden = false;
  document.title = "PlayNest \u2014 YouTube-style video platform";
  state.currentId = null;
}
function setView(view) {
  state.view = view;
  showFeed();
  renderFeed();
  els.sidebar.classList.remove("open");
  try { window.scrollTo(0, 0); } catch (e) {}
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
   "uploadVideo", "uploadCategory", "uploadDescription"].forEach(function (id) { els[id] = byId(id); });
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
  byId("backBtn").addEventListener("click", function () { showFeed(); renderFeed(); });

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
    if (!els.watchView.hidden) showFeed();
    renderFeed();
  });
  els.searchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    state.query = els.searchInput.value;
    showFeed(); renderFeed();
  });

  function cardOpenHandler(e) {
    var t = e.target.closest ? e.target.closest("[data-video-id]") : null;
    if (t) openWatch(t.getAttribute("data-video-id"));
  }
  els.feed.addEventListener("click", cardOpenHandler);
  els.feed.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var t = e.target.closest ? e.target.closest("[data-video-id]") : null;
    if (t) { e.preventDefault(); openWatch(t.getAttribute("data-video-id")); }
  });
  els.upNextList.addEventListener("click", cardOpenHandler);

  els.subscribeBtn.addEventListener("click", function () {
    var v = findVideo(state.currentId);
    if (!v) return;
    if (state.subscribed.has(v.channel)) state.subscribed.delete(v.channel);
    else state.subscribed.add(v.channel);
    renderSubscribeButton(v.channel);
    renderSubscribedList();
    if (state.view === "subscriptions") renderFeed();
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
    state.query = ""; els.searchInput.value = "";
    state.category = "All"; renderChips();
    setView("home");
  });

  renderChips();
  renderSubscribedList();
  renderFeed();

  window.PlayNest = {
    videos: videos, state: state, getVisibleVideos: getVisibleVideos,
    openWatch: openWatch, setView: setView, resetFilters: resetFilters,
    formatViews: formatViews, formatAge: formatAge
  };
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
