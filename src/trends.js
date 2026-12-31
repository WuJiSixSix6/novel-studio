'use strict';

// ============================================================
// 零依赖实时热点双通道采集引擎（仅限 Node.js CLI 使用，不影响离线工作台 CSP）
// 通道 A：通过 Node 原生 fetch 抓取公开榜单/公开 JSON/RSS/Atom 源（仅提取去敏元数据，绝不抓取正文）
// 通道 B：解析 AI Agent 联网调研或外部脚本生成的标准化 TREND-PACK-1 JSON
// ============================================================

const DEFAULT_TIMEOUT_MS=8000;
const DEFAULT_UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

function todayISO(now=new Date()){
  const d=now instanceof Date?now:new Date(now);
  return d.toISOString().slice(0,10);
}

function decodeHtml(s){
  return String(s??'')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1')
    .replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>')
    .replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g,' ')
    .replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g,(_,h)=>String.fromCharCode(parseInt(h,16)))
    .replace(/<[^>]+>/g,' ')
    .replace(/\s+/g,' ')
    .trim();
}

// 解析标准 RSS 2.0 / Atom 1.0 XML（零第三方依赖）
function parseFeedXml(xml,meta={}){
  const text=String(xml??'');
  const date=meta.date||todayISO();
  const platform=meta.platform||'公开订阅源';
  const board=meta.board||'上升飙升榜';
  const layer=meta.layer||'L1·平台微流派';
  const stage=meta.stage||'红利上升';
  const items=[];
  const blocks=[
    ...[...text.matchAll(/<item\b[\s\S]*?<\/item>/gi)].map(m=>m[0]),
    ...[...text.matchAll(/<entry\b[\s\S]*?<\/entry>/gi)].map(m=>m[0])
  ];
  const pickTag=(block,tag)=>{
    const m=block.match(new RegExp('<'+tag+'\\b[^>]*>([\\s\\S]*?)<\\/'+tag+'>','i'));
    return m?decodeHtml(m[1]):'';
  };
  const pickLink=block=>{
    const m1=block.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*\/?>/i);
    if(m1)return m1[1].trim();
    return pickTag(block,'link');
  };
  for(const block of blocks.slice(0,12)){
    const title=pickTag(block,'title');
    if(!title)continue;
    const desc=pickTag(block,'description')||pickTag(block,'summary')||pickTag(block,'content');
    const pub=pickTag(block,'pubDate')||pickTag(block,'updated')||pickTag(block,'published');
    const link=pickLink(block)||meta.url||'';
    const cats=[...block.matchAll(/<category\b[^>]*>([\s\S]*?)<\/category>/gi)].map(m=>decodeHtml(m[1])).filter(Boolean);
    let itemDate=date;
    if(pub){
      const parsed=new Date(pub);
      if(!Number.isNaN(parsed.getTime()))itemDate=todayISO(parsed);
    }
    items.push({
      date:itemDate,
      platform,
      board,
      layer,
      stage,
      topic:title.slice(0,48),
      heat:cats.length?('标签：'+cats.slice(0,3).join(' / ')):'实时订阅更新',
      hookPattern:(desc||title).slice(0,160),
      staleAvoid:meta.staleAvoid||'注意区分瞬时热度与长篇可持续结构，避免照搬表层设定',
      fitNote:meta.fitNote||'提取底层冲突与读者情绪切口，嫁接至本书已有规则',
      sourceUrl:link
    });
  }
  return items;
}

const PUA_RE=/[\uE000-\uF8FF]/;

