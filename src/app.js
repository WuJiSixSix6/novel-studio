const $=id=>document.getElementById(id);
let p,tab='meta',idx=-1,dirty=false,local=false,changed=false,query='',timer;
let promptMode='write',draftText='',baselineReport=null,deltaRaw='',deltaOps=null,deltaAdvance=true;
const storeKey='longFiction.workbench.202612.v1:'+location.pathname;
const draftStoreKey=storeKey+':draft';
try{const saved=localStorage.getItem(storeKey);if(saved){p=parseProject(saved);local=true;changed=true}}catch{}
try{const savedDraft=localStorage.getItem(draftStoreKey);if(typeof savedDraft==='string')draftText=savedDraft}catch{}
if(!p)p=demo();
const notify=msg=>{clearTimeout(timer);$('toast').textContent=msg;timer=setTimeout(()=>$('toast').textContent='',4200)};

function saveDraftLocal(){
  try{localStorage.setItem(draftStoreKey,draftText)}catch{}
}
function refreshPersistenceLabel(){
  $('status').textContent=dirty?'有未保存的表单内容':(changed?(local?'已保留在此浏览器，请定期导出 JSON':'当前仅在内存中，请导出 JSON 备份'):(p.meta.name==='下雨要两个人 · 示例'?'示例档案 · 可直接体验或切换「爆款示例」':'请保留导出的文件，换设备可导入'));
}
function persist(){
  dirty=false;changed=true;
  try{localStorage.setItem(storeKey,JSON.stringify(p));local=true}catch{local=false}
  refreshPersistenceLabel();
}
function bullets(items){return items.length?'<ul>'+items.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>':'<p class="hint">当前没有记录需要处理。</p>'}

function genrePreview(){
  const f=$('genres');if(!f)return;
  let x=$('f_main')?.value||p.meta.main,y=$('f_sub')?.value||p.meta.sub;
  const list=[x,y].map(name=>genres.find(g=>g.name===name));
  f.innerHTML=(x===y&&list[0]?'<p class="notice">主、副类型重复，请换一个或不搭配。</p>':'')+
    list.map((g,i)=>!g?'':'<article><h3>'+(i?'副类':'主类')+' · '+esc(g.name)+'</h3>'+
      '<p>'+esc(g.goal)+'</p>'+
      '<p><b>爽感循环</b>　'+esc(g.coreLoop)+'</p>'+
      '<p><b>能力</b>　'+esc(g.skill)+'　｜　<b>情感</b>　'+esc(g.emotion)+'</p>'+
      '<details><summary>黄金三章爆款打法与首屏试排</summary>'+
        '<p><b>黄金三章</b>　'+esc(g.gold3)+'</p>'+
        '<p>'+openingPlan.get(g.name).map((v,n)=>['首屏　','回报　','再追　'][n]+esc(v)).join('<br>')+'</p>'+
      '</details>'+
      '<details><summary>毒点避坑与试写回查项</summary>'+
        '<p class="warn"><b>常见毒点</b>　'+esc(g.poison)+'</p>'+
        '<p>'+esc(g.hook)+'。</p>'+
        '<p>'+esc(g.loss)+'。'+esc(g.end)+'。</p>'+
        '<p><b>回查</b>　'+esc(g.check)+'</p>'+
      '</details></article>').join('')+
    '<p class="hint">可选单类型，也可让副类型改变主角获胜要付的代价。爽感循环、黄金三章与毒点提示仅进入作者核稿与规划/审稿指令。</p>';
}

function paceBox(p,a){
  const d=paceData(p,a),fmt=x=>x.toLocaleString('zh-CN');
  let t='按每章 '+fmt(+p.meta.target)+' 字，约需 '+fmt(d.plan)+' 章。若每卷 30 章，每三卷一个阶段，约 '+fmt(Math.ceil(d.plan/30))+' 卷、'+fmt(Math.ceil(d.plan/90))+' 个阶段。';
  let s='已登记字数的章节 '+fmt(d.recorded)+' / '+fmt(a.n-1)+'。';
  if(d.avg){
    s+='样本章均 '+fmt(Math.round(d.avg))+' 字。按这个均值写满计划章数，约 '+fmt(d.projected)+' 字。';
    if(d.projected<+p.meta.goal&&a.words<+p.meta.goal)s+='预计少 '+fmt(+p.meta.goal-d.projected)+' 字，维持章均需约 '+fmt(d.need)+' 章。';
  }
  if(!d.complete)s+='早期章节有缺项，估算仅供参考。';
  else if(d.recorded)s+=a.words>=+p.meta.goal?'已达到目标字数。':'按当前均值还需约 '+fmt(Math.max(0,d.need-d.recorded))+' 章。';
  return '<section><h3>篇幅估算</h3><p>'+t+'</p><p class="'+(d.avg&&d.projected<+p.meta.goal?'notice':'hint')+'">'+s+'</p><button data-tab="volumes">卷末交接</button></section>';
}

function renderMilestones(proj,a){
  const ms=milestoneData(proj,a),fmt=x=>x.toLocaleString('zh-CN');
  const cards=ms.items.map(item=>{
    const isNext=ms.nextMark&&ms.nextMark.id===item.id;
    const cls=item.reached?'done':isNext?'next':'';
    const badge=item.reached?(item.estimated?'按章估算已过':'已跨过'):isNext?'下一生死卡点':'待推进';
    const dist=item.reached
      ?(item.estimated?'第 '+item.chs+' 章已过（当前未登记章节字数，仅按章数估算）':(item.byWords?'已达 '+fmt(item.words)+' 字门槛':'已完成第 '+item.chs+' 章门槛'))
      :(item.byWords?'字数卡点：距 '+fmt(item.words)+' 字还差 '+fmt(item.wordLeft)+' 字（参考约 '+item.chs+' 章）':'距此卡点约 '+item.chLeft+' 章 / '+fmt(item.wordLeft)+' 字');
    return '<div class="ms-item '+cls+'"><div class="row split"><strong>'+esc(item.label)+'</strong><span class="tag '+(item.reached?'good':isNext?'hot':'')+'">'+badge+'</span></div><p class="hint">'+esc(dist)+'</p><p>'+esc(item.goal)+'</p></div>';
  }).join('');
  return '<div class="row split"><h3>商业连载生死卡点</h3><span class="tag">'+esc(ms.platform)+'</span></div><p class="hint">'+esc(ms.note)+'</p><div class="milestones">'+cards+'</div>';
}

function milestonePreview(){
  const box=$('milestones');if(!box)return;
  const pf=$('f_platform')?.value||p.meta.platform;
  box.innerHTML=renderMilestones({...p,meta:{...p.meta,platform:pf}},analyze(p));
}

function growthBoard(a){
  const people=new Map();
  for(const g of a.lines){if(!people.has(g.role))people.set(g.role,[]);people.get(g.role).push(g)}
  return '<section><div class="row split"><h3>第 '+a.n+' 章之前 · 人物近况</h3><span class="tag">'+people.size+' 人或团队 · '+a.lines.length+' 条变化线</span></div><div class="grid">'+[...people].map(([role,rows])=>'<div class="box"><strong>'+esc(role)+'</strong>'+rows.map(g=>'<p class="hint">'+esc(g.axis+' · '+g.topic+' ｜ '+g.ch+' 章 · '+g.step)+'</p><p>'+esc(g.result)+'</p>'+(arcDue(g,a.n)?'<span class="tag hot">该检验了</span>':'')).join('')+'<button data-character="'+esc(role)+'">查看此人历程</button></div>').join('')+'</div><small>这里展示各条线的最新记录。下方可查历史、追加变化。</small></section>';
}

function growthRow(r,currentLines){
  const n=+p.meta.next,latest=currentLines.has(r);
  const hot=latest&&arcDue(r,n);
  return {
    heading:arcTitle(r),
    tag:'第 '+r.ch+' 章 · '+r.step+' · '+(+r.ch>=n?'尚未到达':latest?hot?'需检验':'当前':'历史'),
    hot,txt:r.action+'\n→ '+r.result,
    more:r.src+' · 可用 '+(r.who||'仅作者')+(r.future?' · 作者计划 '+r.future:'')+(r.due?' · 第 '+r.due+' 章检验':'')
  };
}

function moodChartSvg(rows){
  const pts=rows.map(l=>({ch:l.ch,mood:l.mood||'未标记',hook:l.hook||'未标记',val:moodScore[l.mood||'未标记']})).filter(x=>x.val!==null);
  if(!pts.length)return '<p class="hint">在下方登记章节的「情绪张力位」与「章尾钩子」后，此处将自动绘制近十章追读情绪心电图。</p>';
  const W=560,H=140,padL=68,padR=24,padT=18,padB=28;
  const xAt=i=>pts.length===1?(padL+W-padR)/2:padL+(W-padL-padR)*(i/(pts.length-1));
  const yAt=v=>padT+(H-padT-padB)*(1-(v-1)/5);
  const grid=[
    [6,'大爆高光'],[5,'小爽兑现'],[4,'悬念拉满'],[3,'稳步推进'],[2,'余韵换气'],[1,'蓄力压抑']
  ].map(([v,lbl])=>'<line x1="'+padL+'" y1="'+yAt(v)+'" x2="'+(W-padR)+'" y2="'+yAt(v)+'" stroke="#e1e8e2" stroke-dasharray="3,3"/><text x="'+(padL-6)+'" y="'+(yAt(v)+4)+'" text-anchor="end" font-size="11" fill="#546d66">'+lbl+'</text>').join('');
  const poly=pts.map((pt,i)=>xAt(i).toFixed(1)+','+yAt(pt.val).toFixed(1)).join(' ');
  const dots=pts.map((pt,i)=>{
    const cx=xAt(i).toFixed(1),cy=yAt(pt.val).toFixed(1);
    const fill=pt.val>=5?'#af5937':pt.val===1?'#4d6b7a':'#1b554a';
    return '<circle cx="'+cx+'" cy="'+cy+'" r="5" fill="'+fill+'" stroke="#fffefa" stroke-width="2"><title>第 '+esc(pt.ch)+' 章 · '+esc(pt.mood)+' / '+esc(pt.hook)+'</title></circle>'+
      '<text x="'+cx+'" y="'+(H-8)+'" text-anchor="middle" font-size="11" fill="#31524a">第'+esc(pt.ch)+'章</text>';
  }).join('');
  return '<div class="chart"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="近十章情绪张力波形图">'+grid+
    (pts.length>1?'<polyline fill="none" stroke="#1b554a" stroke-width="2.5" points="'+poly+'"/>':'')+dots+'</svg>'+
    '<p class="hint">理想爆款波形为“有呼吸的锯齿波”：蓄力压抑（低谷）→ 悬念拉满 → 小爽/大爆高光（峰值）→ 余韵换气。避免长平直线或连续三章纯压抑。</p></div>';
}

function reviewBox(project){
  const {n,from,notes,rows}=reviewWindow(project);
  if(n===1)return '<section><h3>从第一章开始记录</h3><p>每章记清决定者、回报、情绪张力位与章尾钩子。积累后在这里自动生成近十章追读情绪心电图与节奏预警。</p></section>';
  const lines=rows.map(l=>'<tr><td>'+esc(l.ch)+'</td><td>'+esc(l.actor||'—')+'</td><td>'+esc(l.gain||'—')+'</td><td>'+esc(l.mood&&l.mood!=='未标记'?l.mood:'—')+'</td><td>'+esc(l.hook&&l.hook!=='未标记'?l.hook:'—')+'</td><td>'+esc(l.used||'—')+'</td><td>'+esc(l.consequence||'—')+'</td></tr>');
  return '<section><h3>最近十章的追读节奏与情绪波形</h3><p class="hint">第 '+from+'–'+(n-1)+' 章，已登记 '+rows.length+' / '+(n-from)+' 章。自动检测连续三章同回报、同决定者、同章尾钩、连续憋屈压抑、连续平淡无钩及连续大爆过载。</p>'+
    moodChartSvg(rows)+
    (lines.length?'<div style="overflow:auto"><table class="checks"><thead><tr><th>章</th><th>决定者</th><th>回报</th><th>情绪位</th><th>章尾钩</th><th>线索/期待</th><th>后果</th></tr></thead><tbody>'+lines.join('')+'</tbody></table></div>':'')+
    (notes.length?'<div class="notice">'+bullets(notes)+'</div>':'<p class="okbox">近十章节奏与线索引用未触发连续重复或劝退预警。</p>')+'</section>';
}

function saveTrialText(t,g){
  const body=sampleText(t,g);
  const blob=new Blob(['\uFEFF'+body],{type:'text/plain;charset=utf-8'});
  const link=document.createElement('a');link.href=URL.createObjectURL(blob);
  link.download='试读稿-'+Date.now()+'.txt';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),5000);
  notify('已请求下载 '+g.toUpperCase()+' 稿，请在自己的记录中标明版本。');
}

