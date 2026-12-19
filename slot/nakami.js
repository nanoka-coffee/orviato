let homeD = document.getElementById("home");
let homeC = {
    Ds:{
        face: homeD.querySelector(".face"),
        text: homeD.querySelector(".text"),
        sub: homeD.querySelector(".band .sub"),
        stateD: homeD.querySelector(".state"),
        reelsD: homeD.querySelectorAll(".reel"),
        main: homeD.querySelector(".panel .main"),
        end: homeD.querySelector(".panel .sub"),
        count: homeD.querySelector(".count"),
        logD: homeD.querySelector(".log")
    },
    mode: "ready",
    timer: null,
    waitTimer: null,
    reels: ["？", "？", "？"],
    stopPos: 0,
    turn: 0,
    left: 0,
    how: "done",
    img: "",
    sumAct: 0,
    sumEdge: 0,
    pendAct: 0,
    clear: 0,
    boost: 0
};
let homeF = {};


homeF.load = () => {
    homeF.imgPick();
    homeF.stateShow();
    homeF.show("回して、止めて、従う", "許可が3つ揃うまで出せない");
};

homeF.imgPick = () => {
    if(imgs.length == 0) return;
    let name = homeC.img;
    while(name == homeC.img && imgs.length > 1) name = imgs[Math.floor(Math.random() * imgs.length)];
    homeC.img = name;
};

homeF.show = (text, sub) => {
    let grad = "linear-gradient(160deg, hsl(330, 85%, 72%), hsl(10, 85%, 45%))";
    if(homeC.img != "") homeC.Ds["face"].style.backgroundImage = `url("../assets/images/nobuts/${encodeURIComponent(homeC.img)}"), ${grad}`;
    else homeC.Ds["face"].style.backgroundImage = grad;
    homeC.Ds["text"].textContent = text;
    homeC.Ds["sub"].textContent = sub;
};

homeF.stateShow = () => {
    let word = "通常";
    if(homeC.turn >= kakuhenAt) word = "確変中";
    if(homeC.boost == 1) word = word + "・証の加護";
    homeC.Ds["stateD"].textContent = `${homeC.turn}回転・${word}`;
};

homeF.log = (msg) => {
    homeC.Ds["logD"].innerHTML = `<div class="row">${msg}</div>` + homeC.Ds["logD"].innerHTML;
};

homeF.pick = () => {
    let total = 0;
    for(let sym of syms){
        let w = sym.w;
        if(sym.name == "許可" && (homeC.turn >= kakuhenAt || homeC.boost == 1)) w = kakuhenW;
        total += w;
    }
    let r = Math.random() * total;
    for(let sym of syms){
        let w = sym.w;
        if(sym.name == "許可" && (homeC.turn >= kakuhenAt || homeC.boost == 1)) w = kakuhenW;
        r -= w;
        if(r < 0) return sym.name;
    }
    return syms[0].name;
};

homeF.reelsShow = () => {
    for(let i = 0; i < 3; i++){
        homeC.Ds["reelsD"][i].textContent = homeC.reels[i];
        if(i < homeC.stopPos) homeC.Ds["reelsD"][i].classList.add("stop");
        else homeC.Ds["reelsD"][i].classList.remove("stop");
    }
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
    homeC.stopPos = 0;
    homeC.Ds["main"].textContent = "止める";
    homeC.Ds["count"].textContent = "";
    homeF.tick();
    homeC.timer = setInterval(homeF.tick, 70);
};

homeF.tick = () => {
    for(let i = homeC.stopPos; i < 3; i++) homeC.reels[i] = syms[Math.floor(Math.random() * syms.length)].name;
    homeF.reelsShow();
};

homeF.stop = () => {
    if(homeC.turn + 1 >= tenjoAt) homeC.reels[homeC.stopPos] = "許可";
    else homeC.reels[homeC.stopPos] = homeF.pick();
    homeC.stopPos++;
    homeF.reelsShow();
    if(homeC.stopPos < 3) return;
    clearInterval(homeC.timer);
    homeC.turn++;
    homeF.resolve();
};

homeF.num = (name) => {
    let n = 0;
    for(let reel of homeC.reels) if(reel == name) n++;
    return n;
};

