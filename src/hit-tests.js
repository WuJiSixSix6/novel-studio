// 第四轮 + 第五轮 · 爆款引擎、深度审计回归、新一代去 AI 味指纹、7 步指令工厂与增量引擎测试

// 1. 旧版 CN-NOVEL-2 / CN-NOVEL-3 -> CN-NOVEL-4 无损迁移
const v3=demo();v3.format='CN-NOVEL-3';
for(const k of ['platform','pitch','payoff','taboo'])delete v3.meta[k];
for(const l of v3.logs){delete l.mood;delete l.hook;}
for(const c of v3.clues)delete c.kind;
const mig3=parseProject(JSON.stringify(v3));
assert.equal(mig3.format,'CN-NOVEL-5');
assert.equal(mig3.meta.platform,'通用连载');
assert.equal(mig3.logs[0].mood,'未标记');
assert.equal(mig3.logs[0].hook,'未标记');
assert.equal(mig3.clues[0].kind,'伏笔线索');

// 2. 第三组爆款示范项目《赊账典当行》完整性、设定自洽与严格防剧透隔离
const hit=blockbuster();
assert.deepEqual(parseProject(JSON.stringify(hit)),hit);
assert.equal(hit.logs.length,10);
assert.equal(hit.clues.filter(c=>c.kind==='情绪期待').length,2);
assert(!hit.meta.task.includes('听音辨齿'),'Ch11 must not use un-earned skill from unfinished 2nd debt');
const voiceFacts=hit.facts.filter(f=>f.kind==='声音');
assert(voiceFacts.length>=1&&['陈砚','林知夏','周明远','沈伯'].every(n=>voiceFacts[0].value.includes(n)),'4 core characters should have voice anchors');
const hitPkg=packets(hit);
assert(hitPkg.writer.includes('沈七'));
assert(hitPkg.writer.includes('禁憋屈超过两章'));
assert(hitPkg.writer.includes('人物声音·陈砚与搭档'));
for(const secret of ['五年前失踪案','陈父旧账','暂不对陈砚摊牌','核心爽感循环','常见毒点避坑','核心卖点']){
  assert(!hitPkg.writer.includes(secret),'writer leaked: '+secret);
}
assert(hitPkg.editor.includes('五年前失踪案'));
assert(hitPkg.editor.includes('核心爽感循环'));
assert(hitPkg.editor.includes('常见毒点避坑'));
assert(hitPkg.editor.includes('番茄小说'));

// 2b. 视角筛选词防误杀：即使筛选词只写极窄关键词，仍保留规则、人物声音与近 2 章新状态，并在作者区披露省略项
const narrowHit=blockbuster();
narrowHit.meta.keys='拍卖厅';
const narrowPkg=packets(narrowHit);
assert(narrowPkg.writer.includes('赊账当铺·规则'),'must keep 规则');
assert(narrowPkg.writer.includes('人物声音·陈砚与搭档'),'must keep 声音');
assert(narrowPkg.writer.includes('陈砚·赊账账本'),'must keep recent <=2 chapters fact');
assert(narrowPkg.omitted.length>=1,'older unmatched visible facts should be tracked in omitted');
assert(narrowPkg.editor.includes('本轮被筛选词省略的可见条目'));

// 3. 平台生死卡点精准计算（区分章数卡点与字数卡点，不再把短章误判为达到 3 万字）
for(const pf of platforms){
  const testP=blockbuster();testP.meta.platform=pf.name;
  const ms=milestoneData(testP,analyze(testP));
  assert.equal(ms.platform,pf.name);
  assert.equal(ms.items.length,4);
  assert.equal(ms.items[0].reached,true); // 已写完 10 章，必过黄金三章
  assert(ms.nextMark!==null);
}
const shortChBook=blank();
shortChBook.meta.platform='番茄小说（验证与首秀流）';
shortChBook.meta.next='16'; // 已写 15 章
for(let i=1;i<=15;i++)shortChBook.logs.push(make('logs',[i,1200,'主角','','短章'+i,'']));
const shortMs=milestoneData(shortChBook,analyze(shortChBook)); // 总计 18,000 字 < 30,000 字
assert.equal(shortMs.items[0].reached,true);  // 黄金三章按章判断 -> 已过
assert.equal(shortMs.items[1].byWords,true);  // 3 万字验证按字数判断
assert.equal(shortMs.items[1].reached,false,'18,000 words must NOT pass 30,000-word milestone');
assert.equal(shortMs.items[1].wordLeft,12000);
// 0 登记字数的长篇节选示例应标为 estimated
const raceMs=milestoneData(race(),analyze(race()));
assert.equal(raceMs.items[1].estimated,true);

