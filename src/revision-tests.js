assert.equal(openingPlan.size,14);
for(const g of genres) {
  assert.equal(openingPlan.get(g.name).length,3);
  assert(openingPlan.get(g.name).every(s=>s.trim().length>4));
  const z=blank();z.meta.main=g.name;
  assert(packets(z).editor.includes(openingPlan.get(g.name)[0]));
  assert(!packets(z).writer.includes(openingPlan.get(g.name)[0]));
}
console.log('Round 1 / all genre opening routes are author-only');

const auditBook=race(), trailAtEnd=reviewWindow(auditBook);
assert.equal(trailAtEnd.trail.get('F02').length,12);
assert.equal(trailAtEnd.rows.length,3);assert(!packets(auditBook).writer.includes('281.8'));
assert.equal(2140+678,2818);assert.equal(2100+720,2820);
assert.equal(2140+680,2100+720);
auditBook.meta.next='113';
assert.deepEqual(reviewWindow(auditBook).trail.get('F02').map(l=>l.ch),['60','84','112']);
assert(!trailDetails(auditBook.clues[1],reviewWindow(auditBook).trail).includes('第 210 章'));
const aBook=blank();aBook.meta.next='7';
aBook.logs=[1,2,4,5].map(c=>make('logs',[c,3500,'全员','','完稿','','闻溪','本领兑现','','备注保密']));
assert.equal(reviewWindow(aBook).notes.length,0);
aBook.logs.push(make('logs',[6,3000,'全员','','完成','','闻溪','本领兑现','F99','']));
assert.equal(reviewWindow(aBook).notes.length,4);
assert(!packets(aBook).writer.includes('备注保密'));assert(packets(aBook).editor.includes('F99'));
const v2mock=race();v2mock.format='CN-NOVEL-2';
for(const l of v2mock.logs)for(const k of ['actor','gain','used','consequence'])delete l[k];
assert.equal(parseProject(JSON.stringify(v2mock)).logs[0].gain,'未标记');
switchProject(race());go('clues');assert($('list').innerHTML.includes('查回实际用过的章节'));
go('logs');assert($('view').innerHTML.includes('最近十章'));
console.log('Round 2 / timeline, repetition, current POV, old imports and race times OK');

const trial=Object.fromEntries(schema.trials.map(([key,,type])=>[key,Array.isArray(type)?type[0]:'']));
Object.assign(trial,{name:'演示组',source:'同一入口、独立分组、七日',first:'甲稿',second:'乙稿',front:'前文',tail:'后文',prediction:'内部信息',facts:'不得导出',basis:yesCompare,aseen:'100',astart:'60',athree:'48',aten:'36',bseen:'100',bstart:'80',bthree:'40',bten:'28'});
validate('trials',trial);assert.equal(sampleText(trial,'a'),'前文\n\n甲稿\n\n后文');assert.equal(sampleText(trial,'b'),'前文\n\n乙稿\n\n后文');
assert.throws(()=>sampleText({...trial,second:''},'b'));
assert.equal(rates(trial,'a')[4],0.36);assert.equal(rates(trial,'b')[4],0.28);
assert(trialSummary(trial).includes('方向相反'));assert(trialSummary(trial).includes('-8.0'));
assert(!trialSummary({...trial,basis:'分别记录'}).includes('-8.0'));
assert.equal(ratio('0','30'),0);assert.equal(ratio('0','0'),null);assert.equal(ratio('','11'),null);
for(const obj of [{bstart:'-1'},{aten:'49'},{aend:'',aseen:'0'},{aseen:'',astart:'',athree:'12.5'},{source:''}])assert.throws(()=>validate('trials',{...trial,...obj}));
switchProject(blank());go('trials');for(const [k,v] of Object.entries(trial))$('f_'+k).value=v;commit();
assert.equal(parseProject(JSON.stringify(p)).trials[0].next,'');assert($('list').innerHTML.includes('下载 A 稿'));
assert(!JSON.stringify(packets(p)).includes('不得导出'));
const legacy=demo();legacy.format='CN-NOVEL-2';delete legacy.trials;assert.deepEqual(parseProject(JSON.stringify(legacy)).trials,[]);
console.log('Round 3 / trial data, counts, missing values, export separation and project migration OK');
