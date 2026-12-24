/* =========================================================
   うめおにぎり — リンクまとめページ
   画面の描画・タブ切替（#home / #accounts）・
   フィルタ・テーマ切替を担当します。
   データは accounts.js を編集してください。
   ========================================================= */
(function () {
  "use strict";

  var ACCOUNTS = window.UME_ACCOUNTS || { platforms: [] };
  var STATUS = window.UME_STATUS || {};
  var QUICK_LINKS = window.UME_QUICK_LINKS || [];

  var TABS = ["home", "accounts"];
  var TAB_TITLES = {
    home: "うめおにぎり",
    accounts: "アカウント | うめおにぎり"
  };
  var STATUS_ORDER = ["active", "semi", "inactive"];

  var currentFilter = "all";

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function icon(id) {
    return '<svg aria-hidden="true"><use href="#' + esc(id) + '"/></svg>';
  }

  function arrow(id) {
    return '<svg class="row-arrow" aria-hidden="true"><use href="#' + esc(id) + '"/></svg>';
  }

  /* ---------------------------------------------------------
     テーマ切替（ライト / ダーク・localStorage 保存）
     --------------------------------------------------------- */
  var root = document.documentElement;
  var themeBtn = $("#theme-toggle");
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    var dark = theme === "dark";
    root.dataset.theme = dark ? "dark" : "light";
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", dark ? "ライトテーマに切り替え" : "ダークテーマに切り替え");
      themeBtn.setAttribute("aria-pressed", String(dark));
      themeBtn.title = dark ? "ライトテーマに切り替え" : "ダークテーマに切り替え";
    }
    if (themeMeta) themeMeta.setAttribute("content", dark ? "#111512" : "#FFFBF7");
  }

  if (themeBtn) {
    applyTheme(root.dataset.theme === "dark" ? "dark" : "light");
    themeBtn.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("ume-theme", next); } catch (e) {}
    });
  }

  /* 端末のテーマ設定が変わったとき（手動で選んでいない場合のみ追従） */
  if (window.matchMedia) {
    var media = window.matchMedia("(prefers-color-scheme: dark)");
    var onMediaChange = function (e) {
      var saved = null;
      try { saved = localStorage.getItem("ume-theme"); } catch (err) {}
      if (!saved) applyTheme(e.matches ? "dark" : "light");
    };
    if (media.addEventListener) media.addEventListener("change", onMediaChange);
    else if (media.addListener) media.addListener(onMediaChange);
  }

  /* ---------------------------------------------------------
     ホーム：主なリンク + アカウント一覧への行
     --------------------------------------------------------- */
  function quickRow(link) {
    return '<a class="row brand-' + esc(link.brand) + '" href="' + esc(link.url) + '" target="_blank" rel="noopener">' +
      '<span class="row-icon">' + icon(link.icon) + '</span>' +
      '<span class="row-text">' +
        '<span class="row-label">' + esc(link.label) + '</span>' +
        '<span class="row-sub">' + esc(link.sub) + '</span>' +
      '</span>' +
      arrow("i-arrow") +
    '</a>';
  }

  function accountsRow() {
    return '<a class="row" href="#accounts">' +
      '<span class="row-icon is-neutral">' + icon("i-users") + '</span>' +
      '<span class="row-text"><span class="row-label">アカウント一覧</span></span>' +
      arrow("i-chevron") +
    '</a>';
  }

  function renderHome() {
    var el = $("#home-list");
    if (!el) return;
    el.innerHTML = QUICK_LINKS.map(quickRow).join("") + accountsRow();
  }

  /* ---------------------------------------------------------
     フィルタチップ
     --------------------------------------------------------- */
  function filterLabel(key) {
    if (key === "all") return "すべて";
    var st = STATUS[key] || {};
    return st.label || key;
  }

  function renderChips() {
    var wrap = $("#filter-chips");
    if (!wrap) return;
    var keys = ["all"].concat(STATUS_ORDER);
    wrap.innerHTML = keys.map(function (key) {
      var pressed = key === currentFilter;
      return '<button class="chip" type="button" data-filter="' + key + '" aria-pressed="' + pressed + '">' +
        esc(filterLabel(key)) + '</button>';
    }).join("");

    $$(".chip", wrap).forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentFilter = btn.dataset.filter;
        $$(".chip", wrap).forEach(function (b) {
          b.setAttribute("aria-pressed", String(b.dataset.filter === currentFilter));
        });
        renderPlatforms();
      });
    });
  }

  /* ---------------------------------------------------------
     アカウント一覧（バッジは例外のステータスだけ）
     --------------------------------------------------------- */
  function accountRow(a) {
    var st = STATUS[a.status] || {};
    var badge = a.status !== "active" && st.badge
      ? '<span class="badge ' + esc(a.status) + '">' + esc(st.badge) + '</span>'
      : "";
    return '<a class="row account-row" href="' + esc(a.url) + '" target="_blank" rel="noopener">' +
      '<span class="role">' + esc(a.role) + '</span>' +
      '<span class="handle">' + esc(a.handle) + '</span>' +
      badge +
      arrow("i-arrow") +
    '</a>';
  }

  function renderPlatforms() {
    var list = $("#platform-list");
    if (!list) return;
    var empty = $("#empty-state");

    var shown = 0;
    var html = [];

    (ACCOUNTS.platforms || []).forEach(function (p) {
      var accounts = (p.accounts || []).filter(function (a) {
        return currentFilter === "all" || a.status === currentFilter;
      });
      if (!accounts.length) return;

      shown += accounts.length;

      html.push(
        '<section class="group brand-' + esc(p.brand) + '">' +
          '<header class="group-head">' +
            '<span class="group-icon">' + icon(p.icon) + '</span>' +
            '<h3 class="group-name">' + esc(p.name) + '</h3>' +
          '</header>' +
          '<div class="list">' + accounts.map(accountRow).join("") + '</div>' +
        '</section>'
      );
    });

    list.innerHTML = html.join("");
    if (empty) empty.hidden = shown !== 0;
  }

  /* ---------------------------------------------------------
     タブ切替（URLハッシュ #home / #accounts と連動）
     ※ #note など未知のハッシュは #home へフォールバック
     --------------------------------------------------------- */
  function tabFromHash() {
    var h = (location.hash || "").replace(/^#\/?/, "").toLowerCase();
    return TABS.indexOf(h) !== -1 ? h : "home";
  }

  function goTab(tab, opts) {
    opts = opts || {};
    if (TABS.indexOf(tab) === -1) tab = "home";

    root.dataset.tab = tab;

    $$(".seg-btn").forEach(function (btn) {
      var on = btn.dataset.tab === tab;
      btn.setAttribute("aria-selected", String(on));
      btn.tabIndex = on ? 0 : -1;
    });

    TABS.forEach(function (t) {
      var panel = $("#panel-" + t);
      if (panel) panel.hidden = t !== tab;
    });

    document.title = TAB_TITLES[tab] || TAB_TITLES.home;

    if (opts.scroll !== false) window.scrollTo(0, 0);
  }

  $$(".seg-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var tab = btn.dataset.tab;
      if (location.hash !== "#" + tab) location.hash = tab;
      else goTab(tab);
    });

    btn.addEventListener("keydown", function (e) {
      var i = TABS.indexOf(btn.dataset.tab);
      var next = null;
      if (e.key === "ArrowRight") next = (i + 1) % TABS.length;
      else if (e.key === "ArrowLeft") next = (i - 1 + TABS.length) % TABS.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = TABS.length - 1;
      if (next === null) return;
      e.preventDefault();
      var nextTab = TABS[next];
      var nextBtn = $('.seg-btn[data-tab="' + nextTab + '"]');
      if (nextBtn) nextBtn.focus();
      if (location.hash !== "#" + nextTab) location.hash = nextTab;
      else goTab(nextTab);
    });
  });

  window.addEventListener("hashchange", function () {
    goTab(tabFromHash());
  });

  /* 同じタブのリンクを押したときも先頭へ戻す */
  document.addEventListener("click", function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!link) return;
    var target = link.getAttribute("href").slice(1);
    if (TABS.indexOf(target) !== -1 && location.hash === "#" + target) {
      e.preventDefault();
      goTab(target);
    }
  });

  /* ---------------------------------------------------------
     初期描画
     --------------------------------------------------------- */
  renderHome();
  renderChips();
  renderPlatforms();

  if (location.hash && TABS.indexOf(location.hash.slice(1)) === -1 && location.hash !== "#") {
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
  }
  goTab(tabFromHash(), { scroll: false });
})();
