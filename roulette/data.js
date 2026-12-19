// カード置き場。ここだけ触れば増やせる。
// img に "assets/xxx.jpg" と書けば背景画像になる（成人キャラの画像だけ置くこと）。
// assets の中身は .gitignore で公開されない。自分の端末に置いて遊ぶ用。
// w は山札に入る枚数。大きいほど出やすい。
// kind は act（回数）/ edge（寸止め）/ gain（終わると item 獲得）/
// judge（item があれば yes、なければ no）/ lose（item を失う）/ wait（秒数待つ）。
// how は done（終わったら押す）/ tap（1回ごとに押す）/ wait（サイトが数える）。
let cards = [
    { text: "シコシコ40回", sub: "終わったら押すこと", num: 40, kind: "act", how: "done", hue: 330, img: "", w: 3 },
    { text: "シコシコ20回", sub: "まだ序の口", num: 20, kind: "act", how: "done", hue: 340, img: "", w: 3 },
    { text: "ゆっくり30回", sub: "焦らすように、丁寧に", num: 30, kind: "act", how: "done", hue: 280, img: "", w: 2 },
    { text: "早く30回", sub: "限界まで近づけて止まること", num: 30, kind: "act", how: "done", hue: 350, img: "", w: 2 },
    { text: "逆の手で20回", sub: "ぎこちなさも味のうち", num: 20, kind: "act", how: "done", hue: 200, img: "", w: 1 },
    { text: "シコシコ100回", sub: "文句は止めた自分の手に言え", num: 100, kind: "act", how: "done", hue: 0, img: "", w: 1 },
    { text: "四つん這いで寸止め1回", sub: "姿勢を崩したらやり直し", num: 1, kind: "edge", how: "tap", hue: 310, img: "", w: 2 },
    { text: "寸止め2回", sub: "2回とも、きっちり止まること", num: 2, kind: "edge", how: "tap", hue: 300, img: "", w: 2 },
    { text: "寸止め5回", sub: "今日の運、終わってるね", num: 5, kind: "edge", how: "tap", hue: 260, img: "", w: 1 },
    { text: "止まって10秒見つめる", sub: "手は止めたまま。サイトが数える", num: 10, kind: "wait", how: "wait", hue: 220, img: "", w: 2 },
    { text: "休憩10秒", sub: "シコシコ禁止。手は膝の上", num: 10, kind: "wait", how: "wait", hue: 170, img: "", w: 2 },
    { text: "深呼吸して30秒休憩", sub: "逃げじゃない、休憩。サイトが数える", num: 30, kind: "wait", how: "wait", hue: 160, img: "", w: 2 },
    { text: "シコシコ50回", sub: "終わったら『淫の証』を獲得", num: 50, kind: "gain", how: "done", item: "淫の証", hue: 45, img: "", w: 2 },
    { text: "寸止め3回", sub: "終わったら『忍耐の証』を獲得", num: 3, kind: "gain", how: "tap", item: "忍耐の証", hue: 190, img: "", w: 1 },
    { text: "寸止め2回", sub: "終わったら『淫の証』を獲得", num: 2, kind: "gain", how: "tap", item: "淫の証", hue: 50, img: "", w: 1 },
    { text: "審判", sub: "『淫の証』があれば射精許可。なければ寸止め10回", kind: "judge", item: "淫の証", yes: "射精許可", yesNum: 0, yesHow: "done", no: "寸止め10回", noNum: 10, noHow: "tap", hue: 270, img: "", w: 2 },
    { text: "審判", sub: "『忍耐の証』があれば寸止め免除。なければ寸止め3回", kind: "judge", item: "忍耐の証", yes: "寸止め免除。シコシコ20回", yesNum: 20, yesHow: "done", no: "寸止め3回", noNum: 3, noHow: "tap", hue: 240, img: "", w: 1 },
    { text: "『淫の証』を失う", sub: "持ってなければ、代わりに寸止め3回", num: 3, kind: "lose", how: "tap", item: "淫の証", hue: 120, img: "", w: 1 },
];
