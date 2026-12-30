/* ゆいとみわのもやもや解体新書 — 番組データ
   新しい回を足すときは EPISODES の末尾に1件追加するだけ（audio を入れると再生できる）。
   tags の数字は「その回がどれだけ当てはまるか」(1〜2)。診断の点数計算に使う。 */

window.SHOW = {
  audio: false, // 音声はまだ公開しない（各回は「準備中」と表示）
  name: "ゆいとみわのもやもや解体新書",
  tagline: "モヤモヤを、ちょっとだけ分解してみる。",
  concept:
    "社会人1年目、地方出身で東京に住む女子2人が、日々感じているモヤモヤや、ただ気になったことについて、あれこれ思考を巡らせる番組です。答えは出ないかもしれないけれど、話すと少し軽くなる。",
  hosts: ["ゆい", "みわ"],
  links: {
    spotify: "",   // 例: "https://open.spotify.com/show/xxxx"  （公開後に入れる）
    apple: "",     // 例: "https://podcasts.apple.com/jp/podcast/xxxx"
    rss: ""        // 例: "https://example.com/feed.xml"
  },
  siteUrl: ""      // 公開URL（RSSやOGPに使う）
};

/* 診断で使うタグの表示名 */
window.TAG_LABELS = {
  moyamoya: "モヤモヤ", kutakuta: "くたくた", genki: "前向き",
  work: "仕事", people: "人間関係", self: "自分のこと", curious: "気になること",
  empathy: "共感", laugh: "笑い", hint: "ヒント", deep: "深掘り",
  yuru: "ゆるめ", mazime: "ちょっと真面目"
};