// 4. 近十章爆款情绪张力波形与 4 类新增追读风险预警
const moodBook=blank();moodBook.meta.next='10';
moodBook.logs=[
  make('logs',[1,2800,'主角','','开局受挫','','甲','付出代价','','','蓄力压抑','悬念钩']),
  make('logs',[2,2800,'主角','','继续受压','','乙','发现线索','','','蓄力压抑','悬念钩']),
  make('logs',[3,2800,'主角','','再遭压制','','丙','付出代价','','','蓄力压抑','悬念钩']),
  make('logs',[4,2800,'主角','','赶路','','甲','休整余韵','','','稳步推进','无明显钩子']),
  make('logs',[5,2800,'主角','','吃饭','','乙','关系变化','','','余韵换气','余韵收束']),
  make('logs',[6,2800,'主角','','闲聊','','丙','主动选择','','','稳步推进','无明显钩子']),
  make('logs',[7,2800,'主角','','首爆','','甲','局部胜利','','','大爆高光','反转钩']),
  make('logs',[8,2800,'主角','','二爆','','乙','本领兑现','','','大爆高光','期待钩']),
  make('logs',[9,2800,'主角','','三爆','','丙','解开问题','','','大爆高光','倒计时钩'])
];
const moodNotes=reviewWindow(moodBook).notes;
assert(moodNotes.some(s=>s.includes('憋屈劝退')));
assert(moodNotes.some(s=>s.includes('连续平淡无强钩')));
assert(moodNotes.some(s=>s.includes('情绪过载')));
assert(moodNotes.some(s=>s.includes('章尾钩子完全相同')));

// 5. 离线正文体检 v2：AI 腔、新一代大模型指纹、首屏科普、单字起段、精准章尾、疑似剧透与批量合检
const badRep=lintDraft(sampleAiDraft(),{project:hit,target:2800,pov:'陈砚'});
assert.equal(badRep.empty,false);
assert(badRep.score<55,'AI slop draft should score < 55, got '+badRep.score);
assert(badRep.hits.some(h=>h.cat==='AI高频套词'&&h.term==='空气仿佛凝固'));
assert(badRep.hits.some(h=>h.cat==='论文/翻译腔'&&h.term==='不仅如此'));
assert(badRep.hits.some(h=>h.cat==='情绪直白播报'&&h.term==='无比震惊'));
assert(badRep.hits.some(h=>h.cat==='限知视角越界'&&h.term==='殊不知'));
assert(badRep.hits.some(h=>h.cat==='大模型句式指纹'&&h.term.includes('不是…而是…')));
assert(badRep.preachHits.length>=2);
assert(badRep.wallParas.length>=1);

// 5b. 专项检测：首屏百科科普 + 连续单字“他”起段 + 泄气收尾 + 本地疑似剧透预检
const edgeDraft=[
  '三百年前，大陆经历了灵气复苏，江湖分为五大宗门。',
  '他推开门，看到了桌上那份档案。',
  '他走过去翻开第一页，竟发现了五年前失踪案的原始笔录。',
  '他摸了摸口袋，她的眼神仿佛刀子，宛如寒冰，犹如利剑。',
  '众人看了看表，各自散去，一夜无话。'
].join('\n\n');
const edgeRep=lintDraft(edgeDraft,{project:hit,target:180,pov:'陈砚'});
assert(edgeRep.openingBans.length>=1,'must catch encyclopedia opening');
assert(edgeRep.repeatStarts.some(r=>r.lead==='他'),'must catch consecutive single-char pronoun starts');
assert.equal(edgeRep.endingHasHook,false,'flat ending must not pass hook check');
assert.equal(edgeRep.endingIsFlat,true);
assert(edgeRep.spoilerAlerts.some(s=>s.phrase.includes('五年前失踪案')),'must flag non-POV private fact phrase as spoiler alert');
assert(edgeRep.hits.some(h=>h.cat==='大模型句式指纹'&&h.term.includes('明喻')));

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
const goodRep=lintDraft(goodDraft,{project:hit,target:450,pov:'陈砚'});
assert(goodRep.score>=88,'Polished draft should score >= 88, got '+goodRep.score);
assert.equal(goodRep.hits.length,0);
assert.equal(goodRep.wallParas.length,0);
assert.equal(goodRep.spoilerAlerts.length,0);