function trialBox(){
  return '<section><h3>对照一处修改</h3><p>保留一份原稿，只改书名、简介、首屏或某一场戏。把共同文字分在改动前后。保存后可分别下载纯文本给试读者。下载内容只有共用前文、所选版本和共用后文。</p><p class="hint">两组分别跟踪同来源、同观察时长、已能读到相同章节的人。只计按顺序到达的去重人数。未知留空，零人填 0。单组也能用。不要填读者身份信息。记录仅保存在项目中，不进入写作资料。</p><details><summary>看一个反例 · 以下为虚构演算</summary>'+
    trialSummary({basis:yesCompare,aseen:'100',astart:'60',athree:'48',aten:'36',bseen:'100',bstart:'80',bthree:'40',bten:'28'})+
    '<p>两批各 100 人。B 多 20 人开读，到第十章反而少 8 人。复读 B 的简介，先查它有没有许下正文未提供的体验。</p></details></section>';
}

function field(t,r,[k,title,type,required]){
  const id='f_'+k,v=r[k]??'',label='<span>'+title+(required?' *':'')+'</span>';
  const tag=type==='area'?'<textarea rows="3" id="'+id+'">'+esc(v)+'</textarea>':Array.isArray(type)?'<select id="'+id+'">'+type.map(o=>'<option '+(v===o?'selected':'')+'>'+esc(o)+'</option>').join('')+'</select>':'<input id="'+id+'" '+(type==='num'?'inputmode="numeric" ':'')+'value="'+esc(v)+'">';
  return '<label class="'+(type==='area'||(t!=='meta'&&['key','who','time','name'].includes(k))?'full':'')+'">'+label+tag+'</label>';
}

