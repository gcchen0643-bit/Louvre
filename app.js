const routeStops = [
  {
    id: "entrance",
    time: "09:00-09:20",
    title: "金字塔入口，直奔 Denon",
    confirmQuestion: "你完成這段入館移動了嗎？",
    location: "入口 / Level -2 到 Denon 1樓",
    image: "assets/artworks/pyramid.jpg",
    source: "圖片：Wikimedia Commons；地圖：Musée du Louvre 官方館內地圖 PDF。",
    crowd: "高風險起跑",
    area: "金字塔",
    floor: "-2 到 1",
    room: "主入口",
    duration: "20 分",
    directions: "安檢後不要先逛商店或拍照，直接跟著 Denon / Mona Lisa 指標走。出閘後穿越 Hall Napoléon 玻璃天井正下方，前方可見 Denon 拱廊磚紅色入口門洞，進去即沿主走廊直行。目標是在第一波人潮還沒完全堆起來前抵達 Room 711。",
    intro: "這一站不是展品，而是整條路線成敗的關鍵。羅浮宮開門後多數人會往蒙娜麗莎移動；你要做的是把入口到 Denon 的移動壓到最短。",
    look: ["確認已通過驗票口", "看到 Denon 或 Mona Lisa 指標", "不要停在勝利女神樓梯拍照"],
    story: "羅浮宮三翼互通，但一開始如果先走 Sully 或 Richelieu，稍後回到 Denon 時蒙娜麗莎人潮通常已經更重。",
    tip: "把手機亮度調高，先開好本 app 地圖頁；移動時只看下一個大方向，不要在交叉口研究太久。",
    map: { x: 51, y: 91 },
    fallback: {
      title: "如果入口排隊太久",
      reason: "超過 09:20 才進館時，仍然先去蒙娜麗莎，但把 Room 700 的停留壓短 5 分鐘，保留後段《奴隸》和古文明線。",
      image: "assets/artworks/mona-lisa.jpg",
      directions: "進館後不改順序，直接 Denon 1樓 Room 711；不要臨時改去較近展廳，否則熱門點只會更塞。"
    }
  },
  {
    id: "mona",
    time: "09:20-09:45",
    title: "蒙娜麗莎 + 迦納的婚禮",
    location: "Denon 1樓 Room 711",
    image: "assets/artworks/mona-lisa.jpg",
    source: "圖片：Wikimedia Commons，Leonardo da Vinci《Mona Lisa》與 Veronese《Wedding Feast at Cana》。",
    crowd: "全館最擁擠",
    area: "Denon",
    floor: "Level 1",
    room: "711",
    duration: "25 分",
    directions: "進入 Denon 1 樓大走廊後直走，走廊盡頭保全人員密集、人群聚攏的展廳即 Room 711，入口兩側各有一幅大型紅色天鵝絨簾幕。進廳後先排蒙娜麗莎，等待時轉身看對面的《迦納的婚禮》，不要等看完蒙娜麗莎才開始找它。",
    intro: "這是全路線最大瓶頸。蒙娜麗莎的尺寸不大，現場看的重點不是只拍照，而是觀察她的臉部、手勢與背景如何讓視線停住。",
    look: ["蒙娜麗莎的微笑與視線", "雙手交疊造成的安定感", "對面《迦納的婚禮》的巨大舞台感"],
    story: "達文西把人物放在近距離半身像中，背景卻像遙遠世界。Room 711 同時放著 Veronese 的巨幅宴會畫，形成小而神秘與大而華麗的強烈對比。",
    tip: "如果正面排隊很慢，先站側邊看 30 秒，再決定是否繼續等正面位置；不要在這一站耗超過 25 分鐘。",
    map: { x: 55, y: 32 },
    fallback: {
      title: "替代看法：先完整看《迦納的婚禮》",
      reason: "如果蒙娜麗莎正面排隊過長，不硬等。先把 Room 711 的《迦納的婚禮》完整看完，保留時間給後面一定要看的願望清單。",
      image: "assets/artworks/wedding-cana.jpg",
      directions: "在 Room 711 內轉身看整面牆的大畫，找出宴會中央的耶穌、樂師與華麗建築，3-5 分鐘後離開前往 Room 700。"
    }
  },
  {
    id: "large-paintings",
    time: "09:45-10:05",
    title: "拿破崙加冕 + 自由引導人民",
    location: "Denon 1樓 Room 700",
    image: "assets/artworks/coronation.jpg",
    source: "圖片：Wikimedia Commons，Jacques-Louis David《The Coronation of Napoleon》與 Delacroix《Liberty Leading the People》。",
    crowd: "熱門但空間較大",
    area: "Denon",
    floor: "Level 1",
    room: "700",
    duration: "20 分",
    directions: "從 Room 711 出口原路返回，經過 Salle des Sept Cheminées（七座古典壁爐大廳，壁爐台上有金色裝飾鐘）後即進入 Room 700。先看《拿破崙一世的加冕大典》，再看《自由引導人民》，兩件都用遠看構圖、近看人物的節奏。",
    intro: "Room 700 是大尺幅歷史畫的主場，畫不是只為美感服務，而是在塑造政治記憶、群眾情緒與國家神話。",
    look: ["《加冕大典》中拿破崙自己戴冠的權力姿態", "皇后約瑟芬跪下的舞台中心", "《自由引導人民》中三色旗與前進的人群"],
    story: "David 的《加冕大典》把真實儀式重新編排成帝國宣傳。Delacroix 則把 1830 年七月革命化為寓言：自由女神不是遠方神話，而是踩在街壘上的當代形象。",
    tip: "這區作品很大，站太近反而看不懂。先退到房間中央，再靠近看人物細節。",
    map: { x: 47, y: 32 },
    fallback: {
      title: "如果 Room 700 人太多：只抓兩個視覺錨點",
      reason: "大畫區通常不會完全看不到，但可能被導覽團擋住。改成快速遠看，避免拖累《奴隸》和古文明線。",
      image: "assets/artworks/liberty.jpg",
      directions: "《加冕》只看中央戴冠動作；《自由》只看三色旗與前進斜線。5-8 分鐘後離開去勝利女神。"
    }
  },
  {
    id: "victory",
    time: "10:05-10:20",
    title: "薩莫色雷斯勝利女神",
    location: "Denon 1樓 Room 703 / Daru 樓梯",
    image: "assets/artworks/winged-victory.jpg",
    source: "圖片：Wikimedia Commons，《Winged Victory of Samothrace》。",
    crowd: "拍照熱點",
    area: "Denon",
    floor: "Level 1",
    room: "703",
    duration: "15 分",
    directions: "從 Room 700 原路往 Denon 主走廊方向退，白色大理石勝利女神在走廊遠端樓梯頂部即可望見。走到 Daru 樓梯底部，先站在正下方仰望整體，再往上移動看衣褶和船首基座。不要卡在正中央拍照太久。",
    intro: "勝利女神原本立在船首形基座上，像海風迎面吹來。羅浮宮把她放在樓梯盡頭，讓參觀者自然以仰望角度接近。",
    look: ["身體向前、翅膀向後的張力", "濕衣貼身的雕刻效果", "船首基座讓她像剛降落在甲板上"],
    story: "這件希臘化時期雕塑來自薩莫色雷斯，失去頭與手臂後，反而讓身體動勢更突出，成為羅浮宮最有戲劇性的空間作品之一。",
    tip: "先拍一張全景就收手機，接著從側邊看衣褶；側邊通常比正面更容易停留。",
    map: { x: 62, y: 32 },
    fallback: {
      title: "如果樓梯被人潮塞住：側邊觀看",
      reason: "勝利女神不一定要正面看。側邊能看出風、翅膀與衣褶，反而更適合快速理解作品。",
      image: "assets/artworks/winged-victory.jpg",
      directions: "避開中央樓梯底部，從左或右側欄杆看 2 分鐘，拍一張側面後直接往阿波羅藝廊或 Hall Napoléon。"
    }
  },
  {
    id: "apollo",
    time: "10:20-10:30",
    title: "阿波羅藝廊",
    location: "Denon 1樓 Room 705",
    image: "assets/artworks/apollo-gallery.jpg",
    source: "圖片：Musée du Louvre 官方網站，Galerie d'Apollon 頁面素材。",
    crowd: "條件式願望點",
    area: "Denon",
    floor: "Level 1",
    room: "705",
    duration: "10 分",
    directions: "從勝利女神往右側走廊前進，可看到鍍金大門廊與金色浮雕邊框；Galerie d'Apollon 入口就在門廊右側，入口上方已可見天頂壁畫金色邊緣。若入口標示關閉，立刻執行替代方案，不在附近找第二入口。",
    intro: "阿波羅藝廊是羅浮宮宮殿華麗性的代表，天頂、鍍金裝飾和長廊透視都很適合短時間感受法國王權空間。",
    look: ["天頂繪畫與鍍金裝飾", "長廊透視線", "珠寶與王室收藏氛圍"],
    story: "這裡曾是法國宮廷藝術與王權象徵的重要場域，也影響了凡爾賽鏡廳的想像。它不是單件作品，而是一整個空間作品。",
    tip: "官方目前顯示 Galerie d'Apollon 關閉。app 把它保留為願望點，但現場若關閉就立即跳過。",
    map: { x: 70, y: 32 },
    fallback: {
      title: "替代：直接前往 Hall Napoléon 看《奴隸》",
      reason: "阿波羅藝廊若關閉，不值得在 Denon 1樓來回找入口。把時間留給《奴隸》和漢摩拉比。",
      image: "assets/artworks/slaves.jpg",
      directions: "從 Denon 1樓回到金字塔下方 / Hall Napoléon 展覽區，確認 Michelangelo Rodin 特展入口。"
    }
  },
  {
    id: "slaves",
    time: "10:30-10:55",
    title: "米開朗基羅《奴隸》",
    location: "Hall Napoléon 特展",
    image: "assets/artworks/slaves.jpg",
    source: "圖片：Wikimedia Commons，Michelangelo《Dying and Rebellious Slaves》；特展資訊依 Musée du Louvre 官方頁。",
    crowd: "需確認票券",
    area: "Hall Napoléon",
    floor: "Exhibition",
    room: "Michelangelo Rodin",
    duration: "25 分",
    directions: "從 Denon 大走廊往入口方向退出，下樓至 Level 0，穿越金字塔正下方八角形大廳（頭頂可見玻璃金字塔鋼骨結構）。Michelangelo Rodin 特展旗幟或標示牌在 Hall Napoléon 南側展廳入口。先確認特展入口與時段；如果能進，直接找《垂死的奴隸》和《反抗的奴隸》。",
    intro: "《垂死的奴隸》和《反抗的奴隸》原為教皇朱利奧二世陵墓計畫的一部分。兩尊人物像被困在石材與身體之間，正好呼應「從大理石中釋放生命」的米開朗基羅神話。",
    look: ["《垂死的奴隸》向後仰的柔軟身體", "《反抗的奴隸》扭轉、掙扎的姿態", "未完成痕跡與光滑肌肉的對比"],
    story: "這兩件作品常被解讀為靈魂與肉身、自由與束縛的象徵。2026 年官方資訊顯示它們在 Hall Napoléon 的 Michelangelo Rodin 展覽中，而非原 Denon 0樓常設位置。",
    tip: "若特展入口需要排隊超過 15 分鐘，請立刻啟動替代方案，不要犧牲後面的古文明線。",
    map: { x: 70, y: 88 },
    fallback: {
      title: "替代：米洛的維納斯",
      reason: "如果特展無票、排隊過長或入口未開，改看 Sully 0樓 Room 346 的米洛的維納斯。它是同樣重要的雕塑重點，且接近後段 Sully 動線。",
      image: "assets/artworks/venus.jpg",
      directions: "從 Hall Napoléon 回主動線，前往 Sully 0樓 Room 346；看完後接漢摩拉比或直接進入 Sully 埃及線。"
    }
  },
  {
    id: "hammurabi",
    time: "10:55-11:15",
    title: "漢摩拉比法典",
    location: "Richelieu 0樓 Room 227",
    image: "assets/artworks/hammurabi.jpg",
    source: "圖片：Wikimedia Commons，《Code of Hammurabi, SB 8》。",
    crowd: "相對穩定",
    area: "Richelieu",
    floor: "Level 0",
    room: "227",
    duration: "20 分",
    directions: "從 Hall Napoléon 往 Richelieu 翼方向移動，進入近東館通道後兩側會出現大型人面有翼亞述守護獸（拉瑪蘇，高約 4 公尺），看到守護獸代表已進入 Near Eastern Antiquities 區域，Room 227 在深處左側。先看石碑頂端浮雕，再看密集楔形文字。",
    intro: "這座黑色玄武岩石碑高約 2.25 公尺，刻有漢摩拉比王時代的判例彙編，是理解古代近東法律與王權的重要作品。",
    look: ["上方漢摩拉比面對太陽神沙瑪什", "石碑下方密集楔形文字", "法律、王權與神意被放在同一件物體上"],
    story: "法典約刻於西元前 1750 年，1902 年在蘇薩被發現。它不是現代意義的完整法典，而是一組判例與懲罰原則，顯示王如何宣稱自己維持秩序。",
    tip: "不要只拍全身。靠近看文字密度，再回到 2-3 公尺外看頂端浮雕，會更懂它為何有權威感。",
    map: { x: 42, y: 51 },
    fallback: {
      title: "替代：Khorsabad 亞述宮殿浮雕區",
      reason: "如果 Room 227 臨時關閉，Room 229 附近的亞述宮殿與人面有翼守護獸同屬近東重點，且距離很近。",
      image: "assets/artworks/hammurabi.jpg",
      directions: "不要跨翼重找，直接往 Richelieu 0樓 Room 229，看大型亞述王宮浮雕與守護獸，再接 Sully 埃及線。"
    }
  },
  {
    id: "sphinx",
    time: "11:15-11:30",
    title: "塔尼斯大獅身人面像",
    location: "Sully -1樓 Room 338",
    image: "assets/artworks/sphinx-tanis.jpg",
    source: "圖片：Wikimedia Commons，《Great Sphinx of Tanis》。",
    crowd: "中等",
    area: "Sully",
    floor: "Level -1",
    room: "338",
    duration: "15 分",
    directions: "從 Richelieu/Sully 連通道轉入埃及區，尋找 Sphinx / Egyptian Antiquities 指標。走廊兩側開始出現大型黑色玄武岩石棺與立姿神像，代表已進入埃及館；大獅身人面像在前方主展廳中央，進廳後即可看到其橫向低伏的龐大輪廓。",
    intro: "大獅身人面像結合獅身與王者頭像，象徵法老與神力的連結，也具有守護聖域入口的功能。",
    look: ["獅身伏臥的保護姿態", "頭巾、眼神與王者形象", "身體尺度如何製造入口儀式感"],
    story: "它來自塔尼斯，身上有多位法老的銘文痕跡。這種重刻與再使用，讓一件雕像同時承載好幾段埃及政治記憶。",
    tip: "先從正面看臉，再繞側面看獅身比例；如果埃及區入口人多，停留 8 分鐘即可。",
    map: { x: 80, y: 54 },
    fallback: {
      title: "替代：直接上樓看書吏坐像",
      reason: "如果 Sphinx 區域封閉或入口擁擠，書吏坐像是埃及線的另一個核心作品，且已在下一站。",
      image: "assets/artworks/seated-scribe.jpg",
      directions: "沿 Sully 的 Egyptian Antiquities 指標上到 Level 1 Room 635，保留埃及主題但減少找路。"
    }
  },
  {
    id: "scribe",
    time: "11:30-11:45",
    title: "書吏坐像",
    location: "Sully 1樓 Room 635",
    image: "assets/artworks/seated-scribe.jpg",
    source: "圖片：Musée du Louvre 官方網站，Le Scribe accroupi 素材。",
    crowd: "小件作品易錯過",
    area: "Sully",
    floor: "Level 1",
    room: "635",
    duration: "15 分",
    directions: "從 Sphinx 展廳往 Sully 主樓梯上至 Level 1，進入書寫文書區後可見整排低矮玻璃展櫃（與埃及區大型石雕截然不同的展示方式）。Room 635 入口兩側展櫃密集排列，書吏坐像在其中一組展櫃的中央位置，不要只找大型雕像。",
    intro: "書吏坐像以石灰岩、岩晶與銅等材料製成，最迷人的地方是眼睛：它讓一位古埃及文書工作者看起來像正在回看你。",
    look: ["岩晶眼睛的光", "盤腿坐姿與手中書寫姿態", "腹部與胸口自然、非理想化的身體"],
    story: "在古埃及，書寫能力意味著行政、記錄與權力。這件作品不像法老雕像那樣神聖疏離，反而讓一個職業身分變得非常鮮活。",
    tip: "站在展櫃前稍微左右移動，觀察眼睛是否像跟著你轉。這一站不用久，但值得安靜看。",
    map: { x: 86, y: 31 },
    fallback: {
      title: "替代：Sekhmet 女神像群",
      reason: "如果 Room 635 臨時不開，Sully 0樓 Room 324 的 Sekhmet 像群能保留埃及宗教與雕塑主題。",
      image: "assets/artworks/sphinx-tanis.jpg",
      directions: "改往 Sully 0樓 Room 324，看獅首女神 Sekhmet 的重複排列，再前往四隻人柱。"
    }
  },
  {
    id: "caryatides",
    time: "11:45-12:00",
    title: "四隻人柱 / Salle des Caryatides",
    location: "Sully 0樓 Room 348",
    image: "assets/artworks/caryatides.jpg",
    source: "圖片：Wikimedia Commons，Salle des Caryatides 空間照片。",
    crowd: "收尾穩定",
    area: "Sully",
    floor: "Level 0",
    room: "348",
    duration: "15 分",
    directions: "從 Sully 1 樓原路往下至 Level 0，路過米洛的維納斯所在的 Room 346（入口外可見人群聚集）後左轉，Room 348 緊接在側，入口有文藝復興風格圓柱拱廊可辨識。進廳後先站在入口回望整個空間，看女像柱與長廳比例，再看宮殿記憶收尾。",
    intro: "Salle des Caryatides 是羅浮宮文藝復興宮殿空間的重要遺跡，女像柱支撐音樂家樓廊，也把建築與雕塑融合在一起。",
    look: ["四尊女像柱如何支撐樓廊", "拱頂與長廳比例", "古典雕塑收藏與宮殿空間的混合"],
    story: "這裡曾是王宮中帶有儀式感的大廳。從蒙娜麗莎一路走到這裡，路線最後回到羅浮宮本身：它不只是放作品的容器，也是一件歷史作品。",
    tip: "如果時間只剩 5 分鐘，站在入口回頭看整個空間；比逐件看雕塑更有效。",
    map: { x: 82, y: 52 },
    fallback: {
      title: "替代：米洛的維納斯",
      reason: "若 Room 348 關閉，Room 346 的米洛的維納斯非常接近，且是羅浮宮最重要雕塑之一。",
      image: "assets/artworks/venus.jpg",
      directions: "從 Room 348 附近轉往 Sully 0樓 Room 346，看完後即可結束 3 小時路線。"
    }
  }
];

