'use strict';
const ReactionReader = (() => {
  const details = {
    '酸化': ['メチル基・ホルミル基のある環、単置換のクメン・アニリン・アニリン塩酸塩、またはシクロヘキサン系の中間体。','メチル基とホルミル基はすべてカルボキシ基に変わる。クメンはクメンヒドロペルオキシド、アニリン系はアニリンブラックになる。シクロヘキサンは1回でシクロヘキサノン、もう1回でアジピン酸になる。'],
    '官能基の還元': ['ニトロ基（–NO₂）のある環。','その環のニトロ基がすべてアミノ基（–NH₂）に変わる。続けてジアゾ化やN-メチル化に使える。'],
    'NaOH（塩基）': ['ヒドロキシ基、カルボキシ基、スルホ基、アニリン塩酸塩、塩素だけの環、または指示薬。','順にフェノキシド塩、カルボン酸塩、スルホン酸塩、アミノ基へ変換。クロロベンゼンはフェノールになる。指示薬では塩基性を確認し、初回は確認点を得る。'],
    'HCl（酸）': ['フェノキシド塩・カルボン酸塩・スルホン酸塩、アミノ基、または指示薬。','3種の塩はそれぞれヒドロキシ基・カルボキシ基・スルホ基に戻る。アミノ基はアニリン塩酸塩になる。指示薬では酸性を確認し、初回は確認点を得る。'],
    'クメン法の開裂': ['クメンを「酸化」してできるクメンヒドロペルオキシド単独の枠。生成物を置く空きも必要。','元の枠にアセトンが残り、別の枠にフェノールができる。フェノールには呈色や臭素化を使える。'],
    'アセチル化': ['ヒドロキシ基またはアミノ基のある環。','ヒドロキシ基はアセトキシ基に、アミノ基はアセトアミド基に変わる。どちらも「加水分解」で元の基に戻せる。'],
    'カルボン酸のエステル化': ['カルボキシ基（–COOH）のある環。カルボン酸塩なら先にHClで酸に戻す。','カルボキシ基がメトキシカルボニル基に変わる。「加水分解」でカルボキシ基に戻せる。'],
    '加水分解': ['アセトキシ基、メトキシカルボニル基、アセトアミド基のある環、または無水フタル酸。','各基は順にヒドロキシ基、カルボキシ基、アミノ基に戻る。無水フタル酸は隣り合うカルボキシ基2個のフタル酸に戻る。'],
    'フェノキシドのカルボキシ化': ['フェノキシド塩だけの環。フェノールにNaOHを使うと準備できる。','隣り合う位置にヒドロキシ基とカルボキシ基を持つサリチル酸になる。'],
    'フェノールの呈色': ['ヒドロキシ基があり、まだ呈色を確認していない化合物。','環の官能基を保ったまま確認済みとなり、4点と追加ドローを得る。同じ化合物への再確認はできない。'],
    '銀鏡反応': ['ホルミル基（–CHO）があり、まだ銀鏡反応を確認していない化合物。','アルデヒドを確認して4点と追加ドローを得る。ホルミル基は残るので、その後に「酸化」も使える。'],
    'フェノールの臭素化': ['ヒドロキシ基1個だけのフェノール環。','OHに対して両隣と向かいの3か所に臭素が付き、2,4,6-トリブロモフェノールになる。'],
    'ジアゾ化': ['アミノ基を持つ環。ニトロ基から始める場合は、先に「官能基の還元」を使う。','アミノ基がジアゾニウム基に変わる。対応する別の環を用意すると「アゾカップリング」につなげられる。'],
    'アゾカップリング': ['同じ陣地に、ジアゾニウム基だけの環とフェノールを1枠ずつ。別ルートではジアゾニウム基とスルホ基がパラ位置の環と、ジメチルアミノ基だけの環。','前者はアゾ染料、後者はメチルオレンジ酸型になる。いずれも2枠を1枠にまとめる。'],
    'PETの縮合重合': ['1つの環の向かい合う位置（パラ）にカルボキシ基が2個あるテレフタル酸。','その枠が高分子PETに変わる。ゲームでは別の原料カードを用意せず、この1枠で完成する。'],
    'スチレンの重合': ['ビニル基だけの環（スチレン）を同じ陣地に2枠。またはビニル基とスルホ基かスルホン酸塩を持つ1枠。','スチレン2枠ならポリスチレン（PS）1枠に合体する。スルホ基・スルホン酸塩を含むルートではPSSになる。'],
    'スチレン・DVB架橋共重合': ['ビニル基だけのスチレンと、ビニル基2個が向かい合うp-ジビニルベンゼンを別々の枠に用意。','2枠がスチレン-DVB架橋樹脂1枠になる。ここにスルホ基を付けると陽イオン交換樹脂、第四級アンモニウム基を導入すると陰イオン交換樹脂になる。'],
    'ブタジエンとの共重合': ['ビニル基1個だけのスチレン環。','スチレン-ブタジエンゴム（SBR）になる。ブタジエンはこの反応札が供給する。'],
    'テレフタル酸の酸塩化物化': ['カルボキシ基2個がパラ位置にあるテレフタル酸。','両方が酸塩化物基（–COCl）になり、テレフタル酸ジクロリドができる。「アラミド繊維化」の材料になる。'],
    'アラミド繊維化': ['テレフタル酸ジクロリドと、アミノ基2個がパラ位置にあるp-フェニレンジアミンを同じ陣地の別々の枠に用意。','2つの材料が合体し、アラミド繊維1枠になる。'],
    'フェノール樹脂化': ['同じ陣地にフェノール2枠、クレゾール2枠、またはフェノールとベンズアルデヒドを1枠ずつ。','2枠が合体する。組み合わせに応じてフェノール樹脂、クレゾール樹脂、ベンズアルデヒド系フェノール樹脂になる。'],
    '脱スルホン化': ['スルホ基（–SO₃H）のある環。塩になっていれば先にHClで戻す。','選んだ環のスルホ基がすべて外れる。他の官能基は元の位置に残る。'],
    '環の水素化': ['官能基の付いていないベンゼン環。自分の陣地に空きと未使用の環があれば、新しい環にも使える。','シクロヘキサンができる。点数を確定して枠を空けるか、中間体として残し「酸化」「ナイロン原料化」に進むかを選べる。'],
    '第四級アンモニウム基導入': ['「スチレン・DVB架橋共重合」で完成したスチレン-DVB架橋樹脂。','架橋樹脂が陰イオン交換樹脂に変わる。'],
    'N-メチル化': ['アミノ基を持つ環。','アミノ基をジメチルアミノ基に変える。単置換なら、別枠のスルホ基付きジアゾ環と組み合わせてメチルオレンジを狙える。'],
    '脱水': ['カルボキシ基2個が隣り合う位置（オルト）にあるフタル酸。','無水フタル酸になる。フェノール2枠と「指示薬の縮合反応」で使うか、「加水分解」でフタル酸に戻せる。'],
    '指示薬の縮合反応': ['同じ陣地に無水フタル酸1枠と、ヒドロキシ基だけのフェノール2枠。','3枠を1枠にまとめてフェノールフタレインが完成する。HClやNaOHで酸性・塩基性を確認できる。'],
    'ナイロン原料化': ['「環の水素化」で得点を確定せず、中間体として保持したシクロヘキサン。','ゲーム内では途中の工程を省いてε-カプロラクタムになる。「ナイロン重合」で6-ナイロンに進める。'],
    'ナイロン重合': ['ε-カプロラクタム、またはシクロヘキサンを2回酸化してできるアジピン酸。','ε-カプロラクタムなら6-ナイロン、アジピン酸なら6,6-ナイロンが完成する。'],
    'アルカリ融解': ['スルホン酸塩だけの環。スルホ基にNaOHを使うと準備できる。','フェノキシド塩になり、スルホ基経由のボーナスが付く。さらにHClを使うとフェノールになる。'],
    'PPS重合': ['同じ環に塩素を2個、向かい合う位置（パラ）に付けたp-ジクロロベンゼン。','選んだ1枠がPPS樹脂になる。'],
    'ポリアゾメチン重合': ['ホルミル基2個がパラ位置のテレフタルアルデヒドと、アミノ基2個がパラ位置のp-フェニレンジアミンを別々の枠に用意。','2枠が合体し、ポリアゾメチン1枠になる。'],
    'エーテル溶解': ['相手の環を1つ選ぶ。例としてトルエンは成功率100%、フェノールは75%、カルボン酸塩は25%、高分子は10%。','成功するとその環への官能基の付加と通常反応をロックする。失敗してもカードと行動を消費する。'],
    '純水希釈': ['相手の環を1つ選ぶ。フェノキシド塩やカルボン酸塩なら成功率100%、フェノールは50%、安息香酸は25%。','成功するとその環への官能基の付加と通常反応をロックする。失敗してもカードと行動を消費する。'],
    '活性炭吸着': ['相手の陣地にある環を1つ選ぶ。効果はその環の持ち主にかかる。','対象プレイヤーが1ターンに使える官能基カードの上限が2枚から1枚になる。'],
    '触媒失活': ['相手の環を1つ選ぶ。高分子の材料がそろった環を狙える。','選んだ環から高分子を生成する反応を止める。架橋樹脂へのスルホ基導入も止まる。'],
    '急冷': ['相手の環を1つ選ぶ。','その環で通常反応ができなくなり、複数枠を使う反応の相方にも使えなくなる。']
  };
  function open(cards, rules, interference) {
    const root = document.getElementById('guide-list');
    root.innerHTML = '<div class="atlas-controls"><select aria-label="カードの種類"><option>すべて</option><option>反応カード</option><option>妨害カード</option><option>妨害＆反応カード</option><option>基本ルール</option></select><input type="search" aria-label="図鑑を検索" placeholder="カード名・使える対象・生成物で検索"></div><div class="atlas-grid" aria-label="検索結果"></div><article class="atlas-page" hidden></article><nav hidden><button type="button">一覧に戻る</button></nav>';
    const select = root.querySelector('select'), search = root.querySelector('input');
    const page = root.querySelector('article'), grid = root.querySelector('.atlas-grid');
    const nav = root.querySelector('nav'), back = nav.querySelector('button');
    let lastCard;
    const entries = cards.map(({name}) => {
      const jam = interference.includes(name);
      return {name, kind:name==='アセチル化'?'妨害＆反応カード':jam?'妨害カード':'反応カード', fields:[
        ...(jam?[['使える対象',details[name][0]],['使ったあと',details[name][1]]]:[['対象と条件',v4Tip(name)],['使用',name==='アセチル化'?'自分と相手が対象。保護した官能基は加水分解で戻せます。':'自分の盤面に使用。必要な試薬はカードに含みます。']]),
        ...(jam?[['効果時間','成功時は相手のターン1〜8回分。同じ妨害が重なると残り期間に加算される。']]:[])
      ]};
    });
    entries.push(...rules.map(([name,text])=>({name,kind:'基本ルール',fields:[['ルール',text]]})));
    const fold = text => text.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
    function showGrid(){
      page.hidden=true;
      nav.hidden=true;
      grid.hidden=false;
    }
    function showCard(entry,button){
      lastCard=button;
      grid.hidden=true;
      page.hidden=false;
      nav.hidden=false;
      page.replaceChildren();
      function line(tag,text){const el=document.createElement(tag);el.textContent=text;page.append(el);}
      line('small',entry.kind);
      line('h3',entry.name);
      for(const [label,body] of entry.fields){line('h4',label);line('p',body);}
      page.scrollTop=0;
      const heading=page.querySelector('h3');
      heading.tabIndex=-1;
      heading.focus({preventScroll:true});
    }
    back.onclick=()=>{showGrid();lastCard.focus({preventScroll:true});};
    function render(){
      const words = fold(search.value).trim().split(/\s+/);
      const matches = entries.filter(e=>(select.value==='すべて'||select.value===e.kind)&&words.every(w=>fold([e.kind,e.name,...e.fields.map(f=>f[1])].join(' ')).includes(w)));
      showGrid();
      grid.replaceChildren();
      for(const entry of matches){
        const button=document.createElement('button');
        button.type='button';
        button.dataset.kind=entry.kind;
        const kind=document.createElement('small'),name=document.createElement('strong');
        kind.textContent=entry.kind;
        name.textContent=entry.name;
        button.append(kind,name);
        button.onclick=()=>showCard(entry,button);
        grid.append(button);
      }
      if(!matches.length){
        const empty=document.createElement('p');
        empty.textContent='一致する項目がありません。カードの種類や検索語を変えてください。';
        grid.append(empty);
      }
      document.getElementById('guide-count').textContent=matches.length+'件';
      grid.scrollTop=0;
    }
    select.onchange=search.oninput=render;
    render();
  }
  return {open};
})();