function form(t){
  const item=t==='meta'?p.meta:p[t][idx]||{};
  return '<section id="edit"><h3>'+(t==='meta'?'准备下一章（含爆款定位）':(idx<0?'新增':'编辑')+'记录')+'</h3><div class="grid">'+schema[t].map(f=>field(t,item,f)).join('')+'</div><div class="actions"><button class="primary" data-action="commit">保存'+(t==='meta'?'项目设置':'记录')+'</button>'+(t!=='meta'&&idx>=0?'<button data-action="cancel">取消编辑</button><button class="warn" data-action="del">删除此条</button>':'')+'<small>* 必填</small></div></section>';
}

function home(){
  const a=analyze(p),m=p.meta,num=x=>x.toLocaleString('zh-CN'),paid=p.clues.filter(c=>state(c,a.n)==='已回收').length;
  const alerts=[...a.due,...a.err,...dueList(a),...reviewWindow(p).notes];
  return '<div class="stats">'+
    [['待写章号',a.n],['已登记字数',a.words],['已兑 / 总期待线索',paid+' / '+p.clues.length],['待看提醒',alerts.length]].map(([k,v])=>'<div>'+k+'<b>'+num(v)+'</b></div>').join('')+
    '</div><div class="meter"><div style="width:'+Math.min(100,a.words*100/+m.goal)+'%"></div></div>'+
    '<p class="hint">目标 '+num(+m.goal)+' 字。仅累计待写章以前、已填字数的章节记录。留空与未登记的章节不计入。'+(m.name==='下雨要两个人 · 示例'?' 当前示例只演示几条记录，没有填入实际书稿字数；点击顶部「爆款示例」可查看带完整十章情绪波形与期待账本的《赊账典当行》。':'')+'</p>'+
    '<div class="pair">'+form('meta')+'<div>'+
      '<section><h3>本章需处理</h3>'+bullets(alerts)+
        '<div class="actions end"><button data-tab="clues">查伏笔与期待</button><button data-tab="growth">查成长</button><button data-tab="draft">正文体检</button><button class="primary" data-tab="packet">AI 协作与资料 →</button></div>'+
      '</section>'+
      '<section id="milestones">'+renderMilestones(p,a)+'</section>'+
      paceBox(p,a)+
      '<section><h3>本书的题材组合与爆款打法</h3><div id="genres"></div></section>'+
      '<section><h3>高质量爆款 AI 七步闭环</h3><ol><li><b>立项与定边界</b>：填好主副题材、一句话卖点、核心爽感循环、毒点红线与本章推进边界并保存。</li><li><b>出爆款节拍</b>：去「AI 协作与资料」复制「1 · 本章爆款节拍」指令（防剧透），先审抑扬曲线和章尾钩。</li><li><b>限知执笔</b>：复制「2 · 限知正文执笔」交给大模型写稿，严格守住视角边界与去 AI 味红线。</li><li><b>本地离线体检</b>：把初稿贴进「正文体检」页，秒扫 AI 腔、大模型指纹、段落墙、视角越界与疑似剧透，可锁定基线对比精修进步。</li><li><b>去 AI 味与对白打磨</b>：用「3 · 去 AI 味爆款精修」与「4 · 人物声音与对白打磨」拉齐画面感与角色区分度。</li><li><b>连续性与毒点双审</b>：用「5 · 连续性+毒点双审」核对全量设定与商业留存红线。</li><li><b>自动建档推进</b>：用「6 · 章后 JSON 档案抽取」转成结构化增量，在工作台勾选审核一键入库并推进下一章！</li></ol></section>'+
    '</div></div>';
}

