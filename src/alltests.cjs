const fs=require('fs'),assert=require('assert/strict'),vm=require('vm');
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
for(const t of Object.keys(menus)){go(t);if(t!=='packet')assert($('view').innerHTML.includes('保存'));else assert($('view').innerHTML.includes('作者核稿'))}
switchProject(blank());go('facts');for(const [k,v] of Object.entries(init.facts[0]))$('f_'+k).value=v;commit();assert.equal(p.facts[0].from,'0');assert.equal(parseProject(localStorage.getItem(storeKey)).facts.length,1);go('facts',0);$('f_value').value='新版条件';commit();assert.equal(p.facts.length,1);assert.equal(p.facts[0].value,'新版条件');
const many=blank();many.meta.next='181';for(let i=1;i<=180;i++){many.logs.push(make('logs',[i,3000,'主角','','章摘'+i,'']));for(let j=0;j<15;j++)many.facts.push(make('facts',[i,i,'状态','事'+j,'主角','值'+i,'段落'+i,'']))};
const big=parseProject(JSON.stringify(many));assert.equal(analyze(big).words,540000);assert.equal(analyze(big).active.length,15);assert(!packets(big).writer.includes('章摘177'));assert(packets(big).writer.includes('章摘180'));switchProject(demo());go('meta');for(const [k,v] of Object.entries(p.meta))$('f_'+k).value=v;$('f_next').value='5';commit();assert.equal(p.meta.task,'');assert(!packets(p).writer.includes('演示排练刚停'));console.log('view rendering, add/edit/save, 180 chapters, 2700 states OK');
`,env);
const book=fs.readFileSync(out+'01-长篇小说开发手册.html','utf8');
assert.equal((book.match(/<section id="p/g)||[]).length,30);
for(const a of book.matchAll(/href="#(p\d+)"/g))assert(book.includes('id="'+a[1]+'"'));
new vm.Script(book.match(/<script>([\s\S]*)<\/script>/)[1]);
console.log('tables',book.split('<table').length-1,'sources',book.split('href="https').length-1,'headings',book.split('<h2>').length-1);

vm.runInContext(fs.readFileSync('moretests.js','utf8'),env);
vm.runInContext(fs.readFileSync('revision-tests.js','utf8'),env);
assert(book.includes('三粒米都分了我两粒'));assert(book.includes('拿两秒钟'));assert(book.includes('请留一条过道'));
