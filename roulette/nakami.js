let homeD = document.getElementById("home");
let homeC = {
    Ds:{
        face: homeD.querySelector(".face"),
        text: homeD.querySelector(".text"),
        sub: homeD.querySelector(".band .sub"),
        itemsD: homeD.querySelector(".items"),
        main: homeD.querySelector(".panel .main"),
        end: homeD.querySelector(".panel .sub"),
        count: homeD.querySelector(".count"),
        logD: homeD.querySelector(".log")
    },
    mode: "ready",
    deck: [],
    pos: 0,
    timer: null,
    waitTimer: null,
    now: null,
    left: 0,
    how: "done",
    items: [],
    turn: 0,
    gain: "",
    img: "",
    sumAct: 0,
    sumEdge: 0,
    clear: 0,
    secLeft: 0
};
let homeF = {};


homeF.load = () => {
    homeF.deckMake();
    homeF.itemsShow();
    homeF.imgPick();
    homeF.show({ hue: 330, img: "" }, "回して、止めて、従う", "止めた結果に文句は言えない");
};

homeF.imgPick = () => {
    if(imgs.length == 0) return;
    let name = homeC.img;
    while(name == homeC.img && imgs.length > 1) name = imgs[Math.floor(Math.random() * imgs.length)];
    homeC.img = name;
};

homeF.deckMake = () => {
    homeC.deck = [];
    for(let card of cards){
        let w = card.w;
        if(w == null) w = 1;
        for(let i = 0; i < w; i++) homeC.deck.push(card);
    }
    for(let i = homeC.deck.length - 1; i > 0; i--){
        let j = Math.floor(Math.random() * (i + 1));
        let tmp = homeC.deck[i];
        homeC.deck[i] = homeC.deck[j];
        homeC.deck[j] = tmp;
    }
    homeC.pos = 0;
};

homeF.next = () => {
    if(homeC.pos >= homeC.deck.length) homeF.deckMake();
    let card = homeC.deck[homeC.pos];
    homeC.pos++;
    return card;
};

homeF.show = (card, text, sub) => {
    let hue = card.hue;
    if(hue == null) hue = 330;
    let grad = `linear-gradient(160deg, hsl(${hue}, 85%, 72%), hsl(${hue + 40}, 85%, 45%))`;
    let img = card.img;
    if(img == null || img == ""){
        if(homeC.img != "") img = "../assets/images/nobuts/" + encodeURIComponent(homeC.img);
        else img = "";
    }
    if(img != "") homeC.Ds["face"].style.backgroundImage = `url("${img}"), ${grad}`;
    else homeC.Ds["face"].style.backgroundImage = grad;
    homeC.Ds["text"].textContent = text;
    homeC.Ds["sub"].textContent = sub;
};

homeF.itemsShow = () => {
    if(homeC.items.length == 0) homeC.Ds["itemsD"].textContent = "所持：なし";
    else homeC.Ds["itemsD"].textContent = "所持：" + homeC.items.join("・");
};

homeF.log = (msg) => {
    homeC.Ds["logD"].innerHTML = `<div class="row">${msg}</div>` + homeC.Ds["logD"].innerHTML;
};

homeF.has = (item) => {
    return homeC.items.indexOf(item) != -1;
};

homeF.lose = (item) => {
    let i = homeC.items.indexOf(item);
    if(i != -1) homeC.items.splice(i, 1);
    homeF.itemsShow();
};

homeF.tap = () => {
    if(homeC.mode == "ready") homeF.spin();
    else if(homeC.mode == "spin") homeF.stop();
    else if(homeC.mode == "do") homeF.count();
    else if(homeC.mode == "done") homeF.reset();
};
homeC.Ds["main"].addEventListener("click", homeF.tap);

homeF.spin = () => {
    homeC.mode = "spin";
    homeC.Ds["main"].textContent = "止める";
    homeC.Ds["count"].textContent = "";
    homeF.tick();
    homeC.timer = setInterval(homeF.tick, 90);
};

homeF.tick = () => {
    homeC.now = homeF.next();
    homeF.show(homeC.now, homeC.now.text, homeC.now.sub);
};

homeF.stop = () => {
    clearInterval(homeC.timer);
    homeC.turn++;
    homeF.resolve();
};

homeF.resolve = () => {
    let card = homeC.now;
    homeC.gain = "";
    homeF.imgPick();
    if(card.kind == "judge"){
        if(homeF.has(card.item)){
            homeF.lose(card.item);
            if(card.clear == 1) homeC.clear = 1;
            homeF.show(card, card.yes, `『${card.item}』を消費した`);
            homeF.log(`${homeC.turn}回目：審判 → ${card.yes}`);
            homeF.begin(card.yesNum, card.yesHow);
        }
        else{
            homeF.show(card, card.no, `『${card.item}』を持っていない`);
            homeF.log(`${homeC.turn}回目：審判 → ${card.no}`);
            homeF.begin(card.noNum, card.noHow);
        }
    }
    else if(card.kind == "lose"){
        if(homeF.has(card.item)){
            homeF.lose(card.item);
            homeF.show(card, card.text, "証は消えた。残念だったね");
            homeF.log(`${homeC.turn}回目：『${card.item}』を失った`);
            homeF.begin(0, "done");
        }
        else{
            homeF.show(card, card.text, card.sub);
            homeF.log(`${homeC.turn}回目：${card.text}（持ってないので代償）`);
            homeF.begin(card.num, card.how);
        }
    }
    else{
        if(card.kind == "gain") homeC.gain = card.item;
        homeF.show(card, card.text, card.sub);
        homeF.log(`${homeC.turn}回目：${card.text}`);
        homeF.begin(card.num, card.how, card.btn);
    }
};