const help={
  trials:'先保存样稿，再下载单版 TXT。可暂时留空统计字段。点“查看或编辑”补录结果，原稿和反馈会随项目 JSON 备份。',
  growth:'每条线固定人物、方向、追踪问题，按发生章追加。建议用“追加变化”带入同一问题。开书前填 0。只用已发生的事实，未来安排放在下次检验。填写检验章号后，到期会提醒，直到同一条线出现更新。',
  volumes:'每卷一条，填写已完成的最后一章。用名字、物件、伏笔编号标检索词。生成资料会取最近卷和项目筛选词命中的旧卷，全部只进作者区。',
  facts:'一条只记一个字段。开书前的设定填生效章 0。旧状态持续到第 7 章，第 8 章改变，就把旧条截止章设为 7，另建一条从 8 生效。「规则」「声音」与最近 2 章新状态会优先保留在写作资料中，防止被筛选词误滤。可用视角留空仅作者可见。',
  logs:'每章一条，记录到章末。填写「情绪张力位」与「章尾钩子」即可自动绘制近十章情绪心电图并检测憋屈/平淡/疲劳风险。也可以通过「AI 协作与资料」页的章后 JSON 抽取功能自动回填。',
  clues:'同时管理推理伏笔与爆款情绪期待（类型可选：伏笔线索 / 情绪期待 / 悬念谜团 / 关系承诺 / 规则限制）。实际章号、回收动作和后果三项齐全，且该章已在待写章之前，才计已回收。'
};

let shownRows=60;
function list(t){
  const trail=t==='clues'?reviewWindow(p).trail:null;
  const currentLines=t==='growth'?new Set(growthAt(p,+p.meta.next)):null;
  const data=p[t].map((r,i)=>({r,i})).filter(({r})=>!query||Object.values(r).join(' ').toLowerCase().includes(query.toLowerCase()));
  data.sort((a,b)=>t==='trials'?b.i-a.i:t==='clues'?+a.r.lo-+b.r.lo:t==='facts'?+b.r.from-+a.r.from:+b.r.ch-+a.r.ch);
  $('list').innerHTML='<p class="hint">匹配 '+data.length+' / '+p[t].length+' 条</p>'+data.slice(0,shownRows).map(({r,i})=>{
    let heading,tag,txt,more,hot=false;
    if(t==='trials'){heading=r.name;tag=r.change+' · '+r.verdict;txt=[r.prediction,r.source].filter(Boolean).join('\n');more=[r.facts,r.next].filter(Boolean).join('\n')}
    if(t==='facts'){heading=r.key;tag=r.kind+' · '+r.from+' 章起'+(r.to?'，至 '+r.to+' 章':'');txt=r.value;more='可用 '+(r.who||'仅作者')+' · '+r.src+(r.note?' · 作者注 '+r.note:'')}
    if(t==='growth')({heading,tag,txt,more,hot}=growthRow(r,currentLines));
    if(t==='volumes'){heading=r.name;tag='至第 '+r.ch+' 章'+(+r.ch>=+p.meta.next?' · 尚未到达':'');txt=r.closed+'\n未结　'+r.pending;more=[r.tags,r.src,r.future].filter(Boolean).join(' · ')}
    if(t==='logs'){
      heading='第 '+r.ch+' 章 · '+r.time;
      tag=(r.words?r.words+' 字':'未填字数')+(r.mood&&r.mood!=='未标记'?' · '+r.mood:'');
      txt=[r.summary,r.actor,r.gain==='未标记'?'':r.gain,r.hook&&r.hook!=='未标记'?'钩子:'+r.hook:'',r.used,r.consequence].filter(Boolean).join(' · ');
      more='可用 '+(r.who||'仅作者')+(r.note?' · '+r.note:'');
    }
    if(t==='clues'){
      heading=r.code+' · 〔'+(r.kind||'伏笔线索')+'〕'+r.name;
      tag=state(r,+p.meta.next);
      hot=!['已回收','待埋','跟进中'].includes(tag);
      txt='首埋 '+r.plant+' · 计划 '+r.lo+'–'+r.hi+' 章'+(r.remind?' · 提醒 '+r.remind:'')+'\n'+r.visible+'\n→ '+r.use;
      more=[r.history,r.paid?'实际第 '+r.paid+' 章':'',r.proof,r.effect].filter(Boolean).join(' · ');
    }
    return '<article><div class="row"><strong>'+esc(heading)+'</strong><span class="tag '+(hot?'hot':'')+'">'+esc(tag)+'</span></div><p>'+esc(txt)+'</p><p class="hint">'+esc(more)+'</p>'+(trail?trailDetails(r,trail):'')+(t==='trials'?trialSummary(r)+['a','b'].map(g=>(g==='a'?r.first:r.second)?'<button class="mini" data-sample="'+i+'" data-group="'+g+'">下载 '+g.toUpperCase()+' 稿</button>':'').join(''):'')+'<button class="mini" data-edit="'+i+'">查看或编辑</button>'+(t==='growth'?'<button class="mini" data-follow="'+i+'">追加变化</button>':'')+'</article>';
  }).join('')+(data.length>shownRows?'<button data-action="more">再看 60 条 · 剩余 '+(data.length-shownRows)+'</button>':'');
}

