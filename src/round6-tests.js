// 第六轮 · 实时热点雷达、多题材文风 Profile、正向文笔体检 v3、人物/关系一等公民、实体别名自动召回、幕间推演与全链路打通测试

// 1. CN-NOVEL-4 -> CN-NOVEL-5 无损迁移
const v4=blockbuster();v4.format='CN-NOVEL-4';
for(const k of ['styleProfile','payoffEngines','sceneCast','forbidden','styleSamples'])delete v4.meta[k];
delete v4.characters;delete v4.relations;delete v4.trends;
for(const c of v4.clues)delete c.scale;
const mig4=parseProject(JSON.stringify(v4));
assert.equal(mig4.format,'CN-NOVEL-5');
assert.equal(mig4.meta.styleProfile,'自动适配题材');
assert.deepEqual(mig4.characters,[]);
assert.deepEqual(mig4.relations,[]);
assert.deepEqual(mig4.trends,[]);
assert.equal(mig4.clues[0].scale,'未分档');

// 2. 人物档案与双向关系一等公民 + 别名自动召回 + 严格防剧透隔离（agenda & relation.secret 绝不进写作区）
const r6Hit=blockbuster();
assert.equal(r6Hit.characters.length,4);
assert.equal(r6Hit.relations.length,4);
assert.equal(r6Hit.trends.length,6);
const r6Pkg=packets(r6Hit,{prevText:'上一章前段废话……\n公证员推了推老花镜，把铜壳怀表稳稳放上绒布台。全场顿时静了下来。'});
assert(r6Pkg.writer.includes('出场人物档案与声音 DNA'));
assert(r6Pkg.writer.includes('规矩写门板上'));
assert(r6Pkg.writer.includes('出场人物双向关系'));
assert(r6Pkg.writer.includes('上章原文收尾衔接'));
assert(r6Pkg.writer.includes('全场顿时静了下来'));
assert(r6Pkg.writer.includes('本书标杆文风样段'));
for(const priv of ['蓝色档案袋','媒体公关','五年前失踪案','完整修表笔记','规则契约×硬核职业实证流','无脑势利眼富二代','听音辨齿']){
  assert(!r6Pkg.writer.includes(priv),'writer leaked private/trend/forbidden info: '+priv);
}
assert(r6Pkg.editor.includes('蓝色档案袋'));
assert(r6Pkg.editor.includes('实时热点雷达'));

// 2b. 别名自动召回测试：清空 keys、只填 sceneCast="沈伯"，应通过别名 "老沈 / 沈七" 自动命中旧怀表与暗记事实
const aliasProj=blockbuster();
aliasProj.meta.keys='';
aliasProj.meta.sceneCast='沈伯';
const aliasPkg=packets(aliasProj);
assert(aliasPkg.writer.includes('孤品怀表·暗记'),'alias expansion must recall fact containing 沈七/老沈');
assert(aliasPkg.writer.includes('陈砚·旧怀表信物'));

// 3. 多题材文风自适应体检（古言仙侠不误伤长意境段与比喻，但严打现代职场违和词；科幻推理容忍低对话比）
const xianxiaProj=blank();
xianxiaProj.meta.main='东方仙侠';
xianxiaProj.meta.styleProfile='自动适配题材';
assert.equal(resolveStyleProfile(xianxiaProj).name,'古言仙侠雅致');
const xianxiaGood=[
  '山门积雪未融，檐下冰棱挂了三尺长。青石阶上留着半串凌乱脚印，尽头是那柄断了半寸锋刃的旧铁剑。剑身暗纹被霜气浸得发青，风过松林，剑脊竟发出极轻的一声低鸣，如故人叩门，似寒泉击石，又若远钟余韵未散。执剑老修蹲下身，枯指蹭过裂口，听见铜铃自半山雾里滚落下来的脆响。',
  '“师兄还在雾里。”少年把油布解开，递过半块干硬炊饼，袖口沾着松烟与湿泥，“飞剑全认新符飞走了，只剩这柄断剑不肯走。”',
  '老修接过饼掰作两半，指节在寒风里冻得发红。他抬头望向云海深处那点将熄未熄的灯火，把断剑按回剑鞘，忽然停在半空。'
].join('\n\n');
const xxRep=lintDraft(xianxiaGood,{project:xianxiaProj,target:320});
assert.equal(xxRep.profile,'古言仙侠雅致');
assert.equal(xxRep.wallParas.length,0,'160-char lyrical paragraph must NOT be flagged as wall in xianxia');
assert.equal(xxRep.longParas.length,0);
assert(xxRep.score>=85,'authentic xianxia draft should score >= 85, got '+xxRep.score);

const xianxiaBadEra='长老拂袖冷笑：“你今日此举毫无情绪价值，底层逻辑更是荒谬，回去好好复盘一下沟通成本。”';
const xxEraRep=lintDraft(xianxiaBadEra,{project:xianxiaProj,target:100});
assert(xxEraRep.hits.some(h=>h.cat==='题材语境违和'&&h.term==='情绪价值'),'must flag modern slang in xianxia');
assert(xxEraRep.hits.some(h=>h.cat==='题材语境违和'&&h.term==='底层逻辑'));

