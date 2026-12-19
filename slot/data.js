// スロットの図柄と確率。w が大きいほど出やすい。
// 許可は通常 20/100。3つ揃う確率は 0.8%。
let syms = [
    { name: "許可", w: 20, hue: 45 },
    { name: "寸止め", w: 25, hue: 300 },
    { name: "シコ", w: 35, hue: 330 },
    { name: "休憩", w: 10, hue: 170 },
    { name: "証", w: 10, hue: 200 }
];

// 確変と天井。回転数が kakuhenAt に達すると許可の w が kakuhenW になる。
// tenjoAt 回転目で許可が確定する。
let kakuhenAt = 20;
let kakuhenW = 40;
let tenjoAt = 45;