function deltaPreviewHtml(){
  if(!deltaOps)return '';
  const okCount=deltaOps.filter(o=>o.ok).length;
  const checkedCount=deltaOps.filter(o=>o.ok&&o.selected!==false).length;
  return '<div class="box"><div class="row split"><strong>解析预览：共 '+deltaOps.length+' 条变更（通过 '+okCount+' 条 · 已选 '+checkedCount+' 条）</strong><span class="hint">请逐条核对后再勾选入库</span></div>'+
    deltaOps.map(op=>'<div class="op-row '+(op.ok?'':'err')+'"><input type="checkbox" data-op="'+esc(op.id)+'" '+(op.ok&&op.selected!==false?'checked':'')+' '+(op.ok?'':'disabled')+'><div><div class="row"><strong>'+esc(op.label)+'</strong><span class="tag '+(op.ok?'good':'bad')+'">'+(op.ok?'校验通过':'错误：'+esc(op.err))+'</span></div><p class="hint">'+esc(op.detail)+'</p></div></div>').join('')+
    '<div class="actions end"><label class="inline-check"><input type="checkbox" id="deltaAdvance" '+(deltaAdvance?'checked':'')+'>入库后自动推进到第 '+(+p.meta.next+1)+' 章（清空旧任务与筛选词）</label>'+
    '<button class="primary" data-action="applyDelta">确认入库已选变更</button><button data-action="clearDelta">清空预览</button></div></div>';
}

function packet(){
  const {writer,editor}=packets(p);
  const curMode=promptModes.find(m=>m.id===promptMode)||promptModes[1];
  const promptText=buildPrompt(p,curMode.id,{draft:draftText});
  return '<section><div class="row split"><h3>AI 七步爆款协作指令工厂</h3><span class="tag '+(curMode.safe?'good':'hot')+'">'+(curMode.safe?'防剧透安全 · 可直接发正文助手':'含作者核稿信息 · 仅审稿/归档/规划')+'</span></div>'+
    '<p class="hint">'+esc(curMode.desc)+(draftText?' ｜ 已自动挂载「正文体检」中的当前草稿（约 '+draftText.length+' 字）':' ｜ 如需精修、对白打磨、双审或章后抽取，可先在「正文体检」粘贴本章正文')+'</p>'+
    '<div class="pills">'+promptModes.map(m=>'<button data-pmode="'+m.id+'" class="'+(m.id===curMode.id?'selected':'')+'">'+esc(m.name)+'</button>').join('')+'</div>'+
    '<textarea class="packet" id="promptBox" readonly>'+esc(promptText)+'</textarea>'+
    '<div class="actions end"><button class="primary" data-copy="promptBox">复制当前指令包</button><button data-export="promptBox">下载指令 TXT</button><button data-tab="draft">前往正文体检粘贴草稿</button></div></section>'+
    '<section><h3>章后 JSON 增量一键回填</h3><p class="hint">将「6 · 章后 JSON 档案抽取」让 AI 输出的 JSON（可直接带 ```json 代码块）贴在下方，解析校验并人工勾选后批量写入事实、章节记录、人物成长与伏笔。</p>'+
    '<textarea rows="5" id="deltaInput" placeholder="粘贴 AI 抽取的章后 JSON 增量块...">'+esc(deltaRaw)+'</textarea>'+
    '<div class="actions end"><button class="primary" data-action="parseDelta">解析并校验增量</button><button data-pmode="extract">切换至第 6 步抽取指令</button></div>'+
    deltaPreviewHtml()+'</section>'+
    '<div class="notice">下方保留原始双栏资料：仅左侧写作资料按视角严格筛选（强制保留规则、人物声音与最近 2 章状态），右侧作者核稿资料含剧透。</div>'+
    '<div class="pair">'+[['writer','写作资料 · '+p.meta.pov,writer],['editor','作者核稿 · 含未公开信息',editor]].map(([key,title,s])=>'<section><h3>'+esc(title)+'</h3><p class="hint">第 '+esc(p.meta.next)+' 章　/　约 '+s.length+' 字符</p><textarea class="packet" id="'+key+'" readonly>'+esc(s)+'</textarea><div class="actions"><button class="primary" data-copy="'+key+'">复制本栏</button><button data-export="'+key+'">下载本栏 TXT</button></div></section>').join('')+'</div>';
}

