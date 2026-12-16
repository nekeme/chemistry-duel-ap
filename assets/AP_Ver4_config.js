/* 高校化学デュエルAP Ver.4.0: 原本データ＋検証用補助コード。
 * 現行ゲームのエンジンを置き換えるものではありません。
 * Browser classic script: globalThis.AP_V4_CONFIG
 * Node: require('./AP_Ver4_config.js'); node AP_Ver4_config.js
 * data は原本の全項目を保持。アセチル化の実行時分類だけ effectiveCardType で派生。
 */
(function(root){
  'use strict';
  const data = {
  "schemaVersion": 1,
  "source": "2026-12-12 Netlify移行版 index.html / js/game.js",
  "cards": [
    {"id":"c01","name":"ヒドロキシ基","type":"官能基","origin":"現行","oldCount":14,"normal":3,"draft":3,"pt":0,"note":"クロロベンゼン等を経由してフェノール化。直接付加禁止。"},
    {"id":"c02","name":"メチル基","type":"官能基","origin":"現行","oldCount":14,"normal":3,"draft":3,"pt":3,"note":"アルキル化。キシレンの位置選択は要検証。"},
    {"id":"c03","name":"イソプロピル基","type":"官能基","origin":"現行","oldCount":12,"normal":3,"draft":4,"pt":5,"note":"クメンを生成。"},
    {"id":"c04","name":"ホルミル基","type":"官能基","origin":"現行","oldCount":14,"normal":5,"draft":6,"pt":6,"note":"ホルミル化（発展）。使用対象・位置は要検証。"},
    {"id":"c05","name":"カルボキシ基","type":"官能基","origin":"現行","oldCount":14,"normal":2,"draft":5,"pt":8,"note":"側鎖酸化等でカルボキシ基を生成。直接付加禁止。"},
    {"id":"c06","name":"ニトロ基","type":"官能基","origin":"現行","oldCount":16,"normal":1,"draft":0,"pt":3,"note":"ニトロ化。"},
    {"id":"c07","name":"アミノ基","type":"官能基","origin":"現行","oldCount":14,"normal":3,"draft":3,"pt":0,"note":"ニトロ基を還元。直接付加禁止。"},
    {"id":"c08","name":"塩素","type":"官能基","origin":"現行","oldCount":14,"normal":5,"draft":5,"pt":5,"note":"塩素化。位置判定あり。"},
    {"id":"c09","name":"スルホ基","type":"官能基","origin":"現行","oldCount":14,"normal":3,"draft":4,"pt":5,"note":"スルホン化。"},
    {"id":"c10","name":"ビニル基","type":"官能基","origin":"現行","oldCount":14,"normal":5,"draft":3,"pt":9,"note":"エチルベンゼンの脱水素等を経由。直接付加禁止。"},
    {"id":"c11","name":"酸化","type":"反応","origin":"現行","oldCount":8,"normal":null,"draft":null,"pt":null,"note":"側鎖・クメン等を酸化。"},
    {"id":"c12","name":"官能基の還元","type":"反応","origin":"現行","oldCount":8,"normal":null,"draft":null,"pt":null,"note":"ニトロ基→アミノ基等。"},
    {"id":"c13","name":"NaOH（塩基）","type":"反応","origin":"現行","oldCount":6,"normal":null,"draft":null,"pt":null,"note":"塩を生成。水層分離で確定得点、途中塩保持は要設計。"},
    {"id":"c14","name":"HCl（酸）","type":"反応","origin":"現行","oldCount":6,"normal":null,"draft":null,"pt":null,"note":"アニリンの塩形成／保持した酸塩から遊離。"},
    {"id":"c15","name":"クメン法の開裂","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"クメンヒドロペルオキシド→フェノール＋アセトン。"},
    {"id":"c16","name":"アセチル化","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"フェノール・アニリンなどの誘導体化。現行ハイブリッド案。"},
    {"id":"c17","name":"カルボン酸のエステル化","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"カルボン酸のエステル化。"},
    {"id":"c18","name":"加水分解","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"エステル・アミドの加水分解。"},
    {"id":"c19","name":"フェノキシドのカルボキシ化","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"フェノキシド経由でサリチル酸（酸性化を表示）。"},
    {"id":"c20","name":"フェノールの呈色","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"フェノール性OHの確認。"},
    {"id":"c21","name":"銀鏡反応","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"アルデヒドの確認。"},
    {"id":"c22","name":"フェノールの臭素化","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"2,4,6-トリブロモフェノール等。"},
    {"id":"c23","name":"ジアゾ化","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"芳香族第一級アミンのジアゾ化。"},
    {"id":"c24","name":"アゾカップリング","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"ジアゾニウム塩＋適切なカップリング成分。"},
    {"id":"c25","name":"PETの縮合重合","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"テレフタル酸＋エチレングリコール（追加原料表示）。"},
    {"id":"c26","name":"スチレンの重合","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"ポリスチレン。"},
    {"id":"c27","name":"スチレン・DVB架橋共重合","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"スチレン＋ジビニルベンゼン。"},
    {"id":"c28","name":"ブタジエンとの共重合","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"スチレン＋ブタジエン→SBR。"},
    {"id":"c29","name":"テレフタル酸の酸塩化物化","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"テレフタル酸ジクロリドへ。"},
    {"id":"c30","name":"アラミド繊維化","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"テレフタル酸ジクロリド＋p-フェニレンジアミン。"},
    {"id":"c31","name":"フェノール樹脂化","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"フェノール＋ホルムアルデヒド。"},
    {"id":"c32","name":"脱スルホン化","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"スルホ基の除去。"},
    {"id":"c33","name":"環の水素化","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"ベンゼン→シクロヘキサン。"},
    {"id":"c34","name":"第四級アンモニウム基導入","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"架橋樹脂から陰イオン交換樹脂（必要工程を表示）。"},
    {"id":"c35","name":"N-メチル化","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"アニリンのN-メチル化。"},
    {"id":"c36","name":"脱水","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"o-フタル酸→無水フタル酸。"},
    {"id":"c37","name":"指示薬の縮合反応","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"無水フタル酸＋フェノール→フェノールフタレイン。"},
    {"id":"c38","name":"ナイロン原料化","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"シクロヘキサン系→カプロラクタム。中間工程明示。"},
    {"id":"c39","name":"ナイロン重合","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"6 / 6,6-ナイロン。別原料明示。"},
    {"id":"c40","name":"アルカリ融解","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"スルホン酸塩→フェノキシド経由。"},
    {"id":"c41","name":"PPS重合","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"p-ジクロロベンゼン＋硫化ナトリウム。"},
    {"id":"c42","name":"ポリアゾメチン重合","type":"反応","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"芳香族ジアルデヒド＋ジアミン。"},
    {"id":"c43","name":"エーテル溶解","type":"妨害","origin":"現行","oldCount":5,"normal":null,"draft":null,"pt":null,"note":"共通妨害（対象・効果を再検討）。"},
    {"id":"c44","name":"純水希釈","type":"妨害","origin":"現行","oldCount":5,"normal":null,"draft":null,"pt":null,"note":"共通妨害（対象・効果を再検討）。"},
    {"id":"c45","name":"活性炭吸着","type":"妨害","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"共通妨害（対象・効果を再検討）。"},
    {"id":"c46","name":"触媒失活","type":"妨害","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"共通妨害（対象・効果を再検討）。"},
    {"id":"c47","name":"急冷","type":"妨害","origin":"現行","oldCount":4,"normal":null,"draft":null,"pt":null,"note":"共通妨害（対象・効果を再検討）。"},
    {"id":"new48","name":"エチル基","type":"官能基","origin":"新規候補","oldCount":0,"normal":null,"draft":null,"pt":4,"note":"スチレン合成の中間体。新規候補。"},
    {"id":"new49","name":"脱水素","type":"反応","origin":"新規候補","oldCount":0,"normal":null,"draft":null,"pt":null,"note":"エチルベンゼン→スチレン等。新規候補。"},
    {"id":"new50","name":"芳香環のアシル化","type":"反応","origin":"新規候補","oldCount":0,"normal":null,"draft":null,"pt":null,"note":"旧版削除カードの復活候補。アセトフェノン等。"},
    {"id":"new51","name":"PSS生成","type":"反応","origin":"新規候補","oldCount":0,"normal":null,"draft":null,"pt":null,"note":"スチレンスルホン酸塩の重合等。専用札候補、経路要確定。"}
  ],
  "decks": [
    {"id":"A","name":"フェノール系","color":"#db2777","aim":"フェノール・サリチル酸・フェノール樹脂","target":30,"counts":{"c09":7,"c13":6,"c14":3,"c40":7,"c31":2,"c16":1,"c20":2,"c22":1,"c18":1}},
    {"id":"B","name":"クメン系","color":"#0284c7","aim":"クメン・フェノール・アセトン","target":30,"counts":{"c03":7,"c11":7,"c15":7,"c31":4,"c13":2,"c20":3}},
    {"id":"C","name":"アニリン系","color":"#b77900","aim":"アニリン・アゾ染料・アニリンブラック","target":30,"counts":{"c06":10,"c12":5,"c14":3,"c23":3,"c24":3,"c35":3,"c16":1,"c30":2}},
    {"id":"D","name":"ハロゲン・スルホ基系","color":"#15803d","aim":"PPS・スルホン酸塩・イオン交換樹脂","target":30,"counts":{"c08":6,"c09":6,"c13":4,"c40":3,"c41":4,"c14":3,"c34":4}},
    {"id":"E","name":"カルボン酸系","color":"#ea580c","aim":"安息香酸・テレフタル酸・PET","target":30,"counts":{"c02":8,"c05":3,"c11":4,"c13":3,"c25":4,"c17":2,"c29":2,"c36":2,"c37":2}},
    {"id":"F","name":"ホルミル基系","color":"#9333ea","aim":"ベンズアルデヒド・ポリアゾメチン","target":30,"counts":{"c04":8,"c11":4,"c13":2,"c21":4,"c42":3,"c17":1,"c14":2,"c12":6}},
    {"id":"G","name":"ビニル系","color":"#0891b2","aim":"PS・SBR・架橋樹脂・PSS","target":30,"counts":{"new48":4,"c10":8,"new49":3,"c26":4,"c28":1,"c27":4,"new51":4,"c09":2}},
    {"id":"H","name":"その他・ナイロン系","color":"#e11d48","aim":"ナイロン・アセトフェノン・連携反応","target":30,"counts":{"c02":5,"c06":5,"c33":4,"c11":4,"c38":4,"c39":4,"c13":4}}
  ],
  "common": {"c43":2,"c44":2,"c45":2,"c46":2,"c47":2},
  "commonTarget": 10,
  "points": [
    {"id":"ヒドロキシ基","name":"フェノール","key":"ヒドロキシ基","kind":"芳香族・中間体","normal":3,"draft":3,"pt":12,"state":"候補","note":"現行生成点キー：ヒドロキシ基"},
    {"id":"メチル基","name":"トルエン","key":"メチル基","kind":"芳香族・中間体","normal":3,"draft":3,"pt":3,"state":"候補","note":"現行生成点キー：メチル基"},
    {"id":"イソプロピル基","name":"クメン","key":"イソプロピル基","kind":"芳香族・中間体","normal":3,"draft":4,"pt":5,"state":"候補","note":"現行生成点キー：イソプロピル基"},
    {"id":"ホルミル基","name":"ベンズアルデヒド","key":"ホルミル基","kind":"芳香族・中間体","normal":5,"draft":6,"pt":6,"state":"候補","note":"現行生成点キー：ホルミル基"},
    {"id":"カルボキシ基","name":"安息香酸","key":"カルボキシ基","kind":"芳香族・中間体","normal":6,"draft":5,"pt":7,"state":"候補","note":"現行生成点キー：カルボキシ基"},
    {"id":"ニトロ基","name":"ニトロベンゼン","key":"ニトロ基","kind":"芳香族・中間体","normal":1,"draft":0,"pt":3,"state":"候補","note":"現行生成点キー：ニトロ基"},
    {"id":"アミノ基","name":"アニリン","key":"アミノ基","kind":"芳香族・中間体","normal":5,"draft":5,"pt":10,"state":"候補","note":"現行生成点キー：アミノ基"},
    {"id":"塩素","name":"クロロベンゼン","key":"塩素","kind":"芳香族・中間体","normal":5,"draft":5,"pt":6,"state":"候補","note":"現行生成点キー：塩素"},
    {"id":"スルホ基","name":"ベンゼンスルホン酸","key":"スルホ基","kind":"芳香族・中間体","normal":3,"draft":4,"pt":2,"state":"候補","note":"現行生成点キー：スルホ基"},
    {"id":"ビニル基","name":"スチレン","key":"ビニル基","kind":"芳香族・中間体","normal":5,"draft":3,"pt":6,"state":"候補","note":"現行生成点キー：ビニル基"},
    {"id":"スルホン酸塩","name":"ベンゼンスルホン酸ナトリウム","key":"スルホン酸塩","kind":"水層・塩","normal":6,"draft":10,"pt":15,"state":"候補","note":"現行生成点キー：スルホン酸塩。水層分離時のみ確定点として計上。"},
    {"id":"アセトキシ基","name":"酢酸フェニル","key":"アセトキシ基","kind":"芳香族・中間体","normal":9,"draft":9,"pt":8,"state":"候補","note":"現行生成点キー：アセトキシ基"},
    {"id":"メトキシカルボニル基","name":"安息香酸メチル","key":"メトキシカルボニル基","kind":"芳香族・中間体","normal":17,"draft":17,"pt":8,"state":"候補","note":"現行生成点キー：メトキシカルボニル基"},
    {"id":"アセトアミド基","name":"アセトアニリド","key":"アセトアミド基","kind":"芳香族・中間体","normal":13,"draft":7,"pt":8,"state":"候補","note":"現行生成点キー：アセトアミド基"},
    {"id":"フェノキシド塩","name":"ナトリウムフェノキシド","key":"フェノキシド塩","kind":"水層・塩","normal":6,"draft":6,"pt":18,"state":"候補","note":"現行生成点キー：フェノキシド塩。水層分離時のみ確定点として計上。"},
    {"id":"カルボン酸塩","name":"安息香酸ナトリウム","key":"カルボン酸塩","kind":"水層・塩","normal":7,"draft":10,"pt":16,"state":"候補","note":"現行生成点キー：カルボン酸塩。水層分離時のみ確定点として計上。"},
    {"id":"ジアゾニウム基","name":"ベンゼンジアゾニウム塩","key":"ジアゾニウム基","kind":"芳香族・中間体","normal":10,"draft":8,"pt":14,"state":"候補","note":"現行生成点キー：ジアゾニウム基"},
    {"id":"アニリン塩酸塩","name":"アニリン塩酸塩","key":"アニリン塩酸塩","kind":"水層・塩","normal":8,"draft":7,"pt":16,"state":"候補","note":"現行生成点キー：アニリン塩酸塩。水層分離時のみ確定点として計上。"},
    {"id":"クメンヒドロペルオキシド","name":"クメンヒドロペルオキシド","key":"クメンヒドロペルオキシド","kind":"芳香族・中間体","normal":9,"draft":10,"pt":15,"state":"候補","note":"現行生成点キー：クメンヒドロペルオキシド"},
    {"id":"アセトン","name":"アセトン","key":"アセトン","kind":"芳香族・中間体","normal":22,"draft":25,"pt":30,"state":"候補","note":"現行生成点キー：アセトン"},
    {"id":"酸塩化物基","name":"安息香酸クロリド","key":"酸塩化物基","kind":"芳香族・中間体","normal":7,"draft":7,"pt":10,"state":"候補","note":"現行生成点キー：酸塩化物基"},
    {"id":"ジメチルアミノ基","name":"N,N-ジメチルアニリン","key":"ジメチルアミノ基","kind":"芳香族・中間体","normal":11,"draft":8,"pt":10,"state":"候補","note":"現行生成点キー：ジメチルアミノ基"},
    {"id":"アニリンブラック","name":"アニリンブラック","key":"アニリンブラック","kind":"高分子","normal":15,"draft":12,"pt":32,"state":"候補","note":"現行生成点キー：アニリンブラック"},
    {"id":"PET","name":"PET","key":"PET","kind":"高分子","normal":20,"draft":35,"pt":60,"state":"候補","note":"現行生成点キー：PET"},
    {"id":"ポリスチレン","name":"ポリスチレン","key":"ポリスチレン","kind":"高分子","normal":18,"draft":25,"pt":55,"state":"候補","note":"現行生成点キー：ポリスチレン"},
    {"id":"スチレン-DVB架橋樹脂","name":"スチレン-DVB架橋樹脂","key":"スチレン-DVB架橋樹脂","kind":"高分子","normal":28,"draft":32,"pt":60,"state":"候補","note":"現行生成点キー：スチレン-DVB架橋樹脂"},
    {"id":"陽イオン交換樹脂","name":"陽イオン交換樹脂","key":"陽イオン交換樹脂","kind":"高分子","normal":36,"draft":45,"pt":95,"state":"候補","note":"現行生成点キー：陽イオン交換樹脂"},
    {"id":"陰イオン交換樹脂","name":"陰イオン交換樹脂","key":"陰イオン交換樹脂","kind":"高分子","normal":36,"draft":50,"pt":100,"state":"候補","note":"現行生成点キー：陰イオン交換樹脂"},
    {"id":"スチレン-ブタジエンゴム","name":"スチレン-ブタジエンゴム","key":"スチレン-ブタジエンゴム","kind":"高分子","normal":15,"draft":20,"pt":30,"state":"候補","note":"現行生成点キー：スチレン-ブタジエンゴム"},
    {"id":"アラミド繊維","name":"アラミド繊維","key":"アラミド繊維","kind":"高分子","normal":45,"draft":55,"pt":100,"state":"候補","note":"現行生成点キー：アラミド繊維"},
    {"id":"アゾ染料","name":"アゾ染料","key":"アゾ染料","kind":"芳香族・中間体","normal":42,"draft":50,"pt":75,"state":"候補","note":"現行生成点キー：アゾ染料"},
    {"id":"フェノール樹脂","name":"フェノール樹脂","key":"フェノール樹脂","kind":"高分子","normal":24,"draft":26,"pt":75,"state":"候補","note":"現行生成点キー：フェノール樹脂"},
    {"id":"メチルオレンジ酸型","name":"メチルオレンジ酸型","key":"メチルオレンジ酸型","kind":"芳香族・中間体","normal":55,"draft":70,"pt":90,"state":"候補","note":"現行生成点キー：メチルオレンジ酸型"},
    {"id":"メチルオレンジ","name":"メチルオレンジ","key":"メチルオレンジ","kind":"芳香族・中間体","normal":100,"draft":75,"pt":95,"state":"候補","note":"現行生成点キー：メチルオレンジ"},
    {"id":"無水フタル酸","name":"無水フタル酸","key":"無水フタル酸","kind":"芳香族・中間体","normal":24,"draft":28,"pt":28,"state":"候補","note":"現行生成点キー：無水フタル酸"},
    {"id":"フェノールフタレイン","name":"フェノールフタレイン","key":"フェノールフタレイン","kind":"芳香族・中間体","normal":45,"draft":65,"pt":60,"state":"候補","note":"現行生成点キー：フェノールフタレイン"},
    {"id":"シクロヘキサン","name":"シクロヘキサン","key":"シクロヘキサン","kind":"芳香族・中間体","normal":6,"draft":4,"pt":4,"state":"候補","note":"現行生成点キー：シクロヘキサン"},
    {"id":"シクロヘキサノン","name":"シクロヘキサノン","key":"シクロヘキサノン","kind":"芳香族・中間体","normal":12,"draft":14,"pt":14,"state":"候補","note":"現行生成点キー：シクロヘキサノン"},
    {"id":"アジピン酸","name":"アジピン酸","key":"アジピン酸","kind":"芳香族・中間体","normal":18,"draft":40,"pt":40,"state":"候補","note":"現行生成点キー：アジピン酸"},
    {"id":"ε-カプロラクタム","name":"ε-カプロラクタム","key":"ε-カプロラクタム","kind":"芳香族・中間体","normal":18,"draft":15,"pt":16,"state":"候補","note":"現行生成点キー：ε-カプロラクタム"},
    {"id":"6-ナイロン","name":"6-ナイロン","key":"6-ナイロン","kind":"高分子","normal":30,"draft":36,"pt":60,"state":"候補","note":"現行生成点キー：6-ナイロン"},
    {"id":"6,6-ナイロン","name":"6,6-ナイロン","key":"6,6-ナイロン","kind":"高分子","normal":36,"draft":45,"pt":65,"state":"候補","note":"現行生成点キー：6,6-ナイロン"},
    {"id":"PPS樹脂","name":"PPS樹脂","key":"PPS樹脂","kind":"高分子","normal":28,"draft":32,"pt":55,"state":"候補","note":"現行生成点キー：PPS樹脂"},
    {"id":"PSS","name":"PSS","key":"PSS","kind":"高分子","normal":28,"draft":32,"pt":55,"state":"候補","note":"現行生成点キー：PSS"},
    {"id":"ポリアゾメチン","name":"ポリアゾメチン","key":"ポリアゾメチン","kind":"高分子","normal":38,"draft":40,"pt":67,"state":"候補","note":"現行生成点キー：ポリアゾメチン"},
    {"id":"クレゾール樹脂","name":"クレゾール樹脂","key":"クレゾール樹脂","kind":"高分子","normal":28,"draft":28,"pt":67,"state":"候補","note":"現行生成点キー：クレゾール樹脂"},
    {"id":"ベンズアルデヒド系フェノール樹脂","name":"ベンズアルデヒド系フェノール樹脂","key":"ベンズアルデヒド系フェノール樹脂","kind":"高分子","normal":26,"draft":26,"pt":67,"state":"保留","note":"現行生成点キー：ベンズアルデヒド系フェノール樹脂"},
    {"id":"p-ジクロロベンゼン","name":"p-ジクロロベンゼン","key":"p-ジクロロベンゼン","kind":"芳香族・中間体","normal":15,"draft":15,"pt":15,"state":"候補","note":"現行生成点キー：p-ジクロロベンゼン"},
    {"id":"サリチルアルデヒド","name":"サリチルアルデヒド","key":"サリチルアルデヒド","kind":"芳香族・中間体","normal":10,"draft":12,"pt":12,"state":"候補","note":"現行生成点キー：サリチルアルデヒド"},
    {"id":"テレフタルアルデヒド","name":"テレフタルアルデヒド","key":"テレフタルアルデヒド","kind":"芳香族・中間体","normal":12,"draft":14,"pt":14,"state":"候補","note":"現行生成点キー：テレフタルアルデヒド"},
    {"id":"サリチル酸","name":"サリチル酸","key":"サリチル酸","kind":"芳香族・中間体","normal":18,"draft":18,"pt":30,"state":"候補","note":"現行生成点キー：サリチル酸"},
    {"id":"サリチル酸メチル","name":"サリチル酸メチル","key":"サリチル酸メチル","kind":"芳香族・中間体","normal":21,"draft":21,"pt":26,"state":"候補","note":"現行生成点キー：サリチル酸メチル"},
    {"id":"スチレンスルホン酸","name":"スチレンスルホン酸","key":"スチレンスルホン酸","kind":"芳香族・中間体","normal":10,"draft":16,"pt":16,"state":"候補","note":"現行生成点キー：スチレンスルホン酸"},
    {"id":"スチレンスルホン酸ナトリウム","name":"スチレンスルホン酸ナトリウム","key":"スチレンスルホン酸ナトリウム","kind":"水層・塩","normal":12,"draft":21,"pt":20,"state":"候補","note":"現行生成点キー：スチレンスルホン酸ナトリウム。水層分離時のみ確定点として計上。"},
    {"id":"臭素","name":"ブロモベンゼン","key":"臭素","kind":"芳香族・中間体","normal":5,"draft":5,"pt":5,"state":"候補","note":"現行生成点キー：臭素"},
    {"id":"compound:ベンゼン","name":"ベンゼン","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":0,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:o-キシレン","name":"o-キシレン","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":11,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:m-キシレン","name":"m-キシレン","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":11,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:p-キシレン","name":"p-キシレン","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":11,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:o-フェニレンジアミン","name":"o-フェニレンジアミン","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":18,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:m-フェニレンジアミン","name":"m-フェニレンジアミン","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":18,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:p-フェニレンジアミン","name":"p-フェニレンジアミン","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":18,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:2,4,6-トリブロモフェノール","name":"2,4,6-トリブロモフェノール","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":18,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:スルファニル酸","name":"スルファニル酸","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":21,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:o-ジビニルベンゼン","name":"o-ジビニルベンゼン","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":15,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:m-ジビニルベンゼン","name":"m-ジビニルベンゼン","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":15,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:p-ジビニルベンゼン","name":"p-ジビニルベンゼン","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":16,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:スルホ基を持つジアゾ化合物","name":"スルホ基を持つジアゾ化合物","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":24,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:アセトフェノン","name":"アセトフェノン","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":0,"state":"保留","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:アセチルサリチル酸","name":"アセチルサリチル酸","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":40,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:テレフタル酸ジクロリド","name":"テレフタル酸ジクロリド","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":28,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:テレフタル酸ジクロリド（位置省略）","name":"テレフタル酸ジクロリド（位置省略）","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":28,"state":"保留","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:フタル酸","name":"フタル酸","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":20,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:イソフタル酸","name":"イソフタル酸","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":20,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:テレフタル酸","name":"テレフタル酸","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":20,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:o-クレゾール","name":"o-クレゾール","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":14,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:m-クレゾール","name":"m-クレゾール","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":14,"state":"保留","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:p-クレゾール","name":"p-クレゾール","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":14,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:ベンジルアルコール","name":"ベンジルアルコール","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":10,"state":"保留","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:m-アセトキシ安息香酸","name":"m-アセトキシ安息香酸","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":20,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:p-アセトキシ安息香酸","name":"p-アセトキシ安息香酸","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":20,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:m-ヒドロキシ安息香酸メチル","name":"m-ヒドロキシ安息香酸メチル","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":20,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:p-ヒドロキシ安息香酸メチル","name":"p-ヒドロキシ安息香酸メチル","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":20,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:m-ヒドロキシ安息香酸","name":"m-ヒドロキシ安息香酸","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":20,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:p-ヒドロキシ安息香酸","name":"p-ヒドロキシ安息香酸","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":20,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:エチルベンゼン","name":"エチルベンゼン","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":4,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:アセチルサリチル酸メチル","name":"アセチルサリチル酸メチル","key":"","kind":"芳香族・中間体","normal":null,"draft":null,"pt":28,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:サリチル酸ナトリウム","name":"サリチル酸ナトリウム","key":"","kind":"水層・塩","normal":null,"draft":null,"pt":26,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"},
    {"id":"compound:ナトリウムクレゾラート","name":"ナトリウムクレゾラート","key":"","kind":"水層・塩","normal":null,"draft":null,"pt":26,"state":"候補","note":"現行は個別固定点なし、または図鑑・新規候補。Ver.4.0の個別点を仮設定。"}
  ],
  "bonuses": [
    {"id":"反応生成臭素","name":"反応生成臭素","normal":5,"draft":5,"pt":5,"note":"現行の加点設定。二重計上・水層移行との重複を要検証。"},
    {"id":"クレゾール・キシレン合成加点","name":"クレゾール・キシレン合成加点","normal":2,"draft":2,"pt":2,"note":"現行の加点設定。二重計上・水層移行との重複を要検証。"},
    {"id":"塩素経由ボーナス","name":"塩素経由ボーナス","normal":5,"draft":5,"pt":5,"note":"現行の加点設定。二重計上・水層移行との重複を要検証。"},
    {"id":"スルホ基経由ボーナス","name":"スルホ基経由ボーナス","normal":8,"draft":8,"pt":8,"note":"現行の加点設定。二重計上・水層移行との重複を要検証。"},
    {"id":"フェノールの呈色","name":"フェノールの呈色","normal":4,"draft":4,"pt":4,"note":"現行の加点設定。二重計上・水層移行との重複を要検証。"},
    {"id":"銀鏡反応","name":"銀鏡反応","normal":4,"draft":4,"pt":4,"note":"現行の加点設定。二重計上・水層移行との重複を要検証。"},
    {"id":"指示薬確認","name":"指示薬確認","normal":5,"draft":7,"pt":7,"note":"現行の加点設定。二重計上・水層移行との重複を要検証。"},
    {"id":"by0","name":"水 H₂O","normal":3,"draft":3,"pt":3,"note":"通常の縮合・中和（実際に水が副生する場合）"},
    {"id":"by1","name":"水 H₂O（樹脂・縮合重合）","normal":3,"draft":3,"pt":3,"note":"フェノール系樹脂・PET・ポリアゾメチン・6,6-ナイロン"},
    {"id":"by2","name":"塩化ナトリウム NaCl","normal":4,"draft":4,"pt":4,"note":"PPS重合・該当する中和"},
    {"id":"by3","name":"臭化水素 HBr","normal":4,"draft":4,"pt":4,"note":"フェノールの臭素化"},
    {"id":"by4","name":"塩化水素 HCl","normal":5,"draft":5,"pt":5,"note":"酸塩化物を使う縮合"},
    {"id":"by5","name":"酢酸 CH₃COOH","normal":6,"draft":6,"pt":6,"note":"無水酢酸によるアセチル化を想定"},
    {"id":"by6","name":"亜硫酸ナトリウム Na₂SO₃","normal":6,"draft":6,"pt":6,"note":"アルカリ融解"},
    {"id":"by7","name":"窒素 N₂","normal":0,"draft":0,"pt":0,"note":"該当ルート未確定・現状は加点なし"},
    {"id":"by8","name":"二酸化炭素 CO₂","normal":0,"draft":0,"pt":0,"note":"該当ルート未確定・現状は加点なし"}
  ],
  "settings": {"multiCap":20,"selected":["D","F","G"]},
  "legacyPools": {"フェノール系":{"ヒドロキシ基":8,"塩素":4,"NaOH（塩基）":2,"HCl（酸）":2,"アセチル化":1,"フェノールの呈色":2,"フェノールの臭素化":1,"フェノール樹脂化":3,"アルカリ融解":2,"スルホ基":3,"メチル基":2},"ビニル系":{"ビニル基":9,"スルホ基":7,"スチレンの重合":4,"スチレン・DVB架橋共重合":4,"ブタジエンとの共重合":3,"第四級アンモニウム基導入":3},"クメン系":{"イソプロピル基":5,"酸化":6,"クメン法の開裂":5,"環の水素化":3,"ナイロン原料化":3,"ナイロン重合":3,"ホルミル基":5},"アニリン系":{"アミノ基":6,"ニトロ基":9,"スルホ基":5,"官能基の還元":1,"酸化":1,"ジアゾ化":5,"アゾカップリング":3,"N-メチル化":3,"ポリアゾメチン重合":2,"アラミド繊維化":3,"テレフタル酸の酸塩化物化":2},"カルボン酸系":{"カルボキシ基":8,"ホルミル基":8,"メチル基":5,"酸化":1,"NaOH（塩基）":1,"カルボン酸のエステル化":2,"PETの縮合重合":3,"脱水":3,"銀鏡反応":2,"アラミド繊維化":3,"テレフタル酸の酸塩化物化":1,"指示薬の縮合反応":3},"共通妨害":{"エーテル溶解":2,"純水希釈":2,"活性炭吸着":1,"触媒失活":3,"急冷":2}}
};
  const freezeDeep = obj => {
    if (obj && typeof obj === 'object' && !Object.isFrozen(obj)) {
      for (const x of Object.values(obj)) freezeDeep(x);
      Object.freeze(obj);
    }
    return obj;
  };
  freezeDeep(data);
  const cards = new Map(data.cards.map(c=>[c.id,c]));
  const decks = new Map(data.decks.map(d=>[d.id,d]));
  const pointsByName = new Map(data.points.map(p=>[p.name,p]));
  const pointsByKey = new Map(data.points.filter(p=>p.key).map(p=>[p.key,p]));
  const pointsById = new Map(data.points.map(p=>[p.id,p]));
  const bonusesById = new Map(data.bonuses.map(b=>[b.id,b]));
  const sum = obj => Object.values(obj).reduce((a,b)=>a+b,0);
  const assert = (condition,msg) => { if(!condition) throw new Error(msg); };
  const getCard = id => cards.get(id);
  function effectiveCardType(id){
    const c=cards.get(id); assert(c,'不明なカードID: '+id);
    return id==='c16'?'妨害＆反応':c.type;
  }
  function getPoint(value,{includeHeld=false}={}){
    const p=pointsById.get(value) ?? pointsByName.get(value) ?? pointsByKey.get(value);
    if(!p || (!includeHeld && p.state==='保留'))return undefined;
    return p.pt;
  }
  function getBonus(id){return bonusesById.get(id)?.pt;}
  function validSelection(ids,partial=false){
    return Array.isArray(ids) && (partial?ids.length<=3:ids.length===3) &&
      new Set(ids).size===ids.length && ids.every(id=>decks.has(id));
  }
  function buildCounts(ids){
    assert(validSelection(ids),'A〜Hから異なる3系統を選択してください');
    const counts=Object.create(null);
    for(const countsPart of [...ids.map(id=>decks.get(id).counts),data.common]){
      for(const [id,n] of Object.entries(countsPart)){
        assert(cards.has(id),'未登録カード: '+id);
        assert(Number.isInteger(n)&&n>=0,'不正な収録枚数: '+id);
        if(n) counts[id]=(counts[id]??0)+n;
      }
    }
    assert(sum(counts)===100,'総枚数が100枚ではありません');
    return counts;
  }
  // 100枚の個人山札のカード定義を展開。シャッフル・手札配布・ゲーム状態は既存エンジン側の責務。
  function buildPileDefinitions(ids){
    const counts=buildCounts(ids),fg=[],rx=[];
    for(const [id,n] of Object.entries(counts)){
      const card=getCard(id),type=effectiveCardType(id);
      const pile=type==='官能基'?fg:rx;
      for(let i=0;i<n;i++)pile.push({...card,effectiveType:type});
    }
    return {fg,rx,total:fg.length+rx.length};
  }
  function allCombinations(){
    const ids=[...decks.keys()], result=[];
    for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++)for(let k=j+1;k<ids.length;k++)result.push([ids[i],ids[j],ids[k]]);
    return result;
  }
  function validate(){
    assert(data.schemaVersion===1,'schemaVersion');
    assert(data.cards.length===51&&cards.size===51,'カード51件');
    assert(data.decks.length===8&&decks.size===8,'デッキ8種');
    assert(data.points.length===89&&pointsById.size===89&&pointsByName.size===89,'生成点89件');
    assert(data.points.filter(p=>p.state==='保留').length===5,'保留5件');
    assert(data.bonuses.length===16&&bonusesById.size===16,'加点16件');
    assert(data.commonTarget===10&&Object.keys(data.common).length===5&&Object.values(data.common).every(n=>n===2),'共通妨害10枚');
    assert(data.settings.multiCap===20,'多置換上限');
    const used=new Set();
    for(const deck of data.decks){
      assert(deck.target===30&&sum(deck.counts)===30,deck.id+'の枚数');
      for(const [id,n] of Object.entries(deck.counts)){
        assert(cards.has(id)&&Number.isInteger(n)&&n>=0,deck.id+'のカード枚数');
        if(n>0) used.add(id);
      }
    }
    for(const [id,n] of Object.entries(data.common)){
      assert(cards.has(id)&&cards.get(id).type==='妨害'&&n===2,'共通妨害の定義');used.add(id);
    }
    assert(used.size===46,'実収録46種類');
    for(const id of ['c01','c07','c19','c32','new50'])assert(!used.has(id),'未収録カードの混入: '+id);
    assert(effectiveCardType('c16')==='妨害＆反応'&&decks.get('A').counts.c16===1&&decks.get('C').counts.c16===1&&!data.common.c16,'アセチル化');
    assert(decks.get('E').counts.c05===3&&decks.get('G').counts.c10===8,'経路札枚数');
    const combos=allCombinations();assert(combos.length===56,'56通り');
    const results=combos.map(ids=>{
      const piles=buildPileDefinitions(ids),counts=buildCounts(ids);
      assert(piles.total===100&&piles.fg.length>=3&&piles.rx.length>=2,'山札・初期手札: '+ids.join(''));
      assert(piles.rx.filter(c=>c.type==='妨害').length===10,'共通妨害枚数');
      for(const [id,n] of Object.entries(counts))assert([...piles.fg,...piles.rx].filter(c=>c.id===id).length===n,'展開枚数');
      return {ids:ids.join(''),fg:piles.fg.length,rx:piles.rx.length,total:piles.total,afterInitialDeal:piles.total-5};
    });
    assert(!validSelection(['A','A','B'])&&!validSelection(['A','B','X'])&&!validSelection(['A','B'])&&!validSelection(['A','B','C','D']),'不正選択');
    assert(getPoint('ベンゼン')===0&&getPoint('フェノール')===12&&getPoint('ヒドロキシ基')===12,'0点・生成点');
    assert(getCard('c08').pt===5&&getPoint('クロロベンゼン')===6,'札点と生成点');
    assert(getPoint('アセトフェノン')===undefined&&getPoint('アセトフェノン',{includeHeld:true})===0,'保留の区別');
    assert(getPoint('陽イオン交換樹脂')===95&&getPoint('陰イオン交換樹脂')===100,'高分子点');
    return {ok:true,cardDefinitions:cards.size,activeCardKinds:used.size,decks:decks.size,pointEntries:data.points.length,heldEntries:5,bonusEntries:data.bonuses.length,combinations:results};
  }
  const api=Object.freeze({data,getCard,effectiveCardType,getPoint,getBonus,validSelection,buildCounts,buildPileDefinitions,allCombinations,validate});
  if(typeof module!=='undefined'&&module.exports){
    module.exports=api;
    if(require.main===module)console.log(JSON.stringify(validate(),null,2));
  }else root.AP_V4_CONFIG=api;
})(globalThis);
