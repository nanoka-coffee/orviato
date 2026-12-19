// 背景画像の置き場。assets/images/nobuts の中身と揃えること。
// 増やしたらここにファイル名を足す。止めたときにランダムで1枚選ばれる。
let imgs = [
    "kktt_サクラコ.jpg", "kktt_マリー.jpg", "who_でか.JPG",
    "who_スポーツ見.jpg", "who_ピンクボブ.jpg", "who_ラバー5.jpg",
    "who_取調enギャル.JPG", "who_対面.JPG", "who_強調.jpg",
    "who_白兎.jpg", "who_真夏の昼_乗.jpg", "who_真夏の昼_見.jpg",
    "who_羽手.JPG", "who_見つめ手.JPG", "who_酷言葉.JPG",
    "who_金インテーク.JPG", "who_金嬢手.JPG", "who_金髪近.JPG",
    "who_黒ピンク_寸.jpg", "who_黒ピンク_音.JPG", "いう_添い寝.JPG",
    "だめがみ_貢.JPG", "みあ_可愛.JPG", "エイミ_チラ.JPG",
    "エルル_貢.JPG", "カレン_未.JPG", "キャロル_縦.JPG",
    "ココロ_申告.jpg", "ジョー_ながら.jpg", "ジョーイ_足.JPG",
    "ノゾミ_座.JPG", "ヒナタ_挟.JPG", "ファム_絞.jpg",
    "マナミ_挟.JPG", "ミカ_命令.JPG", "ミク_先.jpg",
    "ミク_舌.jpg", "メイ_元気出して.JPG", "ライザ_でん.JPG",
    "夜見レナ_ひどい.JPG",
];

// カード置き場。ここだけ触れば増やせる。
// カードの img にパスを書けばその画像が固定になる。空なら imgs からランダム。
// w は山札に入る枚数。大きいほど出やすい。
// kind は act（回数）/ edge（寸止め）/ gain（終わると item 獲得）/
// judge（item があれば yes、なければ no）/ lose（item を失う）/ wait（秒数待つ）。
// how は done（終わったら押す）/ tap（1回ごとに押す）/ wait（秒数）/ limit（sec 秒以内に num 回）。
// btn は wait の間のボタン表示。
let cards = [
    { text: "シコシコ40回", sub: "まだまだ序の口", num: 40, kind: "act", how: "done", hue: 330, img: "", w: 3 },
    { text: "シコシコ20回", sub: "まだ序の口", num: 20, kind: "act", how: "done", hue: 340, img: "", w: 3 },
    { text: "ゆっくり30回", sub: "焦らすように、丁寧に", num: 30, kind: "act", how: "done", hue: 280, img: "", w: 2 },
    { text: "早く30回", sub: "限界まで近づけて止まること", num: 30, kind: "act", how: "done", hue: 350, img: "", w: 2 },
    { text: "逆の手で20回", sub: "ぎこちなさも味のうち", num: 20, kind: "act", how: "done", hue: 200, img: "", w: 1 },
    { text: "シコシコ100回", sub: "文句は止めた自分の手に言え", num: 100, kind: "act", how: "done", hue: 0, img: "", w: 1 },
    { text: "先っぽだけ30回", sub: "先だけ、焦らすように", num: 30, kind: "act", how: "done", hue: 315, img: "", w: 1 },
    { text: "10秒以内に50回", sub: "間に合わなければ寸止め1回", num: 50, sec: 10, kind: "act", how: "limit", hue: 10, img: "", w: 1 },
    { text: "20秒以内に80回", sub: "速く。でも出すな", num: 80, sec: 20, kind: "act", how: "limit", hue: 20, img: "", w: 1 },
    { text: "四つん這いで寸止め1回", sub: "姿勢を崩したらやり直し", num: 1, kind: "edge", how: "tap", hue: 310, img: "", w: 2 },
    { text: "寸止め2回", sub: "2回とも、きっちり止まること", num: 2, kind: "edge", how: "tap", hue: 300, img: "", w: 2 },
    { text: "寸止め5回", sub: "今日の運、終わってるね", num: 5, kind: "edge", how: "tap", hue: 260, img: "", w: 1 },
    { text: "声を出さずに寸止め1回", sub: "漏れたらやり直し", num: 1, kind: "edge", how: "tap", hue: 305, img: "", w: 1 },
    { text: "止まって10秒見つめる", sub: "手は止めたまま、見つめ続けろ", num: 10, kind: "wait", how: "wait", hue: 220, img: "", w: 2 },
    { text: "休憩10秒", sub: "シコシコ禁止。手は膝の上", num: 10, kind: "wait", how: "wait", hue: 170, img: "", w: 2 },
    { text: "深呼吸して30秒休憩", sub: "逃げじゃない、休憩", num: 30, kind: "wait", how: "wait", hue: 160, img: "", w: 2 },
    { text: "ゆっくりシコシコ30秒", sub: "止まるな、ゆっくりね", num: 30, kind: "wait", how: "wait", btn: "シコシコ中", hue: 290, img: "", w: 1 },
    { text: "高速シコシコ15秒", sub: "出すな、速く", num: 15, kind: "wait", how: "wait", btn: "シコシコ中", hue: 355, img: "", w: 1 },
    { text: "息止めシコシコ10秒", sub: "苦しくなったらすぐ吸え", num: 10, kind: "wait", how: "wait", btn: "息止め中", hue: 180, img: "", w: 1 },
    { text: "限界キープ10秒", sub: "手は止めたまま、耐えろ", num: 10, kind: "wait", how: "wait", btn: "キープ中", hue: 265, img: "", w: 1 },
    { text: "シコシコ50回", sub: "終わったら『淫の証』を獲得", num: 50, kind: "gain", how: "done", item: "淫の証", hue: 45, img: "", w: 2 },
    { text: "寸止め3回", sub: "終わったら『忍耐の証』を獲得", num: 3, kind: "gain", how: "tap", item: "忍耐の証", hue: 190, img: "", w: 1 },
    { text: "寸止め2回", sub: "終わったら『淫の証』を獲得", num: 2, kind: "gain", how: "tap", item: "淫の証", hue: 50, img: "", w: 1 },
    { text: "審判", sub: "『淫の証』があれば射精許可。なければ寸止め10回", kind: "judge", item: "淫の証", yes: "射精許可", yesNum: 0, yesHow: "done", clear: 1, no: "寸止め10回", noNum: 10, noHow: "tap", hue: 270, img: "", w: 2 },
    { text: "審判", sub: "『忍耐の証』があれば寸止め免除。なければ寸止め3回", kind: "judge", item: "忍耐の証", yes: "寸止め免除。シコシコ20回", yesNum: 20, yesHow: "done", no: "寸止め3回", noNum: 3, noHow: "tap", hue: 240, img: "", w: 1 },
    { text: "『淫の証』を失う", sub: "持ってなければ、代わりに寸止め3回", num: 3, kind: "lose", how: "tap", item: "淫の証", hue: 120, img: "", w: 1 },
];