homeF.resolve = () => {
    homeF.imgPick();
    homeC.pendAct = 0;
    let p = homeF.num("許可");
    let e = homeF.num("寸止め");
    let s = homeF.num("シコ");
    let r = homeF.num("休憩");
    let h = homeF.num("証");
    homeC.boost = 0;
    homeF.log(`${homeC.turn}回転：${homeC.reels.join("・")}`);
    if(p == 3){
        homeC.clear = 1;
        homeF.show("射精許可", "3つ揃った。出しな");
        homeF.begin(0, "done");
    }
    else if(p == 2){
        homeF.show("あと1個だったね", "罰として寸止め3回");
        homeF.begin(3, "tap");
    }
    else if(e == 3){
        homeF.show("寸止め5回", "揃っちゃったね");
        homeF.begin(5, "tap");
    }
    else if(s == 3){
        homeF.show("シコシコ100回", "文句は止めた自分の手に言え");
        homeF.begin(100, "done");
    }
    else if(r == 3){
        homeF.show("休憩30秒", "手は膝の上");
        homeF.begin(30, "wait");
    }
    else if(h >= 2){
        homeC.boost = 1;
        homeF.show("証が揃った", "次は許可が出やすい。シコシコ20回");
        homeF.begin(20, "done");
    }
    else if(e >= 1){
        homeC.pendAct = s * 20;
        if(s >= 1) homeF.show(`シコシコ${s * 20}回して寸止め${e}回`, "きっちり止まること");
        else homeF.show(`寸止め${e}回`, "きっちり止まること");
        homeF.begin(e, "tap");
    }
    else if(s >= 1){
        homeF.show(`シコシコ${s * 20}回`, "まだまだ序の口");
        homeF.begin(s * 20, "done");
    }
    else{
        homeF.show("休憩10秒", "シコシコ禁止。手は膝の上");
        homeF.begin(10, "wait");
    }
    homeF.stateShow();
};

homeF.begin = (num, how) => {
    homeC.mode = "do";
    homeC.left = num;
    homeC.how = how;
    homeC.Ds["main"].disabled = false;
    if(homeC.how == "wait"){
        homeC.Ds["main"].textContent = "待て";
        homeC.Ds["main"].disabled = true;
        homeC.waitTimer = setInterval(homeF.waitTick, 1000);
    }
    else if(homeC.how == "tap") homeC.Ds["main"].textContent = "寸止めた";
    else homeC.Ds["main"].textContent = "終わった";
    homeF.countShow();
};

homeF.countShow = () => {
    if(homeC.how == "wait") homeC.Ds["count"].textContent = `あと${homeC.left}秒`;
    else if(homeC.how == "tap") homeC.Ds["count"].textContent = `あと${homeC.left}`;
    else if(homeC.left > 0) homeC.Ds["count"].textContent = `${homeC.left}回`;
    else homeC.Ds["count"].textContent = "";
};

homeF.count = () => {
    if(homeC.how == "wait") return;
    if(homeC.how == "done"){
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

homeF.finish = () => {
    clearInterval(homeC.waitTimer);
    if(homeC.how == "done") homeC.sumAct += homeC.left;
    homeC.sumAct += homeC.pendAct;
    homeC.pendAct = 0;
    if(homeC.clear == 1){
        homeF.result("射精許可", "よく耐えたね");
        return;
    }
    homeC.mode = "ready";
    homeC.stopPos = 0;
    homeF.reelsShow();
    homeC.Ds["main"].disabled = false;
    homeC.Ds["main"].textContent = "回す";
    homeC.Ds["count"].textContent = "";
    homeF.stateShow();
};

homeF.result = (title, word) => {
    clearInterval(homeC.timer);
    clearInterval(homeC.waitTimer);
    homeC.mode = "done";
    homeC.Ds["main"].disabled = false;
    homeC.Ds["main"].textContent = "最初から";
    homeC.Ds["count"].textContent = "";
    let sum = `回転${homeC.turn}回・シコシコ${homeC.sumAct}回・寸止め${homeC.sumEdge}回`;
    homeF.show(title, `${word}　${sum}`);
    homeF.log(`リザルト：${title}（${sum}）`);
};

homeF.end = () => {
    if(homeC.mode == "done") return;
    homeF.result("もう出た", "許可前に出た。負け");
};
homeC.Ds["end"].addEventListener("click", homeF.end);

homeF.reset = () => {
    homeC.turn = 0;
    homeC.sumAct = 0;
    homeC.sumEdge = 0;
    homeC.pendAct = 0;
    homeC.clear = 0;
    homeC.boost = 0;
    homeC.stopPos = 0;
    homeC.reels = ["？", "？", "？"];
    homeC.Ds["logD"].innerHTML = "";
    homeF.imgPick();
    homeF.reelsShow();
    homeF.stateShow();
    homeF.show("回して、止めて、従う", "許可が3つ揃うまで出せない");
    homeC.mode = "ready";
    homeC.Ds["main"].textContent = "回す";
};

homeF.load();