// 从番茄小说公开分类榜 HTML 页面提取去敏结构化元数据（绝不提取正文、绝不向输出写入字体混淆乱码）
function parseFanqieRankHtml(html,meta={}){
  const text=String(html??'');
  const date=meta.date||todayISO();
  const tagName=meta.tag||'分类榜';
  const board=meta.board||'新书黑马榜';
  const platform=meta.platform||('番茄·'+tagName);
  const items=[];

  // 1. 尝试提取明文内嵌 JSON 条目（自动过滤含 Unicode PUA 字体混淆的简介）
  const jsonBlocks=[
    ...[...text.matchAll(/"book_name"\s*:\s*"([^"]{2,40})"[\s\S]{0,600}?"abstract"\s*:\s*"([^"]{8,260})"/g)],
    ...[...text.matchAll(/"bookName"\s*:\s*"([^"]{2,40})"[\s\S]{0,600}?"abstract"\s*:\s*"([^"]{8,260})"/g)]
  ];
  const readNumMatches=[...text.matchAll(/"read_count"\s*:\s*"?([0-9.]+万?)"?|"hot"\s*:\s*"?([0-9.]+万?)"?/g)];
  const catMatches=[...text.matchAll(/"category"\s*:\s*"([^"]{2,30})"/g)];

  const seen=new Set();
  let puaSkipped=0;
  jsonBlocks.forEach((m,i)=>{
    const rawTitle=m[1].replace(/\\u([0-9a-fA-F]{4})/g,(_,h)=>String.fromCharCode(parseInt(h,16)));
    const rawAbs=m[2].replace(/\\u([0-9a-fA-F]{4})/g,(_,h)=>String.fromCharCode(parseInt(h,16))).replace(/\\n/g,' ');
    if(PUA_RE.test(rawAbs)||PUA_RE.test(rawTitle)){puaSkipped++;return;}
    if(seen.has(rawTitle))return;
    seen.add(rawTitle);
    const cat=catMatches[i]?catMatches[i][1].replace(/\\u([0-9a-fA-F]{4})/g,(_,h)=>String.fromCharCode(parseInt(h,16))):tagName;
    const heatVal=readNumMatches[i]?(readNumMatches[i][1]||readNumMatches[i][2]):'';
    const topic=(cat||tagName)+' · 榜位#'+(items.length+1)+' 切口观测';
    const hookPattern=rawAbs.slice(0,120)+(rawAbs.length>120?'…':'');
    items.push({
      date,
      platform,
      board,
      layer:'L1·平台微流派',
      stage:board==='新书黑马榜'?'红利上升':'红海内卷',
      topic,
      heat:'榜位 #'+(items.length+1)+(heatVal?' ｜ 热度 '+heatVal:''),
      hookPattern:'公开榜单简介承诺模式参考（已去原名，仅观察读者期待）：'+hookPattern,
      staleAvoid:'严禁复用原书专有设定、人物名与事件链，仅提炼高概念反差与即时爽感机制',
      fitNote:'对照本书主副题材检查：首屏是否具备同等清晰的一句话期待？',
      sourceUrl:meta.url||''
    });
  });

  // 2. 若页面简介采用了字体私有区混淆（PUA），改用明文数值遥测（榜首在读、样本均值、排名上升数）生成干净的实时水位条
  if(!items.length&&(puaSkipped>0||PUA_RE.test(text))){
    const reads=[...text.matchAll(/"read_count"\s*:\s*"?(\d+)"?/g)].map(m=>Number(m[1])).filter(n=>n>0);
    const diffs=[...text.matchAll(/"rankPosDiff"\s*:\s*(-?\d+)/g)].map(m=>Number(m[1]));
    if(reads.length){
      const top=Math.max(...reads);
      const avg=Math.round(reads.reduce((a,b)=>a+b,0)/reads.length);
      const rising=diffs.filter(d=>d>0).length;
      const fmtW=n=>n>=10000?(n/10000).toFixed(1)+'万':String(n);
      items.push({
        date,
        platform,
        board,
        layer:'L1·平台微流派',
        stage:rising>=2?'红利上升':'萌芽起势',
        topic:tagName+' · 新书榜实时水位观测',
        heat:'榜首在读 '+fmtW(top)+' ｜ 样本均热 '+fmtW(avg)+'（'+reads.length+'部，'+rising+'部排名上升）',
        hookPattern:'已抓取 '+date+' 当日 '+platform+' 实时榜单热度基线（榜首 '+fmtW(top)+'，均热 '+fmtW(avg)+'，其中 '+rising+' 部排名上升）。站点简介文字含字体混淆，已自动过滤防乱码，建议配合通道 B「cli.cjs prompt ... trend」补全具体微流派切口。',
        staleAvoid:'不要沿用数月前的静态榜首数字，以此当日实时水位校验品类热度与起量门槛',
        fitNote:'与历史同期快照做 `trends diff` 对比，观察本品类新书起量趋势',
        sourceUrl:meta.url||''
      });
    }
    return items;
  }

  // 3. 降级解析 HTML 结构中的明文榜单项摘要（若无内嵌 JSON 且无 PUA）
  if(!items.length){
    const cardMatches=[...text.matchAll(/class="[^"]*(?:book-item|rank-book|muye-rank)[^"]*"[\s\S]{0,1200}?(?=class="[^"]*(?:book-item|rank-book|muye-rank)|$)/gi)];
    for(const m of cardMatches.slice(0,6)){
      const cleaned=decodeHtml(m[0]);
      if(cleaned.length<18||PUA_RE.test(cleaned))continue;
      items.push({
        date,
        platform,
        board,
        layer:'L1·平台微流派',
        stage:board==='新书黑马榜'?'红利上升':'红海内卷',
        topic:tagName+' · 公开榜样本#'+(items.length+1),
        heat:'实时页面采样 #'+(items.length+1),
        hookPattern:'公开榜单特征摘录：'+cleaned.slice(0,110),
        staleAvoid:'仅观察卖点结构与标签趋势，不复制具体桥段',
        fitNote:'用于核对当周同品类开篇节奏与读者预期',
        sourceUrl:meta.url||''
      });
    }
  }
  return items.slice(0,6);
}