function draftLab(){
  const rep=lintDraft(draftText,{project:p,target:p.meta.target,pov:p.meta.pov});
  const scoreClass=rep.empty?'':rep.score>=85?'good':rep.score>=65?'hot':'bad';
  const diff=compareDrafts(baselineReport,rep);
  let resultHtml='<p class="hint">粘贴 AI 生成或手写的第 '+esc(p.meta.next)+' 章正文，即可离线零依赖完成去 AI 味、大模型句式指纹、手机端段落呼吸感、对话占比、限知视角越界、疑似越权剧透与首尾钩子诊断。草稿会自动暂存本浏览器，刷新不丢失（不写入项目 JSON）。</p>';
  if(!rep.empty){
    const hitRows=rep.hits.map(h=>'<tr><td><span class="tag '+(['限知视角越界','章尾说教升华','首屏劝退开头'].includes(h.cat)?'bad':'hot')+'">'+esc(h.cat)+'</span></td><td><b>'+esc(h.term)+'</b></td><td>'+h.count+'</td><td>'+esc(h.sample)+'</td><td>'+esc(h.tip)+'</td></tr>').join('');
    const diffHtml=diff?'<div class="'+(diff.scoreDelta>=0?'okbox':'notice')+'"><div class="row split"><strong>精修前后对比（相对已锁定基线）</strong><button class="mini" data-action="clearBaseline">清除基线</button></div><p>综合分 <b>'+diff.scoreBefore+' → '+diff.scoreAfter+'（'+(diff.scoreDelta>=0?'+':'')+diff.scoreDelta+'）</b> ｜ 病灶命中 <b>'+diff.hitsBefore+' → '+diff.hitsAfter+' 处</b> ｜ 段落墙 <b>'+diff.wallsBefore+' → '+diff.wallsAfter+' 段</b> ｜ 字数 '+diff.wordsBefore+' → '+diff.wordsAfter+'</p></div>':'';
    const spoilerHtml=rep.spoilerAlerts.length?'<div class="notice"><strong>疑似限知越界 / 剧透预检（本地匹配非本视角私有事实）</strong>'+bullets(rep.spoilerAlerts.map(s=>'正文出现「'+s.phrase+'」，但事实「'+s.factKey+'」当前仅对【'+s.who+'】可见（'+s.src+'）。请核查 '+p.meta.pov+' 是否有权得知。'))+'</div>':'';
    resultHtml=diffHtml+'<div class="stats">'+
      '<div>综合体检分<b class="'+(rep.score<65?'warn':'')+'">'+rep.score+' / 100</b><span class="tag '+scoreClass+'">'+esc(rep.grade)+'</span></div>'+
      '<div>有效字数<b>'+rep.words.toLocaleString('zh-CN')+'</b><small>目标 '+Number(p.meta.target).toLocaleString('zh-CN')+' 字</small></div>'+
      '<div>对话占比 / 段均<b>'+(rep.stats.dialogueRatio*100).toFixed(0)+'% / '+rep.stats.avgPara+'字</b><small>最长段 '+rep.stats.maxPara+' 字 · 段落墙 '+rep.stats.wallParas+' 段</small></div>'+
      '<div>AI 味与越界命中<b>'+rep.hits.reduce((s,h)=>s+h.count,0)+' 处</b><small>副词 '+rep.stats.advPerK.toFixed(1)+' · 明喻 '+rep.stats.similePerK.toFixed(1)+'/千字</small></div>'+
    '</div>'+
    '<div class="grid">'+
      '<div class="box"><b>去 AI 味与指纹：'+rep.breakdown.ai+' / 48</b><div class="meter"><div style="width:'+Math.round(rep.breakdown.ai*100/48)+'%"></div></div></div>'+
      '<div class="box"><b>移动端可读性：'+rep.breakdown.read+' / 32</b><div class="meter"><div style="width:'+Math.round(rep.breakdown.read*100/32)+'%"></div></div></div>'+
      '<div class="box"><b>首尾钩子与篇幅：'+rep.breakdown.hook+' / 20</b><div class="meter"><div style="width:'+Math.round(rep.breakdown.hook*100/20)+'%"></div></div></div>'+
    '</div>'+
    spoilerHtml+
    '<div class="'+(rep.score>=85?'okbox':'notice')+'"><strong>优先修改建议</strong>'+bullets(rep.suggestions)+'</div>'+
    (rep.hits.length?'<h3>AI 腔 / 大模型指纹 / 视角越界命中明细</h3><div style="overflow:auto"><table class="checks"><thead><tr><th>类别</th><th>命中项</th><th>次数</th><th>原句定位</th><th>修改方向</th></tr></thead><tbody>'+hitRows+'</tbody></table></div>':'<p class="okbox">未检出高频 AI 套词、大模型结构指纹、首屏科普、情绪播报、章尾说教或限知视角越界词。</p>')+
    ((rep.wallParas.length||rep.longParas.length||rep.longSentences.length||rep.repeatStarts.length)?'<h3>移动端排版与句式预警</h3>'+bullets([
      ...rep.wallParas.map(x=>'第 '+x.idx+' 段为段落墙（'+x.len+' 字，建议拆分为 2–3 段）：'+x.excerpt),
      ...rep.longParas.map(x=>'第 '+x.idx+' 段偏长（'+x.len+' 字，建议控制在 120 字内）：'+x.excerpt),
      ...rep.longSentences.map(x=>'超长句（'+x.len+' 字无句号/问号/叹号）：'+x.excerpt),
      ...rep.repeatStarts.map(x=>'第 '+x.from+'–'+x.to+' 段连续以「'+x.lead+'」开头，句式偏单调')
    ]):'')+
    '<div class="pair"><div><h3>首屏前 300 字检查</h3><p class="hint">'+(rep.openingBans.length?'<span class="tag bad">检出百科/劝退开头</span> ':'')+(rep.openingHasDialogue?'已有对话切入':'暂无对话')+' · '+(rep.openingHasDigitOrAnchor?'已有具体数字/时间锚点':'建议补充具体时间/数量锚点')+'</p><div class="slice">'+esc(rep.opening)+'</div></div>'+
    '<div><h3>章尾后 200 字钩子检查</h3><p class="hint">'+(rep.endingHasHook?'<span class="tag good">最后一段具备强钩子且无说教</span>':'<span class="tag bad">'+(rep.endingIsFlat?'检出泄气收尾词，建议改强钩子':'最后一段钩子偏弱或含说教总结')+'</span>')+'</p><div class="slice">'+esc(rep.ending)+'</div></div></div>'+
    '<div class="actions end"><button class="primary" data-jump-prompt="polish">带体检报告去「3 · 去 AI 味精修」→</button><button data-jump-prompt="dialogue">去「4 · 人物声音与对白打磨」→</button><button data-jump-prompt="review">带草稿去「5 · 连续性+毒点双审」→</button><button data-jump-prompt="extract">定稿去「6 · 章后 JSON 抽取」→</button></div>';
  }
  return '<section><h3>第 '+esc(p.meta.next)+' 章正文离线体检实验室（'+esc(p.meta.pov)+' 视角 · 目标 '+esc(p.meta.target)+' 字）</h3>'+
    '<textarea rows="10" id="draftInput" placeholder="在此粘贴本章正文草稿（完全在本地浏览器检测与暂存，不会联网上传）...">'+esc(draftText)+'</textarea>'+
    '<div class="actions end"><button class="primary" data-action="runLint">开始体检</button><button data-action="lockBaseline">锁定当前为精修前基线</button><button data-action="demoDraft">载入 AI 味示范病稿</button><button data-action="clearDraft">清空草稿</button></div></section>'+
    '<section>'+resultHtml+'</section>';
}

