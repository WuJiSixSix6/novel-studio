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
