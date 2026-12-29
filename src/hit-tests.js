// 第四轮 · 高质量爆款引擎、去 AI 味体检、六步 Prompt 工厂与章后 JSON 增量回填测试

// 1. 旧版 CN-NOVEL-2 / CN-NOVEL-3 -> CN-NOVEL-4 无损迁移
const v3=demo();v3.format='CN-NOVEL-3';
for(const k of ['platform','pitch','payoff','taboo'])delete v3.meta[k];
for(const l of v3.logs){delete l.mood;delete l.hook;}
for(const c of v3.clues)delete c.kind;
const mig3=parseProject(JSON.stringify(v3));
assert.equal(mig3.format,'CN-NOVEL-4');
assert.equal(mig3.meta.platform,'通用连载');
assert.equal(mig3.logs[0].mood,'未标记');
assert.equal(mig3.logs[0].hook,'未标记');
assert.equal(mig3.clues[0].kind,'伏笔线索');

// 2. 第三组爆款示范项目《赊账典当行》完整性与严格防剧透隔离
const hit=blockbuster();
assert.deepEqual(parseProject(JSON.stringify(hit)),hit);
assert.equal(hit.logs.length,10);
assert.equal(hit.clues.filter(c=>c.kind==='情绪期待').length,2);
const hitPkg=packets(hit);
assert(hitPkg.writer.includes('沈七'));
assert(hitPkg.writer.includes('禁憋屈超过两章'));
for(const secret of ['五年前失踪案','陈父旧账','暂不对陈砚摊牌','核心爽感循环','常见毒点避坑','核心卖点']){
  assert(!hitPkg.writer.includes(secret),'writer leaked: '+secret);
}
assert(hitPkg.editor.includes('五年前失踪案'));
assert(hitPkg.editor.includes('核心爽感循环'));
assert(hitPkg.editor.includes('常见毒点避坑'));
assert(hitPkg.editor.includes('番茄小说'));

// 3. 全部 5 套平台生死卡点进度计算
for(const pf of platforms){
  const testP=blockbuster();testP.meta.platform=pf.name;
  const ms=milestoneData(testP,analyze(testP));
  assert.equal(ms.platform,pf.name);
  assert.equal(ms.items.length,4);
  assert.equal(ms.items[0].reached,true); // 已写完 10 章，必过黄金三章
  assert(ms.nextMark!==null);
}

// 4. 近十章爆款情绪张力波形与 4 类新增追读风险预警
const moodBook=blank();moodBook.meta.next='10';
// 1-3 章连续蓄力压抑 + 连续同钩子
moodBook.logs=[
  make('logs',[1,2800,'主角','','开局受挫','','甲','付出代价','','','蓄力压抑','悬念钩']),
  make('logs',[2,2800,'主角','','继续受压','','乙','发现线索','','','蓄力压抑','悬念钩']),
  make('logs',[3,2800,'主角','','再遭压制','','丙','付出代价','','','蓄力压抑','悬念钩']),
  // 4-6 章连续平淡无强钩
  make('logs',[4,2800,'主角','','赶路','','甲','休整余韵','','','稳步推进','无明显钩子']),
  make('logs',[5,2800,'主角','','吃饭','','乙','关系变化','','','余韵换气','余韵收束']),
  make('logs',[6,2800,'主角','','闲聊','','丙','主动选择','','','稳步推进','无明显钩子']),
  // 7-9 章连续大爆高光
  make('logs',[7,2800,'主角','','首爆','','甲','局部胜利','','','大爆高光','反转钩']),
  make('logs',[8,2800,'主角','','二爆','','乙','本领兑现','','','大爆高光','期待钩']),
  make('logs',[9,2800,'主角','','三爆','','丙','解开问题','','','大爆高光','倒计时钩'])
];
const moodNotes=reviewWindow(moodBook).notes;
assert(moodNotes.some(s=>s.includes('憋屈劝退')));
assert(moodNotes.some(s=>s.includes('连续平淡无强钩')));
assert(moodNotes.some(s=>s.includes('情绪过载')));
assert(moodNotes.some(s=>s.includes('章尾钩子完全相同')));

