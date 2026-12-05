const DEFAULT_STORE_APPS = [
  {
    id: "com.aureiq.calc",
    name: "QuickCalc Pro",
    author: "Aureiq Team",
    company: "Aureiq Labs",
    category: "Tools",
    icon: "🧮",
    iconImg: "",
    version: "1.2.0",
    size: "28 KB",
    mode: "offline",
    likes: 42,
    rating: "4.9",
    remixable: true,
    about: "A fast, distraction-free calculator built as an Aureiq Package (.aqp). Works 100% offline with zero data.",
    event: "🎉 v1.2 Update: Added history tape and instant copy!",
    comments: [
      { user: "Chinedu_Dev", stars: "5★", text: "Super fast and uses zero data!" },
      { user: "Amaka_Tech", stars: "5★", text: "Love that it opens instantly." }
    ],
    code: `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:sans-serif;background:#0f172a;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;margin:0}input{width:240px;padding:14px;font-size:22px;text-align:right;border-radius:12px;border:none;margin-bottom:12px;background:#1e293b;color:#00d2ff}.grid{display:grid;grid-template-columns:repeat(4,56px);gap:8px}button{padding:16px;font-size:18px;border:none;border-radius:12px;background:#1e293b;color:#fff;font-weight:bold}button.op{background:#00d2ff;color:#000}</style></head><body><input id="d" readonly value="0"><div class="grid"><button onclick="a('7')">7</button><button onclick="a('8')">8</button><button onclick="a('9')">9</button><button class="op" onclick="a('/')">÷</button><button onclick="a('4')">4</button><button onclick="a('5')">5</button><button onclick="a('6')">6</button><button class="op" onclick="a('*')">×</button><button onclick="a('1')">1</button><button onclick="a('2')">2</button><button onclick="a('3')">3</button><button class="op" onclick="a('-')">-</button><button onclick="c()">C</button><button onclick="a('0')">0</button><button class="op" onclick="eq()">=</button><button class="op" onclick="a('+')">+</button></div><script>let d=document.getElementById('d');function a(v){d.value=d.value==='0'?v:d.value+v}function c(){d.value='0'}function eq(){try{d.value=eval(d.value)}catch{d.value='Error'}}</script></body></html>`
  },
  {
    id: "com.aureiq.shopledger",
    name: "ShopKeeper Ledger",
    author: "Ngozi Builds",
    company: "Ngozi Digital Studio",
    category: "Business",
    icon: "🏪",
    iconImg: "",
    version: "1.0.5",
    size: "42 KB",
    mode: "offline",
    likes: 31,
    rating: "4.8",
    remixable: true,
    about: "Track daily shop sales, customer balances, and instant receipts right on your phone without internet.",
    event: "📢 New Feature: Export daily totals in one tap!",
    comments: [{ user: "KemiStore", stars: "5★", text: "Helps me track my daily sales easily." }],
    code: `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:sans-serif;background:#0b1120;color:#f8fafc;padding:20px}h2{color:#00d2ff}input,button{width:100%;padding:12px;margin:6px 0;border-radius:10px;border:none;box-sizing:border-box}input{background:#1e293b;color:#fff}button{background:#00d2ff;color:#000;font-weight:bold}.item{background:#1e293b;padding:10px;border-radius:8px;margin-top:8px;display:flex;justify-content:space-between}</style></head><body><h2>🏪 Shop Ledger</h2><input id="n" placeholder="Item or Customer Name"><input id="p" type="number" placeholder="Amount (₦)"><button onclick="add()">+ Record Sale</button><h3 id="tot">Total: ₦0</h3><div id="list"></div><script>let t=0;function add(){let n=document.getElementById('n').value,p=Number(document.getElementById('p').value);if(!n||!p)return;t+=p;document.getElementById('tot').innerText='Total: ₦'+t;document.getElementById('list').innerHTML+='<div class="item"><span>'+n+'</span><strong>₦'+p+'</strong></div>';document.getElementById('n').value='';document.getElementById('p').value='';}</script></body></html>`
  },
  {
    id: "com.aureiq.studyquiz",
    name: "BrainSpark Quiz",
    author: "EduAureiq",
    company: "",
    category: "Education",
    icon: "🧠",
    iconImg: "",
    version: "1.1.0",
    size: "36 KB",
    mode: "offline",
    likes: 27,
    rating: "4.7",
    remixable: true,
    about: "Test your general knowledge and science skills offline. Remix this app in Aureiq Studio to add your own exam flashcards!",
    event: "🏆 Weekly Challenge: Score 100% in Science Mode!",
    comments: [],
    code: `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:sans-serif;background:#0f172a;color:#fff;padding:20px;text-align:center}.card{background:#1e293b;padding:20px;border-radius:16px;margin-top:20px}button{display:block;width:100%;padding:12px;margin:10px 0;border-radius:10px;border:none;background:#00d2ff;color:#000;font-weight:bold}</style></head><body><h2>🧠 BrainSpark Quiz</h2><div class="card"><p id="q">What planet is known as the Red Planet?</p><button onclick="ans(true)">Mars</button><button onclick="ans(false)">Venus</button><p id="res"></p></div><script>function ans(ok){document.getElementById('res').innerText=ok?'✅ Correct! Great job!':'❌ Try again!'}</script></body></html>`
  },
  {
    id: "com.aureiq.weathernote",
    name: "Live News & Feed",
    author: "PulseWeb",
    company: "Pulse Media",
    category: "Tools",
    icon: "🌐",
    iconImg: "",
    version: "1.0.0",
    size: "51 KB",
    mode: "online",
    likes: 15,
    rating: "4.5",
    remixable: false,
    about: "A lightweight web reader that fetches live headlines when mobile data is active.",
    event: "🌐 Online Sync Ready",
    comments: [],
    code: `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:sans-serif;background:#0b1120;color:#fff;padding:20px}.box{background:#1e293b;padding:14px;border-radius:12px;margin-top:12px}</style></head><body><h2>🌐 Live Tech Feed</h2><div class="box"><strong>Aureiq Hub .aqp Standard</strong><p>Build, share, and install lightweight web apps anywhere.</p></div></body></html>`
  }
];

let communityApps = JSON.parse(localStorage.getItem("aureiq_community_apps") || "[]");
let installedApps = JSON.parse(localStorage.getItem("aureiq_installed") || "[]");
let followedCreators = JSON.parse(localStorage.getItem("aureiq_following") || "[]");
let likedApps = JSON.parse(localStorage.getItem("aureiq_likes") || "[]");
let customComments = JSON.parse(localStorage.getItem("aureiq_comments") || "{}");
let myProfile = JSON.parse(localStorage.getItem("aureiq_my_profile") || '{"name":"Aureiq Creator","company":"","bio":"Building zero-data .aqp apps on Aureiq Hub.","avatar":"🧑‍💻"}');
let currentCategory = "All", currentSearch = "", librarySearchQuery = "", selectedTemplate = "blank", pendingInstallApp = null, uploadedIconDataUrl = "";

function getAllStoreApps() { return [...communityApps, ...DEFAULT_STORE_APPS]; }
function renderAppIconHtml(app) { return app.iconImg ? `<img src="${app.iconImg}" alt="${app.name}" />` : (app.icon || "📦"); }

function showBrandNotice(title, message) {
  document.getElementById("noticeTitle").textContent = title;
  document.getElementById("noticeMessage").textContent = message;
  document.getElementById("brandNoticeModal").classList.remove("hidden");
}

