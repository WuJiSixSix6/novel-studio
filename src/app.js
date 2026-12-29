'use strict';
const genres=[{"name":"玄幻成长","id":"1_1_257","tag":"玄幻脑洞","num":"26.4","goal":"弱者看懂一种强者忽略的代价，把旧本领用到意外处","hook":"铸师只能给兵器减重。第一场试炼，他从对手的盾上卸下三斤，脚下的擂台却沉了三斤。他先救下塌陷一角，再查重量去了哪里","skill":"减重 → 找到承重点 → 同伴分段接力","emotion":"从独占秘技到敢让搭档决定何时停手","loss":"赢了擂台却压坏出行的桥，下一卷得绕行偿债","end":"搬桥时主动限制减重量，队友靠早已练过的分段法接住剩余重量","check":"总量、承载上限、谁付代价，拒绝临战新增例外"},{"name":"东方仙侠","id":"1_1_1140","tag":"东方仙侠","num":"15.5","goal":"自定修行原则，在更诱人的捷径面前守住它","hook":"山门的剑都飞走了，只有修补匠的断剑肯载人。他靠断口辨出归路，第一次把困在半山的师兄送回去","skill":"辨剑痕 → 修补器物 → 教徒弟自行判断何时弃剑","emotion":"从求师门认可到容纳徒弟另择一途","loss":"一心修复名剑，错过和徒弟约好的出师日，徒弟另投工坊","end":"在比试中承认徒弟的新法更稳，还给他自行署名的权利","check":"功法边界、师承、誓约。保持幻想设定，避开现实宗教争议"},{"name":"都市异能","id":"1_2_262","tag":"都市脑洞","num":"103.2","goal":"一条反常规则反复解决生活难题，也不断制造麻烦","hook":"修伞人一碰失物就听见它最后一次被道谢。他凭一声谢谢找回丢失的样伞，却把伞交给了借用者","skill":"读线索 → 查实物凭证 → 无能力时独立验证","emotion":"从靠被需要获得自信到接受别人不愿说明的过去","loss":"他公开了本该私下核实的细节，搭档撤回转介的订单","end":"下一次只交还物件，把解释的机会留给当事人","check":"能感知什么、不能推断什么、谁同意披露"},{"name":"都市职场与日常","id":"1_1_261","tag":"都市日常","num":"29.1","goal":"看行家拆难题，亲手争取更好的生活","hook":"独奏桌底的拟音师想坐到灯下。她用两只旧碗奏出两户人家的雨，买家仍只愿给独奏保底","skill":"演好自己 → 带替演 → 设计两套可独立收尾的演法","emotion":"从害怕被替代到允许别人拒绝模仿","loss":"满场还亏钱，返场挤掉了装车时间，下一站必须重算报价","end":"拒绝高价模仿段，照付排练工钱","check":"账期、署名、排班、技艺可验证性"},{"name":"轻悬疑推理","id":"1_1_539","tag":"悬疑脑洞","num":"22.1","goal":"读者能用已给的证据抢先猜，揭晓后仍惦记关系","hook":"旧影厅有一张已售出却从未装过的座位。检票员把历年座位图叠起来，先证明编号曾沿过道移动","skill":"发现异常 → 主动找反证 → 公开修正自己的推断","emotion":"从害怕认错到肯把证据交给被自己误解的人核查","loss":"把补票当成冒领，唯一愿意帮忙的老放映员收回借出的日志","end":"凭先前公开过的票根改正结论，再为错误判断付出补救时间","check":"线索首见章、信息来源、误判与真相分栏，避免猎奇伤害"},{"name":"科幻生存","id":"1_1_8","tag":"科幻末世","num":"24.8","goal":"每次资源取舍都能算清，今天的胜利改变明天的生存条件","hook":"一艘移民船每天只亮一间舱室。主角调亮种植舱，第一次收成时才发现导航校准也需要同一时段","skill":"照看一舱 → 统筹周期 → 带队在缺失读数时做决定","emotion":"从独揽配给到公开自己算错的部分","loss":"保住收成却错过靠港期，伙伴放弃了原有归程","end":"下一次靠港窗口由各舱共同选择，主角让出自己的优先位","check":"虚构技术前提、库存、消耗、航程与不可逆窗口"},{"name":"游戏竞技","id":"1_2_746","tag":"游戏体育","num":"37.9","goal":"读者看得懂输赢，能预判战术又被配合惊喜","hook":"接力联赛最后一名可以挑下一棒路线。队长故意落后抢得近路，下一棒却不擅长窄道","skill":"个人速度 → 读对手 → 让队友按位置分工指挥","emotion":"从把指挥权当安全感到肯听替补的临场判断","loss":"近路失分，队友取消默认跟随，下一轮要重新分配话语权","end":"决赛照替补的判断走远路，队长承担最慢的一棒","check":"赛制、积分、对手学习、主角离场后也能赢一场"},{"name":"现代甜恋","id":"0_1_749","tag":"青春甜宠","num":"16.2","goal":"两个成年人在反复相处里逐渐把对方写进自己的计划","hook":"两家相邻花店接了同一场婚礼。碰面第一天，他们就得把各自最得意的一半花墙拆掉，给新人留一条路","skill":"能独立接单 → 共同协商 → 意见不同时保持各自选择","emotion":"从总用好意代替询问到敢说出自己的需要，也能接受拒绝","loss":"擅自替对方推迟开店，被撤回合作钥匙，订单仍须完成","end":"对方再次远行时先问要不要托管花店，等到一句明确答复","check":"双向主动、成年边界、每次亲近后改变哪项日常安排"},{"name":"现言奇想","id":"0_1_267","tag":"现言脑洞","num":"17.5","goal":"特殊设定让关系里的隐性付出变得可见","hook":"两人每互相客气一次，明天就少一小时共同时间。第一次直说想吃哪家面，钟表终于停住了","skill":"识别规则 → 表达偏好 → 无提示时仍能谈分歧","emotion":"从追求体面到愿意让对方看见失望","loss":"把真诚变成换时间的任务，约会表排满了，两人却无话可说","end":"时钟失效后第一次主动取消约会，认真谈两人的工作去向","check":"时间扣减、规则验证、超常机制不能替人物作情感决定"},{"name":"种田经营","id":"0_1_23","tag":"种田","num":"15.6","goal":"把一件事从无做到有，丰收和关系都能看见变化","hook":"新接手的小院只有一块见光的地，三户人家都来认领。主角先画出逐时日照图，换来共用一季的机会","skill":"种好一畦 → 分季经营 → 教会别人独立安排收成","emotion":"从凡事亲算到信任合伙人能守住共同约定","loss":"第一季全种畅销品，丰收时卖不完，缺了留种的钱","end":"下一季让出最好地块育种，接受短期账面落后","check":"季节、生长周期、劳动时间、库存和分成"},{"name":"年代生活","id":"0_2_79","tag":"年代","num":"29.8","goal":"从有限工具与生活细节里看见一家人怎样改命","hook":"旧照相馆的胶片只剩最后一张，排队的却有两家人。姐妹先用同一张长凳拍成一幅左右相接的合照","skill":"修底片 → 组织预约 → 在新媒介出现时重新选择手艺","emotion":"从觉得离家才算长大到能与家人谈去留和报酬","loss":"守住老馆却把妹妹的工作算成帮忙，妹妹接下别处的有薪职位","end":"谈妥工钱和署名后合作一次，离开或留下仍由妹妹决定","check":"核对物价、交通、通信与器物年代，只取生活史，避开现实政治"},{"name":"快穿单元","id":"0_1_24","tag":"快穿","num":"29.3","goal":"换世界有新鲜感，主角带着旧世界的选择继续往前","hook":"每到一个世界她都负责替即将散伙的搭档完成最后一单。第一单交付成功，两人还是选择分开","skill":"照搬经验 → 识别不同愿望 → 允许委托人更改目标","emotion":"从执着团圆到接受有些关系值得好好结束","loss":"为保住完美记录替人续约，下一站搭档拒绝交给她签字权","end":"末站有能力重聚旧队，最终先分别询问每个人的去向","check":"跨世界保留什么、清除什么、未清的承诺和人物记忆"},{"name":"架空古言","id":"0_2_246","tag":"宫斗宅斗","num":"49.6","goal":"在礼俗、家业和个人心意之间争取能自己做主的关系","hook":"合办染坊的两位成年东家即将成亲，却各带来一份散伙文书。核完第一笔账，发现两人都想给对方留退路","skill":"能管染缸 → 看懂账契 → 谈清家业与婚约各自的边界","emotion":"从替对方牺牲到坦白自己也有舍不得的东西","loss":"两人都退让，学徒反而不知谁对误期负责，老客转单","end":"先各自承担一次误期损失，再决定是否继续合伙和成亲","check":"架空礼俗、时间与财物归属，避开权政影射和强迫关系美化"},{"name":"无限流与规则闯关","id":"1_2_539","tag":"悬疑脑洞","num":"348.5","goal":"每关规则可解，上一关结出的信任会影响下一关","hook":"迷宫只记录队伍中最后一个人的脚印。队长折返去找落单者，发现那人一直在给全队画出口","skill":"独自破解 → 试出规则边界 → 多人分头验证","emotion":"从认定掉队就是拖累到愿意走在队尾看别人领路","loss":"抢先出门抹掉同伴的路线，下一关只能靠队友残缺的手绘图","end":"最后一关让最慢的队员决定出发顺序，自己留下画返程图","check":"每关已知条件、可复现证据、跨关成本与终局真相，少用恐怖刺激"}];
const openingPlan=new Map([["玄幻成长",["先看清三斤去了哪里","换一个承重点，救下擂台边的人","桥还坏着，谁来赔"]],["东方仙侠",["断剑送回一个本来回不来的人","看见新旧剑痕指向两个方向","要不要修掉唯一能指路的裂口"]],["都市异能",["先让伞发出只有借用者听过的感谢","用实物证据纠正交错的伞","怎样征得当事人同意再查下一件"]],["都市职场与日常",["两只碗的尾声有长短","让观众听出两家屋檐","谁愿意付第二份工钱"]],["轻悬疑推理",["一张票找不到对应的椅子","新旧图叠合排除座椅被偷","是谁还在买这个座号"]],["科幻生存",["把仅有的灯调去种植舱","让作物过关，也错过校准时间","下一次用电由谁决定"]],["游戏竞技",["故意落后换取优先权","按同一人分段算清十一秒损失","闻溪还听不听队长的"]],["现代甜恋",["两人合拆各自最贵的花墙","给新人让出通道，各出一半损耗","谁先找到散场后再见一面的理由"]],["现言奇想",["第一次客气之后日程短一小时","两人试着各说一次真话，确认扣时条件","哪句真心话说了反而想收回"]],["种田经营",["同一块地被三家认领","画日照图，谈妥怎么共用一季","大家都要种最赚钱的那一种怎么办"]],["年代生活",["只够拍一张，两家人同时进门","两家人坐上一条长凳，各得一张裁切后的相片","负责冲洗的妹妹为什么没在合照里"]],["快穿单元",["接一份散伙前的最后订单","交货成功，两个人还是选择散伙","下个委托还该用团圆衡量吗"]],["架空古言",["两份散伙文书同时摆上婚书旁的桌","查清彼此都给对方留下退路","谁来对耽误的订单负责"]],["无限流与规则闯关",["最后一个人的脚印能留下","换队尾试验，找到回去的第一条路","谁肯留下来给下一队画图"]]]);
const names=genres.map(g=>g.name);
const schema={
trials:[["name","这轮试读的名称与版本","text",1],["change","本轮唯一变量",["书名","简介","首屏","章节场景","其他"]],["prediction","预测、反例和不愿牺牲的部分","area"],["front","共用前文，会导出","area"],["first","A 稿，会导出","area"],["second","B 稿，会导出","area"],["tail","共用后文，会导出","area"],["source","来源、分组方式、可读章数与时长","area"],["basis","统计口径",["分别记录","已确认两组可比"]],["aseen","A · 入口人数"],["astart","A · 开读人数"],["athree","A · 到第 3 章"],["aten","A · 到第 10 章"],["bseen","B · 入口人数"],["bstart","B · 开读人数"],["bthree","B · 到第 3 章"],["bten","B · 到第 10 章"],["facts","跳读句、隔天复述和反例，匿名摘要","area"],["verdict","处理结果",["待验证","保留原稿","采用改稿","继续取样","暂不比较"]],["next","依据、回退版本与下一步","area"]],
meta:[['name','书名','text',1],['next','待写章号','num',1],['pov','当前视角名','text',1],['goal','计划总字数','num',1],['target','本章目标字数','num',1],['keys','筛选词，空格分隔，匹配任一项'],['main','主类型',['待定',...names,'自定义']],['sub','副类型',['不搭配',...names,'自定义']],['genreNote','题材约定与本书独有规则，仅作者可见','area'],['style','已公开的写作限制与人物声音','area'],['task','本章任务与允许写到的边界','area'],['secret','作者备忘，只进入作者区','area']],
growth:[['role','人物或团队','text',1],['axis','成长方向',['能力','情感','挫折','团队']],['topic','追踪问题','text',1],['ch','发生章','num',1],['step','阶段',['起点','尝试','受挫','反复','突破','换场验证','兑现']],['action','当时怎么做，和以前有什么区别','area',1],['result','可见变化、能力边界或仍在的代价','area',1],['src','证据章场，勿含未来信息','text',1],['who','可用视角，留空仅作者'],['future','下次怎么检验，仅作者可见','area'],['due','检验章号','num']],
volumes:[['name','卷名','text',1],['ch','结束章','num',1],['tags','检索词'],['closed','已经兑现的结果','area',1],['pending','还欠的承诺、未消失的挫折','area',1],['src','重点回读的原文章场','area',1],['future','下卷任务与计划，仅作者可见','area']],
facts:[['from','生效章','num',1],['to','最后有效章','num'],['kind','类别',['状态','知情','误信','怀疑','规则','位置','资金','关系','声音']],['key','对象和字段，如 旧碗·持有者','text',1],['who','可用视角，空白仅作者可见'],['value','当前内容，一条只写一件事','area',1],['src','来源章场或获知路径，勿含秘密','area',1],['note','作者注，其他真相放这里','area']],
logs:[['ch','已完成章号','num',1],['words','本章字数','num'],['who','可用视角，留空仅作者'],['time','故事日及地点'],['summary','选择、代价、结束动作，按视角归纳','area',1],['note','私密变化、待核项、版本','area'],['actor','作关键决定的人'],['gain','本章回报',['未标记','本领兑现','局部胜利','发现线索','解开问题','付出代价','关系变化','主动选择','休整余韵']],['used','用过的伏笔编号，空格分隔'],['consequence','选择带来的后果，仅作者可见','area']],
clues:[['code','唯一编号','text',1],['name','线索或承诺','text',1],['plant','首埋章','num',1],['lo','回收窗口开始','num',1],['hi','窗口结束','num',1],['remind','下次提醒章','num'],['visible','首埋证据与读者所见','area',1],['use','预计由谁用，改变什么','area',1],['history','依赖、变奏及改期记录','area'],['paid','实际回收章','num'],['proof','回收正文定位和具体动作','area'],['effect','回收后的真实后果','area']]
};
const menus={meta:'本书与进度',facts:'事实与知情',logs:'章节记录',growth:'人物成长',volumes:'卷末交接',clues:'伏笔与承诺',packet:'生成资料',trials:'试读与复盘'};
const blank=()=>({format:'CN-NOVEL-3',meta:{name:'未命名长篇',next:'1',pov:'主角',goal:'1080000',target:'3000',main:'待定',sub:'不搭配',genreNote:'',keys:'',style:'',task:'',secret:''},trials:[],growth:[],volumes:[],facts:[],logs:[],clues:[]});
function demo(){
const p=blank();Object.assign(p.meta,{name:'下雨要两个人 · 示例',next:'174',pov:'许禾',style:'许禾第一人称。先看手边物件，再想到价钱。别人没说过的事不能断定。',task:'演示排练刚停。询问邵麦愿不愿意接可选的双人加演。收到三下拒接后不替她补响，扣碗并让陶简按正场核算。停在演出前，钱还未付。',secret:'示例只选取部分记录，模拟已写到第 173 章。第 180 章姐姐会以观众身份回来，暂不透露。'});
p.facts=[
['2','','规则','桌沿·交接','许禾、许晴','问两下。回一下表示接，回三下表示拒接。','第 2 章，侧幕约定。','邵麦入组后另学。'],
['10','','知情','邵麦·敲桌','邵麦、许禾','邵麦已参加交接排练，知道如何拒接。','第 10 章，演示停顿。',''],
['4','4','怀疑','许禾·灯费','许禾、读者','只看到一笔双灯试排费，还不知道谁取消。','第 4 章，账页。','第 5 章见排期单。'],
['5','','知情','许禾·灯费','许禾、许晴、读者','许晴曾订双灯，又因不敢再问而取消。','第 5 章，姐姐回答。',''],
['150','','状态','短版·完成度','许禾、陶简、邵麦','按短版独立收尾已排成，邵麦在正场另有自己的段落。','第 150 章，短版验收。',''],
['165','','规则','加演·条件','许禾、陶简、邵麦','今晚要答复是否另演双人模仿段，双方各自同意才接。普通晚场已另约。','第 165 章，买方报价。',''],
['173','','资金','排练费·支付','许禾、陶简','两天排练费应付，尚未结清。','第 173 章，工时单。','第 179 章再核实支付。'],
['173','','知情','邵麦·打算','邵麦','演完今晚想自己编下一场。','示例备忘，邵麦独处。','不要在许禾视角里泄露。']
].map(row=>make('facts',row));
p.logs=[['171','','许禾','末站，下午，剧场','我答应让邵麦排完再决定。',''],['172','','陶简','末站，傍晚，售票处','我把正场和加演的价分成两栏。','仅经理的视角。'],['173','','许禾、邵麦','末站，晚间，排练桌边','试排结束。陶简在等答复，笔还悬在加演单上。','确认后再回复买方。']].map(row=>make('logs',row));
p.clues=[
['F01','旧碗','1','3','3','','第 1 章试碗，尾音不同。','错开尾音分出两家人。','第 2 章重叠成为噪声。','3','第 3 章返场，旧碗晚响一滴。','观众听懂第二家，姐妹同台谢幕。'],
['F02','双灯试排费','4','5','6','','第 4 章查工钱见双灯费用。','许禾追问，改变谁能决定灯位。','','5','第 5 章旧排期单。姐姐承认替她决定。','许禾决定自己参加下一次报价。'],
['F03','三下拒接','2','172','175','172','第 2 章敲桌信号。','邵麦拒绝模仿。许禾扣碗，放弃加演收入。','第 11 章抢补，12 章重试。第 75、90 章再次选择。第 150 章短版排妥。','','',''],
['F04','排练薪水','45','178','179','176','第 45 章工时表。','把尊重落实在实付工钱上。','第 135 章查出遗漏，第 150 章补预算。','','','']
].map(row=>make('clues',row));return extraDemo(p)}
function growthID(r){return JSON.stringify([r.role,r.axis,r.topic])}
function rowID(t,r){
if(t==='growth')return JSON.stringify([growthID(r),r.ch]);
if(t==='logs'||t==='volumes')return r.ch;
if(t==='clues')return r.code;
return ''}
function growthAt(p,n){
const map=new Map();
for(const g of p.growth){if(+g.ch>=n)continue;
const id=growthID(g),old=map.get(id);if(!old||+g.ch>+old.ch)map.set(id,g)}
return [...map.values()].sort((x,y)=>+y.ch-+x.ch)}
const arcTitle=g=>g.role+' · '+g.axis+' · '+g.topic;
const arcText=g=>'第 '+g.ch+' 章　'+arcTitle(g)+'〔'+g.step+'〕'+g.action+'　'+g.result+'（'+g.src+'）';
function arcDue(g,n){return !!g.due&&+g.due<=n}
function dueList(a){return a.lines.filter(g=>arcDue(g,a.n)).map(g=>arcTitle(g)+' · '+(+g.due===a.n?'本章检验':'第 '+g.due+' 章复查未更新')+'　'+g.future)}
function archiveInfo(p,m,n){
const vols=p.volumes.filter(v=>+v.ch<n).sort((a,b)=>+b.ch-+a.ch),keys=tokens(m.keys);
const chosen=vols.filter((v,i)=>i===0||keys.some(k=>Object.values(v).some(x=>x.includes(k)))).slice(0,5);
return ['【卷末交接 · 仅作者】','可回查 '+vols.length+' 卷，列最近一卷及关键词命中的旧卷，最多五卷。其余在卷末交接页查找。',...chosen.map(v=>v.name+'　截至第 '+v.ch+' 章　'+v.tags+'\n已兑现　'+v.closed+'\n未结与后果　'+v.pending+'\n原文　'+v.src+'\n下一步　'+v.future)]}
function compact(lines,limit,info){return lines.length<=limit?lines:[...lines.slice(0,limit),'另有 '+(lines.length-limit)+' 条未列。'+info]}
function genreCard(m,secondary=false){
const name=secondary?m.sub:m.main;if(!name||name==='不搭配'||name==='待定')return '';
const g=genres.find(v=>v.name===name),heading=(secondary?'副类型':'主类型')+' · '+name;
if(!g)return heading+'　请在题材备注填写读者期待和交付方式。';
return [heading+'　'+g.goal,'能力　'+g.skill,'情感　'+g.emotion,'需核实　'+g.check,secondary?'副线任务　具体改变哪一次选择或代价？':'主线任务　让读者看见一次本类型的具体回报。试排参考（不作本书事实）'+openingPlan.get(name).join(' → ')].join('\n')}
function genrePlan(m){return [genreCard(m),genreCard(m,true),m.genreNote?'本书题材约定　'+m.genreNote:''].filter(Boolean)}
function genrePreview(){
const f=$('genres');if(!f)return;
let x=$('f_main')?.value||p.meta.main,y=$('f_sub')?.value||p.meta.sub;
const list=[x,y].map(name=>genres.find(g=>g.name===name));
f.innerHTML=(x===y&&list[0]?'<p class="notice">主、副类型重复，请换一个或不搭配。</p>':'')+
list.map((g,i)=>!g?'':'<article><h3>'+(i?'副类':'主类')+' · '+esc(g.name)+'</h3><p>'+esc(g.goal)+'</p><p><b>能力</b>　'+esc(g.skill)+'</p><p><b>情感</b>　'+esc(g.emotion)+'</p><details><summary>从首屏到第三章，再追什么</summary><p>'+openingPlan.get(g.name).map((v,n)=>['首屏　','回报　','再追　'][n]+esc(v)).join('<br>')+'</p></details><details><summary>展开试写示例与回查项</summary><p>'+esc(g.hook)+'。</p><p>'+esc(g.loss)+'。'+esc(g.end)+'。</p><p>回查　'+esc(g.check)+'</p></details></article>').join('')+
'<p class="hint">可选单类型，也可让副类型改变主角获胜要付的代价。示例只供试写。保存后类型提示仅进入作者核稿区。自定义时请在备注写清主副类与本书独有规则。</p>'}
function paceData(p,a){
const goal=+p.meta.goal,size=+p.meta.target,plan=Math.ceil(goal/size),recorded=a.logs.filter(l=>+l.words>0).length,avg=recorded?a.words/recorded:0;
return {plan,recorded,avg,projected:Math.round(avg*plan),need:avg?Math.ceil(goal/avg):plan,complete:recorded===a.n-1}}
function paceBox(p,a){
const d=paceData(p,a),fmt=x=>x.toLocaleString('zh-CN');
let t='按每章 '+fmt(+p.meta.target)+' 字，约需 '+fmt(d.plan)+' 章。若每卷 30 章，每三卷一个阶段，约 '+fmt(Math.ceil(d.plan/30))+' 卷、'+fmt(Math.ceil(d.plan/90))+' 个阶段。';
let s='已登记字数的章节 '+fmt(d.recorded)+' / '+fmt(a.n-1)+'。';
if(d.avg){s+='样本章均 '+fmt(Math.round(d.avg))+' 字。按这个均值写满计划章数，约 '+fmt(d.projected)+' 字。';if(d.projected<+p.meta.goal&&a.words<+p.meta.goal)s+='预计少 '+fmt(+p.meta.goal-d.projected)+' 字，维持章均需约 '+fmt(d.need)+' 章。';}
if(!d.complete)s+='早期章节有缺项，估算仅供参考。';else if(d.recorded)s+=a.words>=+p.meta.goal?'已达到目标字数。':'按当前均值还需约 '+fmt(Math.max(0,d.need-d.recorded))+' 章。';
return '<section><h3>篇幅估算</h3><p>'+t+'</p><p class="'+(d.avg&&d.projected<+p.meta.goal?'notice':'hint')+'">'+s+'</p><button data-tab="volumes">卷末交接</button></section>'}
function growthBoard(a){
const people=new Map();
for(const g of a.lines){if(!people.has(g.role))people.set(g.role,[]);people.get(g.role).push(g)}
return '<section><div class="row split"><h3>第 '+a.n+' 章之前 · 人物近况</h3><span class="tag">'+people.size+' 人或团队 · '+a.lines.length+' 条变化线</span></div><div class="grid">'+[...people].map(([role,rows])=>'<div class="box"><strong>'+esc(role)+'</strong>'+rows.map(g=>'<p class="hint">'+esc(g.axis+' · '+g.topic+' ｜ '+g.ch+' 章 · '+g.step)+'</p><p>'+esc(g.result)+'</p>'+(arcDue(g,a.n)?'<span class="tag hot">该检验了</span>':'')).join('')+'<button data-character="'+esc(role)+'">查看此人历程</button></div>').join('')+'</div><small>这里展示各条线的最新记录。下方可查历史、追加变化。示例中的原文位置指示范章纲。</small></section>'}
function growthRow(r,currentLines){
const n=+p.meta.next,latest=currentLines.has(r);
const hot=latest&&arcDue(r,n);
return {heading:arcTitle(r),tag:'第 '+r.ch+' 章 · '+r.step+' · '+(+r.ch>=n?'尚未到达':latest?hot?'需检验':'当前':'历史'),hot,txt:r.action+'\n→ '+r.result,more:r.src+' · 可用 '+(r.who||'仅作者')+(r.future?' · 作者计划 '+r.future:'')+(r.due?' · 第 '+r.due+' 章检验':'')}}
function extraDemo(p){
Object.assign(p.meta,{goal:'540000',main:'都市职场与日常',sub:'不搭配',genreNote:'职业难题与姐妹关系交替推进。'});
p.growth=[
['许禾','情感','尊重拒绝','11','受挫','听见三下仍替邵麦补响。','观众听错谁离开，邵麦要求再试。','第 11 章，试演','许禾、邵麦','让她在重试时忍住。','12'],
['许禾','情感','尊重拒绝','12','尝试','这次没有替邵麦补声。','能在试演时放手，换到真订单上还有顾虑。','第 12 章，邵麦收尾','许禾、邵麦','两份订单同时压来时，会不会再替她决定？','75'],
['许禾','情感','尊重拒绝','75','反复','为保订单又把邵麦的凳子挪回桌后。','过去受到的委屈，如今由她带给别人。','第 75 章，换位','许禾','看她能否允许另一种尾声。','90'],
['许禾','情感','尊重拒绝','90','突破','同意让邵麦用自己的尾声。','能允许不同演法，还没为别人的拒绝丢掉过高价订单。','第 90 章，第二组','许禾、邵麦','买方愿意加钱时，她能否依然把拒绝权留给邵麦？','174'],
['许禾','能力','独立收尾','150','换场验证','为短版安排带薪排练。','少了两人模仿段也能收尾，代价是失去压轴时段。','第 150 章，短版排练','许禾、陶简','现场能否接受少一滴雨？','178'],
['邵麦','情感','自己的选择','90','突破','放弃模仿，演了自己写的尾声。','她争得独立演出的机会。','第 90 章，第二组','许禾、邵麦','面对加价，是否仍会拒绝只靠模仿拿钱？','174'],
['许晴','能力','独奏','105','突破','一双手做出更寂寞的短雨。','不靠妹妹也能单独演完。','第 105 章，独奏','许晴、许禾','再见时先询问妹妹的时间。','180'],
['陶简','挫折','工时成本','45','受挫','满座依然亏钱，装车多花了时间。','返场不能只按台上的几分钟报价。','第 45 章，工时表','陶简、许禾','能否将隐藏成本落实到结薪？','60'],
['陶简','挫折','工时成本','60','突破','结清了第一轮工钱。','临时开支有了记录，排练时间仍须单算。','第 60 章，结薪','陶简、许禾','再查末站的两天排练费。','179'],
['巡演组','团队','版本决定权','120','突破','各版本分别约定署名，合演按次确认。','个人演出不再捆绑。','第 120 章，分约','许禾、许晴、陶简','到末站按新约处理加演。','174']
].map(r=>make('growth',r));
p.volumes=[
['一 · 露脸','30','旧碗 双灯 三下','姐妹共同谢幕，拒绝保底后得到短约。','自行负担车费。','第 2 章敲桌、第 11–12 章试演、第 30 章签约。','核对返场成本。'],
['二 · 算账','60','工时 结薪','小场版本售出，结清工钱。','两单撞期。','第 45 章工时表、第 60 章结账。','拆成两组。'],
['三 · 替身','90','拒绝 邵麦','替演找到自己的尾声。','两家都要原班名字。','第 75 章换位、第 90 章试演。','各自确定演法。'],
['四 · 分家','120','原版 署名','姐妹各自独立，合演按次确认。','放弃老招牌保障。','第 105 章独奏、第 120 章分约。','复查谁有权拒绝。'],
['五 · 缺席','150','短版 拒绝 排练','排成了独立收场的短版。','失去压轴时段，仍要按约付薪。','第 135 章预算、第 150 章短版验收。','确认末站有选择余地。']
].map(r=>make('volumes',r));return p}
function race(){
const p=blank();Object.assign(p.meta,{name:'最后一棒选路 · 百万字示例',pov:'闻溪',next:'354',main:'游戏竞技',sub:'轻悬疑推理',keys:'选路 差值 胶布 窄道',style:'闻溪限知第三人称。她会先观察路面，再听报时。别人没有讲出来的打算只能推测。',task:'交接区，闻溪最后一棒。她把空白胶布交给陆岑，主动问差几秒。陆岑只报四秒。闻溪独立选宽道，写到她离开交接区为止。',secret:'本项目是章纲模拟。第 357 章闻溪 67.8 秒、对手 72 秒，团队以 281.8 对 282 秒夺冠，第 360 章新路线图留白。仅摘录近期章摘，未虚填全书字数。',genreNote:'主线每段至少有一次可复盘的跑法选择。旧录像已在第 270 章解释，决赛使用练过的办法。'});
p.facts=[
['0','','规则','选路·赛制','全员','按上一棒单段由慢到快选路。十秒选路时间不计成绩，下一棒同时出发。每棒窄道限一队使用，每支队全场至多用一次窄道。宽道不限。全队累计耗时最少者获胜。','赛前规程；第 1 章交接展示。',''],
['3','','知情','首场·失分','陆岑、闻溪','首场陆岑放慢两秒，闻溪走窄道又多耗九秒，合计损失十一秒。','第 3 章两人看回放。',''],
['270','','知情','旧录像·选路','闻溪、陆岑、季遥、方砚','老选手绕远是为了观察入口并把窄道机会留给末棒。旧场地后来改过，选路要看今天的条件。','第 270 章旧计时单与交接手势。','谜底完整揭晓。'],
['330','','规则','选路·指挥权','全员','交接者只报差值，接棒者自己决定。','第 330 章演练后的约定。',''],
['352','','状态','末棒·宽道','闻溪、季遥','本场热身宽路 68 秒，窄路 73 秒。对方本周公开练习窄路 72 秒。按平时用时只能追回四秒。','第 352 章，热身记时。',''],
['353','','位置','选路·末棒','全员','前两棒分别累计 140 秒，第三棒本队 74 秒、对方 70 秒。本队 214 秒对 210 秒，第三棒慢，有优先权。本队此前没有走过窄道，两条路均可选。','第 353 章，交接区计时牌。','选后另建新状态。'],
['353','','状态','胶布·持有者','闻溪','她手中有一截还没写字的胶布。','第 353 章，手套边。','回照第 4 章。']
].map(r=>make('facts',r));
p.growth=[
['闻溪','情感','接受信息','4','受挫','把写着指定路线的胶布贴回陆岑手背。','她拒绝再听安排，连报时也不想听。','第 4 章，赛后','闻溪、陆岑','试着只要信息。','12'],
['闻溪','情感','接受信息','12','尝试','练习时只要差值，由自己选。','低压力下可以分开建议和命令。','第 12 章，分段练习','闻溪、陆岑','在全队都等她决定时还愿意问吗？','354'],
['闻溪','能力','选路','29','突破','自己选宽道，追回六秒。','能按自身特长选路，过去的十一秒没能全部追回。','第 29 章，赛后回看','闻溪、陆岑','换到新赛道再检验。','240'],
['闻溪','能力','选路','240','换场验证','复跑旧场，画出宽弯视线。','路线长短之外，能判断不同跑法让队友看到什么。','第 240 章，重画地图','闻溪、季遥、陆岑','决赛用当场数据，别抄旧录像。','354'],
['陆岑','团队','交出指挥权','137','反复','又替队员决定怎么跑。','单棒很快，下一棒却没有合适的路。','第 137 章，晋级场','全员','没有指挥权时能做什么？','180'],
['陆岑','团队','交出指挥权','330','突破','主动问同伴希望他负责什么。','答应只报差值。','第 330 章复盘','陆岑、闻溪','检查他能否在最紧张的场合停住。','354'],
['季遥','挫折','筛选误差','210','突破','恢复那条被自己过滤的慢成绩。','公开了自己筛选数据的错误，队友开始逐条核对底表。','第 210 章找回分段','全员','新训练表要保留原始分段。','358'],
['方砚','团队','个人纪录','300','突破','为全队换棒次。','失去挑战单圈纪录的机会，接力顺序确定。','第 300 章决赛名单','全员','给没破纪录留一场独立反应。','358']
].map(r=>make('growth',r));
p.volumes=[
['一 · 胶布','30','胶布 差值','闻溪开始自己选路。','失去直通资格。','第 3 章十一秒、第 4 章还胶布、第 29 章追回六秒。','重组四棒。'],
['二 · 旧带','60','旧录像 手势','方砚入队，确认短道优势因人而异。','旧带里最快的人为何选远路？','第 60 章旧录像与手势。','竞争唯一窄道机会。'],
['三 · 入场','90','资格','晋级成功。','替补要求正式位置。','第 90 章成绩公告。','尝试换棒。'],
['四 · 旁观','120','方砚','方砚独立带队赢下一轮。','陆岑原有位置动摇。','第 120 章替补席。','检验个人纪录。'],
['五 · 一个人的最快','150','窄道 团队','队员争取到轮流指挥。','个人成绩换不回整队失分。','第 137 章战术错误、第 150 章公开复盘。','重做训练表。'],
['六 · 交接','180','计时单','保住席位。','找到旧表缺行。','第 180 章计时单。','核对慢成绩。'],
['七 · 慢成绩','210','旧表 筛选','找到被过滤的慢成绩。','为什么放慢仍未知。','第 210 章数据复核。','实地验证。'],
['八 · 宽弯','240','入口 视线','宽弯能看见下一棒的入口。','谁得到了信息？','第 240 章实地复跑。','核对手势。'],
['九 · 留路','270','选路 窄道','揭晓观察改线和让出窄道的原因。','场地变化后照搬旧法会输。','第 270 章计时单与手势。','决定谁观察。'],
['十 · 换棒','300','方砚','新阵容进决赛。','方砚放弃个人纪录机会。','第 300 章新棒次。','闻溪负责末棒。'],
['十一 · 无人发令','330','差值 指挥','无队长演练成功。','实战能守约吗？','第 330 章，约定只报差值。','等待决赛。']
].map(r=>make('volumes',r));
p.logs=[['351','','季遥','决赛日 · 赛前','核对本场路线表。',''],['352','','闻溪','决赛日 · 热身','在宽弯比走窄道快。',''],['353','','闻溪','决赛日 · 交接区','闻溪摸到手套边的空白胶布，看见计时牌和队友。','']].map(r=>make('logs',r));
p.clues=[
['F01','空白胶布','4','354','355','350','第 4 章胶布被还回去。','闻溪再递胶布，只请写差值。','第 12 章只报秒数，第 330 章全队约定。','','',''],
['F02','旧录像的远路','60','241','270','241','第 60 章旧录像的手势。','解释故意绕行，改变观察分工。','第 84 章计时，第 112 章误读取胜，第 137 章失利，第 164 章重算，第 180 章缺行，第 210 章恢复，第 240 章测宽弯，第 258 章改线附页。','270','第 270 章，计时单对上手势。','开始按观察能力而非个人速度重新分棒。'],
['F03','没破的纪录','300','358','360','358','方砚换棒。','承认团队胜利没有替他补上个人遗憾。','给他一次独处的选择。','','','']
].map(r=>make('clues',r));return attachRaceHistory(p)}
function attachRaceHistory(p){
  const history=[
    [60,'闻溪','发现线索','旧录像里快手走远路，交接时两指横移。','保留旧带，要求加测宽弯。','F02'],
    [84,'闻溪','本领兑现','双路线计时证明自己更适合宽弯。','为自己争到宽路，快手的动机仍不明。','F02'],
    [112,'方砚','局部胜利','把横移误当换第二条路的信号，靠约定手势取胜。','坚信自己的解释，下一场仍愿照手势行动。','F02'],
    [137,'陆岑','付出代价','按队长手势选路，个人快了，全队却输。','指挥权被重新讨论。','F02'],
    [164,'季遥','主动选择','决定给旧手势补上时间差。','改为逐次对表，找到缺失行。','F02'],
    [180,'季遥','发现线索','快捷表中有一格填不上。','停用快捷表，少试一条路。','F02'],
    [210,'季遥','付出代价','还原慢成绩，掉速只在手势之前。','她交出筛选权限，队友去测弯道。','F02'],
    [240,'闻溪','本领兑现','慢下来才能看清下一棒入口白牌。','闻溪改跑观察位。','F02'],
    [258,'季遥','发现线索','当日附页上标着入口偏移。','队员分别复演两种手势解释。','F02'],
    [270,'方砚','解开问题','确认手势报告改线，末棒仍能自己选路。','方砚提出换棒，放弃原有的纪录机会。','F02'],
    [300,'方砚','付出代价','调换棒次，进入决赛。','本季不能再争原棒次的个人纪录。','F03'],
    [330,'陆岑','关系变化','同意只报差值。','按手势给答案的旧分工终止。','F02']
  ];
  p.logs.push(...history.map(([ch,actor,gain,text,impact,used])=>make('logs',[ch,'','','示范章纲',text,'',actor,gain,used,impact])));
  const end=[
    ['季遥','发现线索','F02','核实入口，沿用观察分工。'],
    ['闻溪','本领兑现','','选路开始有了自己的计时依据。'],
    ['陆岑','主动选择','F01','按约把路线决定权留给闻溪。']
  ];
  for(const l of p.logs.filter(l=>+l.ch>=351)){
    const [actor,gain,used,consequence]=end[+l.ch-351];
    Object.assign(l,{actor,gain,used,consequence});
  }
  return p;
}
// 只对已登记并处在当前时间点之前的条目作描述性检查。
// A、B 各用同一批次内的去重人数，零有意义，空白代表缺失。
const countKeys=['seen','start','three','ten'];
const countLabels=['看到入口','开始第 1 章','到达第 3 章','到达第 10 章'];
const yesCompare='已确认两组可比';
function checkTrial(t){
  if(t.first.trim()&&t.first.trim()===t.second.trim())throw Error('两版文字完全相同，请先写出要试的区别。');
  if(t.basis===yesCompare&&!t.source.trim())throw Error('请记录试读入口、分组方式与观察时长，再确认两组可比。');
  for(const g of ['a','b']){
    let last=Infinity;
    countKeys.forEach((key,i)=>{
      const val=t[g+key];if(val==='')return;
      if(!/^(0|[1-9]\d{0,11})$/.test(val))throw Error('人数请填非负整数，数据缺失请留空。');
      if(+val>last)throw Error(g.toUpperCase()+' 组“'+countLabels[i]+'”人数高于前一项，请核对同批去重人数。');
      last=+val;
    });
  }
}
function ratio(x,y){return x===''||y===''||+y===0?null:+x/+y}
function rates(t,g){const [s,o,h,l]=countKeys.map(k=>t[g+k]);return [ratio(o,s),ratio(h,o),ratio(l,h),ratio(l,o),ratio(l,s)]}
const fmtPct=x=>x===null?'—':(100*x).toFixed(1)+'%';
function trialSummary(t){
  const a=rates(t,'a'),b=rates(t,'b'),both=t.basis===yesCompare;
  const labels=['入口 → 1 章','1 → 3 章','3 → 10 章','1 → 10 章','入口 → 10 章'];
  let msg='尚未确认分组与观察口径。两列只作独立记录。';
  if(both){
    msg='观察差异需结合跳读位置和复述。小样本不自动推荐赢家。';
    if([a[0],b[0],a[4],b[4]].every(v=>v!==null)&&(b[0]-a[0])*(b[4]-a[4])<0)msg='开读率和从入口到第十章的到达率方向相反。先查入口有无错许，再看具体掉人段落。';
    else if([a[1],b[1],a[2],b[2]].every(v=>v!==null)&&(b[1]-a[1])*(b[2]-a[2])<0)msg='前三章与后七章的方向相反。把第三章刚得到的回报和第四章第一个行动放在一起复读。';
  }
  const cell=(u,v)=>!both||u===null||v===null?'—':((v-u)*100).toFixed(1);
  const counts=g=>countKeys.map(k=>t[g+k]||'—').join(' / ');
  return '<div class="hint">入口、1、3、10 章人数<br>A　'+esc(counts('a'))+'<br>B　'+esc(counts('b'))+'</div><div style="overflow:auto"><table class="checks"><thead><tr><th>观察区间</th><th>A</th><th>B</th><th>B 减 A（百分点）</th></tr></thead><tbody>'+
    labels.map((s,i)=>'<tr><td>'+s+'</td><td>'+fmtPct(a[i])+'</td><td>'+fmtPct(b[i])+'</td><td>'+cell(a[i],b[i])+'</td></tr>').join('')+
    '</tbody></table></div><p class="hint">'+msg+'</p>';
}
function sampleText(t,g){
  if(!['a','b'].includes(g))throw Error('请选择 A 或 B。');
  const v=g==='a'?t.first:t.second;
  if(!v.trim())throw Error('请先填写该版试读文字。');
  return [t.front,v,t.tail].map(x=>x.trim()).filter(Boolean).join('\n\n');
}
function saveTrialText(t,g){
  const body=sampleText(t,g);
  const blob=new Blob(['\uFEFF'+body],{type:'text/plain;charset=utf-8'});
  const link=document.createElement('a');link.href=URL.createObjectURL(blob);
  link.download='试读稿-'+Date.now()+'.txt';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),5000);
  notify('已请求下载 '+g.toUpperCase()+' 稿，请在自己的记录中标明版本。');
}
function trialBox(){
  return '<section><h3>对照一处修改</h3><p>保留一份原稿，只改书名、简介、首屏或某一场戏。把共同文字分在改动前后。保存后可分别下载纯文本给试读者。下载内容只有共用前文、所选版本和共用后文。</p><p class="hint">两组分别跟踪同来源、同观察时长、已能读到相同章节的人。只计按顺序到达的去重人数。未知留空，零人填 0。单组也能用。不要填读者身份信息。记录仅保存在项目中，不进入写作资料。</p><details><summary>看一个反例 · 以下为虚构演算</summary>'+
    trialSummary({basis:yesCompare,aseen:'100',astart:'60',athree:'48',aten:'36',bseen:'100',bstart:'80',bthree:'40',bten:'28'})+
    '<p>两批各 100 人。B 多 20 人开读，到第十章反而少 8 人。复读 B 的简介，先查它有没有许下正文未提供的体验。</p></details></section>';
}
function reviewWindow(project){
  const n=Number(project.meta.next),from=Math.max(1,n-10);
  const all=project.logs.filter(l=>Number(l.ch)<n).sort((a,b)=>a.ch-b.ch);
  const rows=all.filter(l=>l.ch>=from), notes=[];
  const trail=new Map();
  for(const l of all){
    for(const code of new Set(tokens(l.used||''))){
      if(!trail.has(code))trail.set(code,[]);
      trail.get(code).push(l);
    }
  }
  for(const [key,why] of [['gain','回报方式相同，试把其中一次改成付出代价或关系变化'],['actor','关键决定都由同一个人做，看看队友是否有独立选择']]){
    let run=0;
    for(let i=0;i<rows.length;i++){
      const v=rows[i][key],old=rows[i-1];
      run=!v||v==='未标记'?0:old&&old[key]===v&&Number(old.ch)+1===Number(rows[i].ch)?run+1:1;
      if(run===3)notes.push('第 '+rows[i-2].ch+'–'+rows[i].ch+' 章 · '+v+'。'+why+'。');
    }
  }
  const known=new Map(project.clues.map(c=>[c.code,c]));
  for(const l of rows){
    for(const code of new Set(tokens(l.used||''))){
      const clue=known.get(code);
      if(!clue)notes.push('第 '+l.ch+' 章 · 未找到线索 '+code+'，请核对编号。');
      else if(+clue.plant>+l.ch)notes.push('第 '+l.ch+' 章 · '+code+' 早于登记的首埋章，请回查。');
    }
    if(l.used&&!l.consequence)notes.push('第 '+l.ch+' 章已标线索，请补它改变了谁的行动。');
  }
  return {rows,notes,trail,from,n};
}
function reviewBox(project){
  const {n,from,notes,rows}=reviewWindow(project);
  if(n===1)return '<section><h3>从第一章开始记录</h3><p>只记当章改变了后续选择的一件事。积累后在这里复查最近十章。</p></section>';
  const lines=rows.map(l=>'<tr><td>'+esc(l.ch)+'</td><td>'+esc(l.actor||'—')+'</td><td>'+esc(l.gain||'—')+'</td><td>'+esc(l.used||'—')+'</td><td>'+esc(l.consequence||'—')+'</td></tr>');
  return '<section><h3>最近十章的决定与回报</h3><p class="hint">第 '+from+'–'+(n-1)+' 章，已登记 '+rows.length+' / '+(n-from)+' 章。连续三章相同才提示，缺档不推断。提示只供复读，持续同一视角也可成立。</p>'+
    (lines.length?'<div style="overflow:auto"><table class="checks"><thead><tr><th>章</th><th>决定者</th><th>回报</th><th>线索</th><th>后果</th></tr></thead><tbody>'+lines.join('')+'</tbody></table></div>':'')+
    (notes.length?'<div class="notice">'+bullets(notes)+'</div>':'')+'</section>';
}
function trailDetails(c,trail){
  const links=trail.get(c.code)||[];
  if(!links.length)return '';
  return '<details><summary>查回实际用过的章节 · '+links.length+' 条</summary>'+
    bullets(links.map(l=>'第 '+l.ch+' 章 · '+(l.actor||'未填决定者')+' · '+(l.consequence||'待确认产生了什么后果')))+'</details>';
}
function make(type,row){return Object.fromEntries(schema[type].map(([k],i)=>[k,String(row[i]??(type==='logs'&&k==='gain'?'未标记':''))]))}
const tokens=v=>v.trim().split(/[\s，、,；;]+/u).filter(Boolean);
const permitted=(r,pov)=>{const w=tokens(r.who);return w.includes('全员')||w.includes(pov)};
function validate(type,r){
for(const [k,label,kind,needed] of schema[type]){const v=r[k];if(needed&&!v.trim())throw Error('请填写'+label);if(kind==='num'&&v&&!(type==='growth'&&k==='ch'&&v==='0')&&!(type==='facts'&&['from','to'].includes(k)&&v==='0')&&!/^[1-9]\d{0,8}$/.test(v))throw Error(label+'需为正整数');if(Array.isArray(kind)&&!kind.includes(v))throw Error('不支持的类别')}
if(type==='meta'&&(tokens(r.pov).length!==1||['读者','全员','作者'].includes(r.pov)))throw Error('请仅填一位视角人物的名字');
if(type==='meta'&&r.main===r.sub&&r.main!=='自定义')throw Error('主、副类型不能相同。');
if(type==='meta'&&r.main==='待定'&&r.sub!=='不搭配')throw Error('请先选择主类型。');
if(type==='trials')checkTrial(r);
if(type==='growth'&&r.due&&(+r.due<=+r.ch||!r.future))throw Error('检验章要晚于记录章，并填写下次检验内容。');
if(type==='facts'&&r.to&&+r.to<+r.from)throw Error('失效时间早于生效时间');
if(type==='clues'){if(+r.lo<+r.plant||+r.hi<+r.lo)throw Error('需满足首埋章 ≤ 窗口开始 ≤ 窗口结束');if(r.paid&&+r.paid<+r.plant)throw Error('回收章不能早于首埋章')}
}
function parseProject(raw){
const x=JSON.parse(raw);if(x?.format==='CN-NOVEL-1'){x.growth??=[];x.volumes??=[];x.meta={main:'待定',sub:'不搭配',genreNote:'',...x.meta}}else if(!['CN-NOVEL-2','CN-NOVEL-3'].includes(x?.format))throw Error('请选择本工作台导出的 JSON');if(x.format!=='CN-NOVEL-3')x.trials??=[];if(x.format!=='CN-NOVEL-3'&&Array.isArray(x.logs))x.logs=x.logs.map(l=>({actor:'',gain:'未标记',used:'',consequence:'',...l}));const p=blank();
for(const t of Object.keys(schema)){
const rows=t==='meta'?[x[t]]:x[t];if(!Array.isArray(rows))throw Error('缺少'+menus[t]);const seen=new Set();
const data=rows.map(o=>{const row=make(t,schema[t].map(([k])=>{if(typeof o?.[k]!=='string')throw Error('项目字段损坏');return o[k].trim()}));validate(t,row);
const id=rowID(t,row);if(id&&seen.has(id))throw Error('重复记录 '+id);seen.add(id);return row});p[t]=t==='meta'?data[0]:data
}return p}
function state(c,ch){
if(c.paid&&+c.paid<ch&&c.proof.trim()&&c.effect.trim())return '已回收';
if(c.paid&&+c.paid<ch)return '缺回收证据或后果';
if(+c.plant>=ch)return +c.plant===ch?'本章首埋':'待埋';
if(+c.hi<ch)return '已逾期';
if(+c.lo<=ch)return '窗口内';
if(c.remind&&+c.remind<=ch)return '需提醒';
return +c.lo<=ch+5?'五章内进入窗口':'跟进中'}
function analyze(p){
const n=+p.meta.next,active=p.facts.filter(r=>+r.from<n&&(!r.to||+r.to>=n-1)),logs=p.logs.filter(l=>+l.ch<n).sort((a,b)=>+a.ch-b.ch),err=[],due=[],keys=new Map();
const words=logs.reduce((sum,l)=>sum+Number(l.words||0),0);
for(const c of p.clues){const s=state(c,n);if(!['已回收','待埋','跟进中'].includes(s)||(c.remind&&+c.remind<=n&&s==='待埋'))due.push(c.code+' '+c.name+' · '+s+'（'+c.lo+'–'+c.hi+' 章）');if(c.paid&&+c.paid>=n)err.push(c.code+' 实际回收章未早于待写章，当前按未回收处理。回看历史时可忽略。');if(!c.paid&&(c.effect||c.proof))err.push(c.code+' 缺实际回收章。')}
for(const r of active){const id=r.key+' / '+r.kind;if(!keys.has(id))keys.set(id,[]);const prev=keys.get(id);if(prev.some(a=>a.value!==r.value&&(a.who===r.who||tokens(a.who).includes('全员')||tokens(r.who).includes('全员')||tokens(r.who).some(x=>tokens(a.who).includes(x)))))err.push(id+' 有不同有效值，请核对旧记录的最后有效章及知情者。');prev.push(r)}
if(n>1&&!logs.some(l=>+l.ch===n-1))err.push('缺上章记录，请先找回上章最后动作。');return {n,active,logs,words,due,lines:growthAt(p,n),err:[...new Set(err)]}}
function packets(p){
const a=analyze(p),m=p.meta,ks=tokens(m.keys),match=s=>!ks.length||ks.some(k=>s.includes(k));
const fact=r=>'〔'+r.kind+'〕'+r.key+' · '+r.value+'（'+r.src+'）';
const log=l=>'第 '+l.ch+' 章 '+l.time+'　'+l.summary;
const can=a.active.filter(r=>permitted(r,m.pov)&&(r.kind==='规则'||match(fact(r))));
const prev=a.logs.filter(l=>permitted(l,m.pov)&&(+l.ch===a.n-1||match(log(l)))).slice(-3);
const growth=a.lines.filter(g=>permitted(g,m.pov)&&match(arcText(g)));
const writer=['《'+m.name+'》第 '+a.n+' 章 · '+m.pov+' 视角 · 计划 '+m.target+' 字',m.style,'','【本次允许的推进】',m.task||'尚未指定，不要擅自推进。','','【视角可用记录】',...compact(can.sort((x,y)=>(y.kind==='规则')-(x.kind==='规则')||+y.from-+x.from).map(fact),32,'按词筛选并回事实页核查。'),!can.length?'暂无。请回原文确认。':'','【视角可用的成长证据】',...compact(growth.map(arcText),12,'请按人物或具体问题重新筛选。'),'','【最近亲历，最多三条】',...prev.map(log),a.n>1&&!prev.some(l=>+l.ch===a.n-1)?'上章无此视角的可用摘要，请另核转场。':'','仅使用有依据的资料。保留怀疑与误信的语气，遇到矛盾先指出，不虚构证据。'].join('\n');
const editor=['【仅供作者核稿，含未公开资料】',m.secret,...genrePlan(m),'筛选词 '+(m.keys||'不限')+'。写作区保留可见规则和可见上章，核稿区按词调取旧卷。记录过多时保留部分条目并提示。','','【到期与疑点】',...a.due,...a.err,...dueList(a),...reviewWindow(p).notes,'','【人物当前变化与下次检验】',...compact(a.lines.map(g=>arcText(g)+' ｜ '+g.future),28,'请回人物成长页看完整记录。'),'',...archiveInfo(p,m,a.n),'','【当前有效状态】',...compact(a.active.map(r=>fact(r)+' ｜ 可用 '+(r.who||'仅作者')+' ｜ '+r.note),60,'请回事实与知情页查全部。'),'','【最近三个章摘】',...a.logs.slice(-3).map(l=>log(l)+' ｜ '+l.note),'','【待核线索，含计划】',...compact(p.clues.filter(c=>state(c,a.n)!=='已回收').sort((x,y)=>+x.lo-+y.lo).map(c=>c.code+' '+c.name+' · '+state(c,a.n)+' · 首埋 '+c.plant+' · 回收 '+c.lo+'–'+c.hi+'\n'+c.visible+' → '+c.use+'\n'+c.history),24,'请回伏笔页查其余计划。')].join('\n');
return {writer,editor}}

