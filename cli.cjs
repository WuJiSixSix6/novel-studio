#!/usr/bin/env node
'use strict';

const fs=require('node:fs');
const path=require('node:path');
const core=require('./src/core.js');

const args=process.argv.slice(2);
const cmd=args[0]||'help';

function readText(file){
  return fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'');
}
function flagValue(list,name){
  const i=list.indexOf(name);
  return i>=0&&i+1<list.length?list[i+1]:'';
}
function hasFlag(list,name){return list.includes(name)}
function positional(list){
  const out=[];
  for(let i=0;i<list.length;i++){
    const a=list[i];
    if(['--draft','--out','--project','--target','--pov'].includes(a)){i++;continue;}
    if(a.startsWith('--'))continue;
    out.push(a);
  }
  return out;
}

function usage(){
  console.log([
    'Novel Studio CLI · 面向高质量爆款的离线 AI 长篇小说工程工具（零第三方依赖）',
    '',
    '用法:',
    '  node cli.cjs init [out.json] [--hit|--demo|--race]',
    '      生成空白或示范项目 JSON（--hit 为《赊账典当行》高质量爆款示例）',
    '',
    '  node cli.cjs audit <project.json> [--json]',
    '      全书健康审计：平台生死卡点、篇幅预测、到期伏笔/期待、状态冲突、人物检验与近十章情绪节奏预警',
    '',
    '  node cli.cjs prompt <project.json> <mode> [--draft <chapter.txt>] [--out <prompt.txt>]',
    '      生成 AI 协作提示词包。mode 支持:',
    '        beat    (防剧透) 本章爆款节拍/场次细纲',
    '        write   (防剧透) 限知视角正文执笔（含去 AI 味禁令）',
    '        polish  (防剧透) 去 AI 味与爆款节奏精修（可配合 --draft 自动嵌入体检问题）',
    '        review  (作者专用) 连续性排雷 + 爆款留存与毒点双审',
    '        extract (作者专用) 章后档案抽取（输出可被 apply 导入的严格 JSON）',
    '        pitch   (作者专用) 开书爆款卖点与黄金三章压测',
    '        writer / editor 原始双栏资料',
    '',
    '  node cli.cjs check <draft.txt> [--project <project.json>] [--target 3000] [--pov 角色名] [--json]',
    '      离线正文体检：扫描 AI 套词、论文腔、情绪直白播报、章尾说教、视角越界词、移动端段落墙与对话占比',
    '',
    '  node cli.cjs apply <project.json> <delta.json> [--out <out.json>] [--advance] [--dry-run]',
    '      校验并合入 AI 章后抽取的 JSON 增量档案（支持 Markdown ```json 代码块，--advance 自动待写章 +1）'
  ].join('\n'));
}