function showBrandToast(message) {
  const toast = document.getElementById("brandToast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.add("hidden"), 2500);
}
document.addEventListener("DOMContentLoaded", function() {
  var st = document.createElement("style");
  st.textContent = ".bottom-nav{position:fixed!important;bottom:0!important;left:0!important;right:0!important;z-index:30!important;display:grid!important;grid-template-columns:repeat(4,1fr)!important;background:var(--bg-card)!important;border-top:1px solid var(--border-color)!important;padding:6px 0 8px!important}.nav-item{background:none!important;border:none!important;color:var(--text-secondary)!important;display:flex!important;flex-direction:column!important;align-items:center!important;gap:3px!important;font-size:.72rem!important;font-weight:600!important;cursor:pointer!important}.nav-item.active{color:var(--accent)!important}.nav-icon{font-size:1.2rem!important}.modal-backdrop{position:fixed!important;inset:0!important;z-index:50!important;background:var(--modal-overlay)!important;display:flex!important;align-items:flex-end!important;justify-content:center!important}.bottom-sheet{width:100%!important;max-width:600px!important;max-height:88vh!important;overflow-y:auto!important;background:var(--bg-card)!important;border-top-left-radius:24px!important;border-top-right-radius:24px!important;border-top:1px solid var(--border-color)!important;padding:12px 18px 28px!important}.sandbox-sheet{width:100%!important;height:100%!important;background:var(--bg-main)!important;display:flex!important;flex-direction:column!important}.sandbox-topbar{display:flex!important;justify-content:space-between!important;align-items:center!important;padding:10px 16px!important;background:var(--bg-card)!important;border-bottom:1px solid var(--border-color)!important;font-weight:700!important}.full-iframe{flex:1!important;width:100%!important;border:none!important;background:#fff!important}.confirm-sheet{width:92%!important;max-width:420px!important;margin-bottom:24px!important;background:var(--bg-card)!important;border:1px solid var(--border-color)!important;border-radius:20px!important;padding:18px!important}.confirm-actions{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important;margin-top:14px!important}.brand-toast{position:fixed!important;bottom:78px!important;left:50%!important;transform:translateX(-50%)!important;z-index:60!important;background:var(--bg-elevated)!important;color:var(--text-primary)!important;border:1px solid var(--accent)!important;padding:9px 16px!important;border-radius:999px!important;font-size:.82rem!important;font-weight:600!important}";
  document.head.appendChild(st);

  var savedTheme = localStorage.getItem("aureiq_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  var tBtn = document.getElementById("themeToggle");
  tBtn.textContent = savedTheme === "dark" ? "☀️" : "🌙";
  tBtn.onclick = function() {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("aureiq_theme", next);
    tBtn.textContent = next === "dark" ? "☀️" : "🌙";
  };

  var badge = document.getElementById("netStatusBadge");
  function updateNet() {
    badge.textContent = navigator.onLine ? "● Online" : "● Offline";
    badge.className = navigator.onLine ? "net-badge online" : "net-badge offline";
  }
  updateNet();
  window.addEventListener("online", updateNet);
  window.addEventListener("offline", updateNet);

  document.querySelectorAll(".nav-item").forEach(function(item) {
    item.onclick = function() {
      document.querySelectorAll(".nav-item").forEach(function(n) { n.classList.remove("active"); });
      document.querySelectorAll(".tab-view").forEach(function(v) { v.classList.remove("active"); });
      item.classList.add("active");
      document.getElementById(item.dataset.target).classList.add("active");
    };
  });

  document.getElementById("storeSearch").oninput = function(e) { currentSearch = e.target.value.toLowerCase(); renderStore(); };
  document.getElementById("librarySearch").oninput = function(e) { librarySearchQuery = e.target.value.toLowerCase(); renderLibrary(); };
  document.querySelectorAll("#categoryPills .pill").forEach(function(pill) {
    pill.onclick = function() {
      document.querySelectorAll("#categoryPills .pill").forEach(function(p) { p.classList.remove("active"); });
      pill.classList.add("active");
      currentCategory = pill.dataset.cat;
      document.getElementById("storeSectionTitle").textContent = currentCategory === "All" ? "Featured .aqp Apps" : currentCategory + " Apps";
      renderStore();
    };
  });

  document.getElementById("btnCloseNotice").onclick = function() { document.getElementById("brandNoticeModal").classList.add("hidden"); };
  document.getElementById("btnOpenMyProfile").onclick = function() { openCreatorProfile(myProfile.name, true); };
  document.getElementById("spotlightBtn").onclick = function() { document.querySelector('[data-target="tab-studio"]').click(); };
  document.getElementById("closeSandbox").onclick = function() { document.getElementById("sandboxModal").classList.add("hidden"); document.getElementById("liveAppFrame").srcdoc = ""; };
  document.getElementById("btnCancelInstall").onclick = function() { document.getElementById("installConfirmModal").classList.add("hidden"); renderStore(); };
  document.getElementById("btnConfirmInstall").onclick = function() {
    if (!pendingInstallApp) return;
    installedApps = [pendingInstallApp].concat(installedApps.filter(function(i) { return i.id !== pendingInstallApp.id; }));
    localStorage.setItem("aureiq_installed", JSON.stringify(installedApps));
    document.getElementById("installConfirmModal").classList.add("hidden");
    renderStore();
    renderLibrary();
    showBrandToast(pendingInstallApp.name + " installed!");
    launchSandboxApp(pendingInstallApp.name, pendingInstallApp.code);
  };

  renderStore();
  renderLibrary();
  initStudio();
  initConverter();
  initVault();
});

function launchSandboxApp(title, htmlCode) {
  document.getElementById("sandboxTitle").textContent = title;
  document.getElementById("liveAppFrame").srcdoc = htmlCode;
  document.getElementById("sandboxModal").classList.remove("hidden");
}

function renderStore() {
  var grid = document.getElementById("storeGrid");
  grid.innerHTML = "";
  var filtered = getAllStoreApps().filter(function(app) {
    return (currentCategory === "All" || app.category.toLowerCase() === currentCategory.toLowerCase()) &&
      (app.name.toLowerCase().indexOf(currentSearch) > -1 || app.author.toLowerCase().indexOf(currentSearch) > -1 || app.about.toLowerCase().indexOf(currentSearch) > -1);
  });
  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state-card"><h3>No apps in ' + currentCategory + ' yet</h3><p class="helper-text">Be the first to build a ' + currentCategory + ' .aqp app!</p><button id="emptyBuildBtn" class="btn-primary small">Create in Studio</button></div>';
    document.getElementById("emptyBuildBtn").onclick = function() { document.querySelector('[data-target="tab-studio"]').click(); };
    return;
  }
  filtered.forEach(function(app) {
    var installed = installedApps.find(function(i) { return i.id === app.id; });
    var likes = (app.likes || 0) + (likedApps.indexOf(app.id) > -1 ? 1 : 0);
    var card = document.createElement("div");
    card.className = "app-card";
    card.innerHTML = '<div class="app-card-top"><div class="app-emoji-icon">' + renderAppIconHtml(app) + '</div><div><div class="app-title">' + app.name + '</div><div class="app-meta">' + app.size + ' • ' + (app.rating || "5.0") + '★ • ❤️' + likes + '</div></div></div><div class="badge-row"><span class="' + (app.mode === "offline" ? "badge-offline" : "badge-online") + '">' + (app.mode === "offline" ? "100% Offline" : "Online") + '</span>' + (app.company ? '<span class="badge-studio">' + app.company + '</span>' : '') + '</div><div id="action-slot-' + app.id + '"><button class="' + (installed ? "btn-secondary" : "btn-primary") + ' full-width small">' + (installed ? "Open App" : "Install") + '</button></div>';
    card.onclick = function(e) {
      if (e.target.tagName === "BUTTON") { e.stopPropagation(); installed ? launchSandboxApp(app.name, app.code) : startDownloadSequence(app); return; }
      openAppDetails(app);
    };
    grid.appendChild(card);
  });
}

function startDownloadSequence(app) {
  var slot = document.getElementById("action-slot-" + app.id);
  if (!slot) return;
  var pct = 0;
  slot.innerHTML = '<div class="progress-bar-wrap"><div class="progress-bar-fill" id="fill-' + app.id + '" style="width:0%"></div><span class="progress-bar-label" id="lbl-' + app.id + '">0%</span></div>';
  var timer = setInterval(function() {
    pct = Math.min(100, pct + 25);
    document.getElementById("fill-" + app.id).style.width = pct + "%";
    document.getElementById("lbl-" + app.id).textContent = pct === 100 ? "100% Packing..." : pct + "%";
    if (pct === 100) {
      clearInterval(timer);
      setTimeout(function() {
        pendingInstallApp = app;
        document.getElementById("confirmAppName").textContent = "Install " + app.name + "?";
        document.getElementById("confirmAppMeta").textContent = "v" + (app.version || "1.0.0") + " • " + app.size + " • Safe-Code Verified";
        document.getElementById("installConfirmModal").classList.remove("hidden");
      }, 250);
    }
  }, 180);
}

function openAppDetails(app) {
  var modal = document.getElementById("appDetailModal"), body = document.getElementById("modalBody");
  var isInstalled = installedApps.some(function(i) { return i.id === app.id; });
  var isFollowing = followedCreators.indexOf(app.author) > -1;
  var isLiked = likedApps.indexOf(app.id) > -1;
  var allComments = (app.comments || []).concat(customComments[app.id] || []);
  var selectedStars = "5★";
  body.innerHTML = "";
  var h = document.createElement("div");
  h.style.cssText = "display:flex;align-items:center;gap:12px;margin-bottom:12px";
  var ic = document.createElement("div");
  ic.className = "app-emoji-icon";
  ic.style.cssText = "width:56px;height:56px;font-size:1.8rem";
  ic.textContent = app.icon || "📦";
  var info = document.createElement("div");
  info.style.flex = "1";
  var t = document.createElement("h2");
  t.textContent = app.name;
  var sub = document.createElement("div");
  sub.className = "app-meta";
  sub.textContent = "By " + app.author + (app.company ? " • " + app.company : "");
  sub.style.cursor = "pointer";
  sub.onclick = function() { openCreatorProfile(app.author, app.author === myProfile.name); };
  info.appendChild(t);
  info.appendChild(sub);

  var folBtn = document.createElement("button");
  folBtn.className = "btn-secondary small";
  folBtn.textContent = isFollowing ? "✓ Following" : "+ Follow";
  folBtn.onclick = function() {
    followedCreators = isFollowing ? followedCreators.filter(function(a) { return a !== app.author; }) : followedCreators.concat([app.author]);
    localStorage.setItem("aureiq_following", JSON.stringify(followedCreators));
    openAppDetails(app);
  };
  h.appendChild(ic);
  h.appendChild(info);
  h.appendChild(folBtn);
  body.appendChild(h);

  var badges = document.createElement("div");
  badges.className = "badge-row";
  badges.style.marginBottom = "12px";
  var b1 = document.createElement("span");
  b1.className = app.mode === "offline" ? "badge-offline" : "badge-online";
  b1.textContent = app.mode === "offline" ? "100% Offline" : "Online";
  var likeBtn = document.createElement("button");
  likeBtn.className = "pill" + (isLiked ? " active" : "");
  likeBtn.textContent = (isLiked ? "❤️ Liked (" : "🤍 Like (") + ((app.likes || 0) + (isLiked ? 1 : 0)) + ")";
  likeBtn.onclick = function() {
    likedApps = isLiked ? likedApps.filter(function(x) { return x !== app.id; }) : likedApps.concat([app.id]);
    localStorage.setItem("aureiq_likes", JSON.stringify(likedApps));
    renderStore();
    openAppDetails(app);
  };
  badges.appendChild(b1);
  badges.appendChild(likeBtn);
  body.appendChild(badges);

  var actRow = document.createElement("div");
  actRow.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px";
  var instBtn = document.createElement("button");
  instBtn.className = "btn-primary";
  instBtn.textContent = isInstalled ? "▶ Open App" : "⬇ Install";
  instBtn.onclick = function() { modal.classList.add("hidden"); isInstalled ? launchSandboxApp(app.name, app.code) : startDownloadSequence(app); };
  var tryBtn = document.createElement("button");
  tryBtn.className = "btn-secondary";
  tryBtn.textContent = "⚡ Try Live";
  tryBtn.onclick = function() { modal.classList.add("hidden"); launchSandboxApp(app.name, app.code); };
  actRow.appendChild(instBtn);
  actRow.appendChild(tryBtn);
  body.appendChild(actRow);

  if (app.remixable) {
    var remBtn = document.createElement("button");
    remBtn.className = "btn-secondary full-width";
    remBtn.style.marginBottom = "10px";
    remBtn.textContent = "✨ Remix in Aureiq Studio";
    remBtn.onclick = function() {
      modal.classList.add("hidden");
      document.querySelector('[data-target="tab-studio"]').click();
      document.getElementById("studioAppName").value = app.name + " Remix";
      document.getElementById("studioRawCode").value = app.code;
      document.getElementById("studioPreview").srcdoc = app.code;
    };
    body.appendChild(remBtn);
  }

  var desc = document.createElement("p");
  desc.className = "helper-text";
  desc.textContent = app.about;
  body.appendChild(desc);

  var starsRow = document.createElement("div");
  starsRow.className = "star-picker";
  ["5★", "4★", "3★", "2★", "1★"].forEach(function(stLabel) {
    var sb = document.createElement("button");
    sb.className = "star-btn" + (stLabel === selectedStars ? " active" : "");
    sb.textContent = stLabel;
    sb.onclick = function() {
      starsRow.querySelectorAll(".star-btn").forEach(function(x) { x.classList.remove("active"); });
      sb.classList.add("active");
      selectedStars = stLabel;
    };
    starsRow.appendChild(sb);
  });
  body.appendChild(starsRow);

  var cRow = document.createElement("div");
  cRow.style.cssText = "display:flex;gap:6px;margin-bottom:10px";
  var cInp = document.createElement("input");
  cInp.className = "input-field";
  cInp.style.margin = "0";
  cInp.placeholder = "Write a review...";
  var cPost = document.createElement("button");
  cPost.className = "btn-primary small";
  cPost.textContent = "Post";
  cPost.onclick = function() {
    var txt = cInp.value.trim();
    if (!txt) return;
    customComments[app.id] = [{ user: myProfile.name, stars: selectedStars, text: txt }].concat(customComments[app.id] || []);
    localStorage.setItem("aureiq_comments", JSON.stringify(customComments));
    openAppDetails(app);
  };
  cRow.appendChild(cInp);
  cRow.appendChild(cPost);
  body.appendChild(cRow);

  allComments.forEach(function(c) {
    var cb = document.createElement("div");
    cb.className = "comment-box";
    cb.textContent = c.user + " (" + c.stars + "): " + c.text;
    body.appendChild(cb);
  });

  modal.classList.remove("hidden");
  modal.onclick = function(e) { if (e.target === modal) modal.classList.add("hidden"); };
}

function openCreatorProfile(name, isOwn) {
  var modal = document.getElementById("appDetailModal"), body = document.getElementById("modalBody");
  var apps = getAllStoreApps().filter(function(a) { return a.author === name; });
  body.innerHTML = "";
  var h = document.createElement("h2");
  h.textContent = name + (isOwn && myProfile.company ? " (" + myProfile.company + ")" : "");
  body.appendChild(h);
  if (isOwn) {
    var nInp = document.createElement("input");
    nInp.className = "input-field";
    nInp.value = myProfile.name;
    nInp.placeholder = "Creator Name";
    var cInp = document.createElement("input");
    cInp.className = "input-field";
    cInp.value = myProfile.company || "";
    cInp.placeholder = "Optional Studio / Company";
    var sBtn = document.createElement("button");
    sBtn.className = "btn-primary small full-width";
    sBtn.textContent = "Save Profile";
    sBtn.onclick = function() {
      myProfile.name = nInp.value.trim() || "Aureiq Creator";
      myProfile.company = cInp.value.trim();
      localStorage.setItem("aureiq_my_profile", JSON.stringify(myProfile));
      showBrandToast("Profile saved!");
      modal.classList.add("hidden");
    };
    body.appendChild(nInp);
    body.appendChild(cInp);
    body.appendChild(sBtn);
  }
  apps.forEach(function(a) {
    var row = document.createElement("div");
    row.className = "library-item";
    row.textContent = (a.icon || "📦") + " " + a.name + " • " + a.size;
    body.appendChild(row);
  });
  modal.classList.remove("hidden");
}

function initStudio() {
  function build() {
    var name = document.getElementById("studioAppName").value || "My App";
    var color = document.getElementById("studioColor").value;
    var dark = document.getElementById("studioTheme").value === "dark";
    var promptTxt = document.getElementById("studioPrompt").value || "Built in Aureiq Studio";
    var html = "<!DOCTYPE html><html><body style='font-family:sans-serif;background:" + (dark ? "#0b1120" : "#f8fafc") + ";color:" + (dark ? "#fff" : "#0f172a") + ";padding:20px'><h2 style='color:" + color + "'>" + name + "</h2><p>" + promptTxt + "</p></body></html>";
    document.getElementById("studioRawCode").value = html;
    document.getElementById("studioPreview").srcdoc = html;
  }
  document.querySelectorAll("#studioTemplates .chip").forEach(function(c) {
    c.onclick = function() {
      document.querySelectorAll("#studioTemplates .chip").forEach(function(x) { x.classList.remove("active"); });
      c.classList.add("active");
      if (c.dataset.tpl === "blank") document.getElementById("btnCodeMode").click();
      build();
    };
  });
  document.getElementById("btnVisualMode").onclick = function() {
    document.getElementById("btnVisualMode").classList.add("active");
    document.getElementById("btnCodeMode").classList.remove("active");
    document.getElementById("codeEditorBox").classList.add("hidden");
  };
  document.getElementById("btnCodeMode").onclick = function() {
    document.getElementById("btnCodeMode").classList.add("active");
    document.getElementById("btnVisualMode").classList.remove("active");
    document.getElementById("codeEditorBox").classList.remove("hidden");
  };
  document.getElementById("btnGenerateApp").onclick = function() {
    document.getElementById("btnCodeMode").classList.contains("active") ? (document.getElementById("studioPreview").srcdoc = document.getElementById("studioRawCode").value) : build();
  };
  document.getElementById("studioRawCode").oninput = function(e) { document.getElementById("studioPreview").srcdoc = e.target.value; };
  document.getElementById("btnFullSandbox").onclick = function() { launchSandboxApp(document.getElementById("studioAppName").value, document.getElementById("studioRawCode").value); };
  document.getElementById("btnExportStudioAqp").onclick = function() { downloadAqpPackage({ name: document.getElementById("studioAppName").value || "StudioApp", author: myProfile.name, category: "Tools", about: "Built in Studio", code: document.getElementById("studioRawCode").value, remixable: true }); };
  build();
}

function initConverter() {
  var codeInput = document.getElementById("convCode");
  document.getElementById("convHasCompany").onchange = function(e) { document.getElementById("convCompany").classList.toggle("hidden", !e.target.checked); };
  document.getElementById("convImageRights").onchange = function(e) {
    document.getElementById("convIconUpload").disabled = !e.target.checked;
    document.getElementById("convIconUploadLabel").classList.toggle("disabled-btn", !e.target.checked);
  };
  document.getElementById("convIconUpload").onchange = function(e) {
    var f = e.target.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function() { uploadedIconDataUrl = r.result; document.getElementById("convIconPreviewBox").textContent = "Preview: Image Ready"; };
    r.readAsDataURL(f);
  };
  document.getElementById("convFileUpload").onchange = async function(e) {
    var f = e.target.files[0];
    if (!f) return;
    document.getElementById("convName").value = f.name.replace(/\.(html|zip)$/i, "");
    codeInput.value = f.name.endsWith(".zip") ? await (await JSZip.loadAsync(f)).file("index.html").async("string") : await f.text();
  };
  document.querySelectorAll("#convCatChips .chip").forEach(function(c) {
    c.onclick = function() {
      document.querySelectorAll("#convCatChips .chip").forEach(function(x) { x.classList.remove("active"); });
      c.classList.add("active");
      document.getElementById("convCategory").value = c.dataset.cat;
    };
  });
  function getObj() {
    if (!document.getElementById("convName").value.trim() || !codeInput.value.trim() || !document.getElementById("convCodeRights").checked) {
      showBrandNotice("Check Fields", "Enter app name, paste code, and tick the Creator Rule box.");
      return null;
    }
    return {
      id: "com.aureiq.u." + Date.now(),
      name: document.getElementById("convName").value.trim(),
      author: document.getElementById("convAuthor").value.trim() || myProfile.name,
      company: document.getElementById("convHasCompany").checked ? document.getElementById("convCompany").value.trim() : "",
      version: document.getElementById("convVersion").value || "1.0.0",
      category: document.getElementById("convCategory").value || "Tools",
      about: document.getElementById("convAbout").value || "Aureiq App",
      icon: document.getElementById("convEmojiIcon").value || "📦",
      iconImg: uploadedIconDataUrl,
      size: Math.max(1, Math.round(codeInput.value.length / 1024)) + " KB",
      mode: /https?:\/\//i.test(codeInput.value) ? "online" : "offline",
      likes: 1,
      rating: "5.0",
      remixable: document.getElementById("convAllowRemix").checked,
      comments: [],
      code: codeInput.value
    };
  }
  document.getElementById("btnPreviewConvert").onclick = function() { if (codeInput.value.trim()) launchSandboxApp("Test Run", codeInput.value); };
  document.getElementById("btnPublishStore").onclick = function() {
    var o = getObj();
    if (!o) return;
    communityApps.unshift(o);
    localStorage.setItem("aureiq_community_apps", JSON.stringify(communityApps));
    renderStore();
    showBrandToast("Posted to Store!");
    document.querySelector('[data-target="tab-store"]').click();
  };
  document.getElementById("btnConvertAqp").onclick = function() { var o = getObj(); if (o) downloadAqpPackage(o); };
}

async function downloadAqpPackage(appObj) {
  if (typeof JSZip === "undefined") { showBrandNotice("JSZip Offline", "Connect briefly to pack .aqp files."); return; }
  var zip = new JSZip();
  zip.file("manifest.json", JSON.stringify({ aqp_version: 1, app_name: appObj.name, package_id: appObj.id, author: appObj.author, category: appObj.category, mode: appObj.mode, remixable: appObj.remixable }, null, 2));
  zip.file("index.html", appObj.code);
  var blob = await zip.generateAsync({ type: "blob" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = appObj.name.replace(/\s+/g, "_") + ".aqp";
  a.click();
  showBrandToast("Exported " + appObj.name + ".aqp!");
}

function renderLibrary() {
  var list = document.getElementById("libraryList");
  var filtered = installedApps.filter(function(a) { return a.name.toLowerCase().indexOf(librarySearchQuery) > -1; });
  document.getElementById("storageStats").textContent = (filtered.length * 38) + " KB Used";
  list.innerHTML = "";
  if (!filtered.length) {
    var empty = document.createElement("p");
    empty.className = "helper-text";
    empty.textContent = "No installed apps yet.";
    list.appendChild(empty);
    return;
  }
  filtered.forEach(function(app) {
    var row = document.createElement("div");
    row.className = "library-item";
    var left = document.createElement("div");
    left.textContent = (app.icon || "📦") + " " + app.name + " (" + (app.size || "35 KB") + ")";
    var btns = document.createElement("div");
    btns.className = "lib-actions";
    var bOpen = document.createElement("button");
    bOpen.className = "btn-primary small";
    bOpen.textContent = "Open";
    bOpen.onclick = function() { launchSandboxApp(app.name, app.code); };
    var bShare = document.createElement("button");
    bShare.className = "btn-secondary small";
    bShare.textContent = "📦";
    bShare.onclick = function() { downloadAqpPackage(app); };
    var bDel = document.createElement("button");
    bDel.className = "btn-secondary small";
    bDel.textContent = "✕";
    bDel.onclick = function() {
      installedApps = installedApps.filter(function(i) { return i.id !== app.id; });
      localStorage.setItem("aureiq_installed", JSON.stringify(installedApps));
      renderLibrary();
      renderStore();
    };
    btns.appendChild(bOpen);
    btns.appendChild(bShare);
    btns.appendChild(bDel);
    row.appendChild(left);
    row.appendChild(btns);
    list.appendChild(row);
  });
}

function initVault() {
  document.getElementById("inputOpenAqp").onchange = async function(e) {
    var f = e.target.files[0];
    if (!f || typeof JSZip === "undefined") return;
    var zip = await JSZip.loadAsync(f);
    var meta = JSON.parse(await zip.file("manifest.json").async("string") || "{}");
    var code = await zip.file("index.html").async("string");
    if (!code) return;
    pendingInstallApp = { id: meta.package_id || "local." + Date.now(), name: meta.app_name || f.name, size: Math.max(1, Math.round(f.size / 1024)) + " KB", mode: meta.mode || "offline", code: code };
    document.getElementById("confirmAppName").textContent = "Install " + pendingInstallApp.name + "?";
    document.getElementById("installConfirmModal").classList.remove("hidden");
  };
  document.getElementById("btnBackupVault").onclick = async function() {
    if (!installedApps.length) return;
    var zip = new JSZip();
    zip.file("aureiq_vault.json", JSON.stringify(installedApps));
    var a = document.createElement("a");
    a.href = URL.createObjectURL(await zip.generateAsync({ type: "blob" }));
    a.download = "Aureiq_Backup.zip";
    a.click();
  };
  document.getElementById("inputRestoreVault").onchange = async function(e) {
    var f = e.target.files[0];
    if (!f) return;
    var data = await (await JSZip.loadAsync(f)).file("aureiq_vault.json").async("string");
    if (data) {
      installedApps = JSON.parse(data);
      localStorage.setItem("aureiq_installed", JSON.stringify(installedApps));
      renderLibrary();
      renderStore();
      showBrandToast("Restored!");
    }
  };
}
document.head.appendChild(Object.assign(document.createElement("style"),{textContent:".hidden{display:none!important}"}));
document.head.appendChild(Object.assign(document.createElement("style"),{textContent:".modal-backdrop.hidden,.brand-toast.hidden,.hidden{display:none!important}"}));
/* =========================================================
   AUREIQ HUB — FINAL UI POLISH (Reviews & Rating Box Fix)
   ========================================================= */
(function polishAureiqUI() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  const style = document.createElement('style');
  style.textContent = `
    .modal-backdrop.hidden { display: none !important; }

    /* Dark-themed Star Selector inside App Detail Modal */
    #modalBody select {
      background: #0f172a !important;
      color: #fbbf24 !important;
      border: 1px solid rgba(0, 210, 255, 0.35) !important;
      border-radius: 10px !important;
      padding: 8px 12px !important;
      font-weight: 700 !important;
    }

    /* Per-User Boxed Review Card */
    .aq-user-review-box {
      background: #0f172a;
      border: 1px solid rgba(0, 210, 255, 0.22);
      border-radius: 14px;
      padding: 12px 14px;
      margin-top: 10px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
    }
    .aq-rev-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 6px;
    }
    .aq-rev-left {
      display: flex;
      align-items: center;
      gap: 9px;
    }
    .aq-rev-pic {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: linear-gradient(135deg, #00d2ff, #8b5cf6);
      color: #fff;
      font-weight: 700;
      font-size: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .aq-rev-author {
      font-weight: 700;
      font-size: 13px;
      color: #f8fafc;
    }
    .aq-rev-stars {
      color: #fbbf24;
      font-size: 12px;
      font-weight: 700;
    }
    .aq-rev-msg {
      font-size: 13px;
      color: #cbd5e1;
      background: rgba(7, 11, 20, 0.55);
      padding: 8px 10px;
      border-radius: 9px;
      border-left: 3px solid #00d2ff;
      line-height: 1.4;
    }

    /* Studio Theme Pills */
    .aq-theme-pills { display: flex; gap: 8px; margin-top: 6px; }
    .aq-theme-pill {
      flex: 1; padding: 10px; border-radius: 10px;
      border: 1px solid rgba(148,163,184,0.25);
      background: #0f172a; color: #cbd5e1;
      font-weight: 600; font-size: 13px; cursor: pointer; text-align: center;
    }
    .aq-theme-pill.active {
      background: linear-gradient(135deg, rgba(0,210,255,0.2), rgba(139,92,246,0.25));
      border-color: #00d2ff; color: #fff;
    }
  `;
  document.head.appendChild(style);

  // Convert Studio Theme dropdown to Dark/Daylight pills
  const themeSelect = document.getElementById('studioTheme');
  if (themeSelect && !document.getElementById('aqThemePills')) {
    themeSelect.style.display = 'none';
    const wrap = document.createElement('div');
    wrap.id = 'aqThemePills';
    wrap.className = 'aq-theme-pills';
    wrap.innerHTML = `
      <button type="button" class="aq-theme-pill active" data-val="dark">🌙 Dark</button>
      <button type="button" class="aq-theme-pill" data-val="light">☀️ Daylight</button>
    `;
    themeSelect.parentNode.insertBefore(wrap, themeSelect.nextSibling);
    wrap.querySelectorAll('.aq-theme-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        wrap.querySelectorAll('.aq-theme-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        themeSelect.value = btn.dataset.val;
        themeSelect.dispatchEvent(new Event('change'));
      });
    });
  }

  // Auto-upgrade plain text review lines inside #modalBody into per-user boxed cards
  const modalBody = document.getElementById('modalBody');
  if (modalBody) {
    const upgradeReviews = () => {
      const blocks = modalBody.querySelectorAll('p, div, li');
      blocks.forEach(el => {
        if (el.dataset.boxedReview || el.children.length > 2) return;
        const txt = el.textContent.trim();
        const match = txt.match(/^(.+?)\s*\((\d)★\):\s*(.+)$/);
        if (match) {
          const [, name, starsNum, comment] = match;
          const initials = name.trim().slice(0, 2).toUpperCase();
          const stars = '★'.repeat(Number(starsNum)) + '☆'.repeat(5 - Number(starsNum));
          el.dataset.boxedReview = '1';
          el.innerHTML = `
            <div class="aq-user-review-box">
              <div class="aq-rev-top">
                <div class="aq-rev-left">
                  <div class="aq-rev-pic">${initials}</div>
                  <span class="aq-rev-author">${name}</span>
                </div>
                <span class="aq-rev-stars">${stars}</span>
              </div>
              <div class="aq-rev-msg">${comment}</div>
            </div>
          `;
        }
      });
    };
    new MutationObserver(upgradeReviews).observe(modalBody, { childList: true, subtree: true });
  }
})();
/* =========================================================
   AUREIQ STUDIO — MULTI-MODULE COMPOSER + FREE AI PROMPT HELPER
   ========================================================= */