function show(){
  $('title').textContent=p.meta.name+'　/　第 '+p.meta.next+' 章';refreshPersistenceLabel();
  $('nav').innerHTML=Object.entries(menus).map(([t,label])=>'<button data-tab="'+t+'" class="'+(tab===t?'selected':'')+'">'+label+'</button>').join('');
  if(tab==='meta'){$('view').innerHTML=home();genrePreview();milestonePreview()}
  else if(tab==='packet')$('view').innerHTML=packet();
  else if(tab==='draft')$('view').innerHTML=draftLab();
  else{
    $('view').innerHTML=(tab==='growth'?growthBoard(analyze(p)):'')+(tab==='logs'?reviewBox(p):tab==='trials'?trialBox():'')+'<p class="help">'+help[tab]+'</p><div class="twin">'+form(tab)+'<div><input type="search" placeholder="搜索本页记录" id="match" value="'+esc(query)+'"><div id="list" class="list"></div></div></div>';
    list(tab);
  }
}

function allowLoss(){return !dirty||confirm('表单内容尚未保存。确定放弃本次编辑吗？')}
function go(t,i=-1){if(!allowLoss())return;if(t!==tab){query='';shownRows=60}tab=t;idx=i;dirty=false;show();if(i>=0)$('edit').scrollIntoView({block:'start'});else window.scrollTo(0,0)}

function commit(){
  const r=make(tab,schema[tab].map(([k])=>$('f_'+k).value.trim()));validate(tab,r);
  const key=rowID(tab,r);
  if(key&&p[tab].some((o,i)=>i!==idx&&rowID(tab,o)===key))throw Error('同章同一条线或编号已登记，请编辑原记录。');
  if(tab==='meta'){
    const moved=r.next!==p.meta.next||r.pov!==p.meta.pov;
    if(moved&&r.task===p.meta.task)r.task='';
    if(r.pov!==p.meta.pov&&r.style===p.meta.style)r.style='';
    if(moved&&r.keys===p.meta.keys)r.keys='';
    p.meta=r;
  }else if(idx<0)p[tab].push(r);
  else p[tab][idx]=r;
  deltaOps=null; // 项目记录变动后作废旧的增量索引，避免错位
  idx=-1;query='';persist();show();
  notify(local?'已保存到本浏览器，记得导出备份。':'仅保存在当前页面，请及时导出 JSON。');
}

function switchProject(next){
  if(!confirm('当前项目会被替换，未保存内容将丢失。确认已有备份并继续吗？'))return;
  p=next;deltaRaw='';deltaOps=null;baselineReport=null;persist();go('meta');notify('已载入项目');
}

