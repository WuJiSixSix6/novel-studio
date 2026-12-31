#!/usr/bin/env node
'use strict';

const fs=require('node:fs');
const path=require('node:path');
const core=require('./src/core.js');
const trendsLib=require('./src/trends.js');

const VALUE_FLAGS=new Set([
  'draft','beat','prev','profile','out','project','target','pov','min-score','ttl','timeout','sources',
  'next','name','goal','keys','main','sub','platform','pitch','payoff','taboo','style','task','secret','genre-note',
  'style-profile','payoff-engines','scene-cast','forbidden','style-samples'
]);

function parseArgs(list){
  const pos=[],flags=new Map();
  for(let i=0;i<list.length;i++){
    const a=list[i];
    if(a.startsWith('--')){
      const eq=a.indexOf('=');
      if(eq>2){
        flags.set(a.slice(2,eq),a.slice(eq+1));
      }else{
        const k=a.slice(2);
        if(VALUE_FLAGS.has(k)){
          if(i+1>=list.length)throw Error('参数 --'+k+' 缺少取值');
          flags.set(k,list[++i]);
        }else{
          flags.set(k,true);
        }
      }
    }else{
      pos.push(a);
    }
  }
  return {pos,flags};
}

function readText(file){
  return fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'');
}

function writeText(file,content){
  fs.mkdirSync(path.dirname(path.resolve(file)),{recursive:true});
  fs.writeFileSync(file,content,'utf8');
}

function usage(){
  console.log([
    'Novel Studio CLI · 面向超高质量爆款的离线/实时混合 AI 长篇小说工程工具（零第三方依赖）',
    '',
    '用法:',
    '  node cli.cjs init [out.json] [--hit|--demo|--race]',
    '      生成空白或示范项目 JSON（--hit 为《赊账典当行》CN-NOVEL-5 高质量爆款示例）',
    '',
    '  node cli.cjs set <project.json> [--next N] [--pov 角色] [--task "..."] [--scene-cast "..."] [--style-profile "..."] [--out out.json]',
    '      更新项目配置或准备下一章边界（支持 --payoff-engines / --forbidden / --style-samples / --keys / --platform）',
    '',
    '  node cli.cjs audit <project.json> [--ttl 14] [--json]',
    '      全书健康审计：平台卡点、热点鲜度门禁、多层期待栈、到期伏笔、状态冲突、人物检验与近十章情绪波形预警',
    '',
    '  node cli.cjs trends fetch <project.json> [--out trends.json] [--apply] [--sources custom.json] [--timeout 8000]',
    '      通道 A：通过 Node 原生 fetch 实时拉取公开新书/黑马榜或自定义 JSON/RSS 源，生成 TREND-PACK-1（加 --apply 同步写入项目）',
    '',
    '  node cli.cjs trends import <project.json> <pack.json> [--out out.json] [--dry-run]',
    '      通道 B：导入 AI 联网调研（prompt trend）或外部脚本生成的 TREND-PACK-1 JSON（支持 Markdown ```json 代码块）',
    '',
    '  node cli.cjs trends diff <project.json | old.json> [new.json] [--json]',
    '      跨期热点差分：识别新冒头黑马、升温微流派、降温红海与当期过气套路黑名单',
    '',
    '  node cli.cjs trends status <project.json> [--ttl 14] [--json]',
    '      查看当前项目热点快照鲜度、距今天数与过期提醒',
    '',
    '  node cli.cjs prompt <project.json> <mode> [--beat beat.txt] [--prev prev.txt] [--draft ch.txt] [--profile 文风名] [--out prompt.txt]',
    '      生成九步 AI 协作提示词包。mode 支持:',
    '        trend    (联网调研) 0 · 实时热点调研采集（输出标准 TREND-PACK-1 JSON）',
    '        beat     (防剧透)   1 · 本章爆款节拍（按爽感引擎+篇幅预算+空间锚点+段评记忆点）',
    '        write    (防剧透)   2 · 限知正文执笔（可挂 --beat 节拍与 --prev 上章原文尾段）',
    '        polish   (防剧透)   3 · 去 AI 味与正向文笔精修（自动嵌入 v3 体检病灶与题材文风）',
    '        dialogue (防剧透)   4 · 人物声音与对白打磨（注入人物档案原声例句与关系称呼）',
    '        review   (作者专用) 5 · 连续性 + 毒点 + 过气套路三审',
    '        extract  (作者专用) 6 · 章后 JSON 档案抽取（含人物/关系变更）',
    '        pitch    (作者专用) 7 · 开书爆款、实时热点与 30 万字规则进化压测',
    '        faction  (作者专用) 8 · 幕间反派与势力推演（World Tick，按对手限知视角防降智）',
    '        writer / editor 原始双栏资料',
    '',
    '  node cli.cjs check <draft1.txt> [draft2.txt ...] [--project book.json] [--profile 文风名] [--target 3000] [--pov 角色] [--min-score 85] [--json]',
    '      离线正文 v3 体检（题材自适应 + 正向文笔多样性 + 全维疑似剧透预检 + 多章合检 + --min-score 门禁退出码 2）',
    '',
    '  node cli.cjs apply <project.json> <delta.json> [--out out.json] [--advance] [--dry-run]',
    '      校验并合入章后 JSON 增量档案（支持 facts / log / growth / clues / characters / relations，--advance 自动推进到下章）'
  ].join('\n'));
}