(function attachMultiModuleStudio() {
  const genBtn = document.getElementById('btnGenerateApp');
  const promptInput = document.getElementById('studioPrompt');
  const nameInput = document.getElementById('studioAppName');
  const colorInput = document.getElementById('studioColor');
  const themeInput = document.getElementById('studioTheme');
  const rawCodeBox = document.getElementById('studioRawCode');
  const previewFrame = document.getElementById('studioPreview');

  if (!genBtn || !promptInput || !previewFrame) return;

  // 1-Tap Free AI Prompt Helper button under the prompt box
  if (!document.getElementById('btnCopyAiPrompt')) {
    const helperBtn = document.createElement('button');
    helperBtn.type = 'button';
    helperBtn.id = 'btnCopyAiPrompt';
    helperBtn.className = 'btn-secondary full-width';
    helperBtn.style.marginBottom = '10px';
    helperBtn.style.fontSize = '12.5px';
    helperBtn.textContent = '🤖 Need custom AI code? Copy Prompt for Free AI';
    helperBtn.onclick = () => {
      const idea = promptInput.value.trim() || 'a custom offline utility app';
      const title = (nameInput && nameInput.value.trim()) || 'My App';
      const fullPrompt = `Build a complete, single-file offline HTML/CSS/JS mobile web app named "${title}" that does: ${idea}. Keep all CSS and JS inside one HTML file, use localStorage for saving data, and make it mobile-friendly.`;
      navigator.clipboard?.writeText(fullPrompt);
      helperBtn.textContent = '✅ Prompt Copied! Paste in any free AI, then paste code in Mini Code Editor';
      setTimeout(() => {
        helperBtn.textContent = '🤖 Need custom AI code? Copy Prompt for Free AI';
      }, 4000);
    };
    promptInput.parentNode.insertBefore(helperBtn, promptInput.nextSibling);
  }

  function buildCombinedApp(appName, promptText, accent, theme) {
    const raw = (promptText || '').trim();
    const p = raw.toLowerCase();
    const isLight = theme === 'light';
    const bg = isLight ? '#f8fafc' : '#070b14';
    const card = isLight ? '#ffffff' : '#0f172a';
    const text = isLight ? '#0f172a' : '#f8fafc';
    const muted = isLight ? '#475569' : '#94a3b8';

    let sections = [];
    let scripts = [];

    // Module A: Timer / Stopwatch
    if (/(timer|stopwatch|clock|workout|habit|countdown|pomodoro)/.test(p)) {
      sections.push(`<div class="box" style="text-align:center;">
        <div class="tag">⏱️ Timer</div>
        <div id="tm" style="font-size:38px;font-weight:900;color:${accent};margin:8px 0;">00:00</div>
        <div style="display:flex;gap:8px;">
          <button onclick="stT()" style="flex:1;">Start</button>
          <button onclick="paT()" style="flex:1;background:#f59e0b;">Pause</button>
          <button onclick="reT()" style="flex:1;background:#ef4444;">Reset</button>
        </div></div>`);
      scripts.push(`let sec=0,iv=null;function fmt(){document.getElementById('tm').textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');}function stT(){if(!iv)iv=setInterval(()=>{sec++;fmt();},1000);}function paT(){clearInterval(iv);iv=null;}function reT(){paT();sec=0;fmt();}`);
    }

    // Module B: Calculator / Converter / BMI / Discount
    if (/(bmi|convert|rate|currency|discount|percent|gpa|age|tip|loan|calc|money|budget)/.test(p)) {
      sections.push(`<div class="box">
        <div class="tag">🧮 Smart Calculator</div>
        <input id="v1" type="number" placeholder="First value (Amount / Weight / Price)..." oninput="clc()" style="margin:8px 0;" />
        <input id="v2" type="number" placeholder="Second value (Rate / Height / %)..." oninput="clc()" style="margin-bottom:8px;" />
        <div style="padding:10px;border-radius:10px;background:rgba(148,163,184,0.12);text-align:center;">
          <strong id="res" style="font-size:22px;color:${accent};">0.00</strong>
        </div></div>`);
      scripts.push(`const isBMI=${p.includes('bmi')},isDisc=${p.includes('discount')||p.includes('percent')};function clc(){const a=parseFloat(document.getElementById('v1').value)||0,b=parseFloat(document.getElementById('v2').value)||0;let o=a*(b||1);if(isBMI&&b>0){const m=b>3?b/100:b;o=a/(m*m);}else if(isDisc){o=a-(a*(b/100));}document.getElementById('res').textContent=o.toFixed(2);}`);
    }

    // Module C: Drawing Pad
    if (/(draw|sketch|paint|canvas|board|sign)/.test(p)) {
      sections.push(`<div class="box" style="text-align:center;">
        <div class="tag">🎨 Sketch Pad</div>
        <canvas id="pad" width="280" height="220" style="width:100%;border-radius:10px;background:#fff;margin:8px 0;touch-action:none;"></canvas>
        <button onclick="ctx.clearRect(0,0,280,220)" style="background:#ef4444;width:100%;">Clear Canvas</button></div>`);
      scripts.push(`const cv=document.getElementById('pad'),ctx=cv.getContext('2d');let dr=false;function ps(e){const r=cv.getBoundingClientRect(),t=e.touches?e.touches[0]:e;return{x:(t.clientX-r.left)*(cv.width/r.width),y:(t.clientY-r.top)*(cv.height/r.height)};}cv.onpointerdown=e=>{dr=true;const pt=ps(e);ctx.beginPath();ctx.moveTo(pt.x,pt.y);};cv.onpointermove=e=>{if(!dr)return;const pt=ps(e);ctx.strokeStyle='${accent}';ctx.lineWidth=4;ctx.lineCap='round';ctx.lineTo(pt.x,pt.y);ctx.stroke();};window.onpointerup=()=>dr=false;`);
    }

    // Module D: Universal Custom Tracker / List
    if (sections.length === 0 || /(list|todo|task|note|track|save|store|book|log|item|inventory)/.test(p)) {
      sections.push(`<div class="box">
        <div class="tag">📋 Custom Offline Tracker</div>
        <p style="font-size:12px;color:${muted};margin:6px 0 10px;">${raw || 'Add and manage your offline records below.'}</p>
        <input id="f1" placeholder="Item title..." style="margin-bottom:8px;" />
        <input id="f2" placeholder="Details / Notes..." style="margin-bottom:8px;" />
        <button onclick="addR()" style="width:100%;margin-bottom:10px;">+ Save Offline</button>
        <div id="feed"></div></div>`);
      scripts.push(`const K='aq_m_${appName.replace(/[^a-z0-9]/gi,'_')}';let rows=JSON.parse(localStorage.getItem(K)||'[]');function rnd(){document.getElementById('feed').innerHTML=rows.map((r,i)=>'<div style="display:flex;justify-content:space-between;align-items:center;padding:8px;margin-bottom:6px;background:rgba(148,163,184,0.1);border-radius:8px;"><div><strong>'+r.t+'</strong><div style="font-size:11px;color:${muted};">'+r.d+'</div></div><button onclick="delR('+i+')" style="padding:4px 8px;background:#ef4444;">✕</button></div>').join('');}function addR(){const t=document.getElementById('f1').value.trim(),d=document.getElementById('f2').value.trim();if(!t)return;rows.unshift({t,d:d||'Saved'});localStorage.setItem(K,JSON.stringify(rows));document.getElementById('f1').value='';document.getElementById('f2').value='';rnd();}function delR(i){rows.splice(i,1);localStorage.setItem(K,JSON.stringify(rows));rnd();}rnd();`);
    }

    return `<!DOCTYPE html><html><head><meta charset="UTF-8"/><meta name="viewport"content="width=device-width,initial-scale=1.0"/><title>${appName}</title><style>*{box-sizing:border-box;font-family:system-ui,sans-serif;}body{margin:0;padding:14px;background:${bg};color:${text};}.hdr{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;}.box{background:${card};border:1px solid rgba(148,163,184,0.2);border-radius:14px;padding:14px;margin-bottom:12px;}.tag{font-size:11px;font-weight:700;color:${accent};text-transform:uppercase;}input{width:100%;padding:9px 11px;border-radius:9px;border:1px solid rgba(148,163,184,0.3);background:transparent;color:${text};}button{background:${accent};color:#fff;border:none;padding:9px 14px;border-radius:9px;font-weight:700;cursor:pointer;}</style></head><body><div class="hdr"><h2 style="margin:0;font-size:18px;">${appName}</h2><span style="font-size:11px;color:${accent};">● .aqp Offline</span></div>${sections.join('')}<script>${scripts.join('\n')}<\/script></body></html>`;
  }

  genBtn.addEventListener('click', function (e) {
    const customPrompt = promptInput.value.trim();
    if (!customPrompt) return;
    e.stopImmediatePropagation();
    const appName = (nameInput && nameInput.value.trim()) || 'My Smart App';
    const accent = (colorInput && colorInput.value) || '#00D2FF';
    const theme = (themeInput && themeInput.value) || 'dark';
    const html = buildCombinedApp(appName, customPrompt, accent, theme);
    if (rawCodeBox) rawCodeBox.value = html;
    previewFrame.srcdoc = html;
  }, true);
})();
/* =========================================================
   AUREIQ STUDIO — ADD "CUSTOM / BUILD ANYTHING" CHIP & STYLE FIX
   ========================================================= */