function download(s,ext,label){
  const file=new Blob([s],{type:ext==='json'?'application/json':'text/plain;charset=utf-8'}),a=document.createElement('a');
  const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15);
  a.download=p.meta.name.replace(/[\\/:*?"<>|]/g,'_').slice(0,60)+'-第'+p.meta.next+'章-'+label+'-'+stamp+'.'+ext;
  a.href=URL.createObjectURL(file);document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}

document.addEventListener('change',e=>{
  if(['f_main','f_sub'].includes(e.target.id))genrePreview();
  if(e.target.id==='f_platform')milestonePreview();
  if(e.target.id==='deltaAdvance')deltaAdvance=!!e.target.checked;
  if(e.target.dataset?.op&&deltaOps){
    const target=deltaOps.find(o=>o.id===e.target.dataset.op);
    if(target)target.selected=!!e.target.checked;
  }
  if(e.target.id.startsWith('f_')){dirty=true;refreshPersistenceLabel()}
});
document.addEventListener('input',e=>{
  if(e.target.id==='match'){query=e.target.value.trim();shownRows=60;list(tab)}
  if(e.target.id==='draftInput'){draftText=e.target.value;saveDraftLocal()}
  if(e.target.id==='deltaInput'){deltaRaw=e.target.value}
  if(e.target.id.startsWith('f_')){dirty=true;refreshPersistenceLabel()}
});

document.addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  try{
    if(d.tab)return go(d.tab);
    if(d.pmode){promptMode=d.pmode;if(tab!=='packet')return go('packet');show();return}
    if(d.jumpPrompt){if($('draftInput')){draftText=$('draftInput').value;saveDraftLocal()}promptMode=d.jumpPrompt;return go('packet')}
    if(d.sample!==undefined){if(dirty)throw Error('请先保存或取消正在编辑的记录。');saveTrialText(p.trials[+d.sample],d.group);return}
    if(d.edit!==undefined)return go(tab,+d.edit);
    if(d.character!==undefined){query=d.character;$('match').value=query;list('growth');$('match').scrollIntoView({block:'start'});return}
    if(d.follow!==undefined){if(!allowLoss())return;const old=p.growth[+d.follow];idx=-1;dirty=false;show();for(const k of ['role','axis','topic','who'])$('f_'+k).value=old[k];$('f_step').value='尝试';dirty=true;refreshPersistenceLabel();$('edit').scrollIntoView({block:'start'});return}
    if(d.copy){const fld=$(d.copy);try{await navigator.clipboard.writeText(fld.value);notify('已复制本栏')}catch{fld.focus();fld.select();notify('已选中，请按 Ctrl+C 复制。')}return}
    if(d.export){
      const label=d.export==='writer'?'写作资料':d.export==='editor'?'作者核稿含剧透':'AI指令-'+promptMode;
      download('\uFEFF'+$(d.export).value,'txt',label);return;
    }
    switch(d.action){
      case 'more':shownRows+=60;list(tab);break;
      case 'fresh':switchProject(blank());break;
      case 'hit':switchProject(blockbuster());break;
      case 'sample':switchProject(demo());break;
      case 'race':switchProject(race());break;
      case 'load':$('upload').click();break;
      case 'save':if(dirty)throw Error('请先保存表单，再导出项目。');download(JSON.stringify(p,null,2),'json','项目');changed=false;refreshPersistenceLabel();notify('已请求导出，请确认下载文件。');break;
      case 'commit':commit();break;
      case 'cancel':go(tab);break;
      case 'del':if(idx>=0&&confirm('确认删除这一条记录吗？')){p[tab].splice(idx,1);deltaOps=null;persist();go(tab)}break;
      case 'runLint':if($('draftInput')){draftText=$('draftInput').value;saveDraftLocal()}show();notify('已完成本地正文体检');break;
      case 'lockBaseline':{
        if($('draftInput')){draftText=$('draftInput').value;saveDraftLocal()}
        const cur=lintDraft(draftText,{project:p,target:p.meta.target,pov:p.meta.pov});
        if(cur.empty)throw Error('请先粘贴初稿再锁定对比基线。');
        baselineReport=cur;show();notify('已锁定当前初稿（'+cur.score+' 分）为精修对比基线');break;
      }
      case 'clearBaseline':baselineReport=null;show();notify('已清除对比基线');break;
      case 'demoDraft':draftText=sampleAiDraft();saveDraftLocal();show();notify('已载入 AI 味示范病稿，请查看下方体检报告');break;
      case 'clearDraft':draftText='';baselineReport=null;saveDraftLocal();show();notify('已清空草稿');break;
      case 'parseDelta':
        if($('deltaInput'))deltaRaw=$('deltaInput').value;
        deltaOps=parseDelta(deltaRaw,p);show();notify('解析完成：共 '+deltaOps.length+' 条变更，请核对勾选后入库。');break;
      case 'applyDelta':{
        if(!deltaOps)throw Error('请先解析 JSON 增量。');
        const selectedIds=deltaOps.filter(o=>o.ok&&o.selected!==false).map(o=>o.id);
        const res=applyDelta(p,deltaOps,{selectedIds,advance:deltaAdvance});
        p=res.project;deltaRaw='';deltaOps=null;persist();show();
        notify('已成功入库 '+res.applied+' 条记录'+(deltaAdvance?'，并推进到第 '+p.meta.next+' 章':'')+(res.warnings.length?'（另有 '+res.warnings.length+' 条核对提醒）':''));
        break;
      }
      case 'clearDelta':deltaRaw='';deltaOps=null;show();break;
    }
  }catch(err){alert(err.message)}
});

$('upload').addEventListener('change',async e=>{
  const f=e.target.files[0];if(!f)return;
  try{switchProject(parseProject((await f.text()).replace(/^\uFEFF/,'')))}
  catch(err){alert('导入失败，原项目未变。'+err.message)}
  finally{e.target.value=''}
});
window.addEventListener('beforeunload',e=>{if(dirty||(!local&&changed)){e.preventDefault();e.returnValue=''}});
show();