async function main(){
  const args=process.argv.slice(2);
  const cmd=args[0]||'help';

  if(cmd==='help'||cmd==='-h'||cmd==='--help'){
    usage();
    return;
  }
  const {pos,flags}=parseArgs(args.slice(1));

  if(cmd==='init'){
    const proj=flags.has('hit')?core.blockbuster():flags.has('demo')?core.demo():flags.has('race')?core.race():core.blank();
    const outFile=pos[0]||flags.get('out')||'';
    const json=JSON.stringify(proj,null,2)+'\n';
    if(outFile){
      writeText(outFile,json);
      console.log('已生成项目文件: '+outFile+' ('+proj.meta.name+', '+proj.format+', 第 '+proj.meta.next+' 章)');
    }else{
      process.stdout.write(json);
    }
    return;
  }

  if(cmd==='set'){
    const projFile=pos[0];
    if(!projFile)throw Error('请提供项目 JSON 路径。');
    const p=core.parseProject(readText(projFile));
    const map={
      name:'name',next:'next',pov:'pov',goal:'goal',target:'target',keys:'keys',
      main:'main',sub:'sub',platform:'platform',pitch:'pitch',payoff:'payoff',
      taboo:'taboo',style:'style',task:'task',secret:'secret','genre-note':'genreNote',
      'style-profile':'styleProfile','payoff-engines':'payoffEngines',
      'scene-cast':'sceneCast',forbidden:'forbidden','style-samples':'styleSamples'
    };
    const nextMeta={...p.meta};
    let updated=0;
    for(const [fk,mk] of Object.entries(map)){
      if(flags.has(fk)){nextMeta[mk]=String(flags.get(fk)).trim();updated++;}
    }
    if(!updated)throw Error('请至少提供一个要修改的参数（如 --next、--pov、--task、--scene-cast、--style-profile、--keys）。');
    const moved=nextMeta.next!==p.meta.next||nextMeta.pov!==p.meta.pov;
    if(moved&&!flags.has('task')&&nextMeta.task===p.meta.task)nextMeta.task='';
    if(moved&&!flags.has('keys')&&nextMeta.keys===p.meta.keys)nextMeta.keys='';
    if(moved&&!flags.has('scene-cast')&&nextMeta.sceneCast===p.meta.sceneCast)nextMeta.sceneCast='';
    if(moved&&!flags.has('forbidden')&&nextMeta.forbidden===p.meta.forbidden)nextMeta.forbidden='';
    core.validate('meta',nextMeta);
    p.meta=nextMeta;
    const verified=core.parseProject(JSON.stringify(p));
    const outFile=flags.get('out')||projFile;
    writeText(outFile,JSON.stringify(verified,null,2)+'\n');
    console.log('已更新 '+outFile+'（'+verified.meta.name+' · 待写第 '+verified.meta.next+' 章 · '+verified.meta.pov+' 视角 · 文风：'+core.resolveStyleProfile(verified).name+'）');
    return;
  }

  if(cmd==='trends'){
    const sub=pos[0];
    if(!sub||!['fetch','import','diff','status'].includes(sub)){
      throw Error('trends 子命令支持：fetch / import / diff / status。运行 `node cli.cjs help` 查看用法。');
    }
    const ttlDays=Number(flags.get('ttl')||14);

    if(sub==='status'){
      const projFile=pos[1];
      if(!projFile)throw Error('用法: node cli.cjs trends status <project.json> [--ttl 14] [--json]');
      const p=core.parseProject(readText(projFile));
      const ta=core.trendAudit(p,{ttlDays});
      if(flags.has('json')){console.log(JSON.stringify(ta,null,2));return;}
      console.log('《'+p.meta.name+'》实时热点状态 · '+ta.status+(ta.latestDate?'（最新采样 '+ta.latestDate+'，距今 '+ta.ageDays+' 天，保鲜期 '+ta.ttlDays+' 天）':''));
      console.log('已登记热点条目：'+p.trends.length+' 条 ｜ 当期上升微流派：'+ta.activeRising.length+' 条 ｜ 当期过气避坑：'+ta.staleTropes.length+' 条');
      if(ta.warnings.length){
        console.log('\n【鲜度提醒】');
        for(const w of ta.warnings)console.log('  - '+w);
      }
      if(ta.staleTropes.length){
        console.log('\n【当期过气雷区】');
        for(const s of ta.staleTropes.slice(0,8))console.log('  - '+s);
      }
      return;
    }

    if(sub==='diff'){
      const f1=pos[1],f2=pos[2];
      if(!f1)throw Error('用法: node cli.cjs trends diff <project.json | old.json> [new.json] [--json]');
      let diff;
      if(f2){
        const oldRows=core.parseTrendPack(readText(f1));
        const newRows=core.parseTrendPack(readText(f2));
        diff=core.diffTrends(oldRows,newRows);
      }else{
        const raw=readText(f1);
        const parsed=JSON.parse(raw);
        if(parsed?.format&&String(parsed.format).startsWith('CN-NOVEL-')){
          diff=core.diffTrends(core.parseProject(raw));
        }else{
          diff=core.diffTrends(core.parseTrendPack(raw));
        }
      }
      if(flags.has('json')){console.log(JSON.stringify(diff,null,2));return;}
      console.log('热点跨期差分 · 最新期：'+(diff.latestDate||'无')+' ｜ 对照期：'+(diff.prevDate||'无（单期）'));
      console.log('\n【本期新冒头黑马】('+diff.emerging.length+')');
      for(const r of diff.emerging)console.log('  + ['+r.layer+'] '+r.topic+'（'+r.platform+' '+r.heat+' · '+r.change+'）');
      console.log('\n【持续走热 / 加速升温】('+diff.heating.length+')');
      for(const r of diff.heating)console.log('  ↑ ['+r.layer+'] '+r.topic+'（'+r.platform+' · '+r.change+'）');
      console.log('\n【降温 / 红海 / 过气衰退】('+diff.cooling.length+')');
      for(const r of diff.cooling)console.log('  ↓ '+r.topic+'（'+r.change+'）');
      if(diff.staleTropes.length){
        console.log('\n【过气套路避坑清单】');
        for(const s of diff.staleTropes)console.log('  ! '+s);
      }
      return;
    }

    if(sub==='import'){
      const projFile=pos[1],packFile=pos[2];
      if(!projFile||!packFile)throw Error('用法: node cli.cjs trends import <project.json> <pack.json> [--out out.json] [--dry-run]');
      const p=core.parseProject(readText(projFile));
      const rows=core.parseTrendPack(readText(packFile));
      const res=core.mergeTrends(p,rows);
      console.log('热点包解析通过：共 '+rows.length+' 条（新增 '+res.added+' 条，更新 '+res.updated+' 条）。');
      if(flags.has('dry-run')){
        console.log('[dry-run] 预演完成，未修改磁盘文件。');
        return;
      }
      const outFile=flags.get('out')||projFile;
      writeText(outFile,JSON.stringify(res.project,null,2)+'\n');
      const ta=core.trendAudit(res.project,{ttlDays});
      console.log('已写入 '+outFile+' · 当前热点状态：'+ta.status+'（最新采样 '+ta.latestDate+'）。');
      return;
    }

    if(sub==='fetch'){
      const projFile=pos[1];
      if(!projFile)throw Error('用法: node cli.cjs trends fetch <project.json> [--out trends.json] [--apply] [--sources custom.json] [--timeout 8000]');
      const p=core.parseProject(readText(projFile));
      const customSourcesFile=flags.get('sources')||'';
      const customSources=customSourcesFile?JSON.parse(readText(customSourcesFile)):null;
      const timeoutMs=Number(flags.get('timeout')||8000);
      const {pack,results}=await trendsLib.fetchLiveTrends(p,core.genres,{sources:customSources,timeoutMs});
      console.log('实时热点抓取完成（通道 A · '+pack.fetchedAt.slice(0,10)+'）：');
      for(const r of results){
        console.log('  '+(r.ok?'[OK] ':'[FALLBACK] ')+r.source+' -> '+r.count+' 条'+(r.reason?'（'+r.reason+'）':''));
      }
      const outPack=flags.get('out')||'';
      if(outPack){
        writeText(outPack,JSON.stringify(pack,null,2)+'\n');
        console.log('已导出标准热点包：'+outPack+'（共 '+pack.items.length+' 条）');
      }
      if(!pack.items.length){
        console.log('\n提示：未从公开页直接解析出有效条目（常见原因：离线环境或站点前端动态加密）。请改用通道 B：');
        console.log('  1. node cli.cjs prompt '+projFile+' trend --out trend-research.prompt.txt');
        console.log('  2. 交由联网 AI Agent 调研当下新书/黑马榜并保存 JSON 为 today-trends.json');
        console.log('  3. node cli.cjs trends import '+projFile+' today-trends.json');
        return;
      }
      if(flags.has('apply')){
        const rows=core.parseTrendPack(pack);
        const res=core.mergeTrends(p,rows);
        writeText(projFile,JSON.stringify(res.project,null,2)+'\n');
        console.log('已自动同步写入 '+projFile+'（新增 '+res.added+' 条，更新 '+res.updated+' 条）。');
      }else if(!outPack){
        process.stdout.write(JSON.stringify(pack,null,2)+'\n');
      }
      return;
    }
  }

  if(cmd==='audit'){
    const projFile=pos[0];
    if(!projFile)throw Error('请提供项目 JSON 路径。');
    const p=core.parseProject(readText(projFile));
    const a=core.analyze(p);
    const pace=core.paceData(p,a);
    const ms=core.milestoneData(p,a);
    const rev=core.reviewWindow(p);
    const growthDue=core.dueList(a);
    const pkg=core.packets(p);
    const ttlDays=Number(flags.get('ttl')||14);
    const ta=core.trendAudit(p,{ttlDays});
    const exp=core.expectationStackAudit(p);
    const data={
      name:p.meta.name,format:p.format,nextChapter:a.n,pov:p.meta.pov,
      mainGenre:p.meta.main,subGenre:p.meta.sub,platform:ms.platform,
      styleProfile:pkg.profile.name,
      charactersCount:p.characters.length,relationsCount:p.relations.length,trendsCount:p.trends.length,
      words:a.words,goal:+p.meta.goal,pace,nextMilestone:ms.nextMark,
      trendFreshness:{status:ta.status,latestDate:ta.latestDate,ageDays:ta.ageDays,stale:ta.stale,warnings:ta.warnings,staleTropesCount:ta.staleTropes.length},
      expectationStack:{activeCount:exp.activeCount,warnings:exp.notes},
      omittedVisibleFacts:pkg.omitted.map(r=>r.key),
      dueClues:a.due,conflicts:a.err,dueGrowth:growthDue,rhythmWarnings:rev.notes,
      recentMoods:rev.rows.map(r=>({ch:r.ch,mood:r.mood,hook:r.hook,gain:r.gain,actor:r.actor}))
    };
    if(flags.has('json')){
      console.log(JSON.stringify(data,null,2));
      return;
    }
    console.log('《'+p.meta.name+'》全书审计（'+p.format+'） · 待写第 '+a.n+' 章（'+p.meta.pov+' 视角 · 文风：'+pkg.profile.name+'）');
    console.log('题材：'+p.meta.main+(p.meta.sub!=='不搭配'?' × '+p.meta.sub:'')+' ｜ 平台：'+ms.platform+' ｜ 人物 '+p.characters.length+' / 关系 '+p.relations.length+' / 热点 '+p.trends.length);
    console.log('进度：已登记 '+a.words.toLocaleString('zh-CN')+' / '+Number(p.meta.goal).toLocaleString('zh-CN')+' 字（已记 '+pace.recorded+' 章，样本章均 '+Math.round(pace.avg)+' 字）');
    if(ms.nextMark)console.log('下一生死卡点：'+ms.nextMark.label+'（'+(ms.nextMark.byWords?'还差 '+ms.nextMark.wordLeft+' 字':'还差 '+ms.nextMark.chLeft+' 章 / '+ms.nextMark.wordLeft+' 字')+'）— '+ms.nextMark.goal);
    else console.log('平台卡点：已跨过全部预设卡点。');
    console.log('实时热点状态：'+ta.status+(ta.latestDate?'（最新 '+ta.latestDate+'，距今 '+ta.ageDays+' 天）':''));
    if(pkg.omitted.length)console.log('筛选词提示：当前视角另有 '+pkg.omitted.length+' 条旧事实未命中筛选词（'+pkg.omitted.map(r=>r.key).join('、')+'）');
    const sections=[
      ['实时热点鲜度与过气提醒',ta.warnings],
      ['多层期待栈预警',exp.notes],
      ['到期伏笔与期待',a.due],
      ['状态冲突与缺项',a.err],
      ['人物成长待检验',growthDue],
      ['近十章节奏与情绪预警',rev.notes]
    ];
    for(const [title,items] of sections){
      console.log('\n【'+title+'】('+items.length+')');
      if(!items.length)console.log('  无异常');
      else for(const s of items)console.log('  - '+s);
    }
    return;
  }

  if(cmd==='prompt'){
    const projFile=pos[0],mode=pos[1]||'write';
    if(!projFile)throw Error('请提供项目 JSON 路径与模式（trend/beat/write/polish/dialogue/review/extract/pitch/faction/writer/editor）。');
    const validModes=[...core.promptModes.map(m=>m.id),'writer','editor'];
    if(!validModes.includes(mode))throw Error('不支持的模式 '+mode+'，可选：'+validModes.join(', '));
    const p=core.parseProject(readText(projFile));
    const draft=flags.get('draft')?readText(flags.get('draft')):'';
    const beat=flags.get('beat')?readText(flags.get('beat')):'';
    const prev=flags.get('prev')?readText(flags.get('prev')):'';
    const profile=flags.get('profile')||'';
    const text=core.buildPrompt(p,mode,{draft,beat,prev,profile});
    const outFile=flags.get('out')||'';
    if(outFile){
      writeText(outFile,text);
      console.log('已导出 '+mode+' 指令包到 '+outFile+'（'+text.length+' 字符）');
    }else{
      process.stdout.write(text+'\n');
    }
    return;
  }

  if(cmd==='check'){
    if(!pos.length)throw Error('请提供至少一个待体检的正文文件路径。');
    let project=null,target=Number(flags.get('target')||3000),pov=String(flags.get('pov')||'');
    const profile=String(flags.get('profile')||'');
    const projFile=flags.get('project')||'';
    if(projFile){
      project=core.parseProject(readText(projFile));
      if(!flags.has('target'))target=+project.meta.target;
      if(!pov)pov=project.meta.pov;
    }
    const minScore=flags.has('min-score')?Number(flags.get('min-score')):null;
    if(minScore!==null&&(Number.isNaN(minScore)||minScore<0||minScore>100))throw Error('--min-score 必须为 0–100 的数字');

    if(pos.length>1){
      const chapters=pos.map(f=>({name:path.basename(f),text:readText(f)}));
      const batch=core.lintBatch(chapters,{project,target,pov,profile});
      const minChScore=batch.items.reduce((m,x)=>Math.min(m,x.rep.score),100);
      if(flags.has('json')){
        console.log(JSON.stringify(batch,null,2));
      }else{
        console.log('多章批量体检报告 · 共 '+batch.count+' 章 ｜ 总计 '+batch.totalWords.toLocaleString('zh-CN')+' 字 ｜ 平均分 '+batch.avgScore+'/100（最低 '+minChScore+'）');
        for(const {name,rep} of batch.items){
          console.log('  - '+name+' ['+rep.profile+']：'+rep.score+'/100（'+rep.grade+'）｜ '+rep.words+' 字 ｜ 病灶 '+rep.hits.reduce((s,h)=>s+h.count,0)+' 处 ｜ 段落墙 '+rep.stats.wallParas+' 段 ｜ 疑似剧透 '+rep.spoilerAlerts.length);
        }
        if(batch.topRecurring.length){
          console.log('\n【跨章高频口癖 / 重复病灶】');
          for(const r of batch.topRecurring)console.log('  - ['+r.cat+'] '+r.term+' 共 '+r.total+' 次（出现在：'+r.chapters.join('、')+'）');
        }
      }
      if(minScore!==null&&minChScore<minScore){
        console.error('\n[质量门禁未通过] 最低单章得分 '+minChScore+' < 门槛 '+minScore);
        process.exitCode=2;return;
      }
      return;
    }

    const rep=core.lintDraft(readText(pos[0]),{project,target,pov,profile});
    if(flags.has('json')){
      console.log(JSON.stringify(rep,null,2));
    }else{
      console.log('正文离线体检报告 v3 · 文风：'+rep.profile+' ｜ 评分 '+rep.score+'/100（'+rep.grade+'）');
      console.log('分项：去 AI 味与安全 '+rep.breakdown.ai+'/42 ｜ 正向文笔质感 '+rep.breakdown.prose+'/24 ｜ 题材可读性 '+rep.breakdown.read+'/18 ｜ 钩子与篇幅 '+rep.breakdown.hook+'/16');
      console.log('统计：'+rep.words+' 字（目标 '+rep.target+'）｜ '+rep.stats.paragraphs+' 段（段均 '+rep.stats.avgPara+' 字，最长 '+rep.stats.maxPara+' 字，段落墙 '+rep.stats.wallParas+' 段）｜ 对话占比 '+(rep.stats.dialogueRatio*100).toFixed(1)+'% ｜ 句长变速 CV='+rep.stats.prose.sentenceCv+' ｜ 非视觉感官 '+rep.stats.prose.nonVisualChannels+'/4 ｜ 连续纯对话 '+rep.stats.prose.dialogueStackMax);
      if(rep.spoilerAlerts.length){
        console.log('\n【全维疑似越权剧透 / 禁写预警】');
        for(const s of rep.spoilerAlerts)console.log('  - 正文出现「'+s.phrase+'」〔'+s.sourceType+'〕→ '+s.factKey+'（可见：'+s.who+'）');
      }
      if(rep.stats.prose.localRepeats.length){
        console.log('\n【局部高频复读实词】');
        console.log('  '+rep.stats.prose.localRepeats.map(r=>r.word+'×'+r.count+'('+r.perK+'/千字)').join('、'));
      }
      console.log('\n【优先修改建议】');
      for(const s of rep.suggestions)console.log('  - '+s);
      if(rep.hits.length){
        console.log('\n【AI 腔 / 大模型指纹 / 语境违和 / 越界命中】');
        for(const h of rep.hits)console.log('  - ['+h.cat+'] '+h.term+' ×'+h.count+' ｜ '+h.sample);
      }
    }
    if(minScore!==null&&rep.score<minScore){
      console.error('\n[质量门禁未通过] 当前得分 '+rep.score+' < 门槛 '+minScore);
      process.exitCode=2;return;
    }
    return;
  }

  if(cmd==='apply'){
    const projFile=pos[0],deltaFile=pos[1];
    if(!projFile||!deltaFile)throw Error('用法: node cli.cjs apply <project.json> <delta.json> [--out <out.json>] [--advance] [--dry-run]');
    const p=core.parseProject(readText(projFile));
    const ops=core.parseDelta(readText(deltaFile),p);
    const bad=ops.filter(o=>!o.ok);
    console.log('共解析 '+ops.length+' 条变更（通过 '+(ops.length-bad.length)+' 条，错误 '+bad.length+' 条）：');
    for(const op of ops)console.log('  '+(op.ok?'[OK] ':'[ERR] ')+op.label+(op.ok?'':' -> '+op.err));
    if(bad.length)throw Error('存在 '+bad.length+' 条校验失败记录，已中止写入。请修正后重试。');
    const advance=flags.has('advance');
    const res=core.applyDelta(p,ops,{advance});
    if(flags.has('dry-run')){
      console.log('\n[dry-run] 预演通过，共拟入库 '+res.applied+' 条记录'+(advance?'，推进至第 '+res.project.meta.next+' 章':'')+'。未修改磁盘文件。');
      return;
    }
    const outFile=flags.get('out')||projFile;
    writeText(outFile,JSON.stringify(res.project,null,2)+'\n');
    console.log('\n已入库 '+res.applied+' 条记录至 '+outFile+(advance?'，并推进至第 '+res.project.meta.next+' 章':'')+'。');
    if(res.warnings.length){
      console.log('核对提醒：');
      for(const w of res.warnings)console.log('  - '+w);
    }
    return;
  }

  throw Error('未知命令: '+cmd+'。运行 `node cli.cjs help` 查看用法。');
}

main().catch(err=>{
  console.error('错误: '+err.message);
  process.exitCode=1;
});
