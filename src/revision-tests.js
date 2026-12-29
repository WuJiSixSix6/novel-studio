assert.equal(openingPlan.size,14);
for(const g of genres) {
  assert.equal(openingPlan.get(g.name).length,3);
  assert(openingPlan.get(g.name).every(s=>s.trim().length>4));
  const z=blank();z.meta.main=g.name;
  assert(packets(z).editor.includes(openingPlan.get(g.name)[0]));
  assert(!packets(z).writer.includes(openingPlan.get(g.name)[0]));
}
console.log('Round 1 / all genre opening routes are author-only');