const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let p,tab='meta',idx=-1,dirty=false,local=false,changed=false,query='',timer;
const storeKey='longFiction.workbench.202612.v1:'+location.pathname;
try{const saved=localStorage.getItem(storeKey);if(saved){p=parseProject(saved);local=true;changed=true}}catch{}
if(!p)p=demo();
const notify=msg=>{clearTimeout(timer);$('toast').textContent=msg;timer=setTimeout(()=>$('toast').textContent='',4000)};
function refreshPersistenceLabel(){$('status').textContent=dirty?'有未保存的表单内容':(changed?(local?'已保留在此浏览器，请定期导出 JSON':'当前仅在内存中，请导出 JSON 备份'):(p.meta.name==='下雨要两个人 · 示例'?'示例档案 · 可直接体验或新建项目':'请保留导出的文件，换设备可导入'))}
function persist(){dirty=false;changed=true;try{localStorage.setItem(storeKey,JSON.stringify(p));local=true}catch{local=false}refreshPersistenceLabel()}
function field(t,r,[k,title,type,required]){
const id='f_'+k,v=r[k]??'',label='<span>'+title+(required?' *':'')+'</span>';
const tag=type==='area'?'<textarea rows="3" id="'+id+'">'+esc(v)+'</textarea>':Array.isArray(type)?'<select id="'+id+'">'+type.map(o=>'<option '+(v===o?'selected':'')+'>'+o+'</option>').join('')+'</select>':'<input id="'+id+'" '+(type==='num'?'inputmode="numeric" ':'')+'value="'+esc(v)+'">';
return '<label class="'+(type==='area'||(t!=='meta'&&['key','who','time','name'].includes(k))?'full':'')+'">'+label+tag+'</label>'}
function form(t){
const item=t==='meta'?p.meta:p[t][idx]||{};
return '<section id="edit"><h3>'+(t==='meta'?'准备下一章':(idx<0?'新增':'编辑')+'记录')+'</h3><div class="grid">'+schema[t].map(f=>field(t,item,f)).join('')+'</div><div class="actions"><button class="primary" data-action="commit">保存'+(t==='meta'?'项目设置':'记录')+'</button>'+(t!=='meta'&&idx>=0?'<button data-action="cancel">取消编辑</button><button class="warn" data-action="del">删除此条</button>':'')+'<small>* 必填</small></div></section>'}
function bullets(items){return items.length?'<ul>'+items.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>':'<p class="hint">当前没有记录需要处理。</p>'}
function home(){
const a=analyze(p),m=p.meta,num=x=>x.toLocaleString('zh-CN'),paid=p.clues.filter(c=>state(c,a.n)==='已回收').length;
return '<div class="stats">'+[['待写章号',a.n],['已登记字数',a.words],['已收 / 总线索',paid+' / '+p.clues.length],['待看提醒',a.due.length+a.err.length+dueList(a).length]].map(([k,v])=>'<div>'+k+'<b>'+num(v)+'</b></div>').join('')+'</div><div class="meter"><div style="width:'+Math.min(100,a.words*100/+m.goal)+'%"></div></div><p class="hint">目标 '+num(+m.goal)+' 字。仅累计待写章以前、已填字数的章节记录。留空与未登记的章节不计入。'+(m.name==='下雨要两个人 · 示例'?' 当前示例只演示几条记录，没有填入实际书稿字数。':'')+'</p><div class="pair">'+form('meta')+'<div><section><h3>本章需处理</h3>'+bullets([...a.due,...a.err,...dueList(a)])+'<div class="actions end"><button data-tab="clues">查伏笔</button><button data-tab="growth">查成长</button><button data-tab="trials">做试读</button><button class="primary" data-tab="packet">生成资料 →</button></div></section>'+paceBox(p,a)+'<section><h3>本书的题材组合</h3><div id="genres"></div></section><section><h3>每一章的用法</h3><ol><li>写之前填待写章号和视角，写清本章能推进到哪里。保存设置。</li><li>在事实页记录有效状态，在章节页记近期选择与代价。保留原文位置。</li><li>查伏笔窗口后生成资料。正文用左栏，审稿用右栏。检查筛选结果再复制。</li><li>定稿后登记章摘与变化，回填线索实际结果，将待写章手动加一，保存并备份。</li></ol><p class="hint">记录按章末快照计算。第 0 章可用于开书前已知事实。改章号或视角时，原样未改的任务和筛选词自动清空。换视角还会清空未改的声音限制。写作前重新核实。</p></section></div></div>'}
const help={trials:'先保存样稿，再下载单版 TXT。可暂时留空统计字段。点“查看或编辑”补录结果，原稿和反馈会随项目 JSON 备份。',growth:'每条线固定人物、方向、追踪问题，按发生章追加。建议用“追加变化”带入同一问题。开书前填 0。只用已发生的事实，未来安排放在下次检验。填写检验章号后，到期会提醒，直到同一条线出现更新。',volumes:'每卷一条，填写已完成的最后一章。用名字、物件、伏笔编号标检索词。生成资料会取最近卷和项目筛选词命中的旧卷，全部只进作者区。',facts:'一条只记一个字段。开书前的设定填生效章 0。旧状态持续到第 7 章，第 8 章改变，就把旧条截止章设为 7，另建一条从 8 生效。可用视角写“许禾、邵麦”，或“全员”“读者”。空白仅供作者，来源文字也会提供给相应视角。',logs:'每章一条，记录到章末。视角名须与项目设置相同，多个名字用顿号分隔。多视角章节只填共同亲历的部分，独有信息另存为事实。未写完的章纲放在作者备忘。后四项可选，仅供作者回查。用准确编号如 F02 关联伏笔，并到伏笔页补齐结清证明。',clues:'首次出现前可先登记计划，在证据处标出“拟写”。写完后换成正文位置。实际章号、回收动作和后果三项齐全，且该章已在待写章之前，才计已回收。提醒章到后会持续提醒，可更新到下一次。'};
let shownRows=60;
function list(t){
const trail=t==='clues'?reviewWindow(p).trail:null;
const currentLines=t==='growth'?new Set(growthAt(p,+p.meta.next)):null;
const data=p[t].map((r,i)=>({r,i})).filter(({r})=>!query||Object.values(r).join(' ').toLowerCase().includes(query.toLowerCase()));
data.sort((a,b)=>t==='trials'?b.i-a.i:t==='clues'?+a.r.lo-+b.r.lo:t==='facts'?+b.r.from-+a.r.from:+b.r.ch-+a.r.ch);
$('list').innerHTML='<p class="hint">匹配 '+data.length+' / '+p[t].length+' 条</p>'+data.slice(0,shownRows).map(({r,i})=>{
let heading,tag,txt,more,hot=false;
if(t==='trials'){heading=r.name;tag=r.change+' · '+r.verdict;txt=[r.prediction,r.source].filter(Boolean).join('\n');more=[r.facts,r.next].filter(Boolean).join('\n')}
if(t==='facts'){heading=r.key;tag=r.kind+' · '+r.from+' 章起'+(r.to?'，至 '+r.to+' 章':'');txt=r.value;more='可用 '+(r.who||'仅作者')+' · '+r.src+(r.note?' · 作者注 '+r.note:'')}
if(t==='growth')({heading,tag,txt,more,hot}=growthRow(r,currentLines));
if(t==='volumes'){heading=r.name;tag='至第 '+r.ch+' 章'+(+r.ch>=+p.meta.next?' · 尚未到达':'');txt=r.closed+'\n未结　'+r.pending;more=[r.tags,r.src,r.future].filter(Boolean).join(' · ')}
if(t==='logs'){heading='第 '+r.ch+' 章 · '+r.time;tag=r.words?r.words+' 字':'未填字数';txt=[r.summary,r.actor,r.gain==='未标记'?'':r.gain,r.used,r.consequence].filter(Boolean).join(' · ');more='可用 '+(r.who||'仅作者')+(r.note?' · '+r.note:'')}
if(t==='clues'){heading=r.code+' · '+r.name;tag=state(r,+p.meta.next);hot=!['已回收','待埋','跟进中'].includes(tag);txt='首埋 '+r.plant+' · 计划 '+r.lo+'–'+r.hi+' 章'+(r.remind?' · 提醒 '+r.remind:'')+'\n'+r.visible+'\n→ '+r.use;more=[r.history,r.paid?'实际第 '+r.paid+' 章':'',r.proof,r.effect].filter(Boolean).join(' · ')}
return '<article><div class="row"><strong>'+esc(heading)+'</strong><span class="tag '+(hot?'hot':'')+'">'+esc(tag)+'</span></div><p>'+esc(txt)+'</p><p class="hint">'+esc(more)+'</p>'+(trail?trailDetails(r,trail):'')+(t==='trials'?trialSummary(r)+['a','b'].map(g=>(g==='a'?r.first:r.second)?'<button class="mini" data-sample="'+i+'" data-group="'+g+'">下载 '+g.toUpperCase()+' 稿</button>':'').join(''):'')+'<button class="mini" data-edit="'+i+'">查看或编辑</button>'+(t==='growth'?'<button class="mini" data-follow="'+i+'">追加变化</button>':'')+'</article>'
}).join('')+(data.length>shownRows?'<button data-action="more">再看 60 条 · 剩余 '+(data.length-shownRows)+'</button>':'')}
function packet(){
const {writer,editor}=packets(p);
return '<div class="notice">仅左侧写作资料按视角筛选。右侧作者资料含剧透。项目中手填的本章任务、声音限制和可见来源会原样进入左侧，请先逐项核实。更换章节或视角请返回“本书与进度”。</div><div class="pair">'+[['writer','写作资料 · '+p.meta.pov,writer],['editor','作者核稿 · 含未公开信息',editor]].map(([key,title,s])=>'<section><h3>'+esc(title)+'</h3><p class="hint">第 '+esc(p.meta.next)+' 章　/　约 '+s.length+' 字符</p><textarea class="packet" id="'+key+'" readonly>'+esc(s)+'</textarea><div class="actions"><button class="primary" data-copy="'+key+'">复制本栏</button><button data-export="'+key+'">下载本栏 TXT</button></div></section>').join('')+'</div>'}
function show(){
$('title').textContent=p.meta.name+'　/　第 '+p.meta.next+' 章';refreshPersistenceLabel();
$('nav').innerHTML=Object.entries(menus).map(([t,label])=>'<button data-tab="'+t+'" class="'+(tab===t?'selected':'')+'">'+label+'</button>').join('');
if(tab==='meta'){$('view').innerHTML=home();genrePreview()}else if(tab==='packet')$('view').innerHTML=packet();else{
$('view').innerHTML=(tab==='growth'?growthBoard(analyze(p)):'')+(tab==='logs'?reviewBox(p):tab==='trials'?trialBox():'')+'<p class="help">'+help[tab]+'</p><div class="twin">'+form(tab)+'<div><input type="search" placeholder="搜索本页记录" id="match" value="'+esc(query)+'"><div id="list" class="list"></div></div></div>';list(tab)}
}
function allowLoss(){return !dirty||confirm('表单内容尚未保存。确定放弃本次编辑吗？')}
function go(t,i=-1){if(!allowLoss())return;if(t!==tab){query='';shownRows=60}tab=t;idx=i;dirty=false;show();if(i>=0)$('edit').scrollIntoView({block:'start'});else window.scrollTo(0,0)}
function commit(){
const r=make(tab,schema[tab].map(([k])=>$('f_'+k).value.trim()));validate(tab,r);
const key=rowID(tab,r);
if(key&&p[tab].some((o,i)=>i!==idx&&rowID(tab,o)===key))throw Error('同章同一条线或编号已登记，请编辑原记录。');
if(tab==='meta'){const moved=r.next!==p.meta.next||r.pov!==p.meta.pov; if(moved&&r.task===p.meta.task)r.task=''; if(r.pov!==p.meta.pov&&r.style===p.meta.style)r.style='';if(moved&&r.keys===p.meta.keys)r.keys='';p.meta=r}else if(idx<0)p[tab].push(r);else p[tab][idx]=r;idx=-1;query='';persist();show();notify(local?'已保存到本浏览器，记得导出备份。':'仅保存在当前页面，请及时导出 JSON。')}
function switchProject(next){if(!confirm('当前项目会被替换，未保存内容将丢失。确认已有备份并继续吗？'))return;p=next;persist();go('meta');notify('已载入项目')}
function download(s,ext,label){
const file=new Blob([s],{type:ext==='json'?'application/json':'text/plain;charset=utf-8'}),a=document.createElement('a');
const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15);
a.download=p.meta.name.replace(/[\\/:*?"<>|]/g,'_').slice(0,60)+'-第'+p.meta.next+'章-'+label+'-'+stamp+'.'+ext;
a.href=URL.createObjectURL(file);document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
document.addEventListener('change',e=>{if(['f_main','f_sub'].includes(e.target.id))genrePreview();if(e.target.id.startsWith('f_')){dirty=true;refreshPersistenceLabel()}});
document.addEventListener('input',e=>{if(e.target.id==='match'){query=e.target.value.trim();shownRows=60;list(tab)}if(e.target.id.startsWith('f_')){dirty=true;refreshPersistenceLabel()}});
document.addEventListener('click',async e=>{
const b=e.target.closest('button');if(!b)return;const d=b.dataset;
try{
if(d.tab)return go(d.tab);
if(d.sample!==undefined){if(dirty)throw Error('请先保存或取消正在编辑的记录。');saveTrialText(p.trials[+d.sample],d.group);return}
if(d.edit!==undefined)return go(tab,+d.edit);
if(d.character!==undefined){query=d.character;$('match').value=query;list('growth');$('match').scrollIntoView({block:'start'});return}
if(d.follow!==undefined){if(!allowLoss())return;const old=p.growth[+d.follow];idx=-1;dirty=false;show();for(const k of ['role','axis','topic','who'])$('f_'+k).value=old[k];$('f_step').value='尝试';dirty=true;refreshPersistenceLabel();$('edit').scrollIntoView({block:'start'});return}
if(d.copy){const field=$(d.copy);try{await navigator.clipboard.writeText(field.value);notify('已复制本栏')}catch{field.focus();field.select();notify('已选中，请按 Ctrl+C 复制。')}return}
if(d.export){download('\uFEFF'+$(d.export).value,'txt',d.export==='writer'?'写作资料':'作者核稿含剧透');return}
switch(d.action){
case 'more':shownRows+=60;list(tab);break;case 'fresh':switchProject(blank());break;
case 'sample':switchProject(demo());break;case 'race':switchProject(race());break;
case 'load':$('upload').click();break;
case 'save':if(dirty)throw Error('请先保存表单，再导出项目。');download(JSON.stringify(p,null,2),'json','项目');changed=false;refreshPersistenceLabel();notify('已请求导出，请确认下载文件。');break;
case 'commit':commit();break;
case 'cancel':go(tab);break;
case 'del':if(idx>=0&&confirm('确认删除这一条记录吗？')){p[tab].splice(idx,1);persist();go(tab)}break;
}
}catch(err){alert(err.message)}});
$('upload').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{switchProject(parseProject((await f.text()).replace(/^\uFEFF/,'')))}catch(err){alert('导入失败，原项目未变。'+err.message)}finally{e.target.value=''}});
window.addEventListener('beforeunload',e=>{if(dirty||(!local&&changed)){e.preventDefault();e.returnValue=''}});
show();