// 5. 离线正文体检与去 AI 味扫描
const badRep=lintDraft(sampleAiDraft(),{target:2800,pov:'陈砚'});
assert.equal(badRep.empty,false);
assert(badRep.score<55,'AI slop draft should score < 55, got '+badRep.score);
assert(badRep.hits.some(h=>h.cat==='AI高频套词'&&h.term==='空气仿佛凝固'));
assert(badRep.hits.some(h=>h.cat==='论文/翻译腔'&&h.term==='不仅如此'));
assert(badRep.hits.some(h=>h.cat==='情绪直白播报'&&h.term==='无比震惊'));
assert(badRep.hits.some(h=>h.cat==='限知视角越界'&&h.term==='殊不知'));
assert(badRep.preachHits.length>=2);
assert(badRep.wallParas.length>=1);

const goodDraft=[
  '投影仪风扇在头顶嗡嗡转。',
  '周明远把红章契约切到全屏，用笔帽轻磕话筒：“三十年老档，原主自己画的押。陈老板，现在撤单，老沈那间破铺子我还能多贴两万搬迁费。”',
  '台下响起几声低笑。前排两个戴白手套的买主已经把号牌放回膝盖上。',
  '陈砚没看大屏。他拎起铜壳怀表，递到右侧公证员手边：“劳驾，拧满三圈，把放大镜对准游丝夹板内侧——听第七拍。”',
  '“装神弄鬼。”周明远笑了一声，手却下意识按住了桌沿那张对赌单。',
  '验表台上的射灯拧亮。滴、答、滴、答。第六声落完，那枚表像被人用指尖轻轻按了一下，隔了半瞬，才落下第七声。',
  '公证员的镜片贴近夹板，眉心忽然皱紧。他没先说话，抬头看了一眼周明远，又把表盘转向左侧同僚：“内壁有手工暗刻。两个字——‘沈七’。”',
  '后排不知谁碰倒了矿泉水瓶。骨碌碌滚过地毯，没人去捡。',
  '沈伯坐在角落里，一直攥紧的右手慢慢松开，指腹蹭过旧布袋，低声吐了半口气。前排穿灰西装的老藏家“啪”地合上拍卖图录：“周老板，你刚才说这表是从海外拍回来的？”',
  '铜钟嗡地响了一声。陈砚低头，黑皮账本自己翻过一页，新浮出的墨迹写着他父亲的名字。'
].join('\n\n');
const goodRep=lintDraft(goodDraft,{target:450,pov:'陈砚'});
assert(goodRep.score>=88,'Polished draft should score >= 88, got '+goodRep.score);
assert.equal(goodRep.hits.length,0);
assert.equal(goodRep.wallParas.length,0);

// 6. 六步 AI Prompt 工厂 + 绝对防剧透验证
assert.equal(promptModes.length,6);
for(const mode of ['beat','write','polish']){
  const txt=buildPrompt(hit,mode,{draft:sampleAiDraft()});
  for(const secret of ['五年前失踪案','陈父旧账','暂不对陈砚摊牌']){
    assert(!txt.includes(secret),mode+' prompt leaked secret: '+secret);
  }
}
const polishTxt=buildPrompt(hit,'polish',{draft:sampleAiDraft()});
assert(polishTxt.includes('本地体检已检出问题'));
assert(polishTxt.includes('空气仿佛凝固'));
const reviewTxt=buildPrompt(hit,'review',{draft:goodDraft});
assert(reviewTxt.includes('五年前失踪案'));
assert(reviewTxt.includes('常见毒点避坑'));
const extractTxt=buildPrompt(hit,'extract',{draft:goodDraft});
assert(extractTxt.includes('"facts_close"'));
const pitchTxt=buildPrompt(hit,'pitch');
assert(pitchTxt.includes('黄金三章'));

