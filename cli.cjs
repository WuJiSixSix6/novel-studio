#!/usr/bin/env node
'use strict';

const fs=require('node:fs');
const path=require('node:path');
const core=require('./src/core.js');

const VALUE_FLAGS=new Set([
  'draft','out','project','target','pov','min-score',
  'next','name','goal','keys','main','sub','platform','pitch','payoff','taboo','style','task','secret','genre-note'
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

function usage(){
  console.log([
    'Novel Studio CLI · 面向高质量爆款的离线 AI 长篇小说工程工具（零第三方依赖）',
    '',
    '用法:',
    '  node cli.cjs init [out.json] [--hit|--demo|--race]',
    '      生成空白或示范项目 JSON（--hit 为《赊账典当行》高质量爆款示例）',
    '',
    '  node cli.cjs set <project.json> [--next N] [--pov 角色] [--task "..."] [--keys "..."] [--platform "..."] [--out out.json]',
    '      更新项目配置或准备下一章边界（完整执行 schema 校验）',
    '',
    '  node cli.cjs audit <project.json> [--json]',
    '      全书健康审计：平台生死卡点、篇幅预测、到期伏笔/期待、状态冲突、人物检验与近十章情绪节奏预警',
    '',
    '  node cli.cjs prompt <project.json> <mode> [--draft <chapter.txt>] [--out <prompt.txt>]',
    '      生成 AI 协作提示词包。mode 支持:',
    '        beat     (防剧透) 1 · 本章爆款节拍/场次细纲',
    '        write    (防剧透) 2 · 限知视角正文执笔（含去 AI 味禁令与人物声音锚点）',
    '        polish   (防剧透) 3 · 去 AI 味与爆款节奏精修（可配合 --draft 自动嵌入体检病灶）',
    '        dialogue (防剧透) 4 · 人物声音与对白潜台词打磨',
    '        review   (作者专用) 5 · 连续性排雷 + 爆款留存与毒点双审',
    '        extract  (作者专用) 6 · 章后档案抽取（输出可被 apply 导入的严格 JSON）',
    '        pitch    (作者专用) 7 · 开书爆款卖点与黄金三章压测',
    '        writer / editor 原始双栏资料',
    '',
    '  node cli.cjs check <draft1.txt> [draft2.txt ...] [--project <project.json>] [--target 3000] [--pov 角色] [--min-score 85] [--json]',
    '      离线正文体检（支持单章或黄金三章/多章批量合检）。设 --min-score 后，不达标返回退出码 2（可接入 Agent 自动精修循环）',
    '',
    '  node cli.cjs apply <project.json> <delta.json> [--out <out.json>] [--advance] [--dry-run]',
    '      校验并合入 AI 章后抽取的 JSON 增量档案（支持 Markdown ```json 代码块，--advance 自动待写章 +1）'
  ].join('\n'));
}

const args=process.argv.slice(2);
const cmd=args[0]||'help';

try{
  if(cmd==='help'||cmd==='-h'||cmd==='--help'){
    usage();
    process.exit(0);
  }
  const {pos,flags}=parseArgs(args.slice(1));

  if(cmd==='init'){
    const proj=flags.has('hit')?core.blockbuster():flags.has('demo')?core.demo():flags.has('race')?core.race():core.blank();
    const outFile=pos[0]||flags.get('out')||'';
    const json=JSON.stringify(proj,null,2)+'\n';
    if(outFile){
      fs.mkdirSync(path.dirname(path.resolve(outFile)),{recursive:true});
      fs.writeFileSync(outFile,json,'utf8');
      console.log('已生成项目文件: '+outFile+' ('+proj.meta.name+', 第 '+proj.meta.next+' 章)');
    }else{
      process.stdout.write(json);
    }
    process.exit(0);
  }

  if(cmd==='set'){
    const projFile=pos[0];
    if(!projFile)throw Error('请提供项目 JSON 路径。');
    const p=core.parseProject(readText(projFile));
    const map={
      name:'name',next:'next',pov:'pov',goal:'goal',target:'target',keys:'keys',
      main:'main',sub:'sub',platform:'platform',pitch:'pitch',payoff:'payoff',
      taboo:'taboo',style:'style',task:'task',secret:'secret','genre-note':'genreNote'
    };
    const nextMeta={...p.meta};
    let updated=0;
    for(const [fk,mk] of Object.entries(map)){
      if(flags.has(fk)){nextMeta[mk]=String(flags.get(fk)).trim();updated++;}
    }
    if(!updated)throw Error('请至少提供一个要修改的参数（如 --next、--pov、--task、--keys、--platform）。');
    const moved=nextMeta.next!==p.meta.next||nextMeta.pov!==p.meta.pov;
    if(moved&&!flags.has('task')&&nextMeta.task===p.meta.task)nextMeta.task='';
    if(moved&&!flags.has('keys')&&nextMeta.keys===p.meta.keys)nextMeta.keys='';
    core.validate('meta',nextMeta);
    p.meta=nextMeta;
    const verified=core.parseProject(JSON.stringify(p));
    const outFile=flags.get('out')||projFile;
    fs.writeFileSync(outFile,JSON.stringify(verified,null,2)+'\n','utf8');
    console.log('已更新 '+outFile+'（'+verified.meta.name+' · 待写第 '+verified.meta.next+' 章 · '+verified.meta.pov+' 视角）');
    process.exit(0);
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
    const data={
      name:p.meta.name,format:p.format,nextChapter:a.n,pov:p.meta.pov,
      mainGenre:p.meta.main,subGenre:p.meta.sub,platform:ms.platform,
      words:a.words,goal:+p.meta.goal,pace,nextMilestone:ms.nextMark,
      omittedVisibleFacts:pkg.omitted.map(r=>r.key),
      dueClues:a.due,conflicts:a.err,dueGrowth:growthDue,rhythmWarnings:rev.notes,
      recentMoods:rev.rows.map(r=>({ch:r.ch,mood:r.mood,hook:r.hook,gain:r.gain,actor:r.actor}))
    };
    if(flags.has('json')){
      console.log(JSON.stringify(data,null,2));
      process.exit(0);
    }
    console.log('《'+p.meta.name+'》全书审计 · 待写第 '+a.n+' 章（'+p.meta.pov+' 视角）');
    console.log('题材：'+p.meta.main+(p.meta.sub!=='不搭配'?' × '+p.meta.sub:'')+' ｜ 平台：'+ms.platform);
    console.log('进度：已登记 '+a.words.toLocaleString('zh-CN')+' / '+Number(p.meta.goal).toLocaleString('zh-CN')+' 字（已记 '+pace.recorded+' 章，样本章均 '+Math.round(pace.avg)+' 字）');
    if(ms.nextMark)console.log('下一生死卡点：'+ms.nextMark.label+'（'+(ms.nextMark.byWords?'还差 '+ms.nextMark.wordLeft+' 字':'还差 '+ms.nextMark.chLeft+' 章 / '+ms.nextMark.wordLeft+' 字')+'）— '+ms.nextMark.goal);
    else console.log('平台卡点：已跨过全部预设卡点。');
    if(pkg.omitted.length)console.log('筛选词提示：当前视角另有 '+pkg.omitted.length+' 条旧事实未命中筛选词（'+pkg.omitted.map(r=>r.key).join('、')+'）');
    const sections=[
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
    process.exit(0);
  }

  if(cmd==='prompt'){
    const projFile=pos[0],mode=pos[1]||'write';
    if(!projFile)throw Error('请提供项目 JSON 路径与模式（beat/write/polish/dialogue/review/extract/pitch/writer/editor）。');
    const validModes=[...core.promptModes.map(m=>m.id),'writer','editor'];
    if(!validModes.includes(mode))throw Error('不支持的模式 '+mode+'，可选：'+validModes.join(', '));
    const p=core.parseProject(readText(projFile));
    const draftFile=flags.get('draft')||'';
    const draft=draftFile?readText(draftFile):'';
    const text=core.buildPrompt(p,mode,{draft});
    const outFile=flags.get('out')||'';
    if(outFile){
      fs.writeFileSync(outFile,text,'utf8');
      console.log('已导出 '+mode+' 指令包到 '+outFile+'（'+text.length+' 字符）');
    }else{
      process.stdout.write(text+'\n');
    }
    process.exit(0);
  }

  if(cmd==='check'){
    if(!pos.length)throw Error('请提供至少一个待体检的正文文件路径。');
    let project=null,target=Number(flags.get('target')||3000),pov=String(flags.get('pov')||'');
    const projFile=flags.get('project')||'';
    if(projFile){
      project=core.parseProject(readText(projFile));
      if(!flags.has('target'))target=+project.meta.target;
      if(!pov)pov=project.meta.pov;
    }
    const minScore=flags.has('min-score')?Number(flags.get('min-score')):null;
    if(minScore!==null&&(Number.isNaN(minScore)||minScore<0||minScore>100))throw Error('--min-score 必须为 0–100 的数字');

    // 多章批量合检（如黄金三章 / 前十章连检）
    if(pos.length>1){
      const chapters=pos.map(f=>({name:path.basename(f),text:readText(f)}));
      const batch=core.lintBatch(chapters,{project,target,pov});
      const minChScore=batch.items.reduce((m,x)=>Math.min(m,x.rep.score),100);
      if(flags.has('json')){
        console.log(JSON.stringify(batch,null,2));
      }else{
        console.log('多章批量体检报告 · 共 '+batch.count+' 章 ｜ 总计 '+batch.totalWords.toLocaleString('zh-CN')+' 字 ｜ 平均分 '+batch.avgScore+'/100（最低 '+minChScore+'）');
        for(const {name,rep} of batch.items){
          console.log('  - '+name+'：'+rep.score+'/100（'+rep.grade+'）｜ '+rep.words+' 字 ｜ 病灶 '+rep.hits.reduce((s,h)=>s+h.count,0)+' 处 ｜ 段落墙 '+rep.stats.wallParas+' 段 ｜ 疑似剧透 '+rep.spoilerAlerts.length);
        }
        if(batch.topRecurring.length){
          console.log('\n【跨章高频口癖 / 重复病灶】');
          for(const r of batch.topRecurring)console.log('  - ['+r.cat+'] '+r.term+' 共 '+r.total+' 次（出现在：'+r.chapters.join('、')+'）');
        }
      }
      if(minScore!==null&&minChScore<minScore){
        console.error('\n[质量门禁未通过] 最低单章得分 '+minChScore+' < 门槛 '+minScore);
        process.exit(2);
      }
      process.exit(0);
    }

    // 单章体检
    const rep=core.lintDraft(readText(pos[0]),{project,target,pov});
    if(flags.has('json')){
      console.log(JSON.stringify(rep,null,2));
    }else{
      console.log('正文离线体检报告 · 评分 '+rep.score+'/100（'+rep.grade+'）');
      console.log('分项：去 AI 味与指纹 '+rep.breakdown.ai+'/48 ｜ 可读性 '+rep.breakdown.read+'/32 ｜ 钩子与篇幅 '+rep.breakdown.hook+'/20');
      console.log('统计：'+rep.words+' 字（目标 '+rep.target+'）｜ '+rep.stats.paragraphs+' 段（段均 '+rep.stats.avgPara+' 字，最长 '+rep.stats.maxPara+' 字，段落墙 '+rep.stats.wallParas+' 段）｜ 对话占比 '+(rep.stats.dialogueRatio*100).toFixed(1)+'% ｜ 副词 '+rep.stats.advPerK.toFixed(1)+' · 明喻 '+rep.stats.similePerK.toFixed(1)+'/千字');
      if(rep.spoilerAlerts.length){
        console.log('\n【疑似越权剧透预检】');
        for(const s of rep.spoilerAlerts)console.log('  - 正文出现「'+s.phrase+'」→ 对应私有事实：'+s.factKey+'（可用：'+s.who+'）');
      }
      console.log('\n【优先修改建议】');
      for(const s of rep.suggestions)console.log('  - '+s);
      if(rep.hits.length){
        console.log('\n【AI 腔 / 大模型指纹 / 播报 / 越界命中】');
        for(const h of rep.hits)console.log('  - ['+h.cat+'] '+h.term+' ×'+h.count+' ｜ '+h.sample);
      }
    }
    if(minScore!==null&&rep.score<minScore){
      console.error('\n[质量门禁未通过] 当前得分 '+rep.score+' < 门槛 '+minScore);
      process.exit(2);
    }
    process.exit(0);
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
      process.exit(0);
    }
    const outFile=flags.get('out')||projFile;
    fs.writeFileSync(outFile,JSON.stringify(res.project,null,2)+'\n','utf8');
    console.log('\n已入库 '+res.applied+' 条记录至 '+outFile+(advance?'，并推进至第 '+res.project.meta.next+' 章':'')+'。');
    if(res.warnings.length){
      console.log('核对提醒：');
      for(const w of res.warnings)console.log('  - '+w);
    }
    process.exit(0);
  }

  throw Error('未知命令: '+cmd+'。运行 `node cli.cjs help` 查看用法。');
}catch(err){
  console.error('错误: '+err.message);
  process.exit(1);
}