(function addCustomChipAndStyle() {
  // 1. Style Visual Builder / Mini Code Editor buttons cleanly
  const st = document.createElement('style');
  st.textContent = `
    .studio-mode-switch { display: flex; gap: 8px; margin: 10px 0; }
    .studio-mode-switch .mode-btn {
      flex: 1; padding: 9px; border-radius: 10px;
      border: 1px solid rgba(148,163,184,0.25);
      background: #0f172a; color: #cbd5e1;
      font-weight: 600; font-size: 13px; cursor: pointer;
    }
    .studio-mode-switch .mode-btn.active {
      background: linear-gradient(135deg, #00d2ff, #8b5cf6);
      color: #fff; border-color: transparent;
    }
  `;
  document.head.appendChild(st);

  // 2. Add a "✨ Custom Idea" chip right inside #studioTemplates
  const tplRow = document.getElementById('studioTemplates');
  const promptBox = document.getElementById('studioPrompt');
  if (tplRow && !document.getElementById('chipCustomIdea')) {
    const customChip = document.createElement('button');
    customChip.type = 'button';
    customChip.id = 'chipCustomIdea';
    customChip.className = 'chip';
    customChip.textContent = '✨ Custom / Any App';
    customChip.onclick = () => {
      tplRow.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      customChip.classList.add('active');
      if (promptBox) {
        promptBox.focus();
        promptBox.placeholder = 'Type ANY app idea (e.g., Fitness timer + BMI calc, Sketch pad, Inventory tracker)...';
      }
    };
    tplRow.insertBefore(customChip, tplRow.firstChild);
  }
})();
/* =========================================================
   AUREIQ STUDIO — DARK CHIPS + CUSTOM APP COMPOSER + AI HELPER
   ========================================================= */
