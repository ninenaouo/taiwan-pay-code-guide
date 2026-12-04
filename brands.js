// Add a brand or a TWQR bank here. Leave image empty until a verified official screen is available.
(() => {
  const metro = "https://web.metro.taipei/QRCode/multipayment/";
  const faq = "https://www-ws.gov.taipei/Download.ashx?icon=..pdf&n=5LmY6LuK56K85bi46KaL5ZWP562UMTE1MDUxMy5wZGY%3D&u=LzAwMS9VcGxvYWQvNDU4L3JlbGZpbGUvMTg1NTMvMTM5ODgxL2VhOWI3YTFkLWQ2YzktNGY4Yy04OTExLThmYTI0OTIyOTlhOC5wZGY%3D";
  const image = name => name ? "assets/" + name + ".webp" : "";
  const shot = (name, url, label, note) => ({image:image(name), url, label, note});
  const metroPdf = (file, page, query = "") => metro + "pdf/" + encodeURIComponent(file + ".pdf") + query + "#page=" + page;
  const citySteps = {
    easy: ["從首頁選擇「乘車碼」。", "輸入密碼或使用生物辨識。", "開啟乘車碼後，將畫面對準驗票設備。"],
    ipass: ["在首頁功能區點選「乘車碼」。", "輸入密碼或使用生物辨識。", "出示畫面上的乘車碼。"],
    icash: ["在 icash Pay 首頁點「生活服務」，再選「乘車碼」。", "輸入 6 位數安全密碼，或使用已設定的生物辨識。", "畫面顯示「乘車碼」後，將 QR Code 對準驗票設備。"],
    px: ["在全支付首頁選擇「乘車碼」。", "輸入支付密碼或使用生物辨識。", "出示畫面上的乘車碼。"],
    jko: ["在街口支付首頁選擇「乘車碼」。", "輸入密碼或使用生物辨識。", "出示畫面上的乘車碼。"],
    line: ["開啟 LINE Pay App，在首頁上拉「我要付款」。", "看到條碼後，在條碼選項向右滑並切到「乘車碼」。", "確認畫面顯示乘車碼，再對準驗票設備。"]
  };
  const cityRide = (id, page, note) => ({
    ...shot(id + "-ride", faq + "#page=" + page, "北市乘車碼問答・第 " + page + " 頁", note),
    steps: citySteps[id],
    stepImages: id === "icash" ? [image("icash-ride-open"), image("icash-ride-verify"), image("icash-ride")] : undefined
  });
  const logo = id => "assets/logo-" + id + (["twqr","jko"].includes(id) ? ".svg" : ".webp");
  const banks = [
    ["bot","臺灣銀行","台灣銀行 台銀 臺銀"],
    ["land","土地銀行","臺灣土地銀行 台灣土地銀行 土銀"],
    ["tcb","合作金庫","合庫 合作金庫商業銀行"],
    ["first","第一銀行","第一商業銀行 一銀 第e行動"],
    ["hncb","華南銀行","華南商業銀行 華銀"],
    ["chb","彰化銀行","彰化商業銀行 彰銀"],
    ["mega","兆豐銀行","兆豐國際商業銀行 兆豐商銀"],
    ["tbb","臺灣中小企業銀行","台灣中小企業銀行 台企銀 臺企銀"],
    ["post","中華郵政","郵局 郵保鑣 中華郵政公司"]
  ];
  const catalog = [
    {id:"twqr",name:"TWQR",app:"臺灣行動支付 App",alias:"台灣行動支付 台灣Pay 臺灣Pay",
      ride:shot("twqr-ride",metroPdf("TWQR乘車碼快捷設定",8),"北捷 TWQR 教學・第 8 頁","臺灣行動支付 iOS 的乘車碼頁。"),
      pay:shot("twqr-pay","https://www.twmp.com.tw/Features_features?n1=9fdefa0c3c474c60842fcc6dfbfc6249&n2=8d4b6b3d5d85417bb42ac89c4a862ebe","臺灣行動支付・購物出示條碼","各銀行 App 的配置可能不同。")},
    {id:"ipass",name:"iPASS MONEY",app:"一卡通 iPASS MONEY App",alias:"一卡通 ipm",
      ride:cityRide("ipass",4,"標題為「乘車碼」，畫面有更新倒數。"),
      pay:shot("ipass-pay","https://web.i-pass.com.tw/Page/Tools","一卡通・便捷服務","「付款碼」可與會員卡、手機載具合併顯示。")},
    {id:"line",name:"LINE Pay Money",app:"LINE Pay App",alias:"LINE 賴 linepay",
      ride:cityRide("line",8,"付款區切至「乘車碼」頁籤。"),
      pay:shot("line-money-pay","https://static-mrc-pay.line-scdn.net/portal-resources/tw/conference_en/attached/202512/oX8TuXn5wP4VccBq.pdf#page=17","LINE Pay 官方簡報・第 17 頁","展開的是「我的條碼」，付款工具顯示 LINE Pay Money 餘額。")},
    {id:"easy",name:"悠遊付",app:"Easy Wallet 悠遊付 App",alias:"悠遊卡 easy wallet easycard",
      ride:cityRide("easy",3,"頁首顯示「乘車碼」，下方有適用交通工具。"),
      pay:shot("easy-pay","https://easywallet.easycard.com.tw/tutorial/step?cls=300000000","悠遊付・出示付款碼","掃描區下方可選付款工具。")},
    {id:"jko",name:"街口支付",app:"街口支付 App",alias:"街口 jko jkopay",
      ride:cityRide("jko",7,"頁首顯示「乘車碼」。"),
      pay:shot("jko-pay","https://www.jkopay.com/instructions/pay.html","街口支付・出示付款碼","一般結帳從首頁開啟「出示付款碼」。")},
    {id:"px",name:"全支付",app:"全支付 App",alias:"全聯 px pay pxpay plus",
      ride:cityRide("px",6,"透過「乘車碼」入口開啟。"),
      pay:shot("px-pay","https://www.pxmart.com.tw/customer-service/teaching/payment","全聯・支付相關教學","裁取教學中右側「我的付款碼」畫面。")},
    {id:"icash",name:"icash Pay",app:"icash Pay App",alias:"愛金卡 愛金付 openpoint",
      ride:cityRide("icash",5,"「生活服務」內開啟乘車碼。"),
      pay:shot("icash-pay","https://www.icashpay.com.tw/ICP_one/APPused/teaching_IP_my_barcode.html","icash Pay・付款教學","出示支付條碼或 QR Code 給店家。")},
    {id:"plus",name:"全盈+PAY",app:"全盈+PAY App",alias:"全盈 pluspay 全家 familymart",
      ride:shot("plus-ride","https://www.pluspay.com.tw/Instructions/TransportCode","全盈+PAY・乘車碼教學","從首頁開啟「乘車碼」。"),
      pay:shot("plus-pay","https://www.pluspay.com.tw/Instructions/Payment","全盈+PAY・付款碼支付","頁首顯示「付款碼」。")},
    {id:"esun",name:"玉山 Wallet",app:"玉山Wallet App",alias:"玉山銀行 玉山支付 玉山wallet E.SUN",
      ride:shot("esun-ride",metroPdf("玉山Wallet乘車碼快捷設定",3),"北捷玉山 Wallet 教學・第 3 頁","畫面可見「建立捷徑」。"),
      pay:shot("esun-pay","https://event.esunbank.com.tw/credit/1070425wallet/tutorial.html#Pay-barcode-TWQR","玉山 Wallet・條碼付教學","顯示玉山 Wallet 的 TWQR 條碼付。")},
    {id:"ts",name:"台新 Pay",app:"Richart Life App",alias:"臺新銀行 台新銀行 richart life",
      ride:shot("ts-ride",metroPdf("台新Pay乘車碼快捷設定",3,"?t=20260102"),"北捷台新 Pay 教學・第 3 頁","Richart Life「乘車碼」介面。"),
      pay:shot("ts-pay","https://web.taishinbank.com.tw/TSB/personal/common/bonus/TSBankBonus-002002/","台新銀行・國內 TWQR 付款教學","Richart Life 的國內支付頁。")}
  ].map(brand => ({...brand,logo:logo(brand.id)}));
  const bankSources = {
    bot: [
      shot("", "https://www.bot.com.tw/Images/File/GetFileId/9e4482a3-61ba-4077-836e-0a5fdf8a1362#page=4", "臺灣銀行・產乘車碼，第 4 頁"),
      shot("bot-pay", "https://wwwap.bot.com.tw/ibank/pay/index.html", "臺銀行動＋・出示付款碼")
    ],
    land: [
      shot("", "https://www.landbank.com.tw/Category/Items/" + encodeURIComponent("乘車碼專區"), "土銀行動 Pay・乘車碼流程"),
      shot("land-pay", "https://nndoc.landbank.com.tw/taiwanpay/use-show.html", "土銀行動 Pay・出示付款碼")
    ],
    tcb: [
      shot("", "https://www.tcb-bank.com.tw/personal-banking/digital-finance/event/taiwan-pay/trafficqr-1", "合作金庫・TWQR 乘車碼"),
      shot("", "https://www.tcb-bank.com.tw/personal-banking/digital-finance/services/app", "合作金庫・合庫 E Pay")
    ],
    first: [
      shot("", "https://webar.firstbank.com.tw/train", "第一銀行・乘車碼操作"),
      shot("first-pay", "https://ebank.firstbank.com.tw/PTLDOC/fcb_main/docs/TaiwanPayOperation.pdf#page=8", "第一銀行操作手冊・第 8 頁", "一銀行動支付（台灣Pay）。")
    ],
    hncb: [
      shot("", "https://www.twmp.com.tw/Features_features?n1=462764666e784bd8bea2dbbd62ce2bcb", "臺灣行動支付・適用銀行"),
      shot("", "https://card.hncb.com.tw/wps/portal/HNCB/per_finance/finance/payment/hncb_pay", "華南銀行・華銀台灣 Pay")
    ],
    chb: [
      shot("", "https://www.bankchb.com/chb_2a_resource/leap_do/gallery/1744355331127/" + encodeURIComponent("乘車碼QA.pdf"), "彰化銀行・乘車碼問答"),
      shot("chb-pay", "https://www.bankchb.com/chb_2a_resource/leap_do/gallery/1623135370481/" + encodeURIComponent("防疫e起來-法寶五台灣Pay掃碼支付行動提款.pdf") + "#page=3", "彰化銀行・掃碼支付手冊，第 3 頁", "彰銀行動銀行官方歷史介面。")
    ],
    mega: [
      shot("mega-ride", "https://www.megabank.com.tw/personal/credit-card/card/mobile-pay/trafficqr", "兆豐銀行・乘車碼付款流程", "兆豐行動支付的出示乘車碼頁。"),
      shot("mega-pay", "https://wwwfile.megabank.com.tw/event/TWPAY/02_HowToUse0102.html", "兆豐行動支付・出示付款碼")
    ],
    tbb: [
      shot("", "https://www.tbb.com.tw/zh-tw/digital/hokii/promotion/latest/20260103", "臺灣企銀・綁定乘車碼"),
      shot("", "https://www.tbb.com.tw/zh-tw/digital/payment/mobile/taiwan-pay", "臺灣企銀・臺企支付")
    ],
    post: [
      shot("post-ride", "https://www.post.gov.tw/post/FileCenter/post_ww2/VISA_Activities_att/att_content/3A289989-6E23-4F63-95C9-E58F1F2E7DF6/B4D03E52-3687-44A9-B708-794D7BDE3028.pdf#page=7", "中華郵政・乘車碼手冊，第 7 頁", "臺灣行動支付 App 綁定郵政金融卡的全票畫面。"),
      shot("post-pay", "https://www.post.gov.tw/post/download/%E9%87%91%E8%9E%8D%E5%8D%A1%E9%9B%B2%E6%94%AF%E4%BB%98%E4%B8%8B%E8%BC%89%E5%8D%A1%E7%89%87%E5%8F%8A%E4%BA%A4%E6%98%93%E6%93%8D%E4%BD%9C%E6%B5%81%E7%A8%8B_Android_10910.pdf#page=10", "中華郵政・金融卡雲支付手冊，第 10 頁", "郵政金融卡雲支付官方歷史介面。")
    ]
  };
  const [reference, ...payments] = catalog;
  const sharedRide = bankSource => bankSource.image ? bankSource : {
    ...reference.ride,
    shared: true,
    note: "臺灣行動支付 App 共用畫面。綁定銀行與帳戶資訊會依設定顯示。",
    bankSource
  };
  const institutions = banks.map(([id, name, alias]) => ({
    id, name, alias: alias + " TWQR 台灣Pay 臺灣行動支付",
    app: "TWQR 合作金融機構", logo: logo("twqr"), bank: true,
    ride: sharedRide(bankSources[id][0]),
    pay: bankSources[id][1]
  }));
  reference.alias += " " + institutions.map(bank => bank.name + " " + bank.alias).join(" ");
  window.payDirectory = {reference, providers: [reference, ...payments], institutions};
})();