const detailAddendum = {
  entrance: "實際走法上，進入金字塔後先確認你在地下接待層，接著找 Denon wing 或 Mona Lisa 的標示。現場很容易被商店、置物、廁所和勝利女神方向吸走，但這些都會讓第一站排隊成本變高。這段路線的判斷標準很簡單：只要還沒有抵達 Room 711，就先不做任何停留。",
  mona: "《蒙娜麗莎》的現場觀看重點不是距離最近，而是用短時間建立完整觀察：先看人物與你視線的關係，再看手部如何讓身體穩定，最後看背景左右兩側地平線並不完全一致，這會製造微妙的不安感。《迦納的婚禮》則剛好相反，它用巨大尺度、建築舞台和大量人物讓你感覺自己站在宴會前方。兩件作品放在同一室，能快速理解文藝復興繪畫如何在私密肖像與公共場面之間切換。",
  "large-paintings": "《拿破崙一世的加冕大典》不是單純紀錄，而是精密安排過的政治劇場：拿破崙把權力來源從教皇轉到自己手中，畫面卻仍保留宗教儀式的莊嚴。《自由引導人民》則把革命變成一個可被記住的形象：自由女神、工人、學生與屍體共同構成前進的斜線。看這兩件作品時，請把它們當成十九世紀的視覺媒體，而不只是漂亮的大畫。",
  victory: "勝利女神最精彩的是作品與空間共同作用。你從樓梯下方往上看時，雕像看起來像剛降落在船首；走到側邊時，衣褶又像被海風吹得貼住身體。頭與手臂的缺失並沒有削弱作品，反而讓力量集中到胸口、翅膀、步伐和衣料上。這也是為什麼它適合短停留：只要換兩個角度，就能讀到作品核心。",
  apollo: "阿波羅藝廊要看的不是單件作品，而是王權空間如何讓人感到富麗、秩序與威嚴。長廊的透視會把視線往前拉，天頂與鍍金裝飾則把注意力往上帶。若當日關閉，不要把它當成失敗；因為這一站在本路線中是願望點而非核心瓶頸，保留時間給《奴隸》更重要。",
  slaves: "《垂死的奴隸》與《反抗的奴隸》可以一起看：前者身體柔軟、像在放棄或沉入睡眠；後者肌肉扭轉、像仍在抵抗束縛。米開朗基羅的雕塑常讓人感到人物不是被雕出來，而是從石頭中掙脫出來。請特別看未完成表面和光滑肌肉的差異，這能幫你理解『被困在大理石裡的身體』這個感覺。",
  hammurabi: "漢摩拉比法典的觀看順序應該由上到下。上方浮雕讓你看到王從神那裡接受權威，下方文字則把權威變成具體規則。它的重要性不只是『很早的法律』，而是把統治者、神意、懲罰與社會秩序刻在同一塊可公開展示的石碑上。現場請先遠看整體高度，再靠近看文字密度，最後回到頂部浮雕。",
  sphinx: "塔尼斯大獅身人面像把動物力量和王者頭像合在一起，因此不是單純怪獸，而是守護與統治的形象。它的身體低伏、穩定、橫向延展，和人像頭部形成奇妙對比。身上的銘文讓它像一件被多個時代重新認領的政治物件：不同法老把自己的名字放上去，讓古老雕像繼續服務新的權力。",
  scribe: "書吏坐像之所以迷人，是因為它不像法老雕像那樣追求神聖距離，而像一個真正在工作的人。眼睛使用岩晶與其他材料製作，會反射展櫃光線，因此看起來很有生命。身體也不是理想化肌肉，而是有自然腹部和安定坐姿。這件作品把『會書寫的人』呈現為古埃及行政系統中的關鍵角色。",
  caryatides: "Salle des Caryatides 的重點是把羅浮宮當成宮殿來看。四尊女像柱不是獨立雕像，而是建築的一部分，支撐著上方樓廊，讓人體和建築功能合在一起。這裡作為收尾很好，因為前三小時你看了繪畫、雕塑、古文明與特展，最後回到羅浮宮本身：它既是博物館，也是歷史建築。"
};