homeF.begin = (num, how, btn) => {
    homeC.mode = "do";
    homeC.left = num;
    if(homeC.left == null) homeC.left = 1;
    homeC.how = how;
    if(homeC.how == null) homeC.how = "done";
    homeC.Ds["main"].disabled = false;
    if(homeC.how == "wait"){
        if(btn == null) btn = "待て";
        homeC.Ds["main"].textContent = btn;
        homeC.Ds["main"].disabled = true;
        homeC.waitTimer = setInterval(homeF.waitTick, 1000);
    }
    else if(homeC.how == "limit"){
        homeC.Ds["main"].textContent = "終わった";
        homeC.secLeft = homeC.now.sec;
        homeC.waitTimer = setInterval(homeF.limitTick, 1000);
    }
    else if(homeC.how == "tap") homeC.Ds["main"].textContent = "寸止めた";
    else homeC.Ds["main"].textContent = "終わった";
    homeF.countShow();
};

homeF.countShow = () => {
    if(homeC.how == "limit") homeC.Ds["count"].textContent = `${homeC.left}回・あと${homeC.secLeft}秒`;
    else if(homeC.how == "wait") homeC.Ds["count"].textContent = `あと${homeC.left}秒`;
    else if(homeC.how == "tap") homeC.Ds["count"].textContent = `あと${homeC.left}`;
    else if(homeC.left > 0) homeC.Ds["count"].textContent = `${homeC.left}回`;
    else homeC.Ds["count"].textContent = "";
};

homeF.count = () => {
    if(homeC.how == "wait") return;
    if(homeC.how == "done" || homeC.how == "limit"){
        homeF.finish();
        return;
    }
    if(homeC.left > 0){
        homeC.left--;
        homeC.sumEdge++;
    }
    homeF.countShow();
    if(homeC.left == 0) homeF.finish();
};

homeF.waitTick = () => {
    homeC.left--;
    homeF.countShow();
    if(homeC.left <= 0){
        clearInterval(homeC.waitTimer);
        homeC.Ds["main"].disabled = false;
        homeF.finish();
    }
};

homeF.limitTick = () => {
    homeC.secLeft--;
    homeF.countShow();
    if(homeC.secLeft <= 0){
        clearInterval(homeC.waitTimer);
        homeF.show(homeC.now, "間に合わなかった", "罰として寸止め1回");
        homeF.log("時間切れ。寸止め1回追加");
        homeF.begin(1, "tap");
    }
};

homeF.finish = () => {
    clearInterval(homeC.waitTimer);
    if(homeC.how == "done" || homeC.how == "limit") homeC.sumAct += homeC.left;
    if(homeC.clear == 1){
        homeF.result("射精許可", "よく耐えたね");
        return;
    }
    if(homeC.gain != ""){
        if(homeF.has(homeC.gain)) homeF.log(`『${homeC.gain}』はもう持ってる`);
        else{
            homeC.items.push(homeC.gain);
            homeF.itemsShow();
            homeF.log(`『${homeC.gain}』を獲得`);
            homeC.Ds["sub"].textContent = `『${homeC.gain}』を獲得した`;
        }
        homeC.gain = "";
    }
    homeC.mode = "ready";
    homeC.Ds["main"].disabled = false;
    homeC.Ds["main"].textContent = "回す";
    homeC.Ds["count"].textContent = "";
};

homeF.result = (title, word) => {
    clearInterval(homeC.timer);
    clearInterval(homeC.waitTimer);
    homeC.mode = "done";
    homeC.Ds["main"].disabled = false;
    homeC.Ds["main"].textContent = "最初から";
    homeC.Ds["count"].textContent = "";
    let sum = `回転${homeC.turn}回・シコシコ${homeC.sumAct}回・寸止め${homeC.sumEdge}回`;
    let card = homeC.now;
    if(card == null) card = { hue: 330, img: "" };
    homeF.show(card, title, `${word}　${sum}`);
    homeF.log(`リザルト：${title}（${sum}）`);
};

homeF.end = () => {
    if(homeC.mode == "done") return;
    homeF.result("もう出た", "許可前に出た。負け");
};
homeC.Ds["end"].addEventListener("click", homeF.end);

homeF.reset = () => {
    homeC.items = [];
    homeC.turn = 0;
    homeC.sumAct = 0;
    homeC.sumEdge = 0;
    homeC.clear = 0;
    homeC.Ds["logD"].innerHTML = "";
    homeF.deckMake();
    homeF.itemsShow();
    homeF.imgPick();
    homeF.show({ hue: 330, img: "" }, "回して、止めて、従う", "止めた結果に文句は言えない");
    homeC.mode = "ready";
    homeC.Ds["main"].textContent = "回す";
};

homeF.load();