(function initStudioMaster() {
  // 1. Force dark neon styling on all Studio chips & mode buttons
  const st = document.createElement('style');
  st.textContent = `
    .template-chips .chip, .studio-mode-switch .mode-btn {
      background: #0f172a !important;
      color: #e2e8f0 !important;
      border: 1px solid rgba(0, 210, 255, 0.25) !important;
      border-radius: 12px !important;
      padding: 10px 12px !important;
      font-weight: 600 !important;
      font-size: 13px !important;
      cursor: pointer !important;
    }
    .template-chips .chip.active, .studio-mode-switch .mode-btn.active {
      background: linear-gradient(135deg, rgba(0, 210, 255, 0.25), rgba(139, 92, 246, 0.35)) !important;
      border-color: #00d2ff !important;
      color: #ffffff !important;
      box-shadow: 0 0 12px rgba(0, 210, 255, 0.25) !important;
    }
    .studio-mode-switch { display: flex; gap: 8px; margin: 10px 0; }
    .studio-mode-switch .mode-btn { flex: 1; text-align: center; }
  `;
  document.head.appendChild(st);

  const genBtn = document.getElementById('btnGenerateApp');
  const promptInput = document.getElementById('studioPrompt');
  const nameInput = document.getElementById('studioAppName');
  const colorInput = document.getElementById('studioColor');
  const themeInput = document.getElementById('studioTheme');
  const rawCodeBox = document.getElementById('studioRawCode');
  const previewFrame = document.getElementById('studioPreview');
  const tplRow = document.getElementById('studioTemplates');

  // 2. Add "✨ Custom / Any App" chip first in the template row
  if (tplRow && !document.getElementById('chipCustomIdea')) {
    const customChip = document.createElement('button');
    customChip.type = 'button';
    customChip.id = 'chipCustomIdea';
    customChip.className = 'chip';
    customChip.textContent = '✨ Custom / Any App';
    customChip.onclick = () => {
      tplRow.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      customChip.classList.add('active');
      if (promptInput) {
        promptInput.focus();
        promptInput.placeholder = 'Type ANY app idea (e.g., Fitness timer + BMI calc, Sketch pad, Inventory tracker)...';
      }
    };
    tplRow.insertBefore(customChip, tplRow.firstChild);
  }

  // 3. Add "Copy Prompt for Free AI" button below prompt box
  if (promptInput && !document.getElementById('btnCopyAiPrompt')) {
    const helperBtn = document.createElement('button');
    helperBtn.type = 'button';
    helperBtn.id = 'btnCopyAiPrompt';
    helperBtn.className = 'btn-secondary full-width';
    helperBtn.style.margin = '6px 0 10px 0';
    helperBtn.style.fontSize = '12.5px';
    helperBtn.textContent = '🤖 Need custom AI code? Copy Prompt for Free AI';
    helperBtn.onclick = () => {
      const idea = promptInput.value.trim() || 'a custom offline utility app';
      const title = (nameInput && nameInput.value.trim()) || 'My App';
      const fullPrompt = `Build a complete, single-file offline HTML/CSS/JS mobile web app named "${title}" that does: ${idea}. Keep all CSS and JS inside one HTML file, use localStorage for saving data, and make it mobile-friendly.`;
      navigator.clipboard?.writeText(fullPrompt);
      helperBtn.textContent = '✅ Prompt Copied! Paste in any free AI, then paste code in Mini Code Editor';
      setTimeout(() => {
        helperBtn.textContent = '🤖 Need custom AI code? Copy Prompt for Free AI';
      }, 4000);
    };
    promptInput.parentNode.insertBefore(helperBtn, promptInput.nextSibling);
  }

  // 4. Multi-Module Offline Composer
  if (!genBtn || !promptInput || !previewFrame) return;

  function buildCombinedApp(appName, promptText, accent, theme) {
    const raw = (promptText || '').trim();
    const p = raw.toLowerCase();
    const isLight = theme === 'light';
    const bg = isLight ? '#f8fafc' : '#070b14';
    const card = isLight ? '#ffffff' : '#0f172a';
    const text = isLight ? '#0f172a' : '#f8fafc';
    const muted = isLight ? '#475569' : '#94a3b8';

    let sections = [];
    let scripts = [];

    if (/(timer|stopwatch|clock|workout|habit|countdown|pomodoro)/.test(p)) {
      sections.push(`<div class="box" style="text-align:center;"><div class="tag">⏱️ Timer</div><div id="tm" style="font-size:38px;font-weight:900;color:${accent};margin:8px 0;">00:00</div><div style="display:flex;gap:8px;"><button onclick="stT()" style="flex:1;">Start</button><button onclick="paT()" style="flex:1;background:#f59e0b;">Pause</button><button onclick="reT()" style="flex:1;background:#ef4444;">Reset</button></div></div>`);
      scripts.push(`let sec=0,iv=null;function fmt(){document.getElementById('tm').textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');}function stT(){if(!iv)iv=setInterval(()=>{sec++;fmt();},1000);}function paT(){clearInterval(iv);iv=null;}function reT(){paT();sec=0;fmt();}`);
    }
    if (/(bmi|convert|rate|currency|discount|percent|gpa|age|tip|loan|calc|money|budget)/.test(p)) {
      sections.push(`<div class="box"><div class="tag">🧮 Smart Calculator</div><input id="v1" type="number" placeholder="First value (Amount / Weight / Price)..." oninput="clc()" style="margin:8px 0;" /><input id="v2" type="number" placeholder="Second value (Rate / Height / %)..." oninput="clc()" style="margin-bottom:8px;" /><div style="padding:10px;border-radius:10px;background:rgba(148,163,184,0.12);text-align:center;"><strong id="res" style="font-size:22px;color:${accent};">0.00</strong></div></div>`);
      scripts.push(`const isBMI=${p.includes('bmi')},isDisc=${p.includes('discount')||p.includes('percent')};function clc(){const a=parseFloat(document.getElementById('v1').value)||0,b=parseFloat(document.getElementById('v2').value)||0;let o=a*(b||1);if(isBMI&&b>0){const m=b>3?b/100:b;o=a/(m*m);}else if(isDisc){o=a-(a*(b/100));}document.getElementById('res').textContent=o.toFixed(2);}`);
    }
    if (/(draw|sketch|paint|canvas|board|sign)/.test(p)) {
      sections.push(`<div class="box" style="text-align:center;"><div class="tag">🎨 Sketch Pad</div><canvas id="pad" width="280" height="220" style="width:100%;border-radius:10px;background:#fff;margin:8px 0;touch-action:none;"></canvas><button onclick="ctx.clearRect(0,0,280,220)" style="background:#ef4444;width:100%;">Clear Canvas</button></div>`);
      scripts.push(`const cv=document.getElementById('pad'),ctx=cv.getContext('2d');let dr=false;function ps(e){const r=cv.getBoundingClientRect(),t=e.touches?e.touches[0]:e;return{x:(t.clientX-r.left)*(cv.width/r.width),y:(t.clientY-r.top)*(cv.height/r.height)};}cv.onpointerdown=e=>{dr=true;const pt=ps(e);ctx.beginPath();ctx.moveTo(pt.x,pt.y);};cv.onpointermove=e=>{if(!dr)return;const pt=ps(e);ctx.strokeStyle='${accent}';ctx.lineWidth=4;ctx.lineCap='round';ctx.lineTo(pt.x,pt.y);ctx.stroke();};window.onpointerup=()=>dr=false;`);
    }
    if (sections.length === 0 || /(list|todo|task|note|track|save|store|book|log|item|inventory)/.test(p)) {
      sections.push(`<div class="box"><div class="tag">📋 Custom Offline Tracker</div><p style="font-size:12px;color:${muted};margin:6px 0 10px;">${raw || 'Add and manage your offline records below.'}</p><input id="f1" placeholder="Item title..." style="margin-bottom:8px;" /><input id="f2" placeholder="Details / Notes..." style="margin-bottom:8px;" /><button onclick="addR()" style="width:100%;margin-bottom:10px;">+ Save Offline</button><div id="feed"></div></div>`);
      scripts.push(`const K='aq_m_${appName.replace(/[^a-z0-9]/gi,'_')}';let rows=JSON.parse(localStorage.getItem(K)||'[]');function rnd(){document.getElementById('feed').innerHTML=rows.map((r,i)=>'<div style="display:flex;justify-content:space-between;align-items:center;padding:8px;margin-bottom:6px;background:rgba(148,163,184,0.1);border-radius:8px;"><div><strong>'+r.t+'</strong><div style="font-size:11px;color:${muted};">'+r.d+'</div></div><button onclick="delR('+i+')" style="padding:4px 8px;background:#ef4444;">✕</button></div>').join('');}function addR(){const t=document.getElementById('f1').value.trim(),d=document.getElementById('f2').value.trim();if(!t)return;rows.unshift({t,d:d||'Saved'});localStorage.setItem(K,JSON.stringify(rows));document.getElementById('f1').value='';document.getElementById('f2').value='';rnd();}function delR(i){rows.splice(i,1);localStorage.setItem(K,JSON.stringify(rows));rnd();}rnd();`);
    }

    return `<!DOCTYPE html><html><head><meta charset="UTF-8"/><meta name="viewport"content="width=device-width,initial-scale=1.0"/><title>${appName}</title><style>*{box-sizing:border-box;font-family:system-ui,sans-serif;}body{margin:0;padding:14px;background:${bg};color:${text};}.hdr{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;}.box{background:${card};border:1px solid rgba(148,163,184,0.2);border-radius:14px;padding:14px;margin-bottom:12px;}.tag{font-size:11px;font-weight:700;color:${accent};text-transform:uppercase;}input{width:100%;padding:9px 11px;border-radius:9px;border:1px solid rgba(148,163,184,0.3);background:transparent;color:${text};}button{background:${accent};color:#fff;border:none;padding:9px 14px;border-radius:9px;font-weight:700;cursor:pointer;}</style></head><body><div class="hdr"><h2 style="margin:0;font-size:18px;">${appName}</h2><span style="font-size:11px;color:${accent};">● .aqp Offline</span></div>${sections.join('')}<script>${scripts.join('\n')}<\/script></body></html>`;
  }

  genBtn.addEventListener('click', function (e) {
    const customPrompt = promptInput.value.trim();
    if (!customPrompt) return;
    e.stopImmediatePropagation();
    const appName = (nameInput && nameInput.value.trim()) || 'My Smart App';
    const accent = (colorInput && colorInput.value) || '#00D2FF';
          const theme = (themeInput && themeInput.value) || 'dark';
    const html = buildCombinedApp(appName, customPrompt, accent, theme);
    if (rawCodeBox) rawCodeBox.value = html;
    previewFrame.srcdoc = html;
  }, true);
})();
/* =========================================================
   CONVERT TAB — FIX FILE UPLOAD BUTTON LAYOUT & SPACING
   ========================================================= */
