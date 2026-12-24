/* =========================================================
   うめおにぎり 公式リンクページ — データ定義
   ---------------------------------------------------------
   アカウントの追加・削除・ステータス変更は、このファイルの
   platforms 配列を編集するだけでOKです。

   status の種類:
     "active"   … 運営中（一覧ではバッジを付けない＝標準）
     "semi"     … たまに使う（一覧に「たまに」バッジ）
     "inactive" … ほぼ使わない（一覧に「非使用」バッジ）
   ========================================================= */

window.UME_STATUS = {
  active: {
    label: "運営中",
  },
  semi: {
    label: "たまに使う",
    badge: "たまに",
  },
  inactive: {
    label: "ほぼ使わない",
    badge: "非使用",
  },
};

window.UME_ACCOUNTS = {
  platforms: [
    {
      id: "x",
      name: "X (Twitter)",
      icon: "i-x",
      brand: "x",
      accounts: [
        { role: "本垢", handle: "@umeonigiri_10", url: "https://x.com/umeonigiri_10", status: "active" },
        { role: "サブ", handle: "@umeonigiri_20", url: "https://x.com/umeonigiri_20", status: "semi" },
        { role: "ゆる鍵", handle: "@umeonigiri_30", url: "https://x.com/umeonigiri_30", status: "inactive" },
        { role: "虚無垢", handle: "@umeonigiri_40", url: "https://x.com/umeonigiri_40", status: "inactive" },
        { role: "情報収集垢", handle: "@umeonigiri_50", url: "https://x.com/umeonigiri_50", status: "active" },
        { role: "鍵垢", handle: "@umeonigiri_60", url: "https://x.com/umeonigiri_60", status: "active" },
        { role: "旧本垢", handle: "@syakerice_2022", url: "https://x.com/syakerice_2022", status: "inactive" },
        { role: "応募垢", handle: "@10years__ago", url: "https://x.com/10years__ago", status: "semi" },
      ],
    },
    {
      id: "instagram",
      name: "Instagram",
      icon: "i-instagram",
      brand: "instagram",
      accounts: [
        { role: "本垢", handle: "@umeonigiri_10", url: "https://instagram.com/umeonigiri_10", status: "active" },
        { role: "サブ垢", handle: "@memo_334810", url: "https://instagram.com/memo_334810", status: "semi" },
      ],
    },
    {
      id: "threads",
      name: "Threads",
      icon: "i-threads",
      brand: "threads",
      accounts: [
        { role: "本垢", handle: "@umeonigiri_10", url: "https://threads.net/@umeonigiri_10", status: "semi" },
      ],
    },
    {
      id: "youtube",
      name: "YouTube",
      icon: "i-youtube",
      brand: "youtube",
      accounts: [
        { role: "本垢", handle: "@umeonigiri_10", url: "https://youtube.com/@umeonigiri_10", status: "semi" },
      ],
    },
    {
      id: "niconico",
      name: "ニコニコ動画",
      icon: "i-niconico",
      brand: "niconico",
      accounts: [
        { role: "本垢", handle: "user/134965803", url: "https://www.nicovideo.jp/user/134965803", status: "semi" },
      ],
    },
    {
      id: "note",
      name: "note",
      icon: "i-note",
      brand: "note",
      accounts: [
        { role: "本垢", handle: "@umeonigiri_10", url: "https://note.com/umeonigiri_10", status: "active" },
      ],
    },
    {
      id: "github",
      name: "GitHub",
      icon: "i-github",
      brand: "github",
      accounts: [
        { role: "本垢", handle: "@umeonigiri10", url: "https://github.com/umeonigiri10", status: "active" },
      ],
    },
  ],
};

/* ホームの主なリンク */
window.UME_QUICK_LINKS = [
  { label: "X (Twitter)", sub: "@umeonigiri_10", url: "https://x.com/umeonigiri_10", icon: "i-x", brand: "x" },
  { label: "note", sub: "@umeonigiri_10", url: "https://note.com/umeonigiri_10", icon: "i-note", brand: "note" },
  { label: "GitHub", sub: "@umeonigiri10", url: "https://github.com/umeonigiri10", icon: "i-github", brand: "github" },
  { label: "YouTube", sub: "@umeonigiri_10", url: "https://youtube.com/@umeonigiri_10", icon: "i-youtube", brand: "youtube" },
];
