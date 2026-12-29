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
assert.equal((book.match(/<section id="p/g)||[]).length,34);
for(const a of book.matchAll(/href="#(p\d+)"/g))assert(book.includes('id="'+a[1]+'"'));
new vm.Script(book.match(/<script>([\s\S]*)<\/script>/)[1]);
console.log('tables',book.split('<table').length-1,'sources',book.split('href="https').length-1,'headings',book.split('<h2>').length-1);

vm.runInContext(fs.readFileSync('moretests.js','utf8'),env);
vm.runInContext(fs.readFileSync('revision-tests.js','utf8'),env);
vm.runInContext(fs.readFileSync('hit-tests.js','utf8'),env);
assert(book.includes('三粒米都分了我两粒'));assert(book.includes('拿两秒钟'));assert(book.includes('请留一条过道'));assert(book.includes('沈七'));
assert.equal((fs.readFileSync('templates.md','utf8').match(/^## \d\d｜/gm)||[]).length,20);
assert.equal(book.match(/href="https[^"]+"/g).length,25);
assert(!page.includes('/*SCRIPT*/'));
assert.equal((book.match(/<section id="p/g)||[]).length,34);

// 端到端测试零依赖 CLI（cli.cjs）
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'novel-studio-'));
try{
  const cli=path.resolve('../cli.cjs');
  const run=(...a)=>cp.execFileSync(process.execPath,[cli,...a],{encoding:'utf8'});
  const runRaw=(...a)=>cp.spawnSync(process.execPath,[cli,...a],{encoding:'utf8'});
  const projPath=path.join(tmp,'hit.json');
  const draft1=path.join(tmp,'draft1.txt');
  const draft2=path.join(tmp,'draft2.txt');
  const deltaPath=path.join(tmp,'delta.json');
  run('init',projPath,'--hit');
  const auditJson=JSON.parse(run('audit',projPath,'--json'));
  assert.equal(auditJson.nextChapter,11);
  assert.equal(auditJson.platform,'番茄小说（验证与首秀流）');

  // 7 步指令含 dialogue，均严格防剧透
  const writePrompt=run('prompt',projPath,'write');
  assert(writePrompt.includes('沈七'));assert(!writePrompt.includes('五年前失踪案'));
  const dlgPrompt=run('prompt',projPath,'dialogue');
  assert(dlgPrompt.includes('潜台词'));assert(!dlgPrompt.includes('五年前失踪案'));

  // 单章体检 + --min-score 门禁退出码 2 + 多章批量合检
  const core=require('./core.js');
  fs.writeFileSync(draft1,core.sampleAiDraft(),'utf8');
  fs.writeFileSync(draft2,core.sampleAiDraft(),'utf8');
  const checkJson=JSON.parse(run('check',draft1,'--project',projPath,'--json'));
  assert(checkJson.score<55);assert(checkJson.hits.length>=10);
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

  // set 命令支持 --key=value 与空值覆盖，并自动清理过期 task
  run('set',projPath,'--pov=林知夏','--task=核查档案袋去向');
  let afterSet=JSON.parse(fs.readFileSync(projPath,'utf8'));
  assert.equal(afterSet.meta.pov,'林知夏');
  assert.equal(afterSet.meta.task,'核查档案袋去向');
  run('set',projPath,'--next=13');
  afterSet=JSON.parse(fs.readFileSync(projPath,'utf8'));
  assert.equal(afterSet.meta.next,'13');
  assert.equal(afterSet.meta.task,'');

  console.log('CLI e2e (init / set / audit / prompt / check+gate+batch / apply) OK');
}finally{
  fs.rmSync(tmp,{recursive:true,force:true});
}

console.log('Kit / 34 sections, 20 forms, working internal links, CLI verified');
