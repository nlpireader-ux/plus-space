/* =========================================================
   數位共創境 互動導覽 — 內容設定檔
   只要改這個檔案就能更新內容，不需要動 index.html。
   ・照片：把檔案放進 assets 資料夾，這裡填「assets/檔名」
   ・影片：離線也要能播，請把 mp4 放進 videos 資料夾並填 video；
           youtube 只在有網路時使用，沒網路會改顯示 QR Code
   ・所有外部連結都只顯示 QR Code，民眾用自己的手機掃，不會跳離本頁
   ========================================================= */
window.KIOSK_DATA = {
  settings: {
    idleSeconds: 90,        // 多久沒人操作就回到首頁
    warnSeconds: 10,        // 回首頁前幾秒先提示
    titleEn: "PLUS Space",   // 標題上方的英文（不要就改成 ""）
    title: "數位共創境",
    subtitle: "國立公共資訊圖書館",
    tagline: "以生成式 AI 科技串聯豐富的數位館藏，\n打造可探索、可互動、可共創的創新數位閱讀體驗，\n讓圖書館成為激發靈感與拓展想像的知識場域。",   // \n 是換行位置，每一行都會完整顯示不斷行
    heroImage: "assets/hero.jpg",   // 影片還沒載入或播放失敗時顯示的照片
    heroVideo: "videos/hero.mp4",   // 首頁背景影片（靜音循環播放）；下方有照片輪播時會優先用照片

    /* 首頁背景照片輪播：有放照片就用照片，清空成 [] 就改回上面的影片
       seconds：每張停留秒數
       focus：照片裁切的焦點（平板直放時只看得到這附近），例如 "60% 50%"
       from / to：運鏡的開始與結束
         scale 放大倍率（1 = 原尺寸，建議 1.05～1.3）
         x / y 平移百分比（正數往右／往下，建議 -4～4）
         blur  模糊程度（0 = 清楚）                                         */
    heroSlides: [
      { src: "assets/hero-1.jpg", seconds: 9, focus: "62% 50%",   // 靈感窗：由近拉遠＋往左平移
        from: { scale: 1.22, x: 3, y: 1 },  to: { scale: 1.05, x: -2, y: 0 } },
      { src: "assets/hero-2.jpg", seconds: 9, focus: "55% 42%",   // 記憶裡的閱讀角落：模糊到清楚＋慢慢拉遠
        from: { scale: 1.3, blur: 16 },     to: { scale: 1.08, blur: 0 } },
      { src: "assets/hero-3.jpg", seconds: 9, focus: "72% 50%",   // 展場全景：慢慢推近＋往右平移
        from: { scale: 1.05, x: -3, y: 0 }, to: { scale: 1.22, x: 2, y: -1 } }
    ]
  },

  /* ---------- 1. 探索數位共創境 ---------- */
  intro: {
    title: "探索數位共創境",
    homeTitle: "探索數位共創境",        // 首頁泡泡上的名稱
    cardText: "影片・照片・體驗共創境",
    description: "走進數位共創境，從日常生活與個人興趣出發，發掘與生活需求及社會趨勢緊密相連的豐富館藏，讓知識與生活無縫接軌，讓學習的養分無所不在。在科技與閱讀的交匯中，感受生成式AI帶來的共創樂趣，激發想像力與創造力，開啟閱讀的無限可能。",
    video: {
      title: "數位共創境介紹影片",
      file: "",                       // 例：videos/intro.mp4（離線播放，建議優先放）
      youtube: "U-q6oUjZP_c",         // YouTube 影片 ID（網址 v= 後面那串）
      poster: "assets/video-poster.jpg"
    },
    /* 金點設計獎標章 */
    award: {
      title: "金點設計獎標章",
      year: "2026",
      category: "整合設計類・策展",
      work: "數位共創境 PLUS Space",
      note: "國立公共資訊圖書館 × 太極影音科技股份有限公司",
      logo: "",                                   // 標章 logo 檔，例：assets/goldenpin.png（還沒有就留空）
      url: "https://goldenpin.org.tw/goldenpin/zh-TW/winners/3428"
    },

    /* 體驗共創境：模擬現場電子書展件介面 */
    experience: {
      title: "體驗共創境",
      description: "（請替換）在這裡模擬現場的電子書展件：滑動書架挑一本書，看看介紹，再用手機掃描 QR Code，就能用 iLib Reader 借回家讀。",
      exhibitName: "數位共創境・電子書展",
      ilib: {
        name: "iLib Reader 國資圖電子書",
        ios: "https://apps.apple.com/tw/app/id1402417970",
        android: "https://play.google.com/store/search?q=iLib%20Reader&c=apps"   // 請換成正式的 Google Play 連結
      },
      books: [
        { title: "星空下的圖書館", author: "（作者）", publisher: "（出版社）", category: "文學小說", cover: "assets/books/book-1.jpg", intro: "（請替換）書籍介紹文字，可放兩三句吸引讀者的導讀。", url: "https://ebook.nlpi.edu.tw/" },
        { title: "海洋的聲音",     author: "（作者）", publisher: "（出版社）", category: "自然科普", cover: "assets/books/book-2.jpg", intro: "（請替換）書籍介紹文字。", url: "https://ebook.nlpi.edu.tw/" },
        { title: "森林裡的祕密",   author: "（作者）", publisher: "（出版社）", category: "兒童繪本", cover: "assets/books/book-3.jpg", intro: "（請替換）書籍介紹文字。", url: "https://ebook.nlpi.edu.tw/" },
        { title: "城市漫遊指南",   author: "（作者）", publisher: "（出版社）", category: "旅遊生活", cover: "assets/books/book-4.jpg", intro: "（請替換）書籍介紹文字。", url: "https://ebook.nlpi.edu.tw/" },
        { title: "AI與我們的未來", author: "（作者）", publisher: "（出版社）", category: "自然科普", cover: "assets/books/book-5.jpg", intro: "（請替換）書籍介紹文字。", url: "https://ebook.nlpi.edu.tw/" },
        { title: "小狐狸的冒險",   author: "（作者）", publisher: "（出版社）", category: "兒童繪本", cover: "assets/books/book-6.jpg", intro: "（請替換）書籍介紹文字。", url: "https://ebook.nlpi.edu.tw/" },
        { title: "台灣老街散步",   author: "（作者）", publisher: "（出版社）", category: "旅遊生活", cover: "assets/books/book-7.jpg", intro: "（請替換）書籍介紹文字。", url: "https://ebook.nlpi.edu.tw/" },
        { title: "宇宙好好玩",     author: "（作者）", publisher: "（出版社）", category: "兒童繪本", cover: "assets/books/book-8.jpg", intro: "（請替換）書籍介紹文字。", url: "https://ebook.nlpi.edu.tw/" }
      ]
    },
    /* 展件介紹：photo 放展件照片，name 展件名稱，desc 介紹文字（目前是依官網內容整理的摘要，可換成正式文案） */
    exhibits: [
      { name: "3D時光機", photo: "assets/exhibits/timemachine.jpg",
        desc: "依照每天的日期，介紹當天的歷史事件、節日與人物，並從國資圖電子書服務平台推薦相關電子書。" },
      { name: "數位共感閱讀－全觀式展件", photo: "assets/exhibits/panorama.jpg",
        desc: "為職場新鮮人、新手爸媽、語言學習者等不同讀者，整合線上期刊、雜誌、報紙、繪本、語言學習資源與電子書。" },
      { name: "數位共感閱讀－主題式展件", photo: "assets/exhibits/theme.jpg",
        desc: "以當下的熱門話題策劃主題，串連近期熱門雜誌的全文文章。" },
      { name: "Let's Plus! 靈感拼圖", photo: "assets/exhibits/puzzle.jpg",
        desc: "說出你的想法，生成式 AI 會把它化為圖像，呈現在由 20 面螢幕組成的拼貼牆上。" },
      { name: "AI共創篇章－墨痕", photo: "assets/exhibits/moheng.jpg",
        desc: "虛擬創作者「墨痕」邀請你一起創作故事與圖像，素材來自館藏珍本《蘭譜》與數位典藏《攝影新聞》等資源。" },
      { name: "靈感窗", photo: "assets/exhibits/window.jpg",
        desc: "安靜的閱讀角落，提供電子書閱讀器現場使用與借閱，讓靈感在這裡慢慢醞釀。" }
    ]
  },

  /* ---------- 2. 閱境策展人 ---------- */
  curator: {
    title: "閱境策展人",
    homeTitle: "閱境策展人策展",
    cardText: "策展人書展・合作單位・新聞報導",
    description: "（請替換）閱境策展人邀請不同領域的夥伴，以各自的專業為數位共創境策劃主題內容。",
    partners: [
      { name: "合作單位 1", logo: "assets/partner-1.png" },
      { name: "合作單位 2", logo: "assets/partner-2.png" },
      { name: "合作單位 3", logo: "assets/partner-3.png" },
      { name: "合作單位 4", logo: "assets/partner-4.png" },
      { name: "合作單位 5", logo: "assets/partner-5.png" },
      { name: "合作單位 6", logo: "assets/partner-6.png" }
    ],
    /* 閱境策展人書展：點海報看大圖，點書展名稱開啟書展網頁（沒網路時顯示 QR Code） */
    bookFairs: [
      { title: "在變動時代裡 保持內心的恆亮", curator: "郝明義", role: "大塊文化出版股份有限公司董事長",
        note: "在變動時代裡和讀者一起尋找並保持內心的恆亮", poster: "assets/fairs/fair-1.jpg", url: "https://ebook.nlpi.edu.tw/exhibitions/191" },
      { title: "先書而後AI！我們用書創造AI", curator: "林福益", role: "城邦媒體集團、書虫公司總經理",
        note: "呈現「AI的強大」與「書本的底蘊」之間的對話", poster: "assets/fairs/fair-2.jpg", url: "https://ebook.nlpi.edu.tw/exhibitions/220" },
      { title: "登入《藝想世界》：即刻進入你的藝術新宇宙！", curator: "陳貺怡", role: "國立臺灣美術館館長",
        note: "帶你閱覽跨越時空的藝術探索", poster: "assets/fairs/fair-3.jpg", url: "https://ebook.nlpi.edu.tw/exhibitions/224" },
      { title: "從產地到餐桌的食農風景", curator: "陳駿季", role: "農業部部長",
        note: "以土地的筆觸，寫下食物的故事", poster: "assets/fairs/fair-4.jpg", url: "https://ebook.nlpi.edu.tw/exhibitions/219" },
      { title: "書寫旅圖的台灣觀光100亮點", curator: "陳玉秀", role: "交通部觀光署署長",
        note: "以數位閱讀為引，走入地方體驗真實風景", poster: "assets/fairs/fair-5.jpg", url: "https://ebook.nlpi.edu.tw/exhibitions/225" }
    ],
    photos: [],   // 活動花絮（目前不顯示；要顯示就照 { src: "assets/檔名.jpg", caption: "說明" } 格式加入）
    news: [
      { media: "品傳媒（蕃新聞）", date: "2026-12-04", title: "國資圖閱境策展人登場 觀光署推電子書展與講座探索台灣100亮點", url: "https://n.yam.com/Article/20261204618589" },
      { media: "青年日報（Yahoo 新聞）", date: "2026-12-03", title: "觀光署攜手國資圖 推「閱境策展人」3大活動", url: "https://tw.news.yahoo.com/觀光署攜手國資圖-推-閱境策展人-3大活動-110700107.html" },
      { media: "PChome 新聞", date: "2026-12-03", title: "觀光署攜手國資圖推閱境策展人　電子書展線上課程講座三系列", url: "https://news.pchome.com.tw/living/meganews/20261203/index-79628015224982335009.html" },
      { media: "中央社（Yahoo 新聞）", date: "2026-12-02", title: "觀光署首度攜手國資圖 以閱讀為引帶民眾出遊", url: "https://tw.news.yahoo.com/觀光署首度攜手國資圖-以閱讀為引帶民眾出遊-圖-040330318.html" }
    ]
  },

  /* ---------- 3. 閱讀聖誕樹活動 ---------- */
  extension: {
    title: "閱讀聖誕樹活動",
    homeTitle: "閱讀聖誕樹活動",
    cardText: "送一本書，一起裝飾聖誕樹",
    activities: [
      {
        name: "閱讀聖誕樹",
        description: "把喜歡的書當作禮物送給下一位讀者，一起把聖誕樹裝飾起來。",
        url: "https://xmas.nlpi.edu.tw/",
        qrLabel: "一起裝飾聖誕樹吧！",
        /* 主畫面（只用一段）：
           video / videoPortrait：網站錄影（橫放／直放各一支，直放版已裁成以聖誕樹為主的正方形），循環播放保留動態效果
           image / imagePortrait：影片載入前或失敗時顯示的截圖
           live：活動網站網址；useLive 改成 true，有網路時就改嵌入即時網站畫面（沒錄影時也會自動使用） */
        /* 現場照片（會顯示在主畫面下方） */
        photos: [
          { src: "assets/xmas/site-1.jpg", caption: "靈感拼圖：寄往未來的聖誕魔法" },
          { src: "assets/xmas/site-2.jpg", caption: "閱讀聖誕樹互動螢幕" },
          { src: "assets/xmas/site-3.jpg", caption: "寄往未來的聖誕魔法 AI 共創作品" },
          { src: "assets/xmas/site-4.jpg", caption: "靈感窗裡的閱讀聖誕樹" }
        ],
        main: {
          video: "videos/xmas.mp4",
          videoPortrait: "videos/xmas-portrait.mp4",
          image: "assets/xmas-main.jpg",
          imagePortrait: "assets/xmas-main-portrait.jpg",
          live: "https://xmas.nlpi.edu.tw/",
          useLive: false,
          liveWidth: 1280, livePortraitWidth: 900
        }
      }
    ]
  }
};