routeStops.forEach((stop) => {
  stop.story = `${stop.story} ${detailAddendum[stop.id] || ""}`;
});

const memoryStore = {};

function readStoredJson(key, fallback) {
  try {
    const raw = window.localStorage ? window.localStorage.getItem(key) : memoryStore[key];
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStoredJson(key, value) {
  const raw = JSON.stringify(value);
  memoryStore[key] = raw;
  try {
    if (window.localStorage) {
      window.localStorage.setItem(key, raw);
    }
  } catch {
    memoryStore[key] = raw;
  }
}

const state = {
  index: 0,
  tab: "route",
  statuses: readStoredJson("louvreGuideStatuses", {}),
  history: readStoredJson("louvreGuideHistory", []),
  started: readStoredJson("louvreGuideStarted", false),
  alternative: null,
  pendingAction: null,
  map: { scale: 1, x: 0, y: 0, dragging: false, startX: 0, startY: 0 }
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function currentStop() {
  const stop = routeStops[state.index];
  if (state.alternative === stop.id) {
    return {
      ...stop,
      title: stop.fallback.title,
      image: stop.fallback.image,
      directions: stop.fallback.directions,
      intro: stop.fallback.reason,
      crowd: "替代方案",
      room: "替代點",
      duration: "彈性",
      look: ["先完成替代點", "不要回頭補原站", "看完後接回下一站"],
      story: stop.fallback.reason,
      tip: stop.fallback.directions,
      source: imageSourceFor(stop.fallback.image)
    };
  }
  return stop;
}

function imageSourceFor(path) {
  if (path.includes("apollo-gallery") || path.includes("seated-scribe")) {
    return "圖片：Musée du Louvre 官方網站素材；地圖：Musée du Louvre 官方館內地圖。";
  }
  return "圖片：Wikimedia Commons / 公共領域或相容授權；地圖：Musée du Louvre 官方館內地圖。";
}

function saveStatuses() {
  writeStoredJson("louvreGuideStatuses", state.statuses);
}

function saveHistory() {
  writeStoredJson("louvreGuideHistory", state.history);
}

function saveStarted() {
  writeStoredJson("louvreGuideStarted", state.started);
}

function appendHistory(stopId, reason = "瀏覽過") {
  const stop = routeStops.find((item) => item.id === stopId);
  if (!stop) return;
  state.history = state.history.filter((item) => item.id !== stopId);
  state.history.unshift({
    id: stopId,
    reason,
    title: stop.title,
    time: stop.time,
    recordedAt: new Date().toISOString()
  });
  state.history = state.history.slice(0, 8);
  saveHistory();
}

function render() {
  const stop = currentStop();
  const baseStop = routeStops[state.index];
  $("#crowdBadge").textContent = stop.crowd;
  $("#currentDirections").textContent = stop.directions;
  $("#startNextTitle").textContent = stop.title;
  $("#startNextMeta").textContent = `${stop.time} · ${stop.location}`;
  $("#startHome").classList.toggle("hidden", state.started);
  $("#guideFlow").classList.toggle("hidden", !state.started);

  const doneCount = routeStops.filter((item) => state.statuses[item.id] === "seen").length;
  $("#progressBar").style.width = `${Math.round((doneCount / routeStops.length) * 100)}%`;
  $("#progressText").textContent = `${doneCount}/${routeStops.length} 已看到`;

  const status = state.statuses[baseStop.id];
  $("#statusNote").textContent = status === "seen"
    ? "已記錄：你看到了這一站。"
    : status === "missed"
      ? "已記錄：沒看到，已提供替代方案。"
      : "尚未確認。";

  $("#confirmQuestion").textContent = stop.confirmQuestion || "你有看到這個展覽品嗎？";
  renderArtDetail("", stop, true);
  renderArtDetail("route", stop, false);

  renderTimeline();
  renderSchedule();
  renderHistory();
  renderMap();
  updateTabs();
}

function renderArtDetail(prefix, stop, includeSource) {
  const id = (name) => prefix
    ? `#${prefix}${name}`
    : `#${name.charAt(0).toLowerCase()}${name.slice(1)}`;
  $(id("ArtTitle")).textContent = stop.title;
  $(id("ArtIntro")).textContent = stop.intro;
  $(id("StoryText")).textContent = stop.story;
  $(id("TipText")).textContent = stop.tip;
  $(id("LookList")).innerHTML = stop.look.map((item) => `<li>${item}</li>`).join("");
  $(id("InfoGrid")).innerHTML = [
    ["館翼", stop.area],
    ["樓層", stop.floor],
    ["展廳", stop.room],
    ["停留", stop.duration]
  ].map(([label, value]) => `<div><span>${label}</span><strong>${value}</strong></div>`).join("");
  if (includeSource) {
    $("#sourceText").textContent = stop.source || "圖片：Wikimedia Commons 或 Musée du Louvre 官方素材；地圖：Musée du Louvre 官方館內地圖。";
  }
}

function renderTimeline() {
  $("#timeline").innerHTML = routeStops.map((stop, index) => {
    const status = state.statuses[stop.id];
    const statusText = status === "seen" ? "已看到" : status === "missed" ? "未看到" : "待確認";
    return `<button type="button" class="${index === state.index ? "active" : ""}" data-index="${index}">
      <time>${stop.time}</time>
      <span>${index + 1}. ${stop.title}</span>
      <small>${statusText}</small>
    </button>`;
  }).join("");
}

function renderSchedule() {
  $("#scheduleList").innerHTML = routeStops.map((stop, index) => {
    const status = state.statuses[stop.id];
    const statusText = status === "seen" ? "已看到" : status === "missed" ? "沒看到，走替代" : "待確認";
    return `<button class="schedule-item" type="button" data-index="${index}">
      <time>${stop.time}</time>
      <span><strong>${stop.title}</strong><p>${stop.location}</p><small>${statusText}</small></span>
    </button>`;
  }).join("");
}

function renderHistory() {
  const previousItems = state.history.filter((item) => item.id !== routeStops[state.index].id);
  if (!previousItems.length) {
    $("#historyList").innerHTML = `<p class="empty-history">還沒有先前階段。當你切換站點或完成確認後，這裡會保留可跳回的紀錄。</p>`;
    return;
  }
  $("#historyList").innerHTML = previousItems.map((item) => {
    const index = routeStops.findIndex((stop) => stop.id === item.id);
    const status = state.statuses[item.id];
    const statusText = status === "seen" ? "已看到" : status === "missed" ? "未看到" : item.reason;
    return `<button type="button" data-history-index="${index}">
      <span>${item.time}</span>
      <strong>${item.title}</strong>
      <small>${statusText}</small>
    </button>`;
  }).join("");
}

function renderMap() {
  const points = routeStops.map((stop) => stop.map);
  const path = points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");
  $("#routeSvg").innerHTML = `
    <path d="${path}" fill="none" stroke="rgba(166, 50, 58, .24)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"></path>
    <path d="${pathForCurrentSegment()}" fill="none" stroke="#176b6b" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"></path>
  `;
  $("#mapPins").innerHTML = routeStops.map((stop, index) => `
    <span class="map-pin ${index === state.index ? "active" : ""}" style="left:${stop.map.x}%;top:${stop.map.y}%">${index + 1}</span>
  `).join("");
  applyMapTransform();
}

function pathForCurrentSegment() {
  const current = routeStops[state.index].map;
  const next = routeStops[Math.min(state.index + 1, routeStops.length - 1)].map;
  return `M ${current.x} ${current.y} L ${next.x} ${next.y}`;
}

function updateTabs() {
  $$(".tab-panel").forEach((panel) => panel.classList.toggle("active", panel.dataset.panel === state.tab));
  $$(".bottom-nav button").forEach((button) => button.classList.toggle("active", button.dataset.tab === state.tab));
}

function goTo(index, options = {}) {
  const nextIndex = Math.max(0, Math.min(routeStops.length - 1, index));
  if (nextIndex !== state.index && options.record !== false) {
    appendHistory(routeStops[state.index].id, "先前階段");
  }
  state.index = nextIndex;
  state.alternative = null;
  render();
  if (options.scrollTop) {
    window.scrollTo({ top: 0, behavior: options.smooth === false ? "auto" : "smooth" });
  }
}

function applyMapTransform() {
  $("#mapContent").style.transform = `translate(${state.map.x}px, ${state.map.y}px) scale(${state.map.scale})`;
}

function focusMap(mode) {
  const stage = $("#mapStage").getBoundingClientRect();
  const presets = {
    all: { scale: 1, x: 0, y: 0 },
    level1: { scale: 1.9, x: -stage.width * 0.46, y: -stage.height * 0.34 },
    level0: { scale: 1.95, x: -stage.width * 0.42, y: -stage.height * 0.88 },
    lower: { scale: 1.65, x: -stage.width * 0.36, y: -stage.height * 1.28 }
  };
  state.map = { ...state.map, ...presets[mode] };
  applyMapTransform();
}

function focusCurrentOnMap() {
  const stage = $("#mapStage").getBoundingClientRect();
  if (!stage.width || !stage.height) return;
  const point = routeStops[state.index].map;
  const mapRatio = 4252 / 1730;
  const mapHeight = stage.width * mapRatio;
  const scale = point.y > 70 ? 1.55 : 1.85;
  state.map.scale = scale;
  state.map.x = stage.width / 2 - (stage.width * point.x / 100) * scale;
  state.map.y = stage.height * 0.42 - (mapHeight * point.y / 100) * scale;
  applyMapTransform();
}

document.addEventListener("click", (event) => {
  const timelineButton = event.target.closest(".timeline button, .schedule-item");
  if (timelineButton) {
    goTo(Number(timelineButton.dataset.index));
    state.tab = timelineButton.classList.contains("schedule-item") ? "route" : state.tab;
    render();
    return;
  }

  const historyButton = event.target.closest(".history-list button");
  if (historyButton) {
    goTo(Number(historyButton.dataset.historyIndex), { record: false });
    showToast("已跳回歷史階段。");
    return;
  }

  const tabButton = event.target.closest(".bottom-nav button");
  if (tabButton) {
    state.tab = tabButton.dataset.tab;
    render();
    if (state.tab === "map") {
      focusCurrentOnMap();
    }
    return;
  }

  const focusButton = event.target.closest("[data-focus]");
  if (focusButton) {
    focusMap(focusButton.dataset.focus);
  }
});

$("#prevStop").addEventListener("click", () => goTo(state.index - 1));

$("#startGuideBtn").addEventListener("click", () => {
  state.started = true;
  saveStarted();
  render();
  $("#guideFlow").scrollIntoView({ behavior: "smooth", block: "start" });
});

$("#startScheduleBtn").addEventListener("click", () => {
  state.tab = "schedule";
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

$("#markSeen").addEventListener("click", () => {
  completeAndAdvance();
});

$("#markMissed").addEventListener("click", () => {
  openActionDialog("missed");
});


$("#resetStatus").addEventListener("click", () => {
  openActionDialog("reset");
});

$("#cancelDialog").addEventListener("click", () => closeActionDialog());
$("#secondaryDialog").addEventListener("click", () => commitSecondaryAction());
$("#actionDialog").addEventListener("click", (event) => {
  if (event.target.id === "actionDialog") closeActionDialog();
});
$("#confirmDialog").addEventListener("click", () => commitPendingAction());

$("#zoomIn").addEventListener("click", () => {
  state.map.scale = Math.min(3.2, state.map.scale + 0.25);
  applyMapTransform();
});

$("#zoomOut").addEventListener("click", () => {
  state.map.scale = Math.max(0.8, state.map.scale - 0.25);
  applyMapTransform();
});

const mapStage = $("#mapStage");
mapStage.addEventListener("pointerdown", (event) => {
  state.map.dragging = true;
  state.map.startX = event.clientX - state.map.x;
  state.map.startY = event.clientY - state.map.y;
  mapStage.setPointerCapture(event.pointerId);
});

mapStage.addEventListener("pointermove", (event) => {
  if (!state.map.dragging) return;
  state.map.x = event.clientX - state.map.startX;
  state.map.y = event.clientY - state.map.startY;
  applyMapTransform();
});

mapStage.addEventListener("pointerup", () => {
  state.map.dragging = false;
});

mapStage.addEventListener("pointercancel", () => {
  state.map.dragging = false;
});

render();

function openActionDialog(action) {
  const stop = routeStops[state.index];
  const copy = {
    seen: {
      eyebrow: "確認看到",
      title: `看到了「${stop.title}」並前往下一站？`,
      text: "確認後會記錄這一站已完成，並自動切到下一個參觀階段。"
    },
    missed: {
      eyebrow: "替代方案",
      title: stop.fallback.title,
      text: stop.fallback.reason
    },
    skip: {
      eyebrow: "跳過",
      title: "跳過替代方案，前往下一站？",
      text: "這會保留目前站點為未看到，並直接切到下一個路線點。"
    },
    reset: {
      eyebrow: "重置進度",
      title: "清除所有看到 / 未看到紀錄？",
      text: "這只會重置本機瀏覽器中的導覽進度，不會刪除任何素材。"
    }
  }[action];
  state.pendingAction = action;
  $("#dialogEyebrow").textContent = copy.eyebrow;
  $("#dialogTitle").textContent = copy.title;
  $("#dialogText").textContent = copy.text;
  $("#confirmDialog").textContent = action === "missed" ? "改看替代點" : "確認";
  $("#secondaryDialog").classList.toggle("hidden", action !== "missed");
  $("#actionDialog").showModal();
}

function closeActionDialog() {
  state.pendingAction = null;
  $("#secondaryDialog").classList.add("hidden");
  $("#actionDialog").close();
}

function markCurrentMissed() {
  const stop = routeStops[state.index];
  appendHistory(stop.id, "未看到");
  state.statuses[stop.id] = "missed";
  saveStatuses();
}

function commitPendingAction() {
  const action = state.pendingAction;
  const stop = routeStops[state.index];
  closeActionDialog();

  if (action === "seen") {
    completeAndAdvance();
    return;
  }

  if (action === "missed") {
    markCurrentMissed();
    state.alternative = stop.id;
    state.tab = "route";
    render();
    $("#guideFlow").scrollIntoView({ behavior: "smooth", block: "start" });
    showToast("已切換到替代點。");
    return;
  }

  if (action === "skip") {
    showToast("已跳到下一站。");
    goTo(state.index + 1);
    return;
  }

  if (action === "reset") {
    state.statuses = {};
    state.history = [];
    state.started = false;
    state.alternative = null;
    saveStatuses();
    saveHistory();
    saveStarted();
    render();
    showToast("進度已重置。");
  }
}

function commitSecondaryAction() {
  if (state.pendingAction !== "missed") return;
  closeActionDialog();
  markCurrentMissed();
  showToast("已跳到下一站。");
  goTo(state.index + 1, { scrollTop: true });
}

let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function completeAndAdvance() {
  const stop = routeStops[state.index];
  appendHistory(stop.id, "已看到");
  state.statuses[stop.id] = "seen";
  state.alternative = null;
  saveStatuses();
  showToast("已記錄看到，前往下一站。");
  goTo(state.index + 1, { record: false, scrollTop: true });
}
