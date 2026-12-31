const fs=require('fs'),os=require('os'),path=require('path'),cp=require('child_process'),assert=require('assert/strict'),vm=require('vm');
const out='../kit/';
const page=fs.readFileSync(out+'02-连载工作台.html','utf8'),js=page.match(/<script>([\s\S]*)<\/script>/)[1];
const elems={},events={},store=new Map();
const get=id=>elems[id]??={textContent:'',value:'',innerHTML:'',addEventListener(n,f){events[n]=f},scrollIntoView(){}};
const env={document:{getElementById:get,addEventListener(n,f){events[n]=f}},location:{pathname:'test'},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},setTimeout:()=>0,clearTimeout(){},window:{addEventListener(){},scrollTo(){}},alert(e){throw Error(e)},confirm:()=>true,assert,console};
vm.createContext(env);vm.runInContext(js,env);
vm.runInContext(`
const d=demo();assert.deepEqual(parseProject(JSON.stringify(d)),d);
assert.equal(analyze(d).due.length,2);
const pkg=packets(d);assert.match(pkg.writer,/邵麦已参加/);
for (const word of ['姐姐会以观众','演完今晚想','第 179 章','仅经理','第 75、90'])assert(!pkg.writer.includes(word),word);
assert(pkg.editor.includes('演完今晚想'));
console.log('174 writer / editor',pkg.writer.length,pkg.editor.length);
d.meta.next='5';d.meta.task='询问姐姐';let early=packets(d);
assert(early.writer.includes('只看到一笔双灯'));assert(!early.writer.includes('不敢再问'));assert(!early.writer.includes('邵麦已参加'));assert(!early.writer.includes('短版'));
d.meta.next='6';early=packets(d);assert(!early.writer.includes('只看到一笔双灯'));assert(early.writer.includes('不敢再问'));
const f=demo().clues[2];assert.equal(state(f,2),'本章首埋');assert.equal(state(f,174),'窗口内');assert.equal(state(f,176),'已逾期');f.paid='174';assert.equal(state(f,175),'缺回收证据或后果');f.proof='第174章扣碗';assert.equal(state(f,175),'缺回收证据或后果');f.effect='放弃加演';assert.equal(state(f,175),'已回收');assert.equal(state(f,174),'窗口内');
assert.throws(()=>parseProject('{"bad":true}'));const init=blank();init.facts.push(make('facts',['0','','规则','初始','全员','初始条件','设定']));assert(packets(parseProject(JSON.stringify(init))).writer.includes('初始条件'));
assert.throws(()=>validate('facts',{...init.facts[0],from:'-1'}));assert.throws(()=>validate('clues',{...f,hi:'1'}));
init.facts.push(make('facts',['0','','规则','初始','主角','不同条件','开头']));assert(analyze(init).err.length===1);init.logs.push(make('logs',['1','3021','全员','','起步','']));init.meta.next='2';assert.equal(analyze(init).words,3021);
assert(esc('<img src=a>').includes('&lt;img'));console.log('timing / scope / clue / import / initial / conflicts / progress OK');
for(const t of Object.keys(menus)){go(t);if(t==='packet')assert($('view').innerHTML.includes('作者核稿'));else if(t==='draft')assert($('view').innerHTML.includes('开始体检'));else assert($('view').innerHTML.includes('保存'))}
switchProject(blank());go('facts');for(const [k,v] of Object.entries(init.facts[0]))$('f_'+k).value=v;commit();assert.equal(p.facts[0].from,'0');assert.equal(parseProject(localStorage.getItem(storeKey)).facts.length,1);go('facts',0);$('f_value').value='新版条件';commit();assert.equal(p.facts.length,1);assert.equal(p.facts[0].value,'新版条件');
const many=blank();many.meta.next='181';for(let i=1;i<=180;i++){many.logs.push(make('logs',[i,3000,'主角','','章摘'+i,'']));for(let j=0;j<15;j++)many.facts.push(make('facts',[i,i,'状态','事'+j,'主角','值'+i,'段落'+i,'']))};
const big=parseProject(JSON.stringify(many));assert.equal(analyze(big).words,540000);assert.equal(analyze(big).active.length,15);assert(!packets(big).writer.includes('章摘177'));assert(packets(big).writer.includes('章摘180'));switchProject(demo());go('meta');for(const [k,v] of Object.entries(p.meta))$('f_'+k).value=v;$('f_next').value='5';commit();assert.equal(p.meta.task,'');assert(!packets(p).writer.includes('演示排练刚停'));console.log('view rendering, add/edit/save, 180 chapters, 2700 states OK');
`,env);
const book=fs.readFileSync(out+'01-长篇小说开发手册.html','utf8');
assert.equal((book.match(/<section id="p/g)||[]).length,36);
for(const a of book.matchAll(/href="#(p\d+)"/g))assert(book.includes('id="'+a[1]+'"'));
new vm.Script(book.match(/<script>([\s\S]*)<\/script>/)[1]);
console.log('tables',book.split('<table').length-1,'sources',book.split('href="https').length-1,'headings',book.split('<h2>').length-1);

vm.runInContext(fs.readFileSync('moretests.js','utf8'),env);
vm.runInContext(fs.readFileSync('revision-tests.js','utf8'),env);
vm.runInContext(fs.readFileSync('hit-tests.js','utf8'),env);
vm.runInContext(fs.readFileSync('round6-tests.js','utf8'),env);
assert(book.includes('三粒米都分了我两粒'));assert(book.includes('拿两秒钟'));assert(book.includes('请留一条过道'));assert(book.includes('沈七'));
assert.equal((fs.readFileSync('templates.md','utf8').match(/^## \d\d｜/gm)||[]).length,22);
assert.equal(book.match(/href="https[^"]+"/g).length,25);
assert(!page.includes('/*SCRIPT*/'));
assert.equal((book.match(/<section id="p/g)||[]).length,36);

// 单元测试 src/trends.js 零依赖解析器（RSS / Atom / 番茄 HTML / 起点 HTML / JSON 源）
const trendsLib=require('./trends.js');
const rssItems=trendsLib.parseFeedXml('<rss><channel><item><title>民俗规则怪谈黑马爆发</title><description>硬核民俗规则与逻辑推理结合</description><category>悬疑</category><link>https://example.test/1</link></item></channel></rss>',{platform:'RSS源',date:'2026-12-31'});
assert.equal(rssItems.length,1);assert(rssItems[0].topic.includes('民俗规则'));
const fqItems=trendsLib.parseFanqieRankHtml('{"book_name":"示范名","category":"都市脑洞","read_count":"52.3万","abstract":"旧街典当行只收未清旧账与公道，每清一单继承原主手艺"}',{tag:'都市脑洞',date:'2026-12-31'});
assert.equal(fqItems.length,1);assert(fqItems[0].hookPattern.includes('未清旧账'));assert(!fqItems[0].topic.includes('示范名'),'must anonymize raw book title');
const fqPua=trendsLib.parseFanqieRankHtml('{"bookName":"\uE401\uE402","abstract":"\uE403\uE404混淆简介","read_count":"456950","rankPosDiff":3},{"read_count":"180000","rankPosDiff":1}',{tag:'都市脑洞',date:'2026-12-31'});
assert.equal(fqPua.length,1);assert(!/[\uE000-\uF8FF]/.test(JSON.stringify(fqPua)),'must never emit PUA garbled chars');assert(fqPua[0].heat.includes('45.7万'));
const qdItems=trendsLib.parseQidianRankHtml('<ul><li data-rid="1"><div class="author"><a>某作者</a><a>轻悬疑</a></div><p class="intro">一张找不到椅子的旧影厅戏票引发连环真相</p></li></ul>',{date:'2026-12-31'});
assert.equal(qdItems.length,1);assert(qdItems[0].hookPattern.includes('旧影厅戏票'));
console.log('Trends parsers (RSS / Fanqie HTML / Qidian HTML / JSON) OK');

// 端到端测试零依赖 CLI（cli.cjs）含真实本地 HTTP 桩验证 trends fetch
const http=require('node:http');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'novel-studio-'));
const server=http.createServer((req,res)=>{
  if(req.url==='/json'){
    res.writeHead(200,{'Content-Type':'application/json; charset=utf-8'});
    res.end(JSON.stringify({format:'TREND-PACK-1',items:[{date:'2026-12-31',platform:'实时聚合源',board:'新书黑马榜',layer:'L1·平台微流派',stage:'萌芽起势',topic:'高概念契约修复×轻悬疑',heat:'新书TOP2',hookPattern:'靠修复旧物件触发反常规则与现实推理双线破局',staleAvoid:'无脑降智打脸'}]}));
  }else if(req.url==='/rss'){
    res.writeHead(200,{'Content-Type':'application/rss+xml; charset=utf-8'});
    res.end('<rss><channel><item><title>清醒大女主事业线回潮</title><description>读者偏爱专业实力过硬与成年人清晰边界</description><pubDate>Thu, 31 Dec 2026 08:00:00 GMT</pubDate></item></channel></rss>');
  }else{
    res.writeHead(404);res.end('not found');
  }
});

server.listen(0,'127.0.0.1',async ()=>{
  const port=server.address().port;
  const runAsync=(...a)=>new Promise((resolve,reject)=>{
    cp.execFile(process.execPath,[path.resolve('../cli.cjs'),...a],{encoding:'utf8'},(err,stdout,stderr)=>{
      if(err){err.stdout=stdout;err.stderr=stderr;reject(err);}else resolve(stdout);
    });
  });
  try{
    const cli=path.resolve('../cli.cjs');
    const run=(...a)=>cp.execFileSync(process.execPath,[cli,...a],{encoding:'utf8'});
    const runRaw=(...a)=>cp.spawnSync(process.execPath,[cli,...a],{encoding:'utf8'});
    const projPath=path.join(tmp,'hit.json');
    const draft1=path.join(tmp,'draft1.txt');
    const draft2=path.join(tmp,'draft2.txt');
    const beatFile=path.join(tmp,'beat.txt');
    const prevFile=path.join(tmp,'prev.txt');
    const deltaPath=path.join(tmp,'delta.json');
    const sourcesPath=path.join(tmp,'sources.json');
    const packPath=path.join(tmp,'fetched-trends.json');
    const importPackPath=path.join(tmp,'agent-trends.json');

    run('init',projPath,'--hit');
    const auditJson=JSON.parse(run('audit',projPath,'--json'));
    assert.equal(auditJson.nextChapter,11);
    assert.equal(auditJson.format,'CN-NOVEL-5');
    assert.equal(auditJson.platform,'番茄小说（验证与首秀流）');
    assert.equal(auditJson.charactersCount,4);
    assert.equal(auditJson.relationsCount,4);

    // 9 步指令含 beat->write 挂接、--prev 上章收尾、dialogue、trend、faction，均严格防剧透
    fs.writeFileSync(beatFile,'【第1场·40%·慢放】验表台对峙，公证员放大镜验沈七暗刻。','utf8');
    fs.writeFileSync(prevFile,'上章尾段：全场寂静聚焦验表台，公证员拿起放大镜走向怀表。','utf8');
    const writePrompt=run('prompt',projPath,'write','--beat',beatFile,'--prev',prevFile);
    assert(writePrompt.includes('沈七'));
    assert(writePrompt.includes('已确认的本章场景节拍表'));
    assert(writePrompt.includes('公证员拿起放大镜走向怀表'));
    assert(!writePrompt.includes('五年前失踪案'));
    assert(!writePrompt.includes('蓝色档案袋'));
    const dlgPrompt=run('prompt',projPath,'dialogue');
    assert(dlgPrompt.includes('潜台词')&&dlgPrompt.includes('规矩写门板上'));assert(!dlgPrompt.includes('五年前失踪案'));
    const trendPrompt=run('prompt',projPath,'trend');
    assert(trendPrompt.includes('TREND-PACK-1'));
    const factionPrompt=run('prompt',projPath,'faction');
    assert(factionPrompt.includes('周明远')&&factionPrompt.includes('蓝色档案袋'));

    // 双通道实时热点 CLI：fetch（异步运行以释放事件循环服务本地 HTTP JSON+RSS 桩）+ import + diff + status
    fs.writeFileSync(sourcesPath,JSON.stringify([
      {name:'本地JSON聚合',kind:'json',url:'http://127.0.0.1:'+port+'/json'},
      {name:'本地RSS风向',kind:'rss',url:'http://127.0.0.1:'+port+'/rss',platform:'风向RSS',layer:'L2·当代情绪底色'}
    ]),'utf8');
    const fetchOut=await runAsync('trends','fetch',projPath,'--sources',sourcesPath,'--out',packPath,'--apply');
    assert(fetchOut.includes('[OK] 本地JSON聚合')&&fetchOut.includes('[OK] 本地RSS风向'));
    const fetchedPack=JSON.parse(fs.readFileSync(packPath,'utf8'));
    assert.equal(fetchedPack.format,'TREND-PACK-1');
    assert.equal(fetchedPack.items.length,2);

    fs.writeFileSync(importPackPath,'```json\n'+JSON.stringify({format:'TREND-PACK-1',items:[{date:'2027-01-02',platform:'起点新书榜',board:'新书黑马榜',layer:'L1·平台微流派',stage:'红利上升',topic:'双线实证奇案流',heat:'新书TOP4',hookPattern:'规则反常配合真实行业细节双杀',staleAvoid:'纯口嗨无实证打脸'}]})+'\n```','utf8');
    run('trends','import',projPath,importPackPath);
    const diffJson=JSON.parse(run('trends','diff',projPath,'--json'));
    assert.equal(diffJson.latestDate,'2027-01-02');
    assert(diffJson.emerging.some(x=>x.topic==='双线实证奇案流'));
    const statusJson=JSON.parse(run('trends','status',projPath,'--json'));
    assert.equal(statusJson.latestDate,'2027-01-02');

    // 单章 v3 体检 + --profile + --min-score 门禁退出码 2 + 多章批量合检
    const core=require('./core.js');
    fs.writeFileSync(draft1,core.sampleAiDraft(),'utf8');
    fs.writeFileSync(draft2,core.sampleAiDraft(),'utf8');
    const checkJson=JSON.parse(run('check',draft1,'--project',projPath,'--json'));
    assert(checkJson.score<55);assert(checkJson.hits.length>=10);assert(checkJson.breakdown.prose!==undefined);
    const gated=runRaw('check',draft1,'--project='+projPath,'--min-score=85');
    assert.equal(gated.status,2,'--min-score gate failure must exit with code 2');
    const batchJson=JSON.parse(run('check',draft1,draft2,'--project',projPath,'--json'));
    assert.equal(batchJson.count,2);
    assert(batchJson.topRecurring.some(r=>r.term==='空气仿佛凝固'));

    // apply 增量回填 + --advance
    fs.writeFileSync(deltaPath,JSON.stringify({log:{ch:'11',words:'2900',who:'陈砚',time:'拍卖厅',summary:'当众验出暗刻完成清账',actor:'陈砚',gain:'本领兑现',used:'H02',consequence:'收回老铺',mood:'大爆高光',hook:'反转钩'}}),'utf8');
    assert(run('apply',projPath,deltaPath,'--advance','--dry-run').includes('dry-run'));
    assert.equal(JSON.parse(fs.readFileSync(projPath,'utf8')).meta.next,'11');
    run('apply',projPath,deltaPath,'--advance');
    assert.equal(JSON.parse(fs.readFileSync(projPath,'utf8')).meta.next,'12');

    // set 命令支持新字段 --scene-cast / --style-profile 并自动清理过期 task 与 sceneCast
    run('set',projPath,'--pov=林知夏','--task=核查档案袋去向','--scene-cast=林知夏 周明远','--style-profile=硬核科幻推理');
    let afterSet=JSON.parse(fs.readFileSync(projPath,'utf8'));
    assert.equal(afterSet.meta.pov,'林知夏');
    assert.equal(afterSet.meta.sceneCast,'林知夏 周明远');
    assert.equal(afterSet.meta.styleProfile,'硬核科幻推理');
    run('set',projPath,'--next=13');
    afterSet=JSON.parse(fs.readFileSync(projPath,'utf8'));
    assert.equal(afterSet.meta.next,'13');
    assert.equal(afterSet.meta.task,'');
    assert.equal(afterSet.meta.sceneCast,'');

    console.log('CLI e2e (init / set / trends fetch+import+diff+status / audit / prompt+beat+prev / check v3+gate+batch / apply) OK');
    console.log('Kit / 36 sections, 22 forms, working internal links, CLI & live trends verified');
  }catch(err){
    console.error(err);
    process.exitCode=1;
  }finally{
    server.close();
    fs.rmSync(tmp,{recursive:true,force:true});
  }
});