try{
  const rest=args.slice(1);
  const pos=positional(rest);

  if(cmd==='help'||cmd==='-h'||cmd==='--help'){
    usage();
    process.exit(0);
  }

  if(cmd==='init'){
    const proj=hasFlag(rest,'--hit')?core.blockbuster():hasFlag(rest,'--demo')?core.demo():hasFlag(rest,'--race')?core.race():core.blank();
    const outFile=pos[0]||flagValue(rest,'--out');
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

  if(cmd==='audit'){
    const projFile=pos[0];
    if(!projFile)throw Error('请提供项目 JSON 路径。');
    const p=core.parseProject(readText(projFile));
    const a=core.analyze(p);
    const pace=core.paceData(p,a);
    const ms=core.milestoneData(p,a);
    const rev=core.reviewWindow(p);
    const growthDue=core.dueList(a);
    const data={
      name:p.meta.name,format:p.format,nextChapter:a.n,pov:p.meta.pov,
      mainGenre:p.meta.main,subGenre:p.meta.sub,platform:ms.platform,
      words:a.words,goal:+p.meta.goal,pace,nextMilestone:ms.nextMark,
      dueClues:a.due,conflicts:a.err,dueGrowth:growthDue,rhythmWarnings:rev.notes,
      recentMoods:rev.rows.map(r=>({ch:r.ch,mood:r.mood,hook:r.hook,gain:r.gain,actor:r.actor}))
    };
    if(hasFlag(rest,'--json')){
      console.log(JSON.stringify(data,null,2));
      process.exit(0);
    }
    console.log('《'+p.meta.name+'》全书审计 · 待写第 '+a.n+' 章（'+p.meta.pov+' 视角）');
    console.log('题材：'+p.meta.main+(p.meta.sub!=='不搭配'?' × '+p.meta.sub:'')+' ｜ 平台：'+ms.platform);
    console.log('进度：已登记 '+a.words.toLocaleString('zh-CN')+' / '+Number(p.meta.goal).toLocaleString('zh-CN')+' 字（已记 '+pace.recorded+' 章，样本章均 '+Math.round(pace.avg)+' 字）');
    if(ms.nextMark)console.log('下一生死卡点：'+ms.nextMark.label+'（还差 '+ms.nextMark.chLeft+' 章 / '+ms.nextMark.wordLeft+' 字）— '+ms.nextMark.goal);
    else console.log('平台卡点：已跨过全部预设卡点。');
    const sections=[
      ['到期伏笔与期待',a.due],
      ['状态冲突与缺项',a.err],
      ['人物成长待检验',growthDue],
      ['近十章节奏与情绪预警',rev.notes]
    ];
    for(const [title,items] of sections){
      console.log('\n【'+title+'】(' +items.length+')');
      if(!items.length)console.log('  无异常');
      else for(const s of items)console.log('  - '+s);
    }
    process.exit(0);
  }

  if(cmd==='prompt'){
    const projFile=pos[0],mode=pos[1]||'write';
    if(!projFile)throw Error('请提供项目 JSON 路径与模式（beat/write/polish/review/extract/pitch/writer/editor）。');
    const validModes=[...core.promptModes.map(m=>m.id),'writer','editor'];
    if(!validModes.includes(mode))throw Error('不支持的模式 '+mode+'，可选：'+validModes.join(', '));
    const p=core.parseProject(readText(projFile));
    const draftFile=flagValue(rest,'--draft');
    const draft=draftFile?readText(draftFile):'';
    const text=core.buildPrompt(p,mode,{draft});
    const outFile=flagValue(rest,'--out');
    if(outFile){
      fs.writeFileSync(outFile,text,'utf8');
      console.log('已导出 '+mode+' 指令包到 '+outFile+'（'+text.length+' 字符）');
    }else{
      process.stdout.write(text+'\n');
    }
    process.exit(0);
  }

  if(cmd==='check'){
    const draftFile=pos[0];
    if(!draftFile)throw Error('请提供待体检的正文文件路径。');
    const text=readText(draftFile);
    let target=Number(flagValue(rest,'--target')||3000);
    let pov=flagValue(rest,'--pov');
    const projFile=flagValue(rest,'--project');
    if(projFile){
      const p=core.parseProject(readText(projFile));
      if(!flagValue(rest,'--target'))target=+p.meta.target;
      if(!pov)pov=p.meta.pov;
    }
    const rep=core.lintDraft(text,{target,pov});
    if(hasFlag(rest,'--json')){
      console.log(JSON.stringify(rep,null,2));
      process.exit(0);
    }
    console.log('正文离线体检报告 · 评分 '+rep.score+'/100（'+rep.grade+'）');
    console.log('分项：去 AI 味 '+rep.breakdown.ai+'/48 ｜ 可读性 '+rep.breakdown.read+'/32 ｜ 钩子与篇幅 '+rep.breakdown.hook+'/20');
    console.log('统计：'+rep.words+' 字（目标 '+rep.target+'）｜ '+rep.stats.paragraphs+' 段（段均 '+rep.stats.avgPara+' 字，最长 '+rep.stats.maxPara+' 字，段落墙 '+rep.stats.wallParas+' 段）｜ 对话占比 '+(rep.stats.dialogueRatio*100).toFixed(1)+'% ｜ 虚饰副词 '+rep.stats.advPerK.toFixed(1)+'/千字');
    console.log('\n【优先修改建议】');
    for(const s of rep.suggestions)console.log('  - '+s);
    if(rep.hits.length){
      console.log('\n【AI 腔 / 播报 / 越界命中】');
      for(const h of rep.hits)console.log('  - ['+h.cat+'] '+h.term+' ×'+h.count+' ｜ '+h.sample);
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
    const advance=hasFlag(rest,'--advance');
    const res=core.applyDelta(p,ops,{advance});
    if(hasFlag(rest,'--dry-run')){
      console.log('\n[dry-run] 预演通过，共拟入库 '+res.applied+' 条记录'+(advance?'，推进至第 '+res.project.meta.next+' 章':'')+'。未修改磁盘文件。');
      process.exit(0);
    }
    const outFile=flagValue(rest,'--out')||projFile;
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
