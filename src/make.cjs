const fs=require('fs'),out='../kit/';
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').trim();
const save=(f,s)=>fs.writeFileSync(out+f,s,'utf8');
const h=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const rich=s=>h(s).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
const book=read('book.md'), [intro,...ch]=book.split(/\n## (?=\d\d｜)/);
const row=l=>l.slice(1,-1).split('|').map(x=>x.trim());
function render(body,n){
let all=body.trim().split('\n').filter(x=>x.trim()),html='',i=0;while(i<all.length){
let s=all[i];
if(s.startsWith('```')){i++;let code=[];while(i<all.length&&!all[i].startsWith('```'))code.push(all[i++]);i++;html+='<pre><code>'+h(code.join('\n'))+'</code></pre>';continue}
if(s.startsWith('|')){
let cols=row(s);html+='<div class="table"><table'+(cols.length>4?' class="wide"':'')+'><thead><tr>'+cols.map(x=>'<th>'+rich(x)+'</th>').join('')+'</tr></thead><tbody>';i+=2;
while(all[i]?.startsWith('|')){const cells=row(all[i++]);if(cells.length!==cols.length)throw Error(s);html+='<tr>'+cells.map(x=>'<td>'+rich(x)+'</td>').join('')+'</tr>'} html+='</tbody></table></div>';continue}
if(s.startsWith('>')){html+='<blockquote'+(['07','10','22','25','29','33'].includes(n)&&!s.startsWith('> 插入')?' class="story"':'')+'>';while(all[i]?.startsWith('>')){const a=all[i++].slice(1).trim(); if(a)html+='<p>'+rich(a)+'</p>'}html+='</blockquote>';continue}
if(/^(- |\d+\. )/.test(s)){let type=s.startsWith('-')?'ul':'ol';html+='<'+type+'>';while(/^(- |\d+\. )/.test(all[i]||''))html+='<li>'+rich(all[i++].replace(/^(- |\d+\. )/,''))+'</li>';html+='</'+type+'>';continue}
if(s.startsWith('#')){let lvl=s.match(/^#+/)[0].length;html+='<h'+lvl+'>'+rich(s.slice(lvl+1))+'</h'+lvl+'>'}else html+='<p>'+rich(s)+'</p>';i++}
return html}
let nav='<a href="#top" class="brand">长篇小说开发手册</a>',main='',groups={'01':'开书前','07':'写出第一卷','14':'长篇连续性','18':'发布与完结','23':'人物与群像','26':'热门题材与组合','29':'百万字以上','31':'爆款与 AI 实战'};
const labels=['立项五问','热点取样','题材选择','防止雷同','人物设计','六卷总纲','双版开篇','前十二章','因果转折','情感爆点','追读节奏','单章写作','中段修复','长篇档案','排查穿帮','伏笔回收','视角资料','内容边界','权利与发布','试读复盘','AI 协作','结局验收','能力与情感','挫折与代价','主角团成长','榜单取样','十四种开篇','多题材组合','十二卷总纲','百万字交接','爆款引擎','生死卡点','去 AI 味','AI 流水线','实时热点','多元文风'];
for(const s of ch){const [head,...rest]=s.split('\n');const [num,name,title]=head.split(/｜| · /);const label=labels[Number(num)-1]||name;if(groups[num])nav+='<label>'+groups[num]+'</label>';nav+='<a href="#p'+num+'" title="'+title+'"><em>'+num+'</em>'+label+'</a>';
main+='<section id="p'+num+'"><header><span class="num">'+num+'　'+name+'</span><span>长篇小说开发手册　/　'+num+' / '+ch.length+'</span></header><h2>'+title+'</h2>'+render(rest.join('\n'),num)+'<a href="#top" class="back">↑　回到开头</a></section>'}
const art='<svg viewBox="0 0 250 240" aria-hidden="true" fill="none" stroke-width="1.5">'+[75,66,54,40,31,18,9].map((r,i)=>'<ellipse cx="151" cy="154" rx="'+(1.25*r)+'" ry="'+(.43*r)+'" stroke="'+(i%2?'#cd9875':'#84a99b')+'"/>').join('')+'<path d="M151 49v96M130 26v30M171 8v64M195 84v34M107 62v54" stroke="#8aa69a"/><circle cx="151" cy="154" r="4.8" fill="#af5937"/></svg>';
const page='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>长篇小说开发手册 · 高质量爆款与 AI 连载工程</title><style>'+read('book.css')+'</style><body><button class="mobile" onclick="document.querySelector(\'aside\').classList.toggle(\'open\')">☰　章节目录　/　长篇小说开发手册</button><aside>'+nav+'<footer>2026.12　·　中文高质量爆款版<br>'+ch.length+' 节　/　三组完整示范</footer></aside><main><article><div class="cover" id="top">'+art+'<span class="kicker">创作与编辑　/　高质量爆款长篇连载　　01</span>'+render(intro)+'<div class="links"><a href="#p01">开始立项</a><a href="#p31">爆款引擎</a><a href="#p33">去 AI 味</a><a href="#p35">实时热点雷达</a><a href="#p36">多元文风与人物DNA</a><a href="#p34">AI 九步流水线</a><a href="02-连载工作台.html">打开连载工作台 ↗</a><button onclick="window.print()">打印手册</button></div></div>'+main+'</article></main><script>const a=document.querySelector("aside");a.onclick=()=>a.classList.remove("open");const links=[...a.querySelectorAll("a")];let active;function sync(){const current=[...document.querySelectorAll("section")].filter(e=>e.getBoundingClientRect().top<innerHeight*.36).pop()?.id||"top";if(active===current)return;active=current;links.forEach(l=>{let on=l.hash==="#"+current;l.classList.toggle("on",on);if(on){let y=l.offsetTop-a.scrollTop;if(y<10||y>a.clientHeight-44)a.scrollTop=l.offsetTop-a.clientHeight*.4}})}addEventListener("scroll",sync,{passive:true});sync()</script></body></html>';
save("01-长篇小说开发手册.html",page);save("04-手册可编辑源稿.md",book+'\n');console.log(ch.length,page.length)
if(fs.existsSync('work.html')&&fs.existsSync('core.js')&&fs.existsSync('app.js'))save("02-连载工作台.html",read('work.html').replace('/*SCRIPT*/',()=>read('core.js')+'\n'+read('app.js')));
if(fs.existsSync('templates.md'))save('03-创作与审稿模板.md',read('templates.md')+'\n');