(function fixConvertUploadButtons() {
  const st = document.createElement('style');
  st.textContent = `
    #tab-convert .file-label.full-width {
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 8px !important;
      width: 100% !important;
      padding: 12px 14px !important;
      margin: 8px 0 12px 0 !important;
      box-sizing: border-box !important;
      text-align: center !important;
      line-height: 1.3 !important;
    }
    #tab-convert .field-label {
      display: block !important;
      margin-top: 10px !important;
      margin-bottom: 6px !important;
    }
  `;
  document.head.appendChild(st);
})();
   /* =========================================================
   CONVERT TAB — FORCE CLEAN STACKED FILE BUTTONS
   ========================================================= */
(function forceConvertLayoutFix() {
  const st = document.createElement('style');
  st.textContent = `
    #tab-convert label.file-label,
    #convIconUploadLabel {
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 8px !important;
      width: 100% !important;
      height: auto !important;
      min-height: 44px !important;
      white-space: normal !important;
      overflow: visible !important;
      padding: 12px 14px !important;
      margin: 10px 0 14px 0 !important;
      border-radius: 12px !important;
      box-sizing: border-box !important;
      text-align: center !important;
      line-height: 1.35 !important;
      position: relative !important;
      clear: both !important;
    }
    #tab-convert .field-label {
      display: block !important;
      margin-top: 14px !important;
      margin-bottom: 6px !important;
      clear: both !important;
    }
    #tab-convert textarea.code-textarea {
      margin-top: 6px !important;
      display: block !important;
      width: 100% !important;
    }
  `;
  document.head.appendChild(st);
})();
      