// 5c. 精修前后对比 & 多章批量合检
const diff=compareDrafts(badRep,goodRep);
assert(diff.scoreDelta>=40);
assert(diff.hitsDelta<0);
const batch=lintBatch([{name:'ch1',text:sampleAiDraft()},{name:'ch2',text:sampleAiDraft()}],{project:hit,target:2800,pov:'陈砚'});
assert.equal(batch.count,2);
assert(batch.topRecurring.some(r=>r.term==='空气仿佛凝固'&&r.chapters.length===2));

// 6. 九步 AI Prompt 工厂 + 绝对防剧透验证（含对白打磨与幕间推演）
assert.equal(promptModes.length,9);
for(const mode of ['beat','write','polish','dialogue']){
  const txt=buildPrompt(hit,mode,{draft:sampleAiDraft()});
  for(const secret of ['五年前失踪案','陈父旧账','暂不对陈砚摊牌']){
    assert(!txt.includes(secret),mode+' prompt leaked secret: '+secret);
  }
}
assert(buildPrompt(hit,'beat').includes('当前临近商业连载节点'));
assert(buildPrompt(hit,'dialogue',{draft:goodDraft}).includes('潜台词'));
assert(buildPrompt(hit,'dialogue',{draft:goodDraft}).includes('人物声音·陈砚与搭档'));
const polishTxt=buildPrompt(hit,'polish',{draft:sampleAiDraft()});
assert(polishTxt.includes('本地 v3 体检报告'));
assert(polishTxt.includes('空气仿佛凝固'));
const reviewTxt=buildPrompt(hit,'review',{draft:edgeDraft});
assert(reviewTxt.includes('五年前失踪案'));
assert(reviewTxt.includes('常见毒点避坑'));
assert(reviewTxt.includes('本地全维疑似越权剧透'));
const extractTxt=buildPrompt(hit,'extract',{draft:goodDraft});
assert(extractTxt.includes('"facts_close"'));
const pitchTxt=buildPrompt(hit,'pitch');
assert(pitchTxt.includes('黄金三章'));

// 7. 章后 JSON 增量解析、校验、多视角歧义拦截、批内去重、同线索叠加与一键入库
const rawDelta='```json\n'+JSON.stringify({
  facts_close:[{key:'陈砚·赊账账本',kind:'状态',who:'陈砚',to:'10',reason:'第 11 章当场清账'}],
  facts_add:[{from:'11',kind:'状态',key:'陈砚·赊账账本',who:'陈砚',value:'沈伯一案已结清，账本第十页浮现陈父名字。',src:'第 11 章，拍卖厅尾声'}],
  log:{ch:'11',words:'2950',who:'陈砚、林知夏',time:'第七日晚 · 拍卖大厅',summary:'公证员验出沈七暗刻与第七拍轻顿，周明远被迫签下赊账确认单。黑账本翻出陈父名字。',note:'首测高潮落地。',actor:'陈砚',gain:'本领兑现',used:'H02 H03',consequence:'周明远口碑崩塌、老铺归还，陈父旧案正式开启。',mood:'大爆高光',hook:'反转钩'},
  growth_add:[{role:'陈砚',axis:'能力',topic:'规则与实证并行',ch:'11',step:'换场验证',action:'在公开拍卖厅借公证员与暗齿实证完成清账，全程未暴露当铺秘密。',result:'高危公众场景下规则与现实证据配合纯熟。',src:'第 11 章，公开验表',who:'陈砚、林知夏',future:'面对父亲旧账时能否保持同等克制？',due:'20'}],
  clues_update:[
    {code:'H02',history_append:'第 11 章中段公证员念出沈七暗刻'},
    {code:'H02',history_append:'周明远落笔签收确认单',paid:'11',proof:'第 11 章，公证员念出内壁暗刻“沈七”',effect:'老铺与署名归还沈伯，周明远名誉扫地'}
  ],
  clues_add:[{code:'H04',name:'周明远旧资产清单里的失踪案线索',plant:'11',lo:'14',hi:'20',remind:'14',visible:'周明远散场时匆忙抱走蓝色档案袋',use:'牵出林知夏五年前失踪案调查线',kind:'悬念谜团'}]
})+'\n```';
const ops=parseDelta(rawDelta,hit);
assert.equal(ops.length,7);
assert(ops.every(o=>o.ok));
const applied=applyDelta(hit,ops,{advance:true});
assert.equal(applied.applied,7);
assert.equal(applied.project.meta.next,'12');
assert.equal(applied.project.meta.task,'');
const h02=applied.project.clues.find(c=>c.code==='H02');
assert.equal(state(h02,12),'已回收');
// 两次 clues_update 应叠加保留两者 history_append 而非后者覆盖前者
assert(h02.history.includes('中段公证员念出沈七暗刻')&&h02.history.includes('周明远落笔签收确认单'));
assert.equal(applied.project.clues.length,4);
assert.equal(applied.project.logs.find(l=>l.ch==='11').mood,'大爆高光');

