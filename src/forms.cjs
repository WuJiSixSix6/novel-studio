const fs=require('fs'),zip=require('node:zlib');
const out='../kit/';
const xml='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const ns='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const docs=fs.readFileSync('templates.md','utf8').replace(/\r/g,'').trim().split(/\n## /).slice(1);
function run(t,size,color,bold=false,font='微软雅黑'){
return '<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="'+font+'"/>'+(bold?'<w:b/>':'')+'<w:color w:val="'+color+'"/><w:sz w:val="'+size+'"/><w:szCs w:val="'+size+'"/></w:rPr><w:t xml:space="preserve">'+escape(t)+'</w:t></w:r>'
}
function para(content,before=0,after=0,spacing=330,extra=''){return '<w:p><w:pPr>'+extra+'<w:spacing w:before="'+before+'" w:after="'+after+'" w:line="'+spacing+'" w:lineRule="atLeast"/></w:pPr>'+content+'</w:p>'}
const W=10066;
function table(rows){
const cols=rows[0].length,ratios={2:[.38,.62],3:[.34,.33,.33],4:[.23,.25,.26,.26],5:[.12,.18,.22,.22,.26],6:[.10,.16,.18,.18,.18,.20]}[cols];
const widths=ratios.map(r=>Math.floor(W*r));
const borders=['top','left','bottom','right','insideH','insideV'].map(edge=>'<w:'+edge+' w:val="single" w:sz="4" w:color="CDDBD6"/>').join('');
const margin=['top','left','bottom','right'].map((m,i)=>'<w:'+m+' w:w="'+(i%2?105:72)+'" w:type="dxa"/>').join('');
return '<w:tbl><w:tblPr><w:tblW w:w="'+W+'" w:type="dxa"/><w:tblBorders>'+borders+'</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar>'+margin+'</w:tblCellMar></w:tblPr><w:tblGrid>'+widths.map(w=>'<w:gridCol w:w="'+w+'"/>').join('')+'</w:tblGrid>'+rows.map((row,i)=>'<w:tr><w:trPr><w:cantSplit/><w:trHeight w:val="'+(i?535:480)+'" w:hRule="atLeast"/>'+(i?'':'<w:tblHeader/>')+'</w:trPr>'+row.map((text,j)=>'<w:tc><w:tcPr><w:tcW w:w="'+widths[j]+'" w:type="dxa"/><w:shd w:val="clear" w:fill="'+(!i?'1C5049':!j?'EBF2ED':i%2?'FFFFFF':'FAFBF9')+'"/><w:vAlign w:val="center"/></w:tcPr>'+para(run(text,20,!i?'FFFFFF':j?'30423E':'214E47',i===0),0,0,305)+'</w:tc>').join('')+'</w:tr>').join('')+'</w:tbl>'
}
let contents='';for(const [i,doc] of docs.entries()){
const [heading,...lines]=doc.trim().split('\n'),[num,name]=heading.split('｜');
contents+=para(run('长篇小说开发手册     /     创作与审稿模板                                      WORKSHEET     '+num+'   /   '+docs.length,19,'955636',true),0,90,325,(i?'<w:pageBreakBefore/>':'')+'<w:pBdr><w:bottom w:val="single" w:sz="9" w:space="5" w:color="A96744"/></w:pBdr>');
contents+=para(run(num+'    '+name,38,'173F3A',true,'宋体'),170,110,540);
for(let j=0;j<lines.length;){
let s=lines[j++].trim();if(!s)continue;
if(s.startsWith('|')){
let rows=[];j--;while(lines[j]?.startsWith('|')){const line=lines[j++];if(!line.includes('---'))rows.push(line.slice(1,-1).split('|').map(x=>x.trim()))}
contents+=table(rows)+para(run('',4,'FFFFFF'),0,65,40);continue}
contents+=para(s.split('**').map((x,k)=>run(x,21,k%2?'1A4C44':'374E48',!!(k%2))).join(''),75,125,360)}
}
const page='<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="900" w:right="920" w:bottom="900" w:left="920" w:header="490" w:footer="490" w:gutter="0"/></w:sectPr>';
const files={'[Content_Types].xml':xml+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>','_rels/.rels':xml+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="r1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>','word/document.xml':xml+'<w:document xmlns:w="'+ns+'"><w:body>'+contents+page+'</w:body></w:document>'};
function pack(all){
const local=[],directory=[];let offset=0;
for (const [key,raw] of Object.entries(all)){
const name=Buffer.from(key),src=Buffer.from(raw),data=zip.deflateRawSync(src),crc=zip.crc32(src);let header=Buffer.alloc(30);
header.writeUInt32LE(0x04034b50,0);header.writeUInt16LE(20,4);header.writeUInt16LE(2048,6);header.writeUInt16LE(8,8);
header.writeUInt16LE(23965,12);header.writeUInt32LE(crc,14);header.writeUInt32LE(data.length,18);header.writeUInt32LE(src.length,22);header.writeUInt16LE(name.length,26);
local.push(header,name,data);const dir=Buffer.alloc(46);dir.writeUInt32LE(0x02014b50,0);dir.writeUInt16LE(20,4);header.copy(dir,6,4);dir.writeUInt32LE(offset,42);directory.push(dir,name);offset+=30+name.length+data.length;
}
const end=Buffer.alloc(22),entries=directory.length/2,central=Buffer.concat(directory);end.writeUInt32LE(0x06054b50,0);end.writeUInt16LE(entries,8);end.writeUInt16LE(entries,10);end.writeUInt32LE(central.length,12);end.writeUInt32LE(offset,16);
return Buffer.concat([...local,central,end])}
fs.writeFileSync(out+'03-创作与审稿模板.docx',pack(files));console.log(docs.length,contents.length);
if(process.argv.includes('--all')){const entries=Object.fromEntries(["00-从这里开始.txt","01-长篇小说开发手册.html","02-连载工作台.html","03-创作与审稿模板.docx","03-创作与审稿模板.md","04-手册可编辑源稿.md"].map(file=>['长篇小说开发框架/'+file,fs.readFileSync(out+file)]));fs.writeFileSync(out+'../长篇小说开发框架.zip',pack(entries))}
