(function () {
  "use strict";
  var SHOW = window.SHOW, EPS = window.EPISODES, OTHERS = window.OTHERS, LABEL = window.TAG_LABELS;
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
  var fmt = function (s) { var m = Math.round(s / 60); return m + "分"; };
  var recLabel = function (d) { var p = d.split("-"); return p[1].replace(/^0/, "") + "/" + p[2].replace(/^0/, "") + " 収録"; };

  /* ---------- 基本表示 ---------- */
  $("#tagline").textContent = SHOW.tagline;
  $("#concept").textContent = SHOW.concept;
  $("#epCount").textContent = EPS.length;
  $("#hosts").innerHTML = SHOW.hosts.map(function (h) {
    return '<li class="host"><span class="avatar" aria-hidden="true">' + esc(h.charAt(0)) + '</span><div><b>' + esc(h) +
      '</b><small>社会人1年目 ・ 地方出身 ・ 東京在住</small></div></li>';
  }).join("");

  var plats = [
    { key: "spotify", name: "Spotify", sub: "アプリで聴く" },
    { key: "apple", name: "Apple Podcasts", sub: "アプリで聴く" },
    { key: "rss", name: "RSS", sub: "好きなアプリに登録" }
  ];
  $("#platforms").innerHTML = plats.map(function (p) {
    var u = SHOW.links[p.key];
    return u ? '<a class="plat" href="' + esc(u) + '" target="_blank" rel="noopener"><b>' + p.name + '</b><span>' + p.sub + '</span></a>'
             : '<div class="plat off" aria-disabled="true"><b>' + p.name + '</b><span>準備中</span></div>';
  }).join("");

  /* ---------- トースト / プレイヤー ---------- */
  var toastT;
  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 2600);
  }
  var audio = $("#audio");
  /* 音声ファイルの場所は、audio が空なら audio/epNN.mp3（NN=回の番号）を使う */
  if (SHOW.audio !== false) EPS.forEach(function (e) { if (!e.audio && (!Array.isArray(SHOW.audio) || SHOW.audio.indexOf(e.no) >= 0)) e.audio = "audio/ep" + ("0" + e.no).slice(-2) + ".mp3"; });
  var cur = null, SPEEDS = [1, 1.25, 1.5, 0.8], speedI = 0;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var ms = "mediaSession" in navigator ? navigator.mediaSession : null;
  function idx(ep) { return EPS.indexOf(ep); }
  function setToggle() { $("#pToggle").textContent = audio.paused ? "▶" : "⏸"; }

  function play(ep, resume) {
    if (!ep || !ep.audio) { toast("この回の音声は、公開準備中です。もう少しお待ちください。"); return; }
    cur = ep;
    $("#pNo").textContent = "#" + ep.no; $("#pTitle").textContent = ep.title;
    $("#player").hidden = false; document.body.classList.add("has-player");
    if (audio.getAttribute("src") !== ep.audio) {
      audio.src = ep.audio;
      var saved = parseFloat(store.get("moya:pos:" + ep.id));
      if (resume !== false && saved > 5 && saved < ep.dur - 8) {
        audio.addEventListener("loadedmetadata", function once() { audio.removeEventListener("loadedmetadata", once); audio.currentTime = saved; });
        toast("前回の続きから再生します");
      }
    }
    audio.playbackRate = SPEEDS[speedI];
    store.set("moya:last", ep.id);
    if (ms && window.MediaMetadata) {
      ms.metadata = new MediaMetadata({
        title: "#" + ep.no + " " + ep.title, artist: SHOW.hosts.join("・"), album: SHOW.name || "もやもや解体新書",
        artwork: [{ src: new URL("cover.jpg", location.href).href, sizes: "3000x3000", type: "image/jpeg" }]
      });
    }
    audio.play().catch(function () { /* 自動再生がブロックされたら、プレイヤーの再生ボタンで */ });
  }
  function stepEp(d) {
    var i = idx(cur) + d; if (!cur || i < 0 || i >= EPS.length) { toast(d > 0 ? "これが最後の回です" : "これが最初の回です"); return; }
    play(EPS[i], false);
  }
  function seekBy(s) { if (isFinite(audio.duration)) audio.currentTime = Math.max(0, Math.min(audio.duration, audio.currentTime + s)); }

  $("#pClose").addEventListener("click", function () { audio.pause(); $("#player").hidden = true; document.body.classList.remove("has-player"); });
  $("#pToggle").addEventListener("click", function () { if (audio.paused) audio.play(); else audio.pause(); });
  $("#pPrev").addEventListener("click", function () { if (audio.currentTime > 5) { audio.currentTime = 0; } else { stepEp(-1); } });
  $("#pNext").addEventListener("click", function () { stepEp(1); });
  $("#pBack").addEventListener("click", function () { seekBy(-15); });
  $("#pFwd").addEventListener("click", function () { seekBy(15); });
  $("#pSpeed").addEventListener("click", function () {
    speedI = (speedI + 1) % SPEEDS.length; audio.playbackRate = SPEEDS[speedI]; this.textContent = SPEEDS[speedI] + "×";
  });
  audio.addEventListener("play", setToggle); audio.addEventListener("pause", setToggle);
  audio.addEventListener("ended", function () {
    store.set("moya:pos:" + cur.id, "0");
    if (idx(cur) < EPS.length - 1) { toast("次の回を再生します"); stepEp(1); } else { setToggle(); }
  });
  var lastSave = 0;
  audio.addEventListener("timeupdate", function () {
    if (!cur) return;
    var now = Date.now(); if (now - lastSave < 4000) return; lastSave = now;
    store.set("moya:pos:" + cur.id, String(audio.currentTime));
    if (ms && ms.setPositionState && isFinite(audio.duration)) {
      try { ms.setPositionState({ duration: audio.duration, playbackRate: audio.playbackRate, position: audio.currentTime }); } catch (e) {}
    }
  });
  /* ロック画面・イヤホン・バックグラウンドからの操作 */
  if (ms) {
    var set = function (n, f) { try { ms.setActionHandler(n, f); } catch (e) {} };
    set("play", function () { audio.play(); }); set("pause", function () { audio.pause(); });
    set("previoustrack", function () { stepEp(-1); }); set("nexttrack", function () { stepEp(1); });
    set("seekbackward", function (d) { seekBy(-(d && d.seekOffset || 15)); });
    set("seekforward", function (d) { seekBy(d && d.seekOffset || 15); });
    set("seekto", function (d) { if (d && d.seekTime != null) audio.currentTime = d.seekTime; });
  }

  /* ---------- エピソード一覧 ---------- */
  var filter = "all", query = "";
  var FILTERS = [
    { k: "all", t: "すべて" }, { k: "work", t: "仕事" }, { k: "people", t: "人間関係" },
    { k: "self", t: "自分のこと" }, { k: "curious", t: "気になること" },
    { k: "r:2026-11-03", t: "11/3 収録" }, { k: "r:2026-11-22", t: "11/22 収録" }
  ];
  function chipsRender() {
    $("#chips").innerHTML = FILTERS.map(function (f) {
      return '<button class="chip" data-k="' + f.k + '" aria-pressed="' + (filter === f.k) + '">' + f.t + '</button>';
    }).join("");
  }
  function topTags(ep, n) {
    return Object.keys(ep.tags).sort(function (a, b) { return ep.tags[b] - ep.tags[a]; }).slice(0, n || 3);
  }
  function listRender() {
    var q = query.trim().toLowerCase();
    var items = EPS.filter(function (e) {
      if (filter.indexOf("r:") === 0) { if (e.rec !== filter.slice(2)) return false; }
      else if (filter !== "all" && !(e.tags[filter] >= 1)) return false;
      if (q && (e.title + e.desc).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    $("#eplist").innerHTML = items.map(function (e) {
      var tags = topTags(e, 3).map(function (t) { return '<span class="tag">' + LABEL[t] + '</span>'; }).join("");
      return '<li class="ep"><div class="no">#' + e.no + '</div><div><h3>' + esc(e.title) + '</h3><p>' + esc(e.desc) +
        '</p><div class="tags">' + tags + '</div></div><div class="side"><span>' + fmt(e.dur) + ' ・ ' + recLabel(e.rec) + '</span>' +
        '<button class="play' + (e.audio ? "" : " soon") + '" data-id="' + e.id + '">' + (e.audio ? "▶ 聴く" : "準備中") + '</button></div></li>';
    }).join("");
    $("#empty").hidden = items.length > 0;
    reveal(document.querySelectorAll("#eplist .ep"));
  }
  $("#chips").addEventListener("click", function (ev) {
    var b = ev.target.closest(".chip"); if (!b) return; filter = b.dataset.k; chipsRender(); listRender();
  });
  $("#q").addEventListener("input", function (ev) { query = ev.target.value; listRender(); });
  function byId(id) { return EPS.filter(function (e) { return e.id === id; })[0]; }
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-play]"); if (b) { play(byId(b.dataset.play)); return; }
    var p = ev.target.closest(".play"); if (p) { play(byId(p.dataset.id)); }
  });
  chipsRender(); listRender();

  /* ---------- 気分診断 ---------- */
  var QUESTIONS = [
    { q: "今日の気分は、どんな感じ？", a: [
      { e: "🌫️", t: "もやもやしてる", w: { moyamoya: 2 } },
      { e: "😮‍💨", t: "ちょっと疲れてる", w: { kutakuta: 2, yuru: 1 } },
      { e: "🙂", t: "ふつう、ぼんやり", w: { curious: 1 } },
      { e: "✨", t: "わりと元気！", w: { genki: 2 } } ] },
    { q: "いま、いちばん頭にあるのは？", a: [
      { e: "💼", t: "仕事のこと", w: { work: 2 } },
      { e: "👥", t: "人との関係", w: { people: 2 } },
      { e: "🪞", t: "自分のこと・これから", w: { self: 2 } },
      { e: "🔎", t: "特にないけど、気になることがある", w: { curious: 2 } } ] },
    { q: "最近、誰かに話したくなったのは？", a: [
      { e: "🙈", t: "小さな失敗・やらかし", w: { work: 1, empathy: 1, kutakuta: 1 } },
      { e: "💬", t: "誰かの、ひとこと", w: { people: 1.5, deep: 1 } },
      { e: "🧭", t: "この先のこと、進路", w: { self: 1.5, hint: 1 } },
      { e: "🤔", t: "ふとした疑問や雑学", w: { curious: 1.5, laugh: 1 } } ] },
    { q: "聴いて、どうなりたい？", a: [
      { e: "🫶", t: "共感してほしい", w: { empathy: 2 } },
      { e: "😆", t: "笑いたい", w: { laugh: 2 } },
      { e: "💡", t: "ヒントがほしい", w: { hint: 2 } },
      { e: "🧠", t: "じっくり考えたい", w: { deep: 2 } } ] },
    { q: "友だちに話を聞いてもらうなら？", a: [
      { e: "🤝", t: "だまって、うなずいてほしい", w: { empathy: 1.5 } },
      { e: "🗂️", t: "一緒に整理してほしい", w: { hint: 1.5, deep: 1 } },
      { e: "🤣", t: "笑いとばしてほしい", w: { laugh: 1.5, genki: 1 } },
      { e: "🔭", t: "違う見方を教えてほしい", w: { deep: 1.5, curious: 1 } } ] },
    { q: "いつ、聴きそう？", a: [
      { e: "🚃", t: "通勤・移動中", w: { work: 0.5 } },
      { e: "🍳", t: "家事や作業をしながら", w: { yuru: 1 } },
      { e: "🌙", t: "寝る前、ひとりで", w: { empathy: 1, kutakuta: 1 } },
      { e: "🛋️", t: "座って、ちゃんと聴く", w: { deep: 1, mazime: 1 } } ] },
    { q: "使える時間は？", a: [
      { e: "⏱️", t: "ちょっとだけ", s: "〜4分", time: "short" },
      { e: "☕", t: "ふつう", s: "5分前後", time: "mid" },
      { e: "🛋️", t: "たっぷり", s: "6分以上", time: "long" } ] },
    { q: "聴きたい雰囲気は？", a: [
      { e: "🍃", t: "ゆるっと", w: { yuru: 1.5 } },
      { e: "📚", t: "ちょっと真面目に", w: { mazime: 1.5 } },
      { e: "🎲", t: "どっちでも", w: {} } ] }
  ];
  var step = -1, answers = [];

  function quizRender() {
    var c = $("#quizCard");
    if (step < 0) {
      c.innerHTML = '<div class="intro"><p>1問ごとに、直感で選んでください。</p><button class="btn primary" id="go">診断をはじめる</button></div>';
      $("#go").addEventListener("click", function () { step = 0; answers = []; $("#results").hidden = true; quizRender(); });
      return;
    }
    var Q = QUESTIONS[step];
    c.innerHTML = '<div class="qhead"><span>Q' + (step + 1) + ' / ' + QUESTIONS.length + '</span></div>' +
      '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + QUESTIONS.length + '" aria-valuenow="' + step + '"><b style="width:' + (step / QUESTIONS.length * 100) + '%"></b></div>' +
      '<h3>' + esc(Q.q) + '</h3><ul class="opts">' + Q.a.map(function (o, i) {
        return '<li><button class="opt" data-i="' + i + '"><span class="e" aria-hidden="true">' + o.e + '</span>' + esc(o.t) + (o.s ? '<small>' + o.s + '</small>' : '') + '</button></li>';
      }).join("") + '</ul>' + (step > 0 ? '<div class="qnav"><button class="link" id="back">← ひとつ戻る</button></div>' : '');
    var f = c.querySelector(".opt"); if (f) f.focus({ preventScroll: true });
  }
  $("#quizCard").addEventListener("click", function (ev) {
    var b = ev.target.closest(".opt");
    if (b) {
      answers[step] = QUESTIONS[step].a[+b.dataset.i];
      if (step < QUESTIONS.length - 1) { step++; quizRender(); } else { showResult(); }
      return;
    }
    if (ev.target.id === "back") { step--; quizRender(); }
  });

  function score(ep, w, time) {
    var s = 0, hit = [];
    Object.keys(w).forEach(function (k) { var v = (ep.tags[k] || 0) * w[k]; if (v > 0) { s += v; hit.push([k, v]); } });
    if (time) {
      var ok = time === "short" ? ep.dur <= 250 : time === "mid" ? (ep.dur > 250 && ep.dur <= 340) : ep.dur > 340;
      if (ok) s += 1.5;
    }
    hit.sort(function (a, b) { return b[1] - a[1]; });
    return { s: s, hit: hit };
  }
  function showResult() {
    var w = {}, time = null;
    answers.forEach(function (a) {
      if (a.time) time = a.time;
      Object.keys(a.w || {}).forEach(function (k) { w[k] = (w[k] || 0) + a.w[k]; });
    });
    var ranked = EPS.map(function (e) { var r = score(e, w, time); return { e: e, s: r.s, hit: r.hit }; })
      .sort(function (a, b) { return b.s - a.s || a.e.no - b.e.no; }).slice(0, 3);
    var moods = Object.keys(w).filter(function (k) { return ["moyamoya", "kutakuta", "genki"].indexOf(k) >= 0; });

    var html = '<h3>あなたにおすすめの回</h3><p class="lead2">いまの気分に合いそうな順に、3つ選びました。</p><div class="rcards">' +
      ranked.map(function (r, i) {
        var why = r.hit.slice(0, 2).map(function (h) { return "「" + LABEL[h[0]] + "」"; }).join("と");
        return '<div class="rcard"><div class="rank" aria-label="' + (i + 1) + '位">' + (i + 1) + '</div><div><p class="why">' +
          (why ? why + 'が気になるあなたに' : 'いまの気分にちょうどいい長さ') + '</p><h4>#' + r.e.no + ' ' + esc(r.e.title) +
          '</h4><p class="rdesc">' + fmt(r.e.dur) + ' ・ ' + esc(r.e.desc) + '</p></div>' +
          '<button class="btn primary" data-play="' + r.e.id + '">' + (r.e.audio ? "▶ 聴く" : "準備中") + '</button></div>';
      }).join("") + '</div>';

    var oth = OTHERS.map(function (o) { var r = score({ tags: o.tags, dur: 0 }, w, null); return { o: o, s: r.s }; })
      .sort(function (a, b) { return b.s - a.s; }).slice(0, 3);
    html += '<div class="others"><h3>このポッドキャストもおすすめ</h3><p class="lead2">ほかの番組も、気分に合わせてどうぞ。</p><div class="ocards">' +
      oth.map(function (x) {
        var url = x.o.url || "https://open.spotify.com/search/" + encodeURIComponent(x.o.name);
        return '<div class="ocard"><b>' + esc(x.o.name) + '</b><p>' + esc(x.o.note) + '</p><a href="' + esc(url) + '" target="_blank" rel="noopener">Spotifyで探す ↗</a></div>';
      }).join("") + '</div></div><p style="margin-top:18px"><button class="btn ghost" id="again">もう一度診断する</button></p>';

    $("#quizCard").innerHTML = '<div class="intro"><p>診断が終わりました。結果は下に表示しています。</p></div>';
    var R = $("#results"); R.innerHTML = html; R.hidden = false;
    $("#again").addEventListener("click", function () { step = 0; answers = []; R.hidden = true; quizRender(); $("#quiz").scrollIntoView({ behavior: "smooth" }); });
    R.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  quizRender();

  /* ---------- スクロールでふわっと出る動き ---------- */
  var io = ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) ? new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target; io.unobserve(el); el.classList.add("in");
      setTimeout(function () { el.classList.remove("rv", "in"); el.style.removeProperty("--d"); }, 900);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }) : null;
  function reveal(nodes) {
    if (!io) return;
    Array.prototype.forEach.call(nodes, function (el, i) { el.style.setProperty("--d", (i % 6) * 0.06 + "s"); el.classList.add("rv"); io.observe(el); });
  }
  document.documentElement.classList.add("js");
  reveal(document.querySelectorAll("#eplist .ep"));
  reveal(document.querySelectorAll(".section h2, .section .sub, .card.quiz, .host, .plat, .concept, .note"));
})();