const scifiProj=blank();
scifiProj.meta.main='科幻生存';
assert.equal(resolveStyleProfile(scifiProj).name,'硬核科幻推理');
const scifiLongAnalysis='第三舱辐射读数在零点四十分骤降了十二个百分点，但循环水泵的电流曲线却反向抬升了零点八安培。她把过去七十二小时的能耗日志摊在铁桌上，用铅笔把每四小时一次的补光窗口逐格涂黑，发现两次异常跳变都卡在导航镜校准前六分钟。舱壁传来金属热胀冷缩的轻响，冷气顺着胶靴缝往脚踝里钻，带着淡淡臭氧味。如果水泵没有漏电，就只能说明有人在暗中把种植舱的备用母线接进了导航舱——而全船有权限打开母线盒的，一共只有三个人。';
const sfRep=lintDraft(scifiLongAnalysis+'\n\n'+scifiLongAnalysis+' 警报红灯忽然停在第三格。',{project:scifiProj,target:500});
assert.equal(sfRep.profile,'硬核科幻推理');
assert.equal(sfRep.wallParas.length,0,'210-char hard scifi deduction paragraph must NOT be wall');

// 4. 正向文笔多样性体检（句长节拍器、局部复读词、纯对话漂浮堆叠、6 源全维剧透预检）
const monoSentences=Array.from({length:14},(_,i)=>'他走进房里把桌上的第'+(i+1)+'个白瓷碗轻轻端起。').join('');
const monoRep=lintDraft(monoSentences,{target:300});
assert.equal(monoRep.stats.prose.monotone,true,'uniform sentence length must trigger monotone flag');

const floatDlg=['“你来了。”','“我来了。”','“东西带了吗？”','“带了。”','“放桌上。”','“不行。”'].join('\n\n');
const dlgRep=lintDraft(floatDlg,{target:100});
assert(dlgRep.stats.prose.dialogueStackMax>=6,'must detect floating dialogue stack');

const repeatDraft='夜色冷寂，他盯着那枚铁钉，指尖摸着铁钉，脚下又踩到一枚铁钉，桌上还摆着半盒铁钉，窗台也卡着一根铁钉，门缝里甚至塞着生锈铁钉。';
const repWord=lintDraft(repeatDraft,{target:100});
assert(repWord.stats.prose.localRepeats.some(r=>r.word==='铁钉'&&r.count>=5),'must catch local repeating content word');

// 6 源全维剧透预检：显式禁写词(meta.forbidden) + 角色私密算盘(agenda) + 关系隐瞒(relation.secret) + 未来事实
const spoilerProj=blockbuster();
spoilerProj.facts.push(make('facts',['15','','状态','陈父·遗留钥匙','陈砚','保险柜里藏着红漆木匣','第 15 章']));
const spoilerText='陈砚立刻动用听音辨齿，又猜到周明远暗中藏着蓝色档案袋准备启动媒体公关，顺便想起保险柜里的红漆木匣。';
const spAlerts=scanPotentialSpoilers(spoilerText,spoilerProj);
assert(spAlerts.some(s=>s.phrase==='听音辨齿'&&s.sourceType==='本章禁写/未获能力'));
assert(spAlerts.some(s=>s.sourceType==='角色私密算盘'));
assert(spAlerts.some(s=>s.sourceType.startsWith('未到达未来事实')));

// 5. 实时热点雷达：TREND-PACK-1 解析、合并去重、跨期差分与 TTL 鲜度门禁
const taFresh=trendAudit(r6Hit,{ttlDays:14,now:'2026-12-31'});
assert.equal(taFresh.status,'鲜活');
assert.equal(taFresh.stale,false);
assert(taFresh.diff.emerging.some(x=>x.topic.includes('旧物档案')),'must detect newly emerging topic in 2026-12-31');
assert(taFresh.diff.heating.some(x=>x.topic.includes('规则契约')&&x.change.includes('→')),'must detect heating stage transition');
assert(taFresh.diff.cooling.some(x=>x.topic.includes('无脑势利眼')),'must detect cooling/stale trope');
assert(taFresh.staleTropes.length>=1);

const taStale=trendAudit(r6Hit,{ttlDays:14,now:'2027-02-01'});
assert.equal(taStale.status,'已过期');
assert.equal(taStale.stale,true);
assert(taStale.warnings.some(w=>w.includes('已过期')));

const importedPack='```json\n'+JSON.stringify({
  format:'TREND-PACK-1',fetchedAt:'2027-01-05T08:00:00Z',
  items:[{date:'2027-01-05',platform:'番茄新书榜',board:'新书黑马榜',layer:'L1·平台微流派',stage:'萌芽起势',topic:'民俗器物修复×规则推理',heat:'新书TOP5',hookPattern:'修复旧器物还原当事人执念并触发硬规则博弈',staleAvoid:'纯灵异吓人无推理逻辑',fitNote:'可作为第二卷新单元切口'}]
})+'\n```';
const parsedTrends=parseTrendPack(importedPack);
assert.equal(parsedTrends.length,1);
const mergedTrends=mergeTrends(r6Hit,parsedTrends);
assert.equal(mergedTrends.added,1);
assert.equal(mergedTrends.project.trends.length,7);