window.EPISODES = [
  /* ---- 11/3 収録 (#1〜#12) ---- */
  { id: "n3-01", no: 1, rec: "2026-11-03", dur: 302,
    title: "社会人半年目、仕事の自分と本当の自分が違う",
    desc: "社会人になって半年。ミスで落ち込んだとき、仕事の自分とプライベートの自分をどう切り分ける？ 自己紹介も兼ねた、ゆるい第1回です。",
    tags: { moyamoya: 2, work: 2, self: 1, empathy: 2, yuru: 1 }, audio: "" },
  { id: "n3-02", no: 2, rec: "2026-11-03", dur: 299,
    title: "上司は「慎重に」、先輩は「考えすぎ」で板挟み",
    desc: "上司と先輩で言うことが違う。どっちを信じればいいの？ 指摘は人格否定じゃない、と思えるまでの話。",
    tags: { moyamoya: 2, work: 2, people: 2, empathy: 2, hint: 1 }, audio: "" },
  { id: "n3-03", no: 3, rec: "2026-11-03", dur: 261,
    title: "期待されているのに、応えられない自分が悔しい",
    desc: "期待してくれる先輩に応えたいのに、時間も余裕もなくて追いつかない。悔しさの正体を考えます。",
    tags: { kutakuta: 2, work: 2, self: 2, empathy: 2 }, audio: "" },
  { id: "n3-04", no: 4, rec: "2026-11-03", dur: 318,
    title: "友達には言えないことを、仕事なら言ってもらえる",
    desc: "フィードバックは信頼関係の証かも。友達なら遠慮して言わないことを、仕事だから言ってくれる理由。",
    tags: { work: 2, people: 2, deep: 2, mazime: 1 }, audio: "" },
  { id: "n3-05", no: 5, rec: "2026-11-03", dur: 264,
    title: "期限は守れるのに、完成度が低いのはなぜ？",
    desc: "提出はできるけど、中身が詰め切れていない。「とりあえず出す」クセの正体と、直すヒント。",
    tags: { work: 2, self: 1, hint: 2, mazime: 1 }, audio: "" },
  { id: "n3-06", no: 6, rec: "2026-11-03", dur: 325,
    title: "締め切りの1日前に終わらせて、寝かせるだけで変わる",
    desc: "100点を1回で出せる人はいない。1日前に作り終えて見返す、残業しすぎない、という小さな工夫。",
    tags: { work: 2, hint: 2, genki: 2, yuru: 1 }, audio: "" },
  { id: "n3-07", no: 7, rec: "2026-11-03", dur: 300,
    title: "話すと長くなる人の共通点",
    desc: "結論から話せない、相手に伝わらない。「白と黒どっちがいい？」から考える、会話のコツ。",
    tags: { work: 1, people: 2, hint: 2, laugh: 1, yuru: 1 }, audio: "" },
  { id: "n3-08", no: 8, rec: "2026-11-03", dur: 300,
    title: "先輩に伝わらないのは、自分視点で話しているから",
    desc: "自分の頭の中の言葉で話していないか。相手が欲しい情報から話す、を実践できているか考えます。",
    tags: { work: 2, people: 2, hint: 2, mazime: 1 }, audio: "" },
  { id: "n3-09", no: 9, rec: "2026-11-03", dur: 313,
    title: "オールスター感謝祭を知らない人に、どう伝える？",
    desc: "伝えるのが目的になって、伝わらなかった話。知らない人に説明するときに足りなかったもの。",
    tags: { people: 2, curious: 1, laugh: 2, yuru: 2 }, audio: "" },
  { id: "n3-10", no: 10, rec: "2026-11-03", dur: 311,
    title: "頭のいい人は、成り立ちまで調べている",
    desc: "話が浅くなる人と、深い人の違いは「調べる癖」？ 知識を知恵に変えるには。",
    tags: { curious: 2, deep: 2, self: 1, mazime: 2 }, audio: "" },
  { id: "n3-11", no: 11, rec: "2026-11-03", dur: 407,
    title: "興味がありすぎて選べない人の解決策",
    desc: "好きなものが多すぎて、どれも深まらない。「ここなら話せる」を1つ作る、という提案。",
    tags: { curious: 2, self: 2, hint: 2, genki: 1 }, audio: "" },
  { id: "n3-12", no: 12, rec: "2026-11-03", dur: 136,
    title: "仕事で否定されても、人格否定じゃない",
    desc: "この回の結論。締め切りの1日前に作り終えて見返す時間を作ろう、という小さな一歩でおしまい。",
    tags: { work: 1, self: 2, empathy: 2, hint: 1, genki: 1 }, audio: "" },

  /* ---- 11/22 収録 (#13〜#23) ---- */
  { id: "n22-01", no: 13, rec: "2026-11-22", dur: 375,
    title: "Suicaの新キャラ、あなたはどう思う？",
    desc: "リス？紫のうさぎ？ それともモグラ？ ゲストを迎えて、Suicaの新キャラクターについて語り合います。",
    tags: { curious: 2, laugh: 2, yuru: 2, people: 1 }, audio: "" },
  { id: "n22-02", no: 14, rec: "2026-11-22", dur: 204,
    title: "富山高山寿司空港？ ネーミングが攻めすぎ問題",
    desc: "名前やキャラクターは、話題性を取るか、長く愛されるかを取るか。ドーパミンの時代の決め方。",
    tags: { curious: 2, laugh: 2, deep: 1, yuru: 1 }, audio: "" },
  { id: "n22-03", no: 15, rec: "2026-11-22", dur: 208,
    title: "紫のあいつ、5年後も愛せますか？",
    desc: "「毒うさぎ」と呼ばれる理由と、おもちゃにされるキャラは強いという説。3年後、5年後にどう思う？",
    tags: { curious: 2, laugh: 2, yuru: 2 }, audio: "" },
  { id: "n22-04", no: 16, rec: "2026-11-22", dur: 329,
    title: "マルチタスク派？ 一点集中派？ 大学と社会人で変わった",
    desc: "第2トピック。大学では同時にいろいろやるのが合っていたのに、仕事を始めたら一本に絞って視野が狭くなった話。",
    tags: { moyamoya: 2, work: 1, self: 2, empathy: 2, deep: 1 }, audio: "" },
  { id: "n22-05", no: 17, rec: "2026-11-22", dur: 336,
    title: "「1つがダメでも他がある」で心が安定する理由",
    desc: "前のチームと今のチームを比べて分かった、目的が複数あるとうまくいかない日も安心できる理由。",
    tags: { work: 2, self: 2, hint: 2, empathy: 1 }, audio: "" },
  { id: "n22-06", no: 18, rec: "2026-11-22", dur: 285,
    title: "エッセンシャル思考、頓挫した時どうする問題",
    desc: "1つに集中して失敗したときの苦しさ。ゴールが同じなら、どの道を通ってもいい？",
    tags: { moyamoya: 2, work: 2, self: 2, deep: 2, mazime: 2 }, audio: "" },
  { id: "n22-07", no: 19, rec: "2026-11-22", dur: 296,
    title: "仕事を引きずらない技、明日の自分に伝言を残す",
    desc: "メモで明日の自分に伝言を残すと、夜に仕事を引きずりにくい。できなかったことも、次の材料に。",
    tags: { kutakuta: 2, work: 2, hint: 2, yuru: 1 }, audio: "" },
  { id: "n22-08", no: 20, rec: "2026-11-22", dur: 350,
    title: "できなかったことを全部書き出したら変わった",
    desc: "「できない」をちゃんと言う力と、できなかったことを書き出して次に活かす方法。逃げていることを優先順位1番にしてみる？",
    tags: { moyamoya: 1, work: 2, self: 2, hint: 2, genki: 1 }, audio: "" },
  { id: "n22-09", no: 21, rec: "2026-11-22", dur: 260,
    title: "開き直ったら、マルチタスクが武器になった",
    desc: "やりたいことが多すぎる人の、開き直り方。思いついたことを形にする仕組みと、数字で振り返るコツ。",
    tags: { self: 2, genki: 2, hint: 2, curious: 1 }, audio: "" },
  { id: "n22-10", no: 22, rec: "2026-11-22", dur: 231,
    title: "ピクニックの反省から学んだ、マルチタスクの質の上げ方",
    desc: "やりっぱなしにせず、振り返る。次の予定を先に決めてしまう作戦と、雨の日でも「本質」は変わらない話。",
    tags: { self: 1, hint: 2, genki: 2, laugh: 1, yuru: 1 }, audio: "" },
  { id: "n22-11", no: 23, rec: "2026-11-22", dur: 346,
    title: "一人で考える派？ 人に話す派？ タイプ別の進み方",
    desc: "仮説を持ってから人に聞くのが最強かも。自分のタイプを知ると、行動が止まらなくなる。",
    tags: { self: 2, people: 1, hint: 2, deep: 1, empathy: 1 }, audio: "" }
];

/* 診断のあとに出す「他の人のポッドキャスト」。
   ※ 掲載前に、ご自身で聴いて内容と名前を確認し、好きなものに入れ替えてください。
   url を空にすると Spotify の検索ページへのリンクになります。 */
window.OTHERS = [
  { name: "COTEN RADIO（コテンラジオ）", note: "歴史を、会話でおもしろく掘り下げる番組。",
    tags: { curious: 2, deep: 2, mazime: 1 }, url: "" },
  { name: "ゆる言語学ラジオ", note: "言葉の不思議を、ゆるく、でも本気で語る番組。",
    tags: { curious: 2, laugh: 2, yuru: 2 }, url: "" },
  { name: "Rebuild", note: "テクノロジーの話題を、雑談ベースで聴ける番組。",
    tags: { curious: 2, deep: 1, work: 1 }, url: "" }
];
