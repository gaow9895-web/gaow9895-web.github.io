'use strict';
const $=s=>document.querySelector(s),app=$('#app'),pop=$('#pop'),nav=$('#nav');
const titles=['星空与锚点','九斗碗','我爹不可能贤妻良母'], films=['deng','feast','drama'], counts=[10,4,3];
const num=i=>String(i).padStart(2,'0'),img=(k,s='',lazy=true)=>'<img '+(lazy?'loading="lazy"':'')+' src="m/'+k+'.webp" alt="'+s+'">',a=(r,s,c='link')=>'<a class="'+c+'" href="#'+r+'">'+s+'</a>',btn=(r,s,h=false)=>a(r,s,h?'btn hot':'btn'),play=(k,s='播放成片',time=0)=>'<button class="btn hot" data-video="'+k+'" data-time="'+time+'">▶　'+s+'</button>',row=(...items)=>'<div class="actions">'+items.join('')+'</div>',wrap=s=>'<section class="wrap">'+s+'</section>',head=(s,sub='',more='')=>'<div class="row"><div><div class="kicker">'+sub+'</div><h2>'+s+'</h2></div>'+more+'</div>',grid=(arr,n=3,c='')=>'<div class="grid '+c+'" style="--cols:'+n+'">'+arr.join('')+'</div>',tile=(k,s,r)=>a(r,img(k,s)+'<span>'+s+'　↗</span>','tile'),photo=(k,s)=>'<button class="tile" data-image="'+k+'">'+img(k,s)+'<span>'+s+'</span></button>',gallery=(keys,labels,n=3,c='contain compact')=>grid(keys.map((k,i)=>photo(k,labels[i]||'视角 '+num(i+1))),n,c),tabs=(items,sel)=>'<div class="tabs">'+items.map(([r,s],i)=>a(r,s,i===sel?'active':'')).join('')+'</div>';
const navs=[['home','首页'],['deng','代表作'],['films','AIGC 动画创作'],['book','分镜本'],['map','小岛地图'],['visual','AI 视觉'],['studio','三维'],['games','UE'],['about','关于我']];
const hero=()=>'<section class="hero"><div class="sky"><div class="kicker">PLAY　·　DRAW　·　MAKE TOGETHER</div><h1>高维婉作品集</h1><p>数媒艺术设计师 · 一座关于创作的小岛</p>'+row(btn('deng','看代表作 · 星空与锚点　→',true),btn('book','翻分镜本'))+'</div>'+a('map','探索小岛地图　↓','explore')+Array.from({length:23},(_,i)=>'<i class="spark" style="left:'+(i*37%97+1)+'%;top:'+(i*17%86+4)+'%;animation-delay:-'+(i%9)+'s"></i>').join('')+'</section>';
function featured(){return '<section class="film">'+img('f13','邓稼先在灯下读信',false)+'<div><div class="kicker">AIGC 影像　 /　 2026</div><h1>星空与锚点</h1><p>邓稼先诞辰 102 周年纪念短片</p>'+row(play('deng','观看成片　07:48'),btn('book','翻分镜本　↗'))+'</div></section><div class="info"><div><small>委托方</small>中国核工业集团</div><div><small>AI 视觉主导</small>分镜设计 · 场景还原 · 视觉统一</div><div><small>发布表现</small>上线 2 小时播放量突破百万</div>'+a('light','看视觉统一　→')+'</div>'}
function light(){return wrap('<div class="split"><div><div class="kicker">镜头笔记　 /　 05A — 05C</div><h2>雨夜的光，从哪儿来？</h2><p>原稿 00:43–00:58 计划呈现漏雨、书页和屋顶缝隙里的星。看成片时，可以顺着屋梁、窗格和少年的视线，观察夜空的冷光怎样延续。</p>'+row(play('deng','从 00:43 看起',43),a('book/0/0','对照分镜原稿 ↗'))+'</div>'+photo('f56','00:56　少年望向窗外，冷光落在侧脸。')+'</div>'+grid([photo('f48','00:48　屋顶破口露出夜空。'),photo('f52','00:52　窗格与桌面反光相互呼应。')],2)+head('生成画面与成果','星空与锚点　 /　 项目资料')+gallery(['g01','g02','cert'],['生成画面 01','生成画面 02','查看获奖证书'])+row(btn('map','探索小岛地图　→',true),btn('films','其他影像')))}
const pins=[['films','AIGC 动画创作',19,12],['visual','AI 视觉设计',47,9],['studio','三维创作',68,16],['games','游戏设计',26,43],['vr','VR 舞蹈',85,54],['about','关于我',53,33],['contact','联系我',34,81],['post','AE / Pr 后期',13,69],['drawing','PS 手绘',69,81]];
function island(){return wrap(head('夜晚的小岛','作品地图　 /　 选择一块木牌',a('deng','回到代表作 ↗'))+'<div class="map">'+pins.map(([r,s,x,y])=>'<a class="pin" style="--x:'+x+'%;--y:'+y+'%" href="#'+r+'">'+s+'</a>').join('')+'</div>')}
let cinemaStop=null,cinemaCode;
function cinema(){return '<section class="filmhost"><h1 class="filmhidden">AIGC 动画创作</h1><div class="cineload">正在准备影片…</div><div id="cinema"></div></section>'}
function initFilms(){
 const node=$('#cinema');if(!node)return;
 const fail=()=>{if(!node.isConnected)return;$('.cineload').innerHTML='<p>请直接选择影片</p>'+row(...films.map((k,i)=>play(k,titles[i])));node.hidden=true};
 const ready=()=>{if(node.isConnected)cinemaStop=window.mountCinema(node,fail)};
 if(window.mountCinema)return ready();
 if(!cinemaCode){cinemaCode=document.createElement('script');cinemaCode.src='cinema/films.js';document.head.append(cinemaCode)}
 cinemaCode.onload=ready;cinemaCode.onerror=()=>{cinemaCode=null;fail()}
}
function filmPage(i){return wrap(head(titles[i],i===1?'四川民俗动画　 /　 项目负责人':'古装 AI 短剧　 /　 核心创作者',a('films/'+i,'返回影片'))+row(play(films[i],i===1?'观看成片':'播放样片'),btn('book/'+i+'/0','翻分镜本　'+num(counts[i])))+(i===1?'<p>从坝坝宴的席面到席间的人情，我负责民俗调研、脚本与成片统筹。</p>'+gallery(['banquet'],['《九斗碗》美宣'],1)+gallery(['g11','g12'],['生成画面 01','生成画面 02'],2)+gallery(['award','prov'],['全国总决赛证书','四川省赛证书'],2):'<p>从人物服饰、五官到环境陈设，逐集核对角色形象与场景细节。</p>'+gallery(['ep1','ep5','ep10'],['第 01 集','第 05 集','第 10 集'],3,'portrait contain')+gallery(['g21','g22'],['视觉设定 01','视觉设定 02'],2)))}
let lastPages=[0,0,0],bookPage=null;
function book(i,j,index){
 const limit=counts[i],base='book/'+i+'/',key='b'+i+j;
 const top=head(index?'分镜索引':'分镜手记','创作手册　 /　 '+titles[i],a(index?base+lastPages[i]:'index/'+i,index?'返回书页':'查看全部原稿　↗'))+tabs(titles.map((s,x)=>[(index?'index/':'book/')+x,s+' · '+counts[x]]),i);
 if(index)return wrap(top+grid(Array.from({length:limit},(_,x)=>tile('b'+i+x,'原稿 '+num(x+1),base+x)),3,'contain compact'));
 let dir=bookPage?.i===i?j-bookPage.j:0;bookPage={i,j};lastPages[i]=j;
 let frame=[['f56','f32','f76','f139','f167','f436','f48','f52','f13','f76'],['banquet','g11','g12','banquet'],['ep1','ep5','ep10']][i][j];
 let rain=!i&&!j;
 return wrap(top+'<div class="book"><article class="leaf '+(dir<0?'backturn':'')+'"><small class="caption">原稿　'+num(j+1)+' / '+num(limit)+'</small><h3>'+(rain?'第一章 · 原点':titles[i])+'</h3>'+photo(key,rain?'05A–05C　漏雨的宿舍、书页、屋顶':'查看分镜表细节')+'<button class="btn hot" data-image="'+key+'">＋　放大原稿</button></article><article class="leaf '+(dir>0?'turn':'')+'"><small class="caption">'+(rain?'成片　 /　 00:56':'同项目画面参考 · 非逐镜对应')+'</small><h3>'+(rain?'西南联大的雨夜':titles[i])+'</h3>'+photo(frame,rain?'少年望向窗外。':'点击查看大图')+row(play(films[i],rain?'从 00:43 看起':'观看影片',rain?43:0),i===0?a('light','看连续镜头 ↗'):'')+'</article></div><div class="pages">'+(j?a(base+(j-1),'← 上一页',''):'')+Array.from({length:limit},(_,x)=>a(base+x,num(x+1),x===j?'active':'')).join('')+(j<limit-1?a(base+(j+1),'下一页 →',''):'')+'</div>')
}
const visualGroups=[['游戏界面',['game-ui-01','game-ui-02']],['商品宣传',['campaign-01','campaign-02']],['产品设计',['exploded-product','product-clay','product-render']],['IP 生成',['ip-character','ip-turnaround','ip-clay','style-01','style-02','style-03']],['产品动效',[]]];
function visual(i){return wrap(head('AI 视觉设计','画架　 /　 界面、角色与产品',a('drawing','PS 手绘 ↗'))+tabs(['精选',...visualGroups.map(g=>g[0])].map((s,x)=>['visual/'+x,s]),i)+(i===0?grid(['ip-clay','game-ui-01','campaign-01','exploded-product','ip-turnaround','style-03'].map((k,j)=>tile(k,['黏土角色','游戏界面','商品宣传','产品拆解','角色三视图','风格探索'][j],'visual/'+[4,1,2,3,4,4][j])),3,'contain'):i===5?grid([1,2].map(k=>'<div><video controls playsinline preload="metadata" style="width:100%;height:55vh" src="m/'+k+'.mp4"></video><p>产品动效 '+num(k)+'</p></div>'),2):gallery(visualGroups[i-1][1],visualGroups[i-1][1].map((_,j)=>visualGroups[i-1][0]+' '+num(j+1)),2)))}
let volume=0,shelfRoot=null,shelfRun=0,hostScript;
function studio(mode){
 const quick=['maya','c4','all'].includes(mode);
 let html='<section class="shelfwrap"><div class="row shelfhead"><div><div class="kicker">创作小岛　 /　 建模与动画</div><h2>三维作品室</h2></div>'+tabs([['studio','互动书架'],['studio/all','快速目录'],['studio/c4','Cinema 4D'],['studio/maya','Maya']],['','all','c4','maya'].indexOf(mode||''))+'</div>';
 if(!quick)html+='<div class="shader-frame"><div id="shelf-react"></div><div class="wait" id="shelf-wait">'+img(shelfWorks[volume].cover,'作品预览',false)+'<span>正在整理画册…</span></div></div><div class="row bytitle"><h3>按作品查看</h3>'+a('studio/all','全部图集 ↗')+'</div>';
 return html+'<div class="'+(quick?'volgrid':'cncovers')+'">'+shelfWorks.map((w,i)=>{
 if(['maya','c4'].includes(mode)&&!w.route.startsWith(mode+'/'))return '';
 return a(w.route,quick?img(w.cover,w.title)+'<div><small>'+num(i+1)+'　/　'+w.category+'　·　'+w.software+'</small><h3>'+w.title+'　↗</h3></div>':'<img loading="lazy" src="covers/'+w.id+'.webp" alt="'+w.title+'图集">',quick?'volitem':'booklink')
 }).join('')+'</div></section>'
}
function unloadShelf(){shelfRun++;shelfRoot?.stop();shelfRoot=null}
function initShelf(){
 const node=$('#shelf-react');if(!node)return;
 const id=++shelfRun;
 const fail=()=>{if(shelfRun!==id||$('.paper'))return;node.hidden=true;paperShelf($('#shelf-wait'))};
 if(location.protocol==='file:'||!window.WebGL2RenderingContext)return fail();
 const start=()=>{if(id!==shelfRun)return;shelfRoot=window.mountVolumes(node,{first:volume,pick(i){volume=i},fail,ready(){if(id===shelfRun&&!$('.paper'))$('#shelf-wait').hidden=true}})};
 if(window.mountVolumes)return start();
 if(!hostScript){hostScript=document.createElement('script');hostScript.src='volumes.js';document.head.append(hostScript)}
 hostScript.onload=start;hostScript.onerror=()=>{hostScript=null;fail()}
}
window.addEventListener('message',e=>{
 const f=$('#shelf-react iframe');if(!f||e.source!==f.contentWindow||e.origin!==location.origin||pop.open)return;
 const w=shelfWorks.find(w=>w.id===e.data?.id);if(!w)return;
 showPlate(w,e.data.type,e.data.page)
});
function showPlate(w,type,page){
 const el=document.createElement('div');el.className='grid';
 if(type==='movie'&&w.video){el.innerHTML=play(w.video,w.title);openMedia(el.firstElementChild)}
 if(type==='plate'&&w.pages[page]){
 const key=w.pages[page][0],pages=w.pages.filter(p=>!p[2]);
 el.innerHTML=pages.map(([k,name])=>photo(k,w.title+'　·　'+name)).join('');
 openMedia(el.children[pages.findIndex(p=>p[0]===key)])
 }
}
// A keyboard and touch reader for devices without a WebGL context.
function paperShelf(stage){
 let spread=-1,drag,wheelAt=0;
 const works=shelfWorks,wrap=i=>(i+works.length)%works.length;
 const btn=(key,label,html)=>'<button type="button" data-act="'+key+'" aria-label="'+label+'">'+html+'</button>';
 stage.className='paper';stage.tabIndex=0;stage.hidden=false;
 function draw(focus=false){
 const w=works[volume];
 if(spread<0){
 stage.innerHTML='<div class="rail"><div class="ed"><span>维婉的三维作品室</span><span>建模　·　材质　·　动画</span></div><div class="boards">'+[-3,-2,-1,0,1,2,3].map(n=>{
 const i=wrap(volume+n),b=works[i];return '<button type="button" aria-label="打开'+b.title+'" data-act="b'+i+'" style="--d:'+n+';--z:'+(5-Math.abs(n))+';--a:'+(-Math.sign(n)*36)+'deg;--c:'+b.color+'" class="bound '+(n?'':'chosen')+'"><img alt="" src="covers/'+b.id+'.webp"></button>'}).join('')+'</div><div class="ed low"><div aria-live="polite"><small>'+num(volume+1)+' / 11　·　'+w.category+'</small><h3>'+w.title+'</h3></div><div class="edges">'+btn('prev','上一本','←')+btn('open','打开作品','打开作品')+btn('next','下一本','→')+'</div><small>滑动选书　·　点击翻阅</small></div></div>';
 }else{
 const p=w.pages.slice(spread*2,spread*2+2);
 stage.innerHTML='<div class="paperread"><div class="spread">'+p.map(([k,s,c],j)=>'<button class="sheet" data-act="zoom'+j+'" aria-label="放大'+s+'"><small>'+w.title+'　 /　'+num(spread*2+j+1)+'</small><div><img class="'+(c?'crop':'')+'" src="m/'+k+'.webp" alt="'+s+'"></div><b>'+s+'</b></button>').join('')+'</div><div class="descript"><small>第 '+num(volume+1)+' 卷　·　'+w.software+'　/　'+w.category+'</small><h3>'+w.title+'</h3><p>'+w.deck+'</p><div class="edges">'+btn('zoom0','高清看图','高清看图 ↗')+(w.video?btn('movie','播放动画','播放动画 ▶'):'')+'</div><div class="edges pages">'+btn('prev','上一页','←')+'<span aria-live="polite">'+num(spread+1)+' / '+num(w.pages.length/2)+'</span>'+btn('next','下一页','→')+'</div></div>'+btn('close','放回书架','放回书架　×')+'</div>';
 stage.querySelector('[data-act=prev]').disabled=spread===0;
 stage.querySelector('[data-act=next]').disabled=spread===w.pages.length/2-1;
 }
 if(focus)stage.focus({preventScroll:true})
 }
 function act(k){
 if(!k||pop.open)return;
 if(k==='movie'||k.startsWith('zoom'))return showPlate(works[volume],k==='movie'?'movie':'plate',spread*2+(k==='zoom1'?1:0));
 if(k==='close')spread=-1;
 else if(k==='open'||k.startsWith('b')){if(k[0]==='b')volume=Number(k.slice(1));spread=0}
 else{
 const delta=k==='next'?1:-1;
 if(spread<0){
 volume=wrap(volume+delta);
 draw(true);
 stage.querySelector('.boards').animate?.([{transform:'translateX('+(delta*13)+'%)'},{transform:'translateX(0)'}],{duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:350,easing:'ease-out'});return
 }
 if(spread+delta<0||spread+delta>=works[volume].pages.length/2)return;
 spread+=delta;
 }
 draw(true)
 }
 stage.onclick=e=>act(e.target.closest('[data-act]')?.dataset.act);
 stage.onkeydown=e=>{if(e.target!==stage&&e.key==='Enter')return;const k={ArrowLeft:'prev',ArrowRight:'next',Escape:'close',Enter:spread<0?'open':'zoom0'}[e.key];if(k){e.preventDefault();act(k)}};
 stage.onwheel=e=>{if(e.ctrlKey||Math.abs(e.deltaY)+Math.abs(e.deltaX)<5||spread>=0)return;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey){e.preventDefault();if(Date.now()-wheelAt>360){act((e.deltaX||e.deltaY)>0?'next':'prev');wheelAt=Date.now()}}};
 stage.ontouchstart=e=>{drag=e.touches[0]};
 stage.ontouchend=e=>{if(!drag)return;const t=e.changedTouches[0],dx=t.clientX-drag.clientX;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(t.clientY-drag.clientY)){if(e.cancelable)e.preventDefault();act(dx<0?'next':'prev')}drag=null};
 draw()
}
function model(i,m){
 const route=(m?'maya/':'c4/')+i;volume=shelfWorks.findIndex(w=>w.route===route);
 const w=shelfWorks[volume],next=shelfWorks[(volume+1)%shelfWorks.length];
 let html=head(w.title,'第 '+num(volume+1)+' 卷　 /　'+w.category+'　·　'+w.software,row(a('studio','回到书架'),a('studio/all','全部目录')));
 html+='<div class="reader"><div class="readerpic"></div><aside><div class="caption">作品介绍</div><p>'+w.deck+'</p>';
 if(w.video)html+=play(w.video,'播放动画');
 const pages=w.pages.filter(p=>!p[2]);
 html+='<div class="thumbs"><strong>作业图片　 /　'+pages.length+' 张</strong><div>'+pages.map(([key,name])=>'<button data-shot="'+key+'" aria-label="'+name+'">'+img(key,name,false)+'</button>').join('')+'</div></div>';
 html+='</aside></div><div class="row">'+a('studio','← 作品室')+a(next.route,'下一件 · '+next.title+' →')+'</div>';
 return wrap(html)
}
function shot(b){
 const buttons=[...document.querySelectorAll('[data-shot]')];if(!buttons.length)return;
 const current=buttons.indexOf(b);buttons.forEach(t=>t.setAttribute('aria-pressed',t===b));
 $('.readerpic').innerHTML='<button class="mainshot" data-image="'+b.dataset.shot+'">'+img(b.dataset.shot,b.getAttribute('aria-label'),false)+'</button><div class="row"><button data-step="-1" aria-label="上一张">←</button><span>'+b.getAttribute('aria-label')+'　·　'+num(current+1)+' / '+num(buttons.length)+'　点击放大</span><button data-step="1" aria-label="下一张">→</button></div>'
}
function stepShot(n){
 const buttons=[...document.querySelectorAll('[data-shot]')];if(!buttons.length)return;
 shot(buttons[(buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true')+n+buttons.length)%buttons.length])
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-shot]'),n=e.target.closest('[data-step]');if(b)shot(b);if(n)stepShot(+n.dataset.step)});
document.addEventListener('keydown',e=>{if(!pop.open&&$('.readerpic')&&['ArrowRight','ArrowLeft'].includes(e.key))stepShot(e.key==='ArrowRight'?1:-1)});
function games(vr){return wrap(tabs([['games','游戏设计'],['vr','VR 舞蹈']],vr?1:0)+'<div class="split">'+photo(vr?'vr':'main-interface',vr?'实机场景':'游戏主界面')+'<div>'+head(vr?'舞俑·时空回廊':'龙山猎药行',vr?'VR 游戏　 /　 沉浸舞蹈':'游戏设计　 /　 主策 · 主美')+'<p>'+(vr?'从西汉陶绕襟衣女舞俑出发，在火星基地与汉镇之间寻找部件，体验舞蹈与修复。':'从一株草药，走进整座山林。通过采集、探索与任务设计，把课程内容转化为游戏体验。')+'</p>'+play(vr?'vr':'game','观看实机演示')+'</div></div>'+(vr?grid([['部件收集','探索两种时空，寻找与舞俑相关的部件。'],['踏鼓体感','跟随节奏踏鼓，用身体动作体验舞蹈。'],['三维拼装','将收集到的部件重新组合，观察舞俑的姿态与服饰。']].map(([s,p])=>'<article><h3>'+s+'</h3><p>'+p+'</p></article>')):gallery(['scene-concept','character-design','prop-assets','core-system','environment-translation','blueprint-optimization','user-persona'],['场景概念','角色设定','道具设计','玩法循环','环境转译','蓝图优化','用户画像'])+head('项目展板')+gallery([1,2,3,4].map(i=>'board-'+i),['展板一','展板二','展板三','展板四'],4)))}
function post(pr){return wrap(head(pr?'剪辑与调色':'动态海报',pr?'PREMIERE PRO　 /　 课程练习':'AFTER EFFECTS　 /　 字体与节奏')+tabs([['post','AE 动态海报'],['post/pr','Pr 剪辑与调色']],pr?1:0)+grid((pr?[[83,'83v2','影视素材再剪辑 · 01:06'],[86,'86v3','荷花调色练习 · 00:17']]:[[30,30,'个人练习 · 4.56 秒'],[31,31,'课堂练习 · 3.16 秒']]).map(([k,q,s])=>'<button class="tile" data-video="'+k+'">'+img(q,s)+'<span>▶　'+s+'</span></button>'),2,'contain')+(pr?gallery(['86v1','86v3'],['调色过程 · 00:03','调色过程 · 00:09'],2):''))}
function drawing(){return wrap(head('寻梦桃源','PHOTOSHOP　 /　 手绘海报与分格线稿')+'<div class="split contain portrait">'+photo(93,'手绘海报')+gallery([91,92,89,90],['线稿 01','线稿 02','线稿 03','线稿 04'],2,'contain portrait compact')+'</div>')}
const resumeImage = '<img src="m/resume.webp?v=46ad4b18" alt="高维婉的个人简历">';
const resumeLink='<a href="resume.pdf?v=46ad4b18" download="高维婉_个人简历.pdf" class="btn cv-save">下载简历 PDF　↓</a>';
function harbor(){
 const channels=[['邮箱','1634089078@qq.com','mailto:1634089078@qq.com'],['微信','weiwanna04',''],['手机','18780293060','tel:18780293060']];
 return `<section class="harbor">
  <div class="mail">
   <button type="button" class="letter" data-resume aria-label="拆开信封，查看高维婉的完整简历" aria-haspopup="dialog">
    <span class="mail-back"></span>
    <span class="mail-paper">${resumeImage}</span>
    <span class="pocket" aria-hidden="true">
     <span class="mail-art"></span>
     <span class="mail-type"><small>PORTFOLIO　/　2026</small><b>小岛来信</b><span>高维婉　·　个人简历</span></span>
     <span class="island-stamp"></span>
     <svg class="postmark" viewBox="0 0 200 100" fill="none" stroke="currentColor" stroke-width="1.6">
      <circle cx="51" cy="50" r="45"/><circle cx="51" cy="50" r="40"/>
      <path d="M26 68l50-13M31 55l41 15M44 48q-12-7-3-19l3 7q9-7 6-19 13 7 10 21l7-6q4 13-6 17z" stroke-width="3" stroke-linejoin="round"/>
      <path id="wave" d="M91 29q18-11 36 0t36 0 36 0"/><use href="#wave" y="9"/><use href="#wave" y="18"/><use href="#wave" y="27"/>
     </svg>
    </span>
   </button>
   <div class="actions"><button type="button" class="btn hot" data-resume aria-haspopup="dialog">查看完整简历　↗</button>${resumeLink}</div>
  </div>
  <div class="reach">
   <div class="kicker">联系我　 /　 CONTACT</div><h1>在码头见。</h1>
   <dl>${channels.map(([label,value,scheme])=>`<div><dt>${label}</dt><dd>${scheme?'<a href="'+scheme+'">'+value+'</a>':value}</dd><dd><button type="button" aria-label="复制${label==='手机'?'手机号':label}" data-copy="${value}"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="7" y="7" width="10" height="11" rx="2"/><path d="M4 13H3a1 1 0 0 1-1-1V4a2 2 0 0 1 2-2h8a1 1 0 0 1 1 1v1"/></svg>复制</button></dd></div>`).join('')}</dl>
   <button class="wechat-card" data-image="wechat" aria-label="放大微信二维码"><span>${img('wechat','微信二维码',false)}</span><span>扫码加微信<small>点击放大　↗</small></span></button>
  </div>
 </section>`;
}
function readResume(){
 pop.innerHTML=`<div class="cv-top"><b id="cv-title">高维婉 · 个人简历</b>${resumeLink}<button data-close aria-label="关闭简历" autofocus>关闭　×</button></div>
 <div class="cv-window" tabindex="0" aria-label="简历内容，可滚动阅读">${resumeImage}</div>
 <div class="cv-adjust"><button data-cv-minus aria-label="缩小简历">−</button><button data-cv-fit>适应宽度</button><button data-cv-plus aria-label="放大简历">＋</button></div>`;
 pop.setAttribute('aria-labelledby','cv-title');
 const q=s=>pop.querySelector(s),box=q('.cv-window'),pic=q('img'),fit=q('[data-cv-fit]');
 const minus=q('[data-cv-minus]'),plus=q('[data-cv-plus]');
 q('[data-close]').onclick=()=>pop.close();
 pop.showModal();
 let scale=1;
 const resize=z=>{
  const x=(box.scrollLeft+box.clientWidth/2-pic.offsetLeft)/pic.clientWidth;
  const y=(box.scrollTop+box.clientHeight/2)/pic.clientHeight;
  scale=Math.max(.5,Math.min(4,z));
  pic.style.width=(100*scale)+'%';
  box.scrollLeft=x*pic.clientWidth+pic.offsetLeft-box.clientWidth/2;
  box.scrollTop=y*pic.clientHeight-box.clientHeight/2;
  fit.textContent=scale===1?'适应宽度':Math.round(100*scale)+'% · 复位';
  minus.disabled=scale<=.5;plus.disabled=scale>=4;
 };
 minus.onclick=()=>resize(scale-.25);plus.onclick=()=>resize(scale+.5);
 fit.onclick=()=>resize(1);
}
function about(contact){
 if(contact)return harbor();
 return `<article class="profile">
  <div class="portrait">${img('storydesk','维婉在台灯下绘制分镜，毛豆趴在一旁。',false)}</div>
  <div class="bio-copy">
   <div class="kicker">AIGC 影像创作　 /　 分镜设计</div>
   <h1>你好，我是高维婉。</h1>
   <p class="school">成都理工大学工程技术学院　<span>数字媒体艺术设计专业 · 本科在读</span></p>
   <section>
    <h2>核心优势</h2>
    <dl>
     <dt>分镜叙事</dt><dd>把剧本拆成镜头，用景别、构图和剪辑节奏讲故事。</dd>
     <dt>视觉统一</dt><dd>用参考图、提示词和后期修图，统一角色造型与场景光影。</dd>
     <dt>制作统筹</dt><dd>从前期调研到成片输出，按镜头优先级安排修改，按期交付。</dd>
    </dl>
   </section>
   <section>
    <h2>常用软件与工具</h2>
    <dl>
     <dt>图像与视频</dt><dd>即梦、LiblibAI、Seedance、Vidu、海螺&nbsp;AI</dd>
     <dt>设计与后期</dt><dd>Photoshop、Premiere&nbsp;Pro、After&nbsp;Effects、剪映</dd>
     <dt>三维制作</dt><dd>Cinema 4D、Maya、Unreal Engine（UE）</dd>
     <dt>AI 与协作</dt><dd>ChatGPT、Claude、Codex、GitHub Desktop</dd>
    </dl>
   </section>
   <p class="merit"><span aria-hidden="true">✦</span> 米兰设计周、中国好创意 · 全国一等奖 3 项</p>
   ${row(btn('contact','联系我　↗',true),a('map','浏览作品　→'))}
  </div>
 </article>`;
}
const activeGroups=['home','deng light','films feast drama','book index','map post drawing','visual','studio c4 maya','games vr','about contact'];
function render(){
 cinemaStop?.();cinemaStop=null;
 unloadShelf();
 if(pop.open)pop.close();nav.classList.remove('open');$('.menu').setAttribute('aria-expanded','false');
 let [r,x,y]=location.hash.slice(1).split('/');r=r||'home';
 const n=(x,l)=>Number.isInteger(+x)&&+x>=0&&+x<l?+x:0,i=n(x,3),j=n(y,counts[i]);
 const pages={home:()=>hero()+featured()+island(),deng:()=>featured()+light(),light,book:()=>book(i,y===undefined?lastPages[i]:j,false),index:()=>book(i,0,true),map:island,films:cinema,feast:()=>filmPage(1),drama:()=>filmPage(2),visual:()=>visual(n(x,6)),studio:()=>studio(x),maya:()=>model(n(x,6),true),c4:()=>model(n(x,5),false),games:()=>games(false),vr:()=>games(true),drawing,post:()=>post(x==='pr'),about:()=>about(false),contact:()=>about(true)};
 if(!Object.hasOwn(pages,r))r='home';
 nav.innerHTML=navs.map(([k,s],idx)=>a(k,s,activeGroups[idx].split(' ').includes(r)?'active':'')).join('');
 const sameBook=r==='book'&&app.dataset.view==='book'&&window.innerWidth>730;app.dataset.view=r;app.innerHTML=pages[r]()+'<footer><span>高维婉　 /　 创作小岛　·　2026</span>'+row(a('home','回到篝火'),a('map','小岛地图'),a('contact','联系我 ↗'))+'</footer>';
 initFilms();initShelf();if($('[data-shot]'))shot($('[data-shot]'));
 document.title=($('#app h1,#app h2')?.textContent||'创作小岛')+' · 高维婉作品集';if(!sameBook)window.scrollTo(0,0)
}
function openMedia(el){
 const k=el.dataset.video,src=el.dataset.image,bookImage=/^b[012]\d$/.test(src||'');
 // The captioned thumbnail and its text-only action identify the same original.
 const group=el.closest('.grid')||el.parentElement;
 const pics=new Map();
 if(!k)for(const item of group.querySelectorAll('[data-image]')){
  const id=item.dataset.image;
  if(!pics.has(id))pics.set(id,item.querySelector('img')?.alt||item.getAttribute('aria-label')||'作品原图');
 }
 const ids=[...pics.keys()];let pos=ids.indexOf(src);
 const name=k?({deng:titles[0],feast:titles[1],drama:titles[2],game:'龙山猎药行',vr:'舞俑·时空回廊'}[k]||el.textContent.replace('▶','')):pics.get(src);
 pop.innerHTML='<div class="row"><b></b><button data-close>关闭　×</button></div><div class="stage">'+(k?'<video controls autoplay playsinline src="m/'+k+'.mp4"></video>':'<img alt="作品原图"><i class="lens"></i>')+'</div>'+(k?'':'<div class="row tools"><button data-prev aria-label="上一张">←</button><button data-minus aria-label="缩小">−</button><button data-reset aria-label="适应窗口">适应</button><button data-plus aria-label="放大">＋</button><button data-lens>放大镜</button><button data-next aria-label="下一张">→</button></div>');
 const d=s=>pop.querySelector(s);d('b').textContent=name;d('b').id='media-title';pop.setAttribute('aria-labelledby','media-title');pop.showModal();d('[data-close]').onclick=()=>pop.close();
 if(k){const v=d('video');if(+el.dataset.time)v.currentTime=+el.dataset.time;v.play().catch(()=>{});return}
 const stage=d('.stage'),im=d('img'),lens=d('.lens');let scale=1,live=bookImage,fixed=false;
 function zoom(z){if(z>1&&!im.naturalWidth)return;let prev=scale;scale=Math.max(1,Math.min(6,z));fixed=false;lens.style.display='none';stage.classList.toggle('zoom',scale>1);im.style.width=scale>1?Math.min(stage.clientWidth,stage.clientHeight*im.naturalWidth/im.naturalHeight)*scale+'px':'100%';const cx=stage.scrollLeft+stage.clientWidth/2,cy=stage.scrollTop+stage.clientHeight/2;stage.scrollLeft=cx*scale/prev-stage.clientWidth/2;stage.scrollTop=cy*scale/prev-stage.clientHeight/2;d('[data-reset]').textContent=scale===1?'适应':Math.round(scale*100)+'%'}
 function show(delta){
  pos=(pos+delta+ids.length)%ids.length;
  const id=ids[pos],label=bookImage?titles[+id[1]]+' · 分镜原稿 '+num(+id[2]+1)+' / '+num(counts[+id[1]]):pics.get(id);
  im.alt=label;d('b').textContent=label;im.src='m/'+id+'.webp';zoom(1);
 }
 show(0);for(let key of ['prev','next'])d('[data-'+key+']').hidden=ids.length<2;
 d('[data-prev]').onclick=()=>show(-1);d('[data-next]').onclick=()=>show(1);
 d('[data-plus]').onclick=()=>zoom(scale+.75);d('[data-minus]').onclick=()=>zoom(scale-.75);d('[data-reset]').onclick=()=>zoom(1);
 const toggle=()=>{d('[data-lens]').classList.toggle('gold',live);d('[data-lens]').textContent=live?'镜片已开':'放大镜';fixed=false;lens.style.display='none'};toggle();d('[data-lens]').onclick=()=>{live=!live;zoom(1);toggle()};
 function track(e){if(!live||fixed||scale!==1||!im.naturalWidth)return;let r=im.getBoundingClientRect(),ratio=Math.min(r.width/im.naturalWidth,r.height/im.naturalHeight),w=im.naturalWidth*ratio,h=im.naturalHeight*ratio,x=e.clientX-r.left-(r.width-w)/2,y=e.clientY-r.top-(r.height-h)/2;
 if(x<0||x>w||y<0||y>h){lens.style.display='none';return}
 Object.assign(lens.style,{display:'block',left:e.clientX-117+'px',top:e.clientY-117+'px',backgroundImage:'url("'+im.src+'")',backgroundSize:w*2.8+'px '+h*2.8+'px',backgroundPosition:(110-x*2.8)+'px '+(110-y*2.8)+'px'})}
 im.onpointermove=track;im.onpointerleave=()=>{if(!fixed)lens.style.display='none'};im.onclick=e=>{if(!live||scale>1)return zoom(scale===1?2:1);track(e);fixed=!fixed};
}
pop.onclose=()=>{pop.querySelector('video')?.pause();pop.innerHTML=''};
document.addEventListener('keydown',e=>{if(e.key==='Escape')nav.classList.remove('open');if(!['ArrowLeft','ArrowRight'].includes(e.key))return;let step=e.key==='ArrowLeft'?-1:1;if(pop.open){pop.querySelector(step<0?'[data-prev]':'[data-next]')?.click()}else if(app.dataset.view==='book'&&bookPage){let {i,j}=bookPage;if(j+step>=0&&j+step<counts[i])location.hash='book/'+i+'/'+(j+step)}});
document.addEventListener('click',async e=>{
 const el=e.target.closest('a,button');if(!el)return;
 if(el.matches('.menu')){el.setAttribute('aria-expanded',nav.classList.toggle('open'));return}
 if(el.tagName==='A'){nav.classList.remove('open');$('.menu').setAttribute('aria-expanded','false');if(el.hash===location.hash)window.scrollTo(0,0);return}
 if(el.hasAttribute('data-resume'))return readResume();
 if(el.dataset.video||el.dataset.image)openMedia(el);
 if(el.dataset.copy){try{await navigator.clipboard.writeText(el.dataset.copy);$('#toast').textContent='已复制到剪贴板';setTimeout(()=>$('#toast').textContent='',2000)}catch{window.prompt('请复制以下内容',el.dataset.copy)}}
});
window.addEventListener('hashchange',render);history.scrollRestoration='manual';render()