// 7b. 多视角同名事实 facts_close 歧义保护 + 批内重复拦截
const multiPov=blank();multiPov.meta.next='5';
multiPov.facts.push(
  make('facts',['1','','状态','密室钥匙','甲','甲以为在抽屉里','第1章']),
  make('facts',['1','','状态','密室钥匙','乙','乙已把钥匙带走','第1章'])
);
const ambigOps=parseDelta(JSON.stringify({facts_close:[{key:'密室钥匙',kind:'状态',to:'4'}]}),multiPov);
assert.equal(ambigOps[0].ok,false,'ambiguous multi-POV close without who must fail');
const exactOps=parseDelta(JSON.stringify({facts_close:[{key:'密室钥匙',kind:'状态',who:'甲',to:'4'}]}),multiPov);
assert.equal(exactOps[0].ok,true);
const closedRes=applyDelta(multiPov,exactOps);
assert.equal(closedRes.project.facts[0].to,'4');
assert.equal(closedRes.project.facts[1].to,'');

const dupBatchOps=parseDelta(JSON.stringify({
  clues_add:[
    {code:'Z1',name:'测试1',plant:'11',lo:'12',hi:'20',visible:'a',use:'b'},
    {code:'Z1',name:'测试2',plant:'11',lo:'12',hi:'20',visible:'c',use:'d'}
  ]
}),hit);
assert.equal(dupBatchOps[0].ok,true);
assert.equal(dupBatchOps[1].ok,false,'intra-batch duplicate clue code must be rejected');

// 8. 工作台 UI 渲染检查（7 步工厂 + 情绪心电图 + 精修基线对比 + 疑似剧透预警 + 草稿持久化）
switchProject(blockbuster());
go('meta');assert($('view').innerHTML.includes('商业连载生死卡点'));assert($('genres').innerHTML.includes('爽感循环'));
go('logs');assert($('view').innerHTML.includes('<svg'));assert($('view').innerHTML.includes('大爆高光'));
go('packet');assert($('view').innerHTML.includes('AI 九步爆款协作指令工厂'));assert($('view').innerHTML.includes('章后 JSON 增量一键回填'));
draftText=sampleAiDraft();saveDraftLocal();
assert.equal(localStorage.getItem(draftStoreKey),sampleAiDraft());
baselineReport=lintDraft(sampleAiDraft(),{project:p,target:p.meta.target,pov:p.meta.pov});
draftText=edgeDraft;go('draft');
assert($('view').innerHTML.includes('精修前后对比'));
assert($('view').innerHTML.includes('全维疑似限知越界 / 剧透 / 禁写预检'));
assert($('view').innerHTML.includes('4 · 人物声音与对白打磨'));

console.log('Round 4+5 / audit fixes, anti-AI v2, spoiler pre-check, 7-step prompts & hardened delta OK');