// 从起点中文网公开新书/榜单页面提取去敏结构化元数据
function parseQidianRankHtml(html,meta={}){
  const text=String(html??'');
  const date=meta.date||todayISO();
  const platform=meta.platform||'起点中文网';
  const board=meta.board||'新书黑马榜';
  const items=[];
  const blocks=[...text.matchAll(/<li\b[^>]*data-rid="\d+"[\s\S]*?<\/li>/gi)];
  for(const m of blocks.slice(0,6)){
    const block=m[0];
    const introM=block.match(/class="intro"[^>]*>([\s\S]*?)<\/p>/i);
    const tagM=block.match(/class="author"[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/i);
    const intro=introM?decodeHtml(introM[1]):'';
    const subTag=tagM?decodeHtml(tagM[2]):'';
    if(!intro&&!subTag)continue;
    items.push({
      date,
      platform,
      board,
      layer:'L1·平台微流派',
      stage:'红利上升',
      topic:(subTag||'起点新书')+' · 榜位#'+(items.length+1)+' 切口观测',
      heat:'起点新书榜 #'+(items.length+1),
      hookPattern:'公开榜单简介承诺模式参考（已去原名）：'+(intro||subTag).slice(0,120),
      staleAvoid:'重点关注起点读者对设定质感与逻辑严密度的底线，避开空洞套壳金手指',
      fitNote:'对照检验本书前三章是否兼顾高概念抓人与长线世界观质感',
      sourceUrl:meta.url||''
    });
  }
  return items;
}

// 解析标准化 JSON 源（支持 TREND-PACK-1 或通用数组格式）
function parseJsonSource(rawText,meta={}){
  const obj=JSON.parse(rawText);
  const date=meta.date||todayISO();
  const arr=Array.isArray(obj)?obj:(Array.isArray(obj?.items)?obj.items:Array.isArray(obj?.trends)?obj.trends:[]);
  return arr.filter(x=>x&&typeof x==='object').map(x=>({
    date:String(x.date||obj?.date||date).trim(),
    platform:String(x.platform||meta.platform||'自定义JSON源').trim(),
    board:String(x.board||meta.board||'上升飙升榜').trim(),
    layer:String(x.layer||meta.layer||'L1·平台微流派').trim(),
    stage:String(x.stage||meta.stage||'红利上升').trim(),
    topic:String(x.topic||x.title||x.name||'').trim(),
    heat:String(x.heat||x.score||x.rank||'').trim(),
    hookPattern:String(x.hookPattern||x.summary||x.description||x.pattern||'').trim(),
    staleAvoid:String(x.staleAvoid||x.avoid||'').trim(),
    fitNote:String(x.fitNote||x.note||'').trim(),
    sourceUrl:String(x.sourceUrl||x.url||meta.url||'').trim()
  })).filter(x=>x.topic&&x.hookPattern);
}

// 按项目主副题材自动构建默认公开采集源列表（优先新书/飙升榜，避免只盯滞后老总榜）
function buildDefaultSources(project,genres){
  const list=[];
  const m=project?.meta||{};
  const wanted=[m.main,m.sub].filter(n=>n&&n!=='待定'&&n!=='不搭配'&&n!=='自定义');
  const picked=wanted.map(n=>genres.find(g=>g.name===n)).filter(Boolean);
  if(!picked.length&&genres.length)picked.push(genres[2],genres[4]); // 默认都市异能 + 轻悬疑推理
  for(const g of picked){
    // 优先取对应新书榜 ID（番茄 rank/x_1_xxx 为新书榜，x_2_xxx 为阅读榜；统一构造新书黑马入口）
    const newId=g.id.replace(/^(\d+)_2_(\d+)$/,'$1_1_$2');
    list.push({
      name:'番茄新书榜·'+g.tag,
      kind:'fanqie',
      url:'https://fanqienovel.com/rank/'+newId,
      platform:'番茄·'+g.tag,
      tag:g.tag,
      board:'新书黑马榜'
    });
  }
  if(!m.platform||m.platform.includes('起点')||m.platform.includes('通用')){
    list.push({
      name:'起点签约作者新书榜',
      kind:'qidian',
      url:'https://www.qidian.com/rank/newsign/',
      platform:'起点新书榜',
      board:'新书黑马榜'
    });
  }
  return list;
}

async function fetchOneSource(src,opts={}){
  const fetchFn=opts.fetch||globalThis.fetch;
  if(typeof fetchFn!=='function')throw Error('当前 Node 运行时不支持原生 fetch，请升级至 Node 18+ 或使用 trends import 导入。');
  const timeoutMs=Number(opts.timeoutMs||DEFAULT_TIMEOUT_MS);
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),timeoutMs);
  try{
    const res=await fetchFn(src.url,{
      method:'GET',
      signal:controller.signal,
      headers:{'User-Agent':DEFAULT_UA,'Connection':'close','Accept':'application/json, application/rss+xml, application/xml, text/xml, text/html;q=0.9, */*;q=0.8','Accept-Language':'zh-CN,zh;q=0.9'}
    });
    if(!res.ok)throw Error('HTTP '+res.status+' '+res.statusText);
    const body=await res.text();
    const ct=String(res.headers?.get?.('content-type')||'').toLowerCase();
    const meta={...src,date:opts.date||todayISO()};
    let items=[];
    if(src.kind==='json'||ct.includes('application/json')||body.trim().startsWith('{')||body.trim().startsWith('[')){
      items=parseJsonSource(body,meta);
    }else if(src.kind==='rss'||src.kind==='atom'||ct.includes('xml')||/<(?:rss|feed)\b/i.test(body.slice(0,400))){
      items=parseFeedXml(body,meta);
    }else if(src.kind==='fanqie'){
      items=parseFanqieRankHtml(body,meta);
    }else if(src.kind==='qidian'){
      items=parseQidianRankHtml(body,meta);
    }else{
      items=parseFeedXml(body,meta);
    }
    return {source:src.name||src.url,url:src.url,ok:items.length>0,count:items.length,items,reason:items.length?'':'页面未解析到结构化条目（可能触发站点动态渲染或风控，建议用 AI 联网调研 prompt trend 后导入）'};
  }catch(err){
    return {source:src.name||src.url,url:src.url,ok:false,count:0,items:[],reason:err.name==='AbortError'?('请求超时（>'+timeoutMs+'ms）'):err.message};
  }finally{
    clearTimeout(timer);
  }
}

async function fetchLiveTrends(project,genres,opts={}){
  const sources=Array.isArray(opts.sources)&&opts.sources.length?opts.sources:buildDefaultSources(project,genres);
  const results=await Promise.all(sources.map(src=>fetchOneSource(src,opts)));
  const allItems=[];
  const seen=new Set();
  for(const r of results){
    for(const item of r.items){
      const key=item.date+'|'+item.platform+'|'+item.topic;
      if(seen.has(key))continue;
      seen.add(key);
      allItems.push(item);
    }
  }
  const pack={
    format:'TREND-PACK-1',
    fetchedAt:new Date().toISOString(),
    source:'cli-fetch',
    ttlDays:14,
    items:allItems
  };
  return {pack,results};
}

module.exports={
  todayISO,
  decodeHtml,
  parseFeedXml,
  parseFanqieRankHtml,
  parseQidianRankHtml,
  parseJsonSource,
  buildDefaultSources,
  fetchOneSource,
  fetchLiveTrends
};