// 7. 章后 JSON 增量解析、校验与一键入库（含代码围栏与自动推进章号）
const rawDelta='```json\n'+JSON.stringify({
  facts_close:[{key:'陈砚·赊账账本',kind:'状态',to:'10',reason:'第 11 章当场清账'}],
  facts_add:[{from:'11',kind:'状态',key:'陈砚·赊账账本',who:'陈砚',value:'沈伯一案已结清，账本第十页浮现陈父名字。',src:'第 11 章，拍卖厅尾声'}],
  log:{ch:'11',words:'2950',who:'陈砚、林知夏',time:'第七日晚 · 拍卖大厅',summary:'公证员验出沈七暗刻与第七拍轻顿，周明远被迫签下赊账确认单。黑账本翻出陈父名字。',note:'首测高潮落地。',actor:'陈砚',gain:'本领兑现',used:'H02 H03',consequence:'周明远口碑崩塌、老铺归还，陈父旧案正式开启。',mood:'大爆高光',hook:'反转钩'},
  growth_add:[{role:'陈砚',axis:'能力',topic:'规则与实证并行',ch:'11',step:'换场验证',action:'在公开拍卖厅借公证员与暗齿实证完成清账，全程未暴露当铺秘密。',result:'高危公众场景下规则与现实证据配合纯熟。',src:'第 11 章，公开验表',who:'陈砚、林知夏',future:'面对父亲旧账时能否保持同等克制？',due:'20'}],
  clues_update:[{code:'H02',history_append:'第 11 章当众验出沈七暗刻并签收确认单',paid:'11',proof:'第 11 章，公证员念出内壁暗刻“沈七”',effect:'老铺与署名归还沈伯，周明远名誉扫地'}],
  clues_add:[{code:'H04',name:'周明远旧资产清单里的失踪案线索',plant:'11',lo:'14',hi:'20',remind:'14',visible:'周明远散场时匆忙抱走蓝色档案袋',use:'牵出林知夏五年前失踪案调查线',kind:'悬念谜团'}]
})+'\n```';
const ops=parseDelta(rawDelta,hit);
assert.equal(ops.length,6);
assert(ops.every(o=>o.ok));
const applied=applyDelta(hit,ops,{advance:true});
assert.equal(applied.applied,6);
assert.equal(applied.project.meta.next,'12');
assert.equal(applied.project.meta.task,'');
assert.equal(state(applied.project.clues.find(c=>c.code==='H02'),12),'已回收');
assert.equal(applied.project.clues.length,4);
assert.equal(applied.project.logs.find(l=>l.ch==='11').mood,'大爆高光');
// 错误条目应被校验拦截
const badOps=parseDelta(JSON.stringify({facts_close:[{key:'不存在的字段',kind:'状态',to:'10'}]}),hit);
assert.equal(badOps[0].ok,false);
assert.throws(()=>applyDelta(hit,badOps));

// 8. 工作台 UI 渲染检查（爆款示例 + 情绪心电图 + AI 指令工厂 + 正文体检）
switchProject(blockbuster());
go('meta');assert($('view').innerHTML.includes('商业连载生死卡点'));assert($('genres').innerHTML.includes('爽感循环'));
go('logs');assert($('view').innerHTML.includes('<svg'));assert($('view').innerHTML.includes('大爆高光'));
go('packet');assert($('view').innerHTML.includes('AI 六步爆款协作指令工厂'));assert($('view').innerHTML.includes('章后 JSON 增量一键回填'));
draftText=sampleAiDraft();go('draft');assert($('view').innerHTML.includes('综合体检分'));assert($('view').innerHTML.includes('空气仿佛凝固'));

console.log('Round 4 / blockbuster engine, mood chart, anti-AI lint, 6-step prompts & JSON delta OK');
