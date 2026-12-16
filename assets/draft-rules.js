'use strict';
const V4=globalThis.AP_V4_CONFIG;
V4.validate();
const v4Cards=Object.fromEntries(V4.data.cards.map(c=>[c.name,c]));
const v4Salts=new Set(V4.data.points.filter(x=>x.kind==='水層・塩').map(x=>x.name));
const v4Tips={
 c02:'メチル化（CH₃Cl・AlCl₃）。トルエンからキシレンへ。',c03:'プロペン・酸触媒でベンゼンをクメンにする。',c04:'ベンゼンのホルミル化（CO・HCl、AlCl₃・CuCl）。',c05:'空き位置に直接配置（ゲーム内の簡略操作）。メチル基・ホルミル基の酸化も選択可能。',c06:'混酸によるニトロ化。アセトアニリドでは保護基を利用。',c08:'Cl₂・FeCl₃で塩素化。PPSにはp体が必要。',c09:'スルホン化（発煙硫酸）。架橋樹脂には陽イオン交換能を付与。',c10:'空き位置にビニル基を直接配置（ゲーム内の簡略操作）。エチル基の脱水素も選択可能。',new48:'エチレン・酸触媒でエチル化。2か所の脱水素でDVBへ。',new49:'エチル基1個を脱水素（高温・酸化鉄系触媒、H₂脱離）。',new51:'スチレンスルホン酸ナトリウムのラジカル重合。分離前の塩が必要。',
 c11:'側鎖・アルデヒドの酸化、クメンの空気酸化、アニリンの酸化重合など。',c12:'ニトロ基をH₂・触媒で還元してアミノ基へ。',c13:'NaOH水溶液で中和または遊離。クロロベンゼンは高温高圧でフェノキシドへ。',c14:'塩酸で酸性化、またはアニリンを塩酸塩にする。',c15:'酸触媒でクメンヒドロペルオキシドを開裂。フェノール用の空き枠が必要。',c16:'妨害＆反応カード。無水酢酸で自分または相手のOH・NH₂を保護。酢酸が副生。',c17:'メタノール・酸触媒でカルボン酸をメチルエステルへ。',c18:'水・酸触媒・加熱、必要に応じて中和。エステルやアミドの保護を解除。',c20:'塩化鉄(III)水溶液で遊離のフェノール性OHを確認。追加ドロー。',c21:'アンモニア性硝酸銀でCHOを確認し追加ドロー。実際には酸化されるが、盤面は確認のみ。',c22:'フェノールと臭素水から2,4,6-トリブロモフェノール。',c23:'亜硝酸ナトリウム・塩酸、低温でジアゾ化。',c24:'低温でジアゾニウム塩とフェノール（弱塩基性）、またはスルファニル酸由来の塩とN,N-ジメチルアニリン（弱酸性）を結合。',c25:'テレフタル酸とエチレングリコールを加熱・縮合。',c26:'スチレン2枠を使うラジカル付加重合。',c27:'スチレンとp-ジビニルベンゼンをラジカル共重合。',c28:'スチレンと1,3-ブタジエンの乳化共重合。',c29:'テレフタル酸の両端を塩化チオニルで酸塩化物に変換。',c30:'テレフタル酸ジクロリドとp-フェニレンジアミンの縮合。',c31:'フェノール2枠またはクレゾール2枠とホルムアルデヒドを酸・塩基触媒で縮合。',c33:'ベンゼンをH₂・Ni触媒で水素化。',c34:'スチレン-DVB架橋樹脂をクロロメチル化し、トリメチルアミンで第四級化。',c35:'ホルムアルデヒド・ギ酸によるアニリンの還元的メチル化。',c36:'フタル酸を加熱して分子内脱水。',c37:'無水フタル酸とフェノール2枠を酸触媒で加熱・縮合。',c38:'シクロヘキサンの空気酸化→シクロヘキサノン→ヒドロキシルアミンでオキシム化→硫酸によるベックマン転位。',c39:'ε-カプロラクタムは加熱・開環重合。アジピン酸は同梱のヘキサメチレンジアミンと加熱・縮合。',c40:'ベンゼンスルホン酸Naと溶融NaOHからフェノキシドへ。',c41:'p-ジクロロベンゼンとNa₂Sを加熱、NaClが副生。',c42:'テレフタルアルデヒドとp-フェニレンジアミンの脱水縮合。ジアルデヒドの生成経路は未開放。'
};
function v4Tip(name){return v4Tips[v4Cards[name]?.id]??''}
function v4Scores(gen,draw,groups){
 for(const p of V4.data.points){gen[p.name]=p.pt;if(p.key)gen[p.key]=p.pt}
 for(const b of V4.data.bonuses)gen[b.id]=b.pt;
 for(const c of V4.data.cards)if(c.pt!==null)draw[c.name]=c.pt;
 for(const c of groups)if(Object.hasOwn(gen,c.name))c.pts=gen[c.name];
}
const DraftRules=(()=>{
 const phases=[V4.data.decks.map(d=>d.id)],limits=[3];
 const valid=(phase,a)=>phase===1&&Array.isArray(a)&&a.length<=3&&new Set(a).size===a.length&&a.every(id=>phases[0].includes(id));
 function finish(phase,a=[]){
   if(!valid(phase,a))throw Error('系統の選択が無効です');
   const left=phases[0].filter(id=>!a.includes(id)),r=[...a];
   while(r.length<3)r.push(left.splice(Math.floor(Math.random()*left.length),1)[0]);
   return r;
 }
 function contents(id){return Object.entries(id==='共通妨害'?V4.data.common:V4.data.decks.find(d=>d.id===id)?.counts??{}).map(([k,n])=>[V4.getCard(k).name,n])}
 function quantity(ids,name){return V4.buildCounts(ids)[v4Cards[name]?.id]??0}
 function deal(count,picks,draw,makeFG,reagents,shuffle){
   const piles={},hands=[];
   for(let p=1;p<=count;p++){
     const ids=picks[p],defs=V4.buildPileDefinitions(ids);
     const map=c=>{
       const fg=c.type==='官能基',base=fg?makeFG(c.name):reagents.find(r=>r.name===c.name);
       const obj={type:fg?'fg':'reagent',rarity:c.effectiveType,...base,name:c.name,id:c.id,category:c.effectiveType,tip:v4Tip(c.name)||base?.tip};
       if(fg)obj.pts=c.pt;
       if(c.id==='new48')obj.formula='–C₂H₅';
       return obj;
     };
     const fg=defs.fg.map(map),rx=defs.rx.map(map);
     shuffle(fg);shuffle(rx);hands.push([...fg.splice(-3),...rx.splice(-2)]);
     piles[p]={fg,rx,families:[...ids]};
   }
   return {hands,piles,fg:piles[1].fg,rx:piles[1].rx,total:100}
 }
 return {phases,limits,valid,finish,deal,contents,quantity}
})();
