'use strict';
const v4Info=[
 ['万能・派生合成','塩を確定するか、樹脂まで育てるか','BCDE','スルホン酸 → Na塩 → アルカリ融解 → フェノキシド → HClでフェノール。途中で分離すると続きは作れない。Bで原料、Cでアゾ染料、Dで塩基、Eで指示薬を補う。',['フェノール','フェノール樹脂']],
 ['複数生成','クメン法で2つの生成物を獲得','ACE','クメン → 空気酸化 → ヒドロペルオキシド → 酸開裂。空き枠を確保しよう。Aで呈色、Cで染料、Eで酸化札を補える。',['クメン','アセトン','フェノール','フェノール樹脂']],
 ['染料・多段階合成','ニトロ基を還元し染料へ','ABDEF','ニトロベンゼン → アニリン → ジアゾ化。A・Bのフェノールと結合。Dのスルホ基でメチルオレンジ、Eとアラミド、Fで還元札を補う。単独では酸化札がない。',['アニリン','アゾ染料','アラミド繊維']],
 ['機能性高分子','p体からPPS、架橋樹脂からイオン交換樹脂','ACG','p-ジクロロベンゼン → PPS。置換位置が重要。Aで塩の利用、Cでスルファニル酸、Gで架橋樹脂を用意。',['PPS樹脂','陽イオン交換樹脂','陰イオン交換樹脂']],
 ['確定得点・縮合重合','側鎖を酸化して塩やPETへ','ACFH','トルエン → 安息香酸 → Na塩。p-キシレン → テレフタル酸 → PET。o体ではPETを作れない。Aで指示薬、Cでアラミド、F・Hで酸化を補う。',['安息香酸ナトリウム','PET']],
 ['確認反応','銀鏡反応で追加ドローを狙う','CEH','ベンゼン → ベンズアルデヒド → 安息香酸。銀鏡確認は酸化札を使う前に。Cに還元札、E・Hに酸化札を供給。ジアルデヒドの経路が未開放のためポリアゾメチンは到達不可。',['ベンズアルデヒド','安息香酸']],
 ['付加重合','エチル基を脱水素してスチレンへ','DEA','スチレン2枠でPS。エチル基2個を別々に脱水素してp-DVBを準備。PSS用の塩には他系統のNaOHが必要。Dで交換樹脂、E・Aで塩の得点を補える。',['スチレン','ポリスチレン','スチレン-ブタジエンゴム','PSS']],
 ['多段階合成','環の水素化からナイロンへ','EFG','シクロヘキサンを保持し、原料化でラクタムへ。酸化を2回行うとアジピン酸へ。途中確定すると合成終了。E・Fの酸化札で補完し、Gには塩基を供給。',['ε-カプロラクタム','6-ナイロン','6,6-ナイロン']]
];
const DraftUI=(()=>{
 const dlg=document.createElement('dialog'),detail=document.createElement('dialog');
 dlg.id='apDraft';detail.id='apDetail';document.body.append(dlg,detail);
 dlg.oncancel=e=>e.preventDefault();
 let timer;
 function hide(){clearInterval(timer);detail.close();dlg.close()}
 // Pair keys are unordered. These hints never enter DraftRules or the match state.
 const features=['派生合成・確定得点・フェノール樹脂','フェノールとアセトンの生成','染料・多段階合成・高性能高分子','確定得点・PPS・イオン交換樹脂','安定得点・PET・縮合重合','銀鏡反応・酸化・連携合成','付加重合・共重合・大量得点','多段階合成・ナイロン生成'];
 const direct={AB:'フェノール供給と派生',AC:'フェノールでアゾ染料',AD:'スルホン化でフェノール',AE:'フェノールフタレイン',BC:'クメン法でアゾ染料原料',CD:'メチルオレンジ',CE:'アラミド繊維',CF:'ポリアゾメチン（連携候補）',DG:'イオン交換樹脂',EF:'アルデヒド酸化でカルボン酸'};
 const support={AF:'得点手段の補完',AG:'確定得点と付加重合',BE:'酸化カードの共有',BH:'酸化カードの共有',EG:'安定得点と高分子生成',EH:'酸化共有と序盤の得点',FH:'酸化カードの共有',GH:'異なる高分子の生成'};
 const plans=[
  ['ABD','フェノール入門デッキ',1,'初心者','フェノールの生成経路が豊富で、確定得点と高分子生成の両方を学べる。','フェノール樹脂、PPS樹脂','クメン法でフェノールを作り、フェノール樹脂の完成を目指す。','クメン → クメンヒドロペルオキシド → フェノール → フェノール樹脂','イソプロピル基でクメンを作り、空気酸化して酸で開裂。フェノールを別々の2枠にそろえ、フェノール樹脂化（ホルムアルデヒド）を使う。PPSは塩素をパラ位に2つ配置してPPS重合。'],
  ['AEG','安定得点＆高分子デッキ',2,'初心者〜中級者','塩による確定得点と高分子の大量得点を両立する。','PET、ポリスチレン、フェノール樹脂','カルボン酸塩やフェノキシドなどで得点を確定しながら、重合反応を狙う。','トルエン → 安息香酸 → 安息香酸ナトリウム','メチル基を酸化し、NaOHで中和。水層へ分離して得点を確定する。PETはp-キシレンを酸化し、テレフタル酸とエチレングリコールを縮合。ポリスチレンはスチレン2枠、フェノール樹脂はフェノール2枠が必要。'],
  ['DEG','機能性高分子デッキ',3,'中級者','ハロゲン・スルホ基系とビニル系の連携で、高得点の機能性高分子を生成する。','PPS樹脂、PET、陽イオン交換樹脂、陰イオン交換樹脂','カルボン酸塩で序盤の得点を確保し、終盤にイオン交換樹脂を完成させる。','スチレン＋DVB → 架橋樹脂 → イオン交換樹脂','別々の環にエチル基を1個と2個（パラ位）配置。3本の側鎖をそれぞれ脱水素してスチレンとp-DVBを架橋共重合する。陽イオン交換にはスルホ基、陰イオン交換には第四級アンモニウム基を導入。'],
  ['ABC','染料・樹脂コンボデッキ',3,'中級者','クメン法で生成したフェノールとアニリン系の反応を組み合わせる。','アゾ染料、フェノール樹脂','フェノールとジアゾニウム塩を準備し、アゾカップリングによる高得点を狙う。','アニリン → ジアゾニウム塩<br>ジアゾニウム塩＋フェノール → アゾ染料','ニトロベンゼンを還元してアニリンを作り、低温でジアゾ化（亜硝酸ナトリウムと塩酸）。別枠でクメンを酸化・酸開裂し、得たフェノールとアゾカップリングする。'],
  ['EFH','酸化・ナイロンデッキ',4,'中級者〜上級者','酸化反応を幅広く利用し、ナイロンなどの多段階合成を目指す。','6-ナイロン、6,6-ナイロン、PET','銀鏡反応やカルボン酸塩で得点を稼ぎながら、ナイロン合成に必要な中間体を準備する。','シクロヘキサン → シクロヘキサノン → ε-カプロラクタム → 6-ナイロン','ゲームでは中間工程を省略。環の水素化で得たシクロヘキサンを保持し、酸化せず「ナイロン原料化」でラクタムへ。「ナイロン重合」で開環重合する。酸化を2回使うとアジピン酸になり、同梱のヘキサメチレンジアミンと縮合して6,6-ナイロンへ。']
 ];
 // Immediate UI labels in the game's locale. Prose uses the existing language observer.
 const labels={
 ja:'デッキを3種類選択|おすすめ編成|選択決定|詳細|用語|直接連携|戦略補完|その他|この編成を選択|主なコンボ',
 en:'Choose 3 decks|Presets|Confirm|Details|Glossary|Direct link|Support|Other|Use this trio|Key combos',
 'zh-CN':'选择3种卡组|推荐组合|确认|详情|术语|直接联动|策略互补|其他|选择此组合|主要组合',
 ko:'덱 3개 선택|추천 조합|확정|상세|용어|직접 연계|전략 보완|기타|이 조합 선택|주요 콤보',
 es:'Elige 3 mazos|Ideas|Confirmar|Detalles|Glosario|Directa|Apoyo|Otras|Usar este trío|Combos',
 fr:'Choisir 3 decks|Sélections|Valider|Détails|Lexique|Lien direct|Soutien|Autres|Utiliser ce trio|Combos',
 de:'3 Decks wählen|Vorschläge|Bestätigen|Details|Glossar|Direkt|Ergänzung|Sonstige|Trio wählen|Kombos',
 pt:'Escolha 3 decks|Sugestões|Confirmar|Detalhes|Glossário|Direta|Apoio|Outras|Usar este trio|Combos',
 hi:'3 डेक चुनें|सुझाव|पुष्टि|विवरण|शब्दावली|सीधा मेल|पूरक|अन्य|यह समूह चुनें|मुख्य मेल',
 ar:'اختر ٣ مجموعات|اقتراحات|تأكيد|تفاصيل|مصطلحات|مباشر|تكامل|أخرى|اختر هذه التشكيلة|تركيبات'
 };
 const words=()=> (labels[document.documentElement.lang]||labels.ja).split('|');
 function summaryLinks(id){
   const partners=table=>Object.keys(table).filter(k=>k!=='CF'&&k.includes(id)).map(k=>k.replace(id,'')).join(' · ');
   const links=partners(direct);
   return links?'<span class="level0">◎ '+links+'</span>':'<span class="level1">○ '+partners(support)+'</span>';
 }
 function pair(a,b,both=false){
   const key=[a,b].sort().join('');
   const kind=direct[key]?0:support[key]?1:2;
   return '<span class="link level'+kind+'"><b>'+['◎','○','―'][kind]+' '+(both?key.split('').join('+'):b)+'</b> <span>'+(direct[key]||support[key]||words()[7])+'</span></span>';
 }
 function sheet(title,body){
   detail.innerHTML='<header><b>'+title+'</b><button>閉じる</button></header>'+body;
   detail.querySelector('button').onclick=()=>detail.close();
   if(!detail.open)detail.showModal();
   detail.scrollTop=0;
 }
 function glossary(){
   sheet(words()[4],'<dl>'+[
    ['確定得点','相手の妨害で減らされない点数。塩を水層へ分離すると確定する。'],
    ['高分子','複数の分子が結合した大きな分子。大量得点を狙える。'],
    ['◎ 直接連携','別のデッキで作った化合物を利用して新しい化合物を作ること。'],
    ['○ 戦略補完','異なる得点方法や共通の反応カードで互いの弱点を補うこと。'],
    ['― その他','特別な直接連携は少なくても自由に選べる。'],
    ['連携候補','必要な反応経路が未開放。C＋Fのポリアゾメチンはテレフタルアルデヒドをまだ作れない。']
   ].map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')+'</dl>');
 }
 const badge=id=>'<b class="token" style="--deck:'+V4.data.decks.find(d=>d.id===id).color+'">'+id+'</b>';
 function recommend(index,apply){
   const [ids,name,stars,level,feature,products,strategy,route,notes]=plans[index];
   sheet(words()[1],'<nav>'+plans.map(([set],i)=>'<button aria-pressed="'+(i===index)+'"><small>0'+(i+1)+'</small>'+set+'</button>').join('')+'</nav>'+
    '<h3>'+name+'</h3><div class="rating">'+[...ids].map(badge).join('')+' <span>'+'★'.repeat(stars)+'☆'.repeat(5-stars)+'</span> '+(index?level:'初心者おすすめ')+'</div><p>'+feature+'</p>'+
    '<dl><dt>主な生成物</dt><dd>'+products+'</dd><dt>基本戦略</dt><dd>'+strategy+'</dd><dt>基本コンボ（概要）</dt><dd>'+route+'</dd></dl>'+
    '<details><summary>必要な試薬・原料とゲーム内の手順</summary><p>'+notes+'</p></details><button class="apply">'+words()[8]+'</button>');
   detail.querySelectorAll('nav button').forEach((b,i)=>b.onclick=()=>recommend(i,apply));
   detail.querySelector('.apply').onclick=()=>{detail.close();apply([...ids])};
 }
 function inspect(d,i){
   const [type,short,,desc,names]=v4Info[i];
   sheet(d.id+'　'+d.name,'<p>'+type+'　'+short+'</p><p>'+desc+'</p><strong>相性</strong><p class="legend">◎ '+words()[5]+'　○ '+words()[6]+'　― '+words()[7]+'</p>'+
     V4.data.decks.filter(x=>x!==d).map(x=>pair(d.id,x.id)).join('')+
     '<p><strong>主な生成物（他系統との連携を含む）</strong></p><p>'+names.map(n=>n+' '+V4.getPoint(n)+'pt').join(' ／ ')+'</p><strong>収録 '+d.target+'枚</strong>'+Object.entries(d.counts).map(([id,n])=>{const c=V4.getCard(id);return '<div class="row"><small>'+V4.effectiveCardType(id)+'</small> '+c.name+' '+(c.pt===null?'':c.pt+'pt')+'<b>'+n+'枚</b></div>'}).join(''));
 }
 function show(phase,ms,count,seats,initial,send,back){
   hide();
   const seat=seats[0],ids=[...(initial[seat]||[])],online=ms!=null,w=words();
   let locked=false;
   dlg.innerHTML='<header><div class="heading"><button class="back">戻る</button><strong>'+seat+'P　'+w[0]+'</strong><output></output><button class="help">'+w[4]+' ?</button></div>'+
     '<div class="controls"><div class="slots"></div><b class="total" aria-live="polite"></b><button class="suggest">★ '+w[1]+'</button><button class="ok">'+w[2]+'</button></div></header>'+
     '<div class="key"><span class="level0">◎ '+w[5]+'</span><span class="level1">○ '+w[6]+'</span><span class="level2">― '+w[7]+'</span><small>30枚 × 3 ＋ 共通妨害10枚</small></div><section></section><footer></footer>';
   const $=s=>dlg.querySelector(s),ok=$('.ok');
   $('.back').hidden=online;$('.back').onclick=back;
   $('.help').onclick=glossary;
   $('.suggest').onclick=()=>recommend(0,change);
   function change(next){
     if(locked)return;
     ids.splice(0,ids.length,...next);paint();
     if(online)send(seat,[...ids],false);
   }
   function toggle(id){
     if(ids.includes(id))change(ids.filter(x=>x!==id));
     else if(ids.length<3)change([...ids,id]);
   }
   function paint(){
     const full=ids.length===3;
     ok.disabled=!full||locked;
     $('.total').textContent=ids.length+'/3';
     $('.slots').innerHTML=[0,1,2].map(i=>ids[i]?'<button>'+badge(ids[i])+' ×</button>':'<span>＋</span>').join('');
     $('.slots').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>toggle(ids[i]));
     dlg.querySelectorAll('.pick').forEach(b=>{
       const id=b.dataset.id,on=ids.includes(id);
       b.setAttribute('aria-pressed',on);b.disabled=!on&&full;
       const partners=ids.filter(x=>x!==id);
       b.querySelector('.links').innerHTML=partners.length&&!full?partners.map(x=>pair(id,x)).join(''):
         summaryLinks(id);
     });
     $('footer').innerHTML=full?'<strong>'+w[9]+'</strong>'+ids.flatMap((a,i)=>ids.slice(i+1).map(b=>pair(a,b,true))).join(''):'';
   }
   V4.data.decks.forEach((d,i)=>{
     const el=document.createElement('article');
     el.style.setProperty('--deck',d.color);
     el.innerHTML='<button class="pick" data-id="'+d.id+'"><span class="name">'+badge(d.id)+'<strong>'+d.name+'</strong></span><span class="feature">'+features[i].split('・').map(x=>'<span>'+x+'</span>').join('・')+'</span><span class="links"></span></button><button class="info">'+w[3]+' ›</button>';
     el.firstChild.onclick=()=>toggle(d.id);
     el.lastChild.onclick=()=>inspect(d,i);$('section').append(el);
   });
   function lock(){
     locked=true;detail.close();$('section').inert=true;$('.controls').inert=true;$('.help').disabled=true;ok.disabled=true;
   }
   ok.onclick=()=>{if(ok.disabled)return;ok.disabled=true;if(online){lock();ok.textContent='待機中'}send(seat,[...ids],true)};
   paint();dlg.showModal();
   if(online){
     const end=Date.now()+ms;
     function update(){
       const t=Math.max(0,Math.ceil((end-Date.now())/1000));
       $('output').textContent=t+'秒　不足分は自動選択';
       if(!t){clearInterval(timer);lock()}
     }
     timer=setInterval(update,250);update();
   }
 }
 function local(count,humans,start){
   const picks={};let seat=1;
   function next(){show(1,null,count,[seat],picks,(p,ids)=>{picks[p]=ids;if(seat<humans){seat++;next();return}for(let i=humans+1;i<=count;i++)picks[i]=DraftRules.finish(1);hide();start(picks)},()=>{if(seat===1)hide();else{seat--;next()}})}
   next();
 }
 function run(count,notify,complete){
   const picks={},locked=new Set(),end=Date.now()+30000;let active=true;
   function finish(){if(!active)return;active=false;clearTimeout(timeout);for(let p=1;p<=count;p++)picks[p]=DraftRules.finish(1,picks[p]);complete(picks)}
   const timeout=setTimeout(finish,30000);setTimeout(()=>{if(active)notify(1,end-Date.now())},0);
   return {pick(p,k,a,done){if(!active||locked.has(p)||!Number.isInteger(p)||p<1||p>count||!DraftRules.valid(k,a))return;if(Date.now()>=end)return finish();picks[p]=[...a];if(done===true&&a.length===3)locked.add(p);if(locked.size===count)finish()},cancel(){active=false;clearTimeout(timeout)}}
 }
 return {show,hide,local,run}
})();