// 6. 多层错峰期待栈审计
const expOk=expectationStackAudit(r6Hit);
assert.equal(expOk.buckets['副本线(8–15章)'].length,1);
assert.equal(expOk.buckets['卷级大饼(30–60章)'].length,1);
assert.equal(expOk.notes.length,0);
const expVacuum=blank();expVacuum.meta.next='12';
expVacuum.clues.push(make('clues',['V1','终极谜题','1','80','100','','可见','用途','','','','','悬念谜团','终极主线(100+章)']));
assert(expectationStackAudit(expVacuum).notes.some(s=>s.includes('缺少活跃的「微钩/副本线」')));

// 7. 九步 Prompt 工厂：beat->write 挂接 + prev 衔接 + trend/pitch 热点融合 + faction 幕间推演 + 全防剧透验证
assert.equal(promptModes.length,9);
const beatOut='【第 1 场 · 30% / 850 字 · 慢放】投影仪前对峙，周明远敲笔帽施压。';
const writeWithBeat=buildPrompt(r6Hit,'write',{beat:beatOut,prev:'上章尾句：公证员拿起放大镜走向怀表。'});
assert(writeWithBeat.includes('已确认的本章场景节拍表'));
assert(writeWithBeat.includes('投影仪前对峙'));
assert(writeWithBeat.includes('公证员拿起放大镜走向怀表'));
for(const mode of ['beat','write','polish','dialogue']){
  const t=buildPrompt(r6Hit,mode,{draft:sampleAiDraft(),beat:beatOut,prev:'尾段衔接'});
  for(const sec of ['蓝色档案袋','五年前失踪案','陈父旧账','无脑势利眼富二代','听音辨齿']){
    assert(!t.includes(sec),mode+' must not leak: '+sec);
  }
}
const trendPrompt=buildPrompt(r6Hit,'trend');
assert(trendPrompt.includes('TREND-PACK-1'));
const pitchPrompt=buildPrompt(r6Hit,'pitch');
assert(pitchPrompt.includes('实时热点雷达')&&pitchPrompt.includes('规则契约×硬核职业实证流')&&pitchPrompt.includes('反套路差异化矩阵')&&pitchPrompt.includes('30 万字规则进化压测'));
const reviewPrompt=buildPrompt(r6Hit,'review',{draft:spoilerText});
assert(reviewPrompt.includes('当期过气套路/雷区避坑清单')&&reviewPrompt.includes('本地 v3 体检摘要'));
const factionPrompt=buildPrompt(r6Hit,'faction');
assert(factionPrompt.includes('周明远')&&factionPrompt.includes('蓝色档案袋')&&factionPrompt.includes('林知夏'));

// 8. 增量引擎支持 characters_upsert 与 relations_upsert + advance 清空 sceneCast/forbidden
const r6Delta=parseDelta(JSON.stringify({
  characters_upsert:[{name:'周明远',role:'主要对手',desire:'保住藏家圈层口碑',voice:'礼貌客套夹带施压',agenda:'紧急联系律师团队切割公证处'}],
  relations_upsert:[{from:'陈砚',to:'林知夏',call:'林顾问 / 知夏',stance:'利益合作',power:'拍卖厅联手后互信显著升温',ch:'11',who:'陈砚'}]
}),r6Hit);
assert.equal(r6Delta.length,2);
assert(r6Delta.every(o=>o.ok));
const r6Applied=applyDelta(r6Hit,r6Delta,{advance:true});
assert.equal(r6Applied.project.characters.find(c=>c.name==='周明远').agenda,'紧急联系律师团队切割公证处');
assert.equal(r6Applied.project.relations.find(r=>r.from==='陈砚'&&r.to==='林知夏').stance,'利益合作');
assert.equal(r6Applied.project.meta.sceneCast,'');
assert.equal(r6Applied.project.meta.forbidden,'');

// 9. 工作台新页面渲染验证（characters / relations / trends / clues 期待栈 / draft v3 / packet 九步）
switchProject(blockbuster());
go('characters');assert($('list').innerHTML.includes('陈砚')&&$('list').innerHTML.includes('规矩写门板上'));
go('relations');assert($('list').innerHTML.includes('戒备试探'));
go('trends');assert($('view').innerHTML.includes('实时热点雷达与过气避坑看板')&&$('view').innerHTML.includes('TREND-PACK-1'));
go('clues');assert($('view').innerHTML.includes('多层错峰期待栈看板'));
go('packet');assert($('view').innerHTML.includes('AI 九步爆款协作指令工厂')&&$('view').innerHTML.includes('0 · 实时热点调研采集')&&$('view').innerHTML.includes('8 · 幕间反派与势力推演'));
draftText=sampleAiDraft();go('draft');
assert($('view').innerHTML.includes('正向文笔质感')&&$('view').innerHTML.includes('正向文笔多样性诊断'));

console.log('Round 6 / live trends, multi-style profiles, positive prose v3, characters/relations & 9-step pipeline OK');
