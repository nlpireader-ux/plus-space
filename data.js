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
      file: "videos/intro.mp4",       // 本機影片（離線可播，優先使用）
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
      logo: "assets/goldenpin.png",               // 標章 logo 檔
      url: "https://goldenpin.org.tw/goldenpin/zh-TW/winners/3428"
    },

    /* 體驗共創境：模擬現場「數位共感閱讀」電子書展件
       books：選書師推薦書目（來自「選書師.xlsx」）。cover 放書封圖檔，例：assets/books/54579.jpg；空白時會自動產生文字書封
       theme：主題方塊分類（目前有「選書師推薦」「親子共讀」；選書師推薦會列出全部書目）
       trial：「試讀電子書」書單。pages 放內頁圖檔（依順序），空白時顯示範例內頁 */
    /* 空間改造前後：before 改造前、after 改造後（左右拖曳比較） */
    renovation: {
      title: "空間改造前後",
      hint: "把左側的箭頭往右拖曳，看看空間改造後的樣子",
      pairs: [
        { name: "數位共感閱讀展區", before: "assets/reno/r1.jpg", after: "assets/reno/r4.jpg" },
        { name: "3D 時光機",         before: "assets/reno/r2.jpg", after: "assets/reno/r5.jpg" },
        { name: "靈感窗",            before: "assets/reno/r3.jpg", after: "assets/reno/r6.jpg" }
      ]
    },
    experience: {
      title: "體驗共創境 Let's Login 電子書展件",
      description: "模擬數位共創境現場的電子書展件：點主題方塊或書封看書及介紹，再用手機掃描 QR Code，就能用 iLib Reader 借回家讀。",
      exhibitName: "數位共感閱讀",
      ilib: {
        name: "iLib Reader 國資圖電子書",
        app: "https://nlpiedutw.pse.is/8bz7fh",          // iPhone／Android 通用下載連結
        qrImage: "assets/ilib-app-qr.png",
        ios: "https://apps.apple.com/tw/app/id1402417970",
        android: "https://play.google.com/store/search?q=iLib%20Reader&c=apps"   // 請換成正式的 Google Play 連結
      },
      themes: [
        { name: "選書師推薦", color: "#ff6fd6", all: true },
        { name: "親子共讀", color: "#ff9fe4" },
        { name: "試讀電子書", color: "#ffc4ef", trial: true }
      ],
      books: [
        {"title": "四維街一號", "author": "楊双子", "curator": "Chang", "theme": "選書師推薦", "intro": "不管是喜歡日常散策、下廚、美食日劇抑或是喜愛觀賞料理ASMR影片的讀者，都歡迎翻開四維街一號，跟著（或看著）角色切切煮煮，感受鍋子熱氣咕嚕咕嚕，來一場悠閒療癒的閱讀時光。", "publisher": "春山出版", "year": "2023", "summary": "臺中一棟昭和時期留下的日式老屋，如今成了女子宿舍，四位個性迥異的研究生和一位神祕的女房東在這裡一起生活。一本百年前的臺灣料理食譜出土後，一道道日治時期的料理牽動她們的心事，也慢慢揭開老屋背後的歷史。", "cover": "assets/covers/54579.jpg", "url": "https://ebook.nlpi.edu.tw/book/54579"},
        {"title": "神明便利商店", "author": "謝東霖", "curator": "Erica", "theme": "選書師推薦", "intro": "《神明便利商店》是一本讓你閱讀完後腦洞大開的漫畫書，絕對讓你看完笑哈哈!內容描述媽祖娘娘的嫡傳弟子「神元君」是一位神明實習生，為了練習如何服務眾生而在人間開設一間便利商店，且須達成累積十萬信眾目標才能提升神明職等，進入天界擁有一席地位。", "publisher": "鏡文學", "year": "2022", "summary": "媽祖的弟子神元君為了修行，奉命到人間開一家便利商店，目標是累積十萬名信眾。這間由神明經營的超商笑料不斷，還成了各路神明串門子的地方。一部把民間信仰和日常生活結合在一起的台味漫畫。", "cover": "assets/covers/53981.jpg", "url": "https://ebook.nlpi.edu.tw/book/53981"},
        {"title": "請把燈關了", "author": "瑪莎.黛安.阿諾(Marsha Diane Arnold)著 , 蘇珊.瑞根(Susan Reagan)繪 , 蔡祐庭譯", "curator": "沐目", "theme": "親子共讀", "intro": "乍看書名時，原以為這是本鼓勵孩子獨立入睡的晚安書，實際翻開書本帶著孩子共讀時，很驚喜這是本探討「光害（光汙染）」的環境教育繪本。", "publisher": "", "year": "", "summary": "夜晚越來越亮，森林裡的動物再也看不清星空。故事從動物的角度出發，帶孩子認識光害，想一想人造的燈光如何改變了夜晚。", "cover": "assets/covers/50207.jpg", "url": "https://ebook.nlpi.edu.tw/book/50207"},
        {"title": "又破又舊的麵包車", "author": "李威使作 , 施暖暖插畫", "curator": "kai", "theme": "親子共讀", "intro": "《又破又舊的麵包車》是在敘述一個「做好事不需要有什麼原因！」的老爹，開著麵包車到偏遠漁村賣麵包的溫馨故事。", "publisher": "小兵出版社", "year": "2020", "summary": "偏遠的小漁村沒有便利商店，孩子們每週最期待的，就是星期三黃昏開來的麵包車。外表兇、心腸軟的老爹，為什麼總是大老遠開車來賣麵包？一個關於「做好事不需要理由」的溫暖故事，內文附注音。", "cover": "assets/covers/50060.jpg", "url": "https://ebook.nlpi.edu.tw/book/50060"},
        {"title": "莫斯科紳士", "author": "亞莫爾.托歐斯(Amor Towles)著 , 李靜宜譯", "curator": "Monica", "theme": "選書師推薦", "intro": "要不是俄烏之戰仍持續著，否則疫情解封還真想飛到莫斯科朝聖一下「大都會飯店」，因為這家飯店是貫穿這本小說的主場景，小說一開場像極了電影形式的序曲開場，主角亞歷山大‧伊里奇‧羅斯托夫伯爵正被審判，第一次世界大戰結束後俄國爆發內戰並終結了俄羅斯帝國，伯爵是帝國時期的貴族因一首詩被認定將策動造反，因此被判終身軟禁在大都會這家豪華飯店裡且不得踏出飯店一步。", "publisher": "漫遊者文化", "year": "", "summary": "一九二○年代，俄國貴族羅斯托夫伯爵因為一首詩，被判終身不得踏出莫斯科的大都會飯店。往後數十年，他在飯店裡結識各式各樣的人，見證時代劇變，也在有限的空間裡活出自己的優雅與人生意義。", "cover": "assets/covers/49884.jpg", "url": "https://ebook.nlpi.edu.tw/book/49884"},
        {"title": "只是開玩笑, 竟然變被告?中小學生最需要的24堂法律自保課", "author": "吉靜如", "curator": "Tsou", "theme": "親子共讀", "intro": "生活中的所有行為都與法律息息相關，親屬關係、買賣交易、文章轉發分享……等，但是法律條文很生硬，本書透過日常生活的例子說明，讓內容平易近人也讓讀者容易理解，並學習相關的法律知識。", "publisher": "三采文化", "year": "2020", "summary": "少年調查保護官把真實案例改寫成故事，說明取綽號、罵人、旁觀霸凌、幫人保管東西等日常行為，可能觸犯哪些法律，教孩子辨識危險、保護自己。", "cover": "assets/covers/45269.jpg", "url": "https://ebook.nlpi.edu.tw/book/45269"},
        {"title": "只是開玩笑, 竟然變被告? 2中小學生和老師家長都需要的法律自保課", "author": "吉靜如", "curator": "Tsou", "theme": "親子共讀", "intro": "生活中的所有行為都與法律息息相關，親屬關係、買賣交易、文章轉發分享……等，但是法律條文很生硬，本書透過日常生活的例子說明，讓內容平易近人也讓讀者容易理解，並學習相關的法律知識。", "publisher": "三采文化", "year": "2021", "summary": "延續第一集，收錄更多青少年在校園內外、網路上踩到法律紅線的情境。除了提醒孩子，也給老師和家長處理危機的具體建議。", "cover": "assets/covers/48814.jpg", "url": "https://ebook.nlpi.edu.tw/book/48814"},
        {"title": "當過動媽遇到亞斯兒, 有時還有亞斯爸", "author": "卓惠珠(花媽)著", "curator": "婕誼", "theme": "選書師推薦", "intro": "作者花媽同時身為亞斯伴侶與亞斯兒的母親，她內心曾走過種種煎熬，在心靈跌落卡珊德拉谷底後卻勇於爬起，嘗試以不同角度溝通與幫助自己的亞斯兒，繼而希冀將助力延伸至其他的亞斯家庭，她的心路歷程讓家有特殊兒的人們看到一線希望，也許無法具體改善實際碰到的心靈煎熬，但相信書中關於亞斯兒的實例能帶給您勇於繼續前行的動力。", "publisher": "", "year": "2020", "summary": "作者是有過動特質的媽媽，先生和兒子都有亞斯特質。她以自己的家庭經驗，分享如何理解、溝通與陪伴亞斯家人，從跌跌撞撞中找到彼此相處的方法。", "cover": "assets/covers/48726.jpg", "url": "https://ebook.nlpi.edu.tw/book/48726"},
        {"title": "給媽媽的深夜日記", "author": "Hiranandani, Veera. ; 西蘭達妮 (Hiranandani, Veera) ; 鄒嘉容", "curator": "Peng", "theme": "親子共讀", "intro": "本書作者因父親為來自印度的印度教徒、母親為猶太裔美國人，從小便與他人擁有不同的生活經歷與文化背景，也因此能以與眾不同的角度去看許多大事件背後的各種情緒交織。作者藉由故事女主妮夏寫給已故母親的日記，闡述了當代大事件下，不被歌頌的時代百姓悲歌。", "publisher": "", "year": "", "summary": "一九四七年印巴分治，十二歲的妮莎一家被迫離開家園，踏上危險的遷徙旅程。她把一路上的恐懼、失去與希望，寫成一封封給早逝母親的日記。曾獲紐伯瑞銀獎。", "cover": "assets/covers/45654.jpg", "url": "https://ebook.nlpi.edu.tw/book/45654"},
        {"title": "我離開之後 : 一個母親給女兒的人生指南, 以及那些來不及說的愛與牽掛", "author": "蘇西．霍普金斯 (Hopkins, Suzy) 著; 哈莉．貝特曼 (Bateman, Hallie) 繪; 吳愉萱 譯； 泰勒．費德爾(Tyler Feder)著與繪；尤采菲　譯", "curator": "西西", "theme": "選書師推薦", "intro": "我的媽媽在兩年多前因意外而離開，突如其來的失去，衝擊了生活，沒有她的人生瞬間失去了平衡，輓歌告別暫時平息了混亂的心情，從此一段漫長沒有止境的思念就此開展。在心碎淚流和勇敢堅強的情緒來回反覆遊走時期，書是無聲卻有力量的陪伴，透過閱讀逐漸療癒了自己，期間最喜歡的就是「我離開之後」與「妳離開之後」的這兩本書。", "publisher": "三采文化", "year": "2019", "summary": "插畫家女兒請母親寫下一本「媽媽離世指南」，從煮一鍋咖哩療癒心碎，到記得好好照顧自己的身體。母親用幽默的文字、女兒用圖畫，完成這份關於愛與失去的人生禮物。", "cover": "assets/covers/44741.jpg", "url": "https://ebook.nlpi.edu.tw/book/44741"},
        {"title": "如果生物課都這麼ㄎㄧㄤ!", "author": "10秒鐘教室", "curator": "Jhen", "theme": "選書師推薦", "intro": "作者用它一貫幽默搞笑的風格和活潑生動的畫風，為我們這些對動物界一無所知的人類，能夠以放鬆的心情學習這些生物知識，讓所謂的「生物課」不再死板板，使我們更有興趣對這個地球上的生物多一些了解、也多一些尊重！", "publisher": "", "year": "", "summary": "圖文作家「10秒鐘教室」用搞笑的漫畫和擬人化的角色，介紹各種動物的冷知識與生態，讓生物課變得輕鬆好記。", "cover": "assets/covers/44254.jpg", "url": "https://ebook.nlpi.edu.tw/book/44254"},
        {"title": "魅力學 : 無往不利的自我經營術", "author": "奧麗薇雅.福克斯.卡本尼(Olivia Fox Cabane)著 , 胡琦君譯", "curator": "Lissie", "theme": "選書師推薦", "intro": "本書對於魅力有具體的架構和案例，適合當成一本工具書時不時回來翻閱，試著來點小練習，也許因為有一點點的改變，認識更多不一樣的自己。", "publisher": "", "year": "", "summary": "作者認為魅力不是天生的，而是可以練習的技巧。書中拆解有魅力的人在心態與舉止上的特點，讓讀者挑選適合自己個性的方法，在工作與生活中發揮影響力。", "cover": "assets/covers/38659.jpg", "url": "https://ebook.nlpi.edu.tw/book/38659"},
        {"title": "蜜蜂與遠雷", "author": "著/ 恩田陸 譯/楊明綺", "curator": "吉娜", "theme": "選書師推薦", "intro": "這本書故事是講述了四個不同環境成長的參賽者，對於鋼琴大賽，經過重重關卡的挑戰，如何面對自我，面對才能的故事。作者用文字敘述了古典鋼琴比賽，編織出從初賽到複賽再到總決賽的一本小說。", "publisher": "圓神出版社", "year": "2018", "summary": "芳江國際鋼琴大賽中，天真的天才少年、曾逃離舞台的少女、重拾夢想的上班族和近乎完美的青年，在一輪輪比賽中面對音樂，也面對自己。直木賞與本屋大賞雙料得獎作品。", "cover": "assets/covers/38624.jpg", "url": "https://ebook.nlpi.edu.tw/book/38624"},
        {"title": "東方快車謀殺案", "author": "阿嘉莎.克莉絲蒂(Agatha Christie)著 , 陳堯光譯", "curator": "邦妮", "theme": "選書師推薦", "intro": "作者在本書中運《東方快車謀殺案》是阿嘉莎˙克莉絲蒂推理小說中經典作品之一! 如果是偵探推理小說迷，這是本不容錯過的好書!即使是看過電影版的《東方快車謀殺案》，已知兇手及事件真相，再看原著小說是不會讓人失望，只會讓人讚嘆阿嘉莎 克莉絲蒂的寫作功力。用的許多小細節(如對話、證據、線索等等)，讓人不由自主跟著白羅偵探一步步揭開案件謎團，直到最後才能找出真兇。結局又帶點黑色幽默的結尾，讓人大快人心!", "publisher": "遠流出版", "year": "2017", "summary": "東方快車在大雪中受困，一名富商被發現死在反鎖的包廂裡。名偵探白羅必須在列車重新開動前，從十多位乘客中找出兇手。克莉絲蒂最著名的推理經典之一。", "cover": "assets/covers/38486.jpg", "url": "https://ebook.nlpi.edu.tw/book/38486"},
        {"title": "花都的締造 : 巴黎的關鍵世紀", "author": "蔡秉叡", "curator": "Chu", "theme": "選書師推薦", "intro": "作者藉由當代的大文豪的文字及畫家們的畫作重現巴黎如何從當時擁擠骯髒的城市搖身一變為現在世界各地旅客蜂擁而至的觀光勝地。", "publisher": "釀出版（秀威資訊）", "year": "2021", "summary": "作者借巴爾札克、雨果、波特萊爾、左拉和印象派畫家的眼光，搭配城市發展的脈絡，帶讀者走進十九世紀的巴黎，看今日巴黎的街道、建築與生活樣貌是怎麼一步步形成的。", "cover": "assets/covers/47461.jpg", "url": "https://ebook.nlpi.edu.tw/book/47461"},
        {"title": "鹿王", "author": "上橋菜穗子著 , 詹慕如譯", "curator": "蔡佳勳", "theme": "選書師推薦", "intro": "故事透過一場疾病以及兩位主角，反映了在戰爭下民族間的融合及互相理解，書中對於宗教與醫學間的衝突多有著墨，對於推廣民眾醫療認知極有幫助，因此獲得日本醫療小說大賞。書中最令人動容的，便是在艱困的環境下，愛與信賴依舊是世界上最溫暖的光輝，帶給人力量與勇氣。", "publisher": "圓神出版社", "year": "2016", "summary": "戰士團首領凡在岩鹽礦的一場神祕疫病中倖存，帶著同樣倖存的小女孩逃亡；另一邊，天才醫術師也在追查疫病的真相。結合奇幻冒險與醫學的長篇小說，曾獲日本本屋大賞。", "cover": "assets/covers/50876.jpg", "url": "https://ebook.nlpi.edu.tw/book/50876"},
        {"title": "守住角落的人：他們或縱身自然、或獨行藝術曠野，漫漫前行，閃著微光", "author": "蘇惠昭", "curator": "颬", "theme": "選書師推薦", "intro": "《守住角落的人》這本書不僅僅是紀錄一群因為生命剎那的觸動，扛起無人理解的責任，捨我其誰的恆毅之士；又或是自認不容於社會體制，兀自選擇人跡罕至之路的勇者。", "publisher": "", "year": "", "summary": "作者走訪一群在自然保育、藝術等少有人走的路上默默堅持的人，記錄他們如何被生命中的某個時刻觸動，扛起旁人難以理解的責任。", "cover": "assets/covers/52431.jpg", "url": "https://ebook.nlpi.edu.tw/book/52431"},
        {"title": "歡迎光臨忘憂早餐店", "author": "古家榕著", "curator": "蔡家嫻", "theme": "選書師推薦", "intro": "這本小說一開場就藉由鮮活的人物來點出忘憂早餐店的由來，瞬間就帶你進入這家早餐店裡一樣，而欲罷不能地一頁又一頁一直翻閱讀下去，太有趣的筆觸和描述，仿佛就像你家巷口的早餐店一樣，每個人物都是那麼的鮮活有趣，當然早餐店的人氣品項也是小說裡的靈魂之一，那大杯冰奶、王家阿嬤的招牌手工蛋餅，讓人邊看邊流口水，透過早餐店裡的各種品項牽引出一個又一個故事。", "publisher": "", "year": "", "summary": "二十七歲的王曉樂接手家裡的「忘憂早餐店」，成為第三代店長。大冰奶、阿嬤的手工蛋餅……一份份早餐串起上門客人的故事，是一部溫暖又好笑的台味小說。", "cover": "assets/covers/48693.jpg", "url": "https://ebook.nlpi.edu.tw/book/48693"},
        {"title": "一個都不留", "author": "著/阿嘉莎‧克莉絲蒂　譯/王麗麗、劉萬勇", "curator": "桑葉", "theme": "選書師推薦", "intro": "十個未曾相識的陌生人，他們年齡、身分背景各異，彼此毫無關係，在他們接受別墅主人邀請，同時踏上前往孤島的汽船的剎那，他們的命運已然牽繫在一起。前腳剛踏上小島，緊隨他們的暴風雨便咆哮襲來，他們無從選擇，只能步步走向別墅主人精心準備的陷阱中。", "publisher": "遠流出版", "year": "", "summary": "十位互不相識的陌生人受邀來到一座孤島，暴風雨隔絕了對外聯繫，一首童謠預告了每個人的死亡方式。克莉絲蒂最膾炙人口的推理小說之一。", "cover": "assets/covers/38264.jpg", "url": "https://ebook.nlpi.edu.tw/book/38264"},
        {"title": "翻轉首爾 : 叛民城市議題漫遊", "author": "著/ 郭奎煥, 南霄兒, 譯/顏思妤", "curator": "舒嫻", "theme": "選書師推薦", "intro": "讀過<<翻轉首爾>>後再去首爾旅行，好像多了一雙眼睛，可以同時看到『看得見』與『看不見』的首爾，旅行體驗更豐富。即使沒有去旅行，這本書也可以讓你在讀韓國小說或看韓劇時，得到更有厚度的理解。", "publisher": "游擊文化", "year": "2022", "summary": "韓國作者專為臺灣讀者寫的首爾城市議題書，帶讀者走進十九個觀光客少去的場景，從歷史、都市更新到社會運動，看見首爾的另一面，也映照出臺北。", "cover": "assets/covers/48618.jpg", "url": "https://ebook.nlpi.edu.tw/book/48618"},
        {"title": "我與世界格格不入 : 成人的亞斯覺醒", "author": "陳豐偉著", "curator": "張婕誼", "theme": "選書師推薦", "intro": "發現自己的亞斯特質，是一條和解之路，讓生命中錯失的、被傷害的一切，有了解釋，也有機會和解。就算無法改變自己，我也想瞭解自己。」希望非亞斯特質的人們也能看看這本書，認識社會上另一群獨特的亞斯人，理解、從而幫助他們在適合的領域發光發熱。", "publisher": "小貓流文化", "year": "2018", "summary": "精神科醫師作者在中年發現自己有亞斯特質，整理大量資料與自身經驗，介紹成人亞斯常見的特質與困境，幫助讀者理解自己，也理解身邊「格格不入」的人。", "cover": "assets/covers/39802.jpg", "url": "https://ebook.nlpi.edu.tw/book/39802"},
        {"title": "玩出科學力", "author": "曾多聞 ; Tsai, Bianco", "curator": "小萱", "theme": "親子共讀", "intro": "作者曾多聞精選超過90本經典繪本，設計出44個適合全家一起玩實驗活動，從寶寶0歲到中年級都能玩，並且跨領域學習從數學、科學、自然，到兒童工程學、社會科學、藝術等。", "publisher": "小天下", "year": "2022", "summary": "旅美親子作家精選九十多本經典繪本，設計出四十四個全家都能一起動手做的實驗遊戲。材料容易取得、步驟清楚，內容涵蓋數學、自然、工程與藝術，從幼兒到國小中年級都適合親子一起讀、一起玩。", "cover": "assets/covers/53150.jpg", "url": "https://ebook.nlpi.edu.tw/book/53150"},
        {"title": "也許你該找人聊聊 一個諮商心理師與她的心理師, 以及我們的生活", "author": "蘿蕊.葛利布(Lori Gottlieb)著 ; 朱怡康譯", "curator": "颬", "theme": "選書師推薦", "intro": "這本書非常有趣的地方，在於它是一本心理師找心理師看諮商的書。也許我們會以為，心理師學了這麼多情緒管理的技巧，應該不會有情緒困擾吧？但其實，只要是人，都有情緒低落，需要找人聊聊的時候。我們能做的，就是接納自己當下的情緒、找到情緒的源頭，更加了解自己；而更多時候，當我們剪不斷、理還亂，更要鼓起勇氣，尋求專業醫療資源的協助。", "publisher": "遠足文化", "year": "", "summary": "一位諮商心理師在人生遭遇危機時，也走進另一位心理師的諮商室。書中交織她和幾位個案的故事，帶讀者看見諮商室裡的掙扎、改變與療癒。", "cover": "assets/covers/55111.jpg", "url": "https://ebook.nlpi.edu.tw/book/55111"},
        {"title": "晴空小侍郎", "author": "哲也文 , 唐唐圖", "curator": "Hung", "theme": "親子共讀", "intro": "故事描述了一個小男孩為了找回意外去世的妹妹，穿越古今，跨越生死，歷經一場與妖魔鬼怪為伍的流浪旅程。情節發展圍繞愛與人性，讓原本應該很驚悚的鬼故事，讀了只有溫暖感動，沒有恐懼害怕。故事內容結合了奇幻、冒險、人性探討等多種元素，無疑是一本讓人驚豔的療癒型奇幻小說。", "publisher": "天下雜誌", "year": "", "summary": "小男孩為了找回意外過世的妹妹，穿越古今、跨越生死，和妖魔鬼怪一起踏上冒險旅程。融合奇幻與溫情的少年小說。", "cover": "assets/covers/18466.jpg", "url": "https://ebook.nlpi.edu.tw/book/18466"},
        {"title": "醫療靈媒‧改變生命的食物", "author": "安東尼.威廉(Anthony William)著 , 鄧捷文譯", "curator": "Lan", "theme": "選書師推薦", "intro": "《醫療靈媒‧改變生命的食物》作者安東尼．威廉天生擁有與最高的靈對話的能力，並透過高靈深入介紹50種食物的療癒力量，告訴你麼吃才能完全發揮該食物的功效，及該食物在情緒、性靈上所帶來的好處。", "publisher": "", "year": "", "summary": "作者介紹五十種蔬果等食物，說明他認為這些食物對身體、情緒與心靈的幫助，並提供食用方式與食譜。", "cover": "assets/covers/35097.jpg", "url": "https://ebook.nlpi.edu.tw/book/35097"},
        {"title": "不丟東西的整理術：放不掉的記憶與情感，再也無須斷捨離！", "author": "米田瑪麗娜著；羅淑慧譯", "curator": "Jou", "theme": "選書師推薦", "intro": "無法斷捨離，但又不想家裏亂糟糟的，怎麼辦呢？這時候就來看看這本書吧！沒有一定要丟東西，而是從回想與了解自己開始… …", "publisher": "方言文化", "year": "", "summary": "日本整理收納顧問提出不必斷捨離的整理方法：從了解自己和物品之間的情感出發，讓捨不得丟東西的人，也能把家整理得舒適。", "cover": "assets/covers/47144.jpg", "url": "https://ebook.nlpi.edu.tw/book/47144"},
        {"title": "沒有媽媽的超市", "author": "蜜雪兒.桑娜(Michelle Zauner)著 , 韓絜光譯", "curator": "楊舒嫻", "theme": "選書師推薦", "intro": "《沒有媽媽的超市》是嘴上惡毒的媽媽，與不符媽媽期待的叛逆女兒的故事。但這位處處批評女兒的媽媽，會花兩星期幫女兒把新買的牛仔靴穿軟再寄給她；想擺脫媽媽控制的女兒在媽媽過世後，則看著YouTube學了一道又一道媽媽的家鄉菜。看似母女關係的和解，也是女兒與曾和母親互相傷害的那個自我和解。", "publisher": "二十張出版", "year": "2022", "summary": "美國樂團「日式早餐」主唱回憶與韓國母親的關係：嚴厲又深情的母愛、青春期的衝突，以及母親罹癌後的陪伴。母親過世後，她透過學做韓國料理，重新找回和母親的連結。", "cover": "assets/covers/51207.jpg", "url": "https://ebook.nlpi.edu.tw/book/51207"},
        {"title": "斷念の練習 : 斷念, 不是單純放棄, 而是願你盡力。勉強不來的事學會不在意, 生活才得以繼續積極。", "author": "名取芳彥 著", "curator": "暁誼", "theme": "選書師推薦", "intro": "本書作者被譽為日本最會說故事的和尚，擔任真言宗密藏院住持近40年，他從修讀佛經與聆聽信眾煩惱的過程中體悟了許多生命中的根本道理，運用淺顯易懂的實例解說如何從日常生活中練習斷念，包括冥想與自我覺察等方式。", "publisher": "大是文化", "year": "", "summary": "日本住持名取芳彥以佛法和生活小故事說明：「斷念」不是放棄，而是盡力之後，放下勉強不來的事，透過練習讓心情更自在。", "cover": "assets/covers/51231.jpg", "url": "https://ebook.nlpi.edu.tw/book/51231"},
        {"title": "獵女犯 : 台灣特別志願兵的回憶", "author": "著者：陳千武 ; 桓夫 ; 陳武雄", "curator": "Xylia", "theme": "選書師推薦", "intro": "戰爭後、解嚴後才出生的我，一直覺得自己是個沒有什麼時代感的人，但是看了這本書，好像回到了才幾十年前卻感到相當遙遠、台灣還不是中華民國的年代，感受那時候台灣人「明明是被逼的卻要說是光榮的台灣特別志願兵」、參與太平洋戰爭的迷茫、超然，對身分認同的糾結、對生死的希望與恐懼。", "publisher": "", "year": "", "summary": "詩人陳千武以自身經歷寫成的短篇連作，透過臺灣特別志願兵林逸平的眼睛，描寫太平洋戰爭時臺灣人被派往南洋戰場的迷惘、恐懼與求生。", "cover": "assets/covers/54162.jpg", "url": "https://ebook.nlpi.edu.tw/book/54162"},
        {"title": "到烏龜國去", "author": "劉旭恭", "curator": "小人物", "theme": "親子共讀", "intro": "看書名完全猜不出來這是一個怎麼樣的故事，翻開才知道，是小兔子要去找好朋友烏龜，那到底烏龜國有什麼特別的事情會發生呢?", "publisher": "小魯文化", "year": "2022（二版）", "summary": "動作很快的小兔子到烏龜國旅行，卻發現等火車要一個月、等一碗麵要好幾個小時。在凡事都很慢的國度裡，小兔子學會放慢腳步，看見生活中原本錯過的美好。", "cover": "assets/covers/37306.jpg", "url": "https://ebook.nlpi.edu.tw/book/37306"},
        {"title": "地緣政治學圖解入門：東大教授解析國家生存策略", "author": "山內昌之監修 , 小山鹿梨子漫畫 , 黃郁婷譯", "curator": "H.C.", "theme": "選書師推薦", "intro": "本書跳脫講述地緣政治相關研究書籍及教科書等慣用艱澀難懂的專業術語，以淺顯易懂的文字讓讀者能輕鬆閱讀，除了前述開場以漫畫方式破題外，每個篇章在主文後也以圖文漫畫劇情串連的方式，讓讀者更能理解各篇主題焦點。", "publisher": "遠足文化", "year": "", "summary": "東大名譽教授監修的地緣政治入門書，用圖表和漫畫說明地理條件如何影響國家的戰略選擇，並分析世界各大地區的衝突與局勢。", "cover": "assets/covers/55430.jpg", "url": "https://ebook.nlpi.edu.tw/book/55430"}
      ],
      trial: [
        {"title": "四維街一號", "author": "楊双子", "publisher": "春山出版", "year": "2023", "summary": "臺中一棟昭和時期留下的日式老屋，如今成了女子宿舍，四位個性迥異的研究生和一位神祕的女房東在這裡一起生活。一本百年前的臺灣料理食譜出土後，一道道日治時期的料理牽動她們的心事，也慢慢揭開老屋背後的歷史。", "cover": "", "pages": []},
        {"title": "神明便利商店", "author": "謝東霖", "publisher": "鏡文學", "year": "2022", "summary": "媽祖的弟子神元君為了修行，奉命到人間開一家便利商店，目標是累積十萬名信眾。這間由神明經營的超商笑料不斷，還成了各路神明串門子的地方。一部把民間信仰和日常生活結合在一起的台味漫畫。", "cover": "", "pages": []},
        {"title": "又破又舊的麵包車", "author": "李威使 文、施暖暖 圖", "publisher": "小兵出版社", "year": "2020", "summary": "偏遠的小漁村沒有便利商店，孩子們每週最期待的，就是星期三黃昏開來的麵包車。外表兇、心腸軟的老爹，為什麼總是大老遠開車來賣麵包？一個關於「做好事不需要理由」的溫暖故事，內文附注音。", "cover": "", "pages": []},
        {"title": "玩出科學力：用繪本學STEAM素養", "author": "曾多聞", "publisher": "小天下", "year": "2022", "summary": "旅美親子作家精選九十多本經典繪本，設計出四十四個全家都能一起動手做的實驗遊戲。材料容易取得、步驟清楚，內容涵蓋數學、自然、工程與藝術，從幼兒到國小中年級都適合親子一起讀、一起玩。", "cover": "", "pages": []},
        {"title": "到烏龜國去", "author": "劉旭恭 文．圖", "publisher": "小魯文化", "year": "2022（二版）", "summary": "動作很快的小兔子到烏龜國旅行，卻發現等火車要一個月、等一碗麵要好幾個小時。在凡事都很慢的國度裡，小兔子學會放慢腳步，看見生活中原本錯過的美好。全書以黑、灰、白和淡黃色調繪成。", "cover": "", "pages": []},
        {"title": "花都的締造：巴黎的關鍵世紀", "author": "蔡秉叡", "publisher": "釀出版（秀威資訊）", "year": "2021", "summary": "作者借巴爾札克、雨果、波特萊爾、左拉和印象派畫家的眼光，搭配城市發展的脈絡，帶讀者走進十九世紀的巴黎，看今日巴黎的街道、建築與生活樣貌是怎麼一步步形成的。", "cover": "", "pages": []}
      ],
      info: {
        title: "行動閱讀LOGIN",
        subtitle: "Your Portable Library, Always Connected",
        s1title: "豐富館藏，跨載具閱讀",
        s1text: "本展件呈現國資圖「電子書服務平台」豐富館藏，擁有5萬多種、超過49萬冊電子書。",
        s1foot: "隨身擁有一整個圖書館，電腦、平板、閱讀器、手機跨載具閱讀。",
        s2title: "互動借閱流程",
        steps: ["點選主題方塊，瀏覽相關電子書封面。", "點選封面進入介紹，即時聆聽書摘。", "掃描QR code開啟「iLib Reader APP」，登入國資圖帳號，進行借閱或預約。"],
        s3title: "館員精選試讀",
        s3text: "點選「試讀電子書」按鈕，全文閱讀由館員精選之電子書籍。",
        portal: "https://ers.nlpi.edu.tw/"
      }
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
    description: "閱境策展人邀請不同專業領域的閱讀策展人，從更開闊的視野打開閱讀觀景窗，於電子書服務平台線上展出，並於數位共創境實體同步展示。",
    /* 合作單位：month 月份、org 單位全名、person 策展人與職稱 */
    partners: [
      { month: "5月",  org: "國立公共資訊圖書館",            person: "馬湘萍館長" },
      { month: "6月",  org: "國立臺灣美術館",                person: "陳貺怡館長" },
      { month: "6月",  org: "聯經出版事業股份有限公司",      person: "王聰威副總經理" },
      { month: "7月",  org: "時報文化出版企業股份有限公司",  person: "趙政岷董事長" },
      { month: "7月",  org: "勞動部勞動力發展署中彰投分署",  person: "劉秀貞分署長" },
      { month: "8月",  org: "國立自然科學博物館",            person: "黃文山館長" },
      { month: "8月",  org: "讀書共和國出版集團",            person: "張瑩瑩總經理" },
      { month: "9月",  org: "遠見・天下文化事業群",          person: "李黨總編輯" },
      { month: "9月",  org: "國家電影及視聽文化中心",        person: "杜麗琴執行長" },
      { month: "10月", org: "農業部",                        person: "陳駿季部長" },
      { month: "10月", org: "城邦媒體集團",                  person: "林福益總經理" },
      { month: "11月", org: "大塊文化出版股份有限公司",      person: "郝明義董事長" },
      { month: "12月", org: "交通部觀光署",                  person: "陳玉秀署長" }
    ],
    /* 策展人書展：url 尾數就是書展編號（https://ebook.nlpi.edu.tw/exhibitions/編號） */
    bookFairs: [
      {"title": "用繪本擁抱自己：世界再忙，也要聽心裡的故事", "curator": "馬湘萍", "role": "國立公共資訊圖書館館長", "note": "永遠要開創自己的讀家時光", "poster": "assets/fairs/196.jpg", "url": "https://ebook.nlpi.edu.tw/exhibitions/196"},
      {"title": "登入《藝想世界》：即刻進入你的藝術新宇宙！", "curator": "陳貺怡", "role": "國立臺灣美術館館長", "note": "每本藝術圖書、每位藝術家與作品，都是一個個奇妙的故事線", "poster": "assets/fairs/191.jpg", "url": "https://ebook.nlpi.edu.tw/exhibitions/191"},
      {"title": "抱歉了AI，這是「人類」才寫得出來的書", "curator": "王聰威", "role": "聯經出版公司副總經理", "note": "思考，就是最好的品味", "poster": "assets/fairs/190.jpg", "url": "https://ebook.nlpi.edu.tw/exhibitions/190"},
      {"title": "經典永遠新鮮，越需要不變的底層邏輯", "curator": "趙政岷", "role": "時報文化出版集團董事長", "note": "閱讀經典圖書能得到的知識、智慧與感動，從不消褪", "poster": "assets/fairs/189.jpg", "url": "https://ebook.nlpi.edu.tw/exhibitions/189"},
      {"title": "你的下一份工作，AI 還沒發明", "curator": "劉秀貞", "role": "勞動部勞動力發展署中彰投分署分署長", "note": "在變動的勞動市場中，透過閱讀持續進行與跨域學習", "poster": "assets/fairs/216.jpg", "url": "https://ebook.nlpi.edu.tw/exhibitions/216"},
      {"title": "見證奇幻自然的動物奧運會", "curator": "黃文山", "role": "國立自然科學博物館館長", "note": "將自然奇觀轉譯為科學思維，在書頁間開啟一場無止盡的探索旅程", "poster": "assets/fairs/208.jpg", "url": "https://ebook.nlpi.edu.tw/exhibitions/208"},
      {"title": "破解演算法的自然思維", "curator": "張瑩瑩", "role": "讀書共和國出版集團總經理", "note": "跨越文字與視覺、兼顧理性思考與靈魂安頓的宏觀視野", "poster": "assets/fairs/214.jpg", "url": "https://ebook.nlpi.edu.tw/exhibitions/214"},
      {"title": "用閱讀把真實的世界交到孩子手上", "curator": "李黨", "role": "遠見天下文化出版股份有限公司總編輯", "note": "讓孩子變得更有感受力、判斷力：涵養 AI 時代最核心的能力", "poster": "assets/fairs/188.jpg", "url": "https://ebook.nlpi.edu.tw/exhibitions/188"},
      {"title": "修復時光的影像典藏", "curator": "杜麗琴", "role": "國家電影及視聽文化中心執行長", "note": "從文字中讀出畫外音，從影像中翻閱時代感", "poster": "assets/fairs/230.jpg", "url": "https://ebook.nlpi.edu.tw/exhibitions/230"},
      {"title": "從產地到餐桌的食農風景", "curator": "陳駿季", "role": "農業部部長", "note": "以土地的筆觸，寫下食物的故事", "poster": "assets/fairs/fair-4.jpg", "url": "https://ebook.nlpi.edu.tw/exhibitions/224"},
      {"title": "先書而後AI！我們用書創造AI", "curator": "林福益", "role": "城邦媒體集團、書虫公司總經理", "note": "呈現「AI的強大」與「書本的底蘊」之間的對話", "poster": "assets/fairs/219.jpg", "url": "https://ebook.nlpi.edu.tw/exhibitions/219"},
      {"title": "在變動時代裡 保持內心的恆亮", "curator": "郝明義", "role": "大塊文化出版股份有限公司董事長", "note": "在變動時代裡和讀者一起尋找並保持內心的恆亮", "poster": "assets/fairs/fair-1.jpg", "url": "https://ebook.nlpi.edu.tw/exhibitions/220"},
      {"title": "書寫旅圖的台灣觀光100亮點", "curator": "陳玉秀", "role": "交通部觀光署署長", "note": "以數位閱讀為引，走入地方體驗真實風景", "poster": "assets/fairs/225.jpg", "url": "https://ebook.nlpi.edu.tw/exhibitions/225"}
    ],
    /* 現場照片：照 { src: "assets/檔名.jpg", caption: "說明" } 格式往下加 */
    photos: [
      { src: "assets/curator-site-3.jpg", caption: "張瑩瑩總經理策展：破解演算法的自然思維" },
      { src: "assets/curator-site-4.jpg", caption: "黃文山館長策展：見證奇幻自然的動物奧運會" },
      { src: "assets/curator-site-5.jpg", caption: "郝明義董事長策展：在變動時代裡 保持內心的恆亮" },
      { src: "assets/curator-site-6.jpg", caption: "陳玉秀署長策展：台灣觀光100亮點" },
      { src: "assets/curator-site-7.jpg", caption: "主題式展件：大塊文化郝明義董事長精選好書" },
      { src: "assets/curator-site-1.jpg", caption: "用觸控螢幕瀏覽觀光署陳玉秀署長精選好書", credit: "照片由交通部觀光署提供" },
      { src: "assets/curator-site-2.jpg", caption: "在靈感窗用電子書閱讀器試讀策展書單", credit: "照片由交通部觀光署提供" }
    ],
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
        intro: "聖誕節前夕，於PLUS Space推出閱讀聖誕樹活動，線上線下同步推書佈聖誕樹！",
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
          { src: "assets/xmas/site-4.jpg", caption: "靈感窗裡的閱讀聖誕樹" },
          { src: "assets/xmas/site-5.jpg", caption: "小朋友在閱讀聖誕樹前拆開書禮物" },
          { src: "assets/xmas/site-6.jpg", caption: "小朋友欣賞寄往未來的聖誕魔法"  }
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
