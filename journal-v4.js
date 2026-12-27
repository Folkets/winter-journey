
const D=window.tripData,$=id=>document.getElementById(id),A=D.activities,by=id=>A.find(a=>a.id===id),E=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),key='winter.v2.'+D.user;
let state={likes:[[],[]],plans:D.days.map(d=>[d.day,d.night,[]]),checks:D.todos.map(t=>t.done),cash:[],limits:[null,null,null]},user=D.user,page=0,day=1,cat='',walk='',area='',q='',mode=0,timer;
function valid(s){return s&&[s.likes,s.plans,s.checks,s.cash,s.limits].every(Array.isArray)&&s.likes.length===2&&s.likes.every(l=>Array.isArray(l)&&l.every(x=>by(x)))&&s.plans.length===11&&s.plans.every(r=>Array.isArray(r)&&typeof r[0]==='string'&&typeof r[1]==='string'&&Array.isArray(r[2])&&r[2].every(x=>by(x)))&&s.checks.length===D.todos.length&&s.checks.every(v=>typeof v==='boolean')&&s.limits.length===3&&s.limits.every(v=>v===null||Number.isFinite(v))&&s.cash.every(c=>typeof c.name==='string'&&Number.isFinite(c.amount)&&coins.includes(c.currency))}
const coins=['GBP','SEK','CNY'];try{const s=JSON.parse(localStorage.getItem(key));if(valid(s))state=s}catch{}
function cache(){try{localStorage.setItem(key,JSON.stringify(state))}catch{$('storage').textContent='当前浏览器不能持久保存，请在离开前导出备份。'}}
function toast(t){$('toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2400)}
function photo(p,c='',inside=''){let i=['london','windsor','village','museum','tea','cliffs'].indexOf(p);return '<div class="photo '+c+'" style="--x:'+i%3*50+'%;--y:'+Math.floor(i/3)*100+'%">'+inside+'</div>'}
const titles=['首页','探索','每日行程','心愿单','行前清单','预算'],head=(en,cn,r='')=>'<div class="between section"><div><div class="kicker">'+en+'</div><h2>'+cn+'</h2></div>'+r+'</div>',btn=(t,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+t+'</button>',link=(t,u)=>'<a class="btn" target="_blank" rel="noopener noreferrer" href="'+E(u)+'">'+t+' ↗</a>',liked=(id,i=user)=>state.likes[i].includes(id),both=id=>liked(id,0)&&liked(id,1);
function go(i){page=i;render();scrollTo(0,0)}

function render(){if(atlas){atlas.remove();atlas=null}if(user&&[4,5].includes(page))page=0;$('nav').innerHTML=titles.slice(0,user?4:6).map((t,i)=>btn(t,'go('+i+')',page===i?'on':'')).join('')+btn('地图','showMap(\'city\')',page===6?'on':'');$('who').textContent='旅人 '+(user?'B':'A')+' · 退出';$('main').innerHTML=[home,explore,plan,wishes,tasks,money,atlasPage][page]();if(page===6)draw();if(page===1)results();if(page===2)document.querySelector('.days .active').scrollIntoView({block:'nearest',inline:'center'})}
function home(){return '<section class="hero"><div class="intro"><div class="kicker">'+D.trip.start+'　—　'+D.trip.end+'</div><h1>冬日英伦</h1><div class="en">Our winter in Britain</div><p>11 天，10 晚，两个人。<br>从温莎的石墙，到泰晤士河畔的暮色。</p><div class="row">'+btn('一起挑去处　→','go(1)','gold')+btn('看行程','go(2)','plain')+'</div></div>'+photo('london','cover','<span class="cap">Westminster, London</span>')+'</section><div class="quick">'+btn('双方喜欢 · '+A.filter(a=>both(a.id)).length,'mode=0;go(3)')+btn('轻松游',"resetFilters();walk='轻松';go(1)")+btn('按天看地图',"showMap('day')")+btn('装到手机','installApp()')+'</div>'+head('The shortlist','想过怎样的一天？',btn('全部 64 项 ↗','resetFilters();go(1)','plain'))+'<div class="grid">'+[['windsor','温莎半日','城堡与河畔小镇'],['va','走进设计馆','从珠宝到舞台装置'],['tea','坐下来喝茶','留一个下午给茶和司康'],['dover','去海边看白崖','晴朗少风的一天再出发']].map(([id,t,s])=>tile(by(id),t,s)).join('')+'</div>'+head('Our journey','这一路怎么走')+'<div class="two">'+D.trip.stays.map((s,i)=>'<div class="sheet"><div class="kicker">'+s.dates+'　/　5 NIGHTS</div><h3 class="gap">'+s.area+'</h3><p>'+s.name+'</p><small>'+s.details+'</small><div>'+btn('打开这段行程 →','day='+(i?5:0)+';go(2)','plain')+'</div></div>').join('')+'</div>'+head('Winter dates','别错过的日子')+['fireworks','kew','esdevlin','material'].map((id,i)=>'<button class="line wide" onclick="detail(\''+id+'\')"><span class="date">'+['12/31','01/03','01/06','01/07'][i]+'</span><span class="grow">'+by(id).name+'<br><small>'+['仅限持票入场','灯光展最后一天','建议参观日，未订票','拟访，假期开放待确认'][i]+'</small></span>↗</button>').join('')}
function tile(a,t=a.name,s=a.duration+' · '+a.walk){return '<article class="tile"><button onclick="detail(\''+a.id+'\')">'+photo(a.photo)+'<div class="copy"><small>'+a.category+' / '+a.area+'</small><h3>'+t+'</h3><p>'+s+'</p>'+'<small class="choice">'+summary(a.id)+(state.notes.some(n=>n[a.id])?' · 有留言':'')+'</small>'+(both(a.id)?'<div class="tag">两人都想去</div>':'')+'</div></button><button class="heart '+(liked(a.id)?'loved':'')+'" aria-label="收藏 '+a.name+'" aria-pressed="'+liked(a.id)+'" onclick="like(\''+a.id+'\')">'+(liked(a.id)?'♥':'♡')+'</button></article>'}
function like(id){rating(id,liked(id)?-1:2)}
function options(arr,v,def){return '<option value="">'+def+'</option>'+arr.map(x=>'<option '+(v===x?'selected':'')+'>'+x+'</option>').join('')}
function resetFilters(){scope='all';light=false;cat=walk=area=q=''}
function explore(){return head('Find your favourites','探索英国')+'<div class="tools"><input aria-label="搜索" placeholder="搜索中文、英文或兴趣" value="'+E(q)+'" oninput="q=this.value;results()">'+['category','area','walk'].map((k,i)=>'<select aria-label="'+k+'" onchange="'+['cat','area','walk'][i]+'=this.value;results()">'+options([...new Set(A.map(a=>a[k]))],[cat,area,walk][i],['所有主题','所有地区','步行强度'][i])+'</select>').join('')+btn('重置','resetFilters();render()')+btn('轻松模式',"walk=walk==='轻松'?'':'轻松';render()",walk==='轻松'?'dark':'')+btn('还没选',"scope=scope==='new'?'all':'new';render()",scope==='new'?'dark':'')+'</div><div id="results"></div>'}
function results(){let arr=A.filter(a=>(scope!=='new'||score(a.id)===-1)&&(!cat||a.category===cat)&&(!walk||a.walk===walk)&&(!area||a.area===area)&&[a.name,a.en,a.description,a.area,a.category,a.tip].join(' ').toLowerCase().includes(q.trim().toLowerCase()));$('results').innerHTML='<p class="muted">'+arr.length+' 项候选　·　点爱心收藏，双方喜欢的地点会自动标出</p>'+cards(arr)}
function cards(arr){return arr.length?'<div class="grid">'+arr.map(a=>tile(a)).join('')+'</div>':'<div class="sheet">这里还没有匹配的活动。'+btn('浏览全部','resetFilters();go(1)','plain')+'</div>'}
function detail(id){focusId=id;let a=by(id),m=$('modal'),dest=({bond:'National Theatre London',moriarty:'Marylebone High Street London',speedys:'North Gower Street London',cots:'Bourton-on-the-Water',material:'120 Saffron Hill London',platform:'Kings Cross Station London',fireworks:'London Eye',esdevlin:'Design Museum London',tea:'Westminster London',cruise:'Westminster Pier London',theatre:'West End London',nyehotel:'Heathrow Airport',dinner:'Covent Garden London',lights:'Covent Garden London',roast:'Sunday roast London',breakfast:'English breakfast London',fish:'Fish and chips London'})[id]||a.en;
m.innerHTML=btn('×',"$('modal').close()",'close')+photo(a.photo)+'<div class="copy"><div class="kicker">'+a.category+' / '+a.area+'</div><h2>'+a.name+'</h2><div class="location">'+a.en+'</div><p>'+a.duration+'　·　步行'+a.walk+'　·　'+a.price+'</p><p>'+a.description+'</p><div class="notice">'+a.tip+'</div><p class="muted">'+a.verification+'。尚未确认预订。</p><div class="tools">'+'<button id="detailHeart" class="loved" onclick="like(\''+id+'\')">'+(liked(id)?'♥ 已收藏':'♡ 想去')+'</button>'+(id==='nyeflat'?'':link('地图搜索','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(dest+', UK')))+(a.website?link('官网',a.website):'')+'</div><div class="tools"><select id="pick" aria-label="安排日期">'+D.days.map((d,i)=>'<option value="'+i+'" '+(i===day?'selected':'')+'>'+d.date+' '+d.title+'</option>').join('')+'</select>'+btn('加入行程',"addTo('"+id+"')",'dark')+'</div>'+panel(id)+'</div>';if(!m.open)m.showModal();m.scrollTop=0}
function addTo(id){let i=+$('pick').value;if((id==='kew'&&i>4)||(['fireworks','nyehotel','nyeflat'].includes(id)&&i!==1))return alert('这个日期不在活动窗口内，请换一天。');let l=state.plans[i][2];if(!l.includes(id))l.push(id);day=i;save();$('modal').close();go(2)}
function move(j,k){let a=state.plans[day][2];if(!k)a.splice(j,1);else if(a[j+k])[a[j],a[j+k]]=[a[j+k],a[j]];save();render()}
function plan(){let d=D.days[day],r=state.plans[day];return head('Eleven days','每日行程','<div>'+btn('地图',"showMap('day')")+btn('全程','overview()')+'</div>')+'<div class="days">'+D.days.map((v,i)=>btn(v.date+'<small>'+v.weekday+'</small>','day='+i+';render()',day===i?'active':'')).join('')+'</div><div class="sheet"><div class="kicker">DAY '+(day+1)+'　/　'+d.area+'</div><h2>'+d.title+'</h2><p class="muted">'+d.backup+'</p><div class="two">'+['白天','晚上'].map((v,i)=>'<label>'+v+'<textarea maxlength="5000" rows="3" oninput="state.plans[day]['+i+']=this.value;save()">'+E(r[i])+'</textarea></label>').join('')+'</div><div class="between"><h3>已选活动</h3>'+btn('＋ 挑活动','resetFilters();go(1)')+'</div>'+(r[2].map((id,j)=>'<div class="line"><button class="plain grow" onclick="detail(\''+id+'\')">'+by(id).name+'</button>'+btn('↑','move('+j+',-1)')+btn('↓','move('+j+',1)')+btn('移除','move('+j+',0)')+'</div>').join('')||'<p class="muted">当天建议可以直接修改。选定的活动会在这里按顺序显示。</p>')+'</div>'+(d.activities.length?head('Ideas','当天备选')+cards(d.activities.map(by)):'')}
function overview(){$('main').innerHTML=head('Itinerary','11 天一览')+D.days.map((d,i)=>'<button class="line wide" onclick="day='+i+';render();scrollTo(0,0)"><span class="date">'+d.date+'</span><span class="grow"><strong>'+d.title+'</strong>'+E(state.plans[i].slice(0,2).join('　'))+'<br><small>'+state.plans[i][2].map(id=>by(id).name).join(' → ')+'</small></span>›</button>').join('')}
const levels=['暂时不去','都可以','感兴趣','一定想去'],letter=i=>i?'B':'A';
let focusId='',scope='all',mapMode='city',mapDay=day,atlas,leaflet,installEvent,light=false;
state.notes??=[{},{}];state.votes??=[{},{}];
function score(id,i=user){return state.votes[i][id]??(liked(id,i)?2:-1)}
function summary(id){return [0,1].map(i=>letter(i)+' · '+(levels[score(id,i)]||'未选')).join('　')}
function match(a){return score(a.id,0)+score(a.id,1)}
function rating(id,v){
 const bag=state.votes[user];
 if(v===-1)delete bag[id];else bag[id]=v;
 state.likes[user]=state.likes[user].filter(x=>x!==id);
 if(v>=2)state.likes[user].push(id);
 save();render();if($('modal').open)refreshPanel(id);
 toast(v===-1?'已清除偏好':levels[v])
}
function choices(id){
 return '<div class="voting">'+levels.map((n,i)=>btn(n,"rating('"+id+"',"+i+")",score(id)===i?'dark':'')).join('')+'</div><small>'+summary(id)+'</small>'
}
function noteList(id){return [0,1].map(i=>state.notes[i][id]?'<p class="note"><b>旅人 '+letter(i)+'</b>　'+E(state.notes[i][id])+'</p>':'').join('')}
function panel(id){
 return '<section class="opinions"><div class="between"><h3>想去吗？</h3>'+btn('清除选择',"rating('"+id+"',-1)",'plain')+'</div><div id="ratings">'+choices(id)+'</div><h3>给彼此留言</h3><div id="comments">'+noteList(id)+'</div><textarea id="draft" aria-label="我的留言" rows="2" maxlength="120" placeholder="说说想去的理由，或约个时间…">'+E(state.notes[user][id]||'')+'</textarea><div class="between"><small>每人一条 · 120 字内</small>'+btn('保存留言',"note('"+id+"')",'dark')+'</div>'+btn('删除我的留言',"note('"+id+"',true)",'plain')+'</section>'
}
function refreshPanel(id){
 if(!$('ratings')||!$('ratings').isConnected)return;
 $('ratings').innerHTML=choices(id);$('comments').innerHTML=noteList(id);
 const heart=$('detailHeart');if(heart)heart.textContent=liked(id)?'♥ 已收藏':'♡ 想去'
}
function note(id,remove=false){
 const v=$('draft').value.trim();
 if(!remove&&!v)return toast('请先输入留言');
 const mine=state.notes[user];if(!remove&&JSON.stringify({...mine,[id]:v}).length>11500)return toast('留言空间已满，请先精简几条留言');if(remove){delete mine[id];$('draft').value=''}else mine[id]=v.slice(0,120);
 save();refreshPanel(id);render();toast(remove?'已删除留言':'已记录留言')
}
function wishes(){
 const lists=[A.filter(a=>both(a.id)).sort((a,b)=>match(b)-match(a)),...state.likes.map(l=>l.map(by)),A.filter(a=>state.notes.some(n=>n[a.id])),A.filter(a=>score(a.id,1-user)>=2&&score(a.id)===-1)];
 return head('Our shortlist','两个人的心愿单')+'<div class="summary"><div><strong>'+lists[0].length+'</strong> 处共同想去</div><div>两人都选「一定想去」 · '+lists[0].filter(a=>match(a)===6).length+'</div>'+btn('查看地图',"showMap('both')",'gold')+'</div><div class="tools">'+['共同想去','旅人 A','旅人 B','有留言','等我选'].map((v,i)=>btn(v+' '+lists[i].length,'mode='+i+';render()',mode===i?'active':'')).join('')+'</div><p>选「感兴趣」或「一定想去」会加入收藏。共同心愿按双方兴趣排序。</p>'+cards(lists[mode])
}
const coords={
westminster:[51.5007,-.1246],abbey:[51.4994,-.1273],buckingham:[51.501,-.142],eye:[51.5033,-.1196],tower:[51.5081,-.0759],bridge:[51.5055,-.0754],stpaul:[51.5138,-.0984],trafalgar:[51.508,-.128],british:[51.5194,-.127],kensington:[51.505,-.188],greenwich:[51.481,-.009],madame:[51.523,-.155],va:[51.4966,-.1722],design:[51.4999,-.2],esdevlin:[51.4999,-.2],national:[51.509,-.128],tate:[51.5076,-.0994],csm:[51.536,-.125],ra:[51.5094,-.1397],material:[51.52,-.108],hpstudio:[51.691,-.418],platform:[51.532,-.124],leadenhall:[51.5128,-.0835],sherlock:[51.5246,-.1585],speedys:[51.526,-.137],mi6:[51.487,-.124],paddington:[51.5154,-.1755],paddingexp:[51.502,-.119],abbeyroad:[51.532,-.178],notting:[51.515,-.204],windsor:[51.484,-.604],oxford:[51.753,-1.255],blenheim:[51.842,-1.361],bicester:[51.893,-1.148],bath:[51.382,-2.36],dover:[51.132,1.346],sevensisters:[50.775,.152],cambridge:[52.205,.119],hampton:[51.403,-.338],richmond:[51.46,-.306],chatsworth:[53.228,-1.61],kew:[51.478,-.295],winter:[51.507,-.163],lights:[51.512,-.123],somerset:[51.511,-.117],fortnum:[51.5084,-.1384],harrods:[51.4994,-.163],liberty:[51.514,-.141],westfield:[51.508,-.221]};
function showMap(m){mapMode=m;mapDay=day;go(6)}
function places(){
 if(mapMode==='day')return state.plans[mapDay][2].map(by);
 return A.filter(a=>mapMode==='both'?both(a.id):mapMode==='mine'?liked(a.id):mapMode==='all'||(coords[a.id]&&Math.abs(coords[a.id][0]-51.51)<.07&&Math.abs(coords[a.id][1]+.13)<.12))
}
function route(arr){
 let stops=arr.filter(a=>coords[a.id]),out='';
 for(let i=0;i<stops.length-1;i+=4){
 const part=stops.slice(i,i+5);
 let u=new URLSearchParams({api:'1',origin:part[0].en+', UK',destination:part.at(-1).en+', UK'});
 if(part.length>2)u.set('waypoints',part.slice(1,-1).map(a=>a.en+', UK').join('|'));
 out+=link('导航 '+(i+1)+'–'+(i+part.length),'https://www.google.com/maps/dir/?'+u)
 }
 return out
}
function atlasPage(){
 let arr=places(),count=arr.filter(a=>coords[a.id]).length;
 return head('Atlas','旅行地图')+'<div class="tools">'+['伦敦市区','英国全览','我的收藏','共同心愿','按天查看'].map((n,i)=>{let m=['city','all','mine','both','day'][i];return btn(n,"mapMode='"+m+"';render()",mapMode===m?'dark':'')}).join('')+'</div>'+(mapMode==='day'?'<select aria-label="选择日期" onchange="mapDay=+this.value;render()">'+D.days.map((d,i)=>'<option value="'+i+'" '+(mapDay===i?'selected':'')+'>'+d.date+' · '+d.title+'</option>').join('')+'</select><div class="tools">'+btn('编辑这一天','day=mapDay;go(2)')+route(arr)+'</div>':'')+(count?'<div id="atlas"></div><p id="mapstatus" class="muted">正在加载地图…</p><small>数字代表附近地点数，点开可选择。绿色表示含共同心愿。位置仅供参考。导航仅含有定位的项目，实际入口以场馆为准。</small>':'<p class="sheet">当前没有可定位的地点。先到探索页挑几个吧。</p>')+arr.map(a=>'<div class="line"><button class="plain grow locationTitle" onclick="detail(\''+a.id+'\')">'+a.name+'<small>'+a.area+' · '+a.walk+'</small></button>'+(coords[a.id]?btn('定位',"locate('"+a.id+"')"):'<small>地点待定</small>')+'</div>').join('')
}
function locate(id){if(atlas)atlas.setView(coords[id],16);else return detail(id);$('atlas').scrollIntoView({block:'center'})}
async function draw(){
 const box=$('atlas');if(!box)return;
 try{
 if(!leaflet)leaflet=new Promise((ok,fail)=>{
 const css=document.createElement('link');css.rel='stylesheet';css.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';document.head.append(css);
 const j=document.createElement('script');j.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';j.integrity='sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';j.crossOrigin='anonymous';j.onload=ok;j.onerror=fail;document.head.append(j)
 });
 await leaflet;if(!box.isConnected)return;
 const pts=places().filter(a=>coords[a.id]);atlas=L.map(box,{scrollWheelZoom:false});
 atlas.fitBounds(pts.map(a=>coords[a.id]),{padding:[28,28],maxZoom:14});
 $('mapstatus').textContent=pts.length+' 个地点 · 点图钉查看详情';
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,referrerPolicy:'origin',attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).on('tileerror',()=>{if(box.isConnected)$('mapstatus').textContent='部分地图未加载，请使用下方列表'}).addTo(atlas);
 const layer=L.layerGroup().addTo(atlas),view=atlas;
 function pins(){
  layer.clearLayers();
  const groups=[];
  pts.forEach((a,i)=>{
   const pos=view.latLngToLayerPoint(coords[a.id]);
   let near=groups.find(g=>pos.distanceTo(g.pos)<42);
   if(!near){near={pos,first:a,n:i+1,items:[]};groups.push(near)}
   near.items.push(a)
  });
  for(const g of groups){
   const {first,items,n}=g,multi=items.length>1,title=multi?items.length+' 个地点':first.name;
   const marker=L.marker(coords[first.id],{title,icon:L.divIcon({html:multi?String(items.length):'●',className:'pin'+(multi?' cluster':'')+(items.some(a=>both(a.id))?' joint':''),iconSize:[32,32]})}).addTo(layer);
   if(!multi){marker.bindTooltip(first.name).on('click',()=>detail(first.id));continue}
   marker.on('click',()=>{
    const m=$('modal');focusId='';
    m.innerHTML='<section class="copy"><div class="between"><h3>附近的 '+items.length+' 个地点</h3>'+btn('关闭',"$('modal').close()")+'</div>'+items.map(a=>'<button class="line wide locationTitle" onclick="detail(\''+a.id+'\')">'+a.name+'<small>'+a.walk+' · '+summary(a.id)+'</small></button>').join('')+btn('放大这片区域',"$('modal').close();atlas.setView(coords['"+first.id+"'], Math.min(18,atlas.getZoom()+2))",'dark')+'</section>';
    m.showModal();m.scrollTop=0
   })
  }
 }
 view.on('zoomend',pins);pins();
 }catch{leaflet=null;if(box.isConnected){box.hidden=true;$('mapstatus').textContent='地图暂时不可用，请点击下方地点查看详情和导航。'}}
}
function tasks(){let n=state.checks.filter(Boolean).length;return head('Before we go','行前与旅途清单',n+' / '+D.todos.length)+'<div class="thin"><div style="width:'+n/D.todos.length*100+'%"></div></div>'+[...new Set(D.todos.map(t=>t.group))].map(g=>'<section class="sheet"><h3>'+g+'</h3>'+D.todos.map((t,i)=>t.group!==g?'':'<label class="line"><input type="checkbox" '+(state.checks[i]?'checked':'')+' onchange="state.checks['+i+']=this.checked;save();render()"><span>'+t.title+'<br><small>'+t.note+'</small></span></label>').join('')+'</section>').join('')+head('Useful links','交通与备份')+'<div class="tools">'+link('伦敦交通','https://tfl.gov.uk/plan-a-journey/')+link('航班查询','https://www.heathrow.com/')+link('铁路','https://www.nationalrail.co.uk/')+'</div><p>仅你可以查看清单和账本。备份包含私人信息，请妥善保管。</p>'+btn('导出备份',"download('Journal.json',{state})")}
function money(){return head('Travel ledger','旅行预算')+'<p>仅旅人 A 可见。按币种分别记账。</p><div class="sheet">'+coins.map((c,i)=>{let sum=state.cash.filter(x=>x.currency===c).reduce((s,x)=>s+x.amount,0),v=state.limits[i];return '<div class="line"><span class="grow"><strong>'+c+' '+sum.toFixed(2)+'</strong><small>'+(v===null?'尚未设置总预算':'余额 '+(v-sum).toFixed(2))+'</small></span><input style="width:46%" type="number" min="0" step=".01" aria-label="'+c+'预算" placeholder="设置总预算" value="'+(v??'')+'" onchange="if(this.validity.valid){state.limits['+i+']=this.value===\'\'?null:+this.value;save();render()}"></div>'}).join('')+'</div><form class="tools" onsubmit="event.preventDefault();state.cash.push({name:this.querySelector(\'[name=item]\').value,amount:+this.cost.value,currency:this.coin.value});save();render()"><input name="item" required placeholder="支出项目"><input name="cost" type="number" required min=".01" step=".01" placeholder="金额"><select name="coin">'+coins.map(c=>'<option>'+c+'</option>').join('')+'</select><button class="dark">记一笔</button></form>'+state.cash.map((x,i)=>'<div class="line"><span class="grow">'+E(x.name)+'</span>'+x.currency+' '+x.amount.toFixed(2)+btn('删除','state.cash.splice('+i+',1);save();render()')+'</div>').join('')}
function download(n,x){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(x)],{type:'application/json'}));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
const message=t=>$('sync').textContent=t, pendingKey=key+'.pending',fields=new Map(),dirty=new Map(JSON.parse(localStorage.getItem(pendingKey)||'[]'));
let localOnly=false;
let db,auth,device,online=false,subscriptions=[],writing=false,timeout,loaded=false,reference;
function bind(id,read,apply,allowed=true){fields.set(id,{read,apply,allowed,last:JSON.stringify(read())})}
for(let i=0;i<2;i++)bind('likes'+i,()=>state.likes[i],x=>state.likes[i]=x,i===user);
for(let i=0;i<11;i++)for(let j=0;j<3;j++)bind('d'+i+'_'+j,()=>state.plans[i][j],x=>state.plans[i][j]=x);
if(!user)bind('ledger',()=>({cash:state.cash,limits:state.limits,checks:state.checks}),x=>{state.cash=x.cash;state.limits=x.limits;state.checks=x.checks});
for(let i=0;i<2;i++)for(const type of ['votes','notes']){
 bind(type+i,()=>state[type][i],v=>{
 if(!v||Array.isArray(v)||typeof v!=='object'||Object.entries(v).some(([id,x])=>!by(id)||(type==='votes'?![0,1,2,3].includes(x):typeof x!=='string'||x.length>120)))throw Error();
 state[type][i]=v
 },i===user)
}
function persist(){cache();localStorage.setItem(pendingKey,JSON.stringify([...dirty]))}
function save(){
 for(const [id,f] of fields){
  const next=JSON.stringify(f.read());
  if(f.allowed&&next!==f.last){dirty.set(id,next);f.last=next}
 }
 persist();if(localOnly){message('仅本机保存 · 尚未同步');return}message('正在保存 · '+dirty.size+' 项');clearTimeout(timeout);timeout=setTimeout(flush,400)
}
function receive(id,v){
 const f=fields.get(id);if(!f||dirty.has(id)||v===f.last)return;
 const old=f.read();
 try{
  f.apply(JSON.parse(v));if(!valid(state))throw Error();
  f.last=v;cache();
 }catch{f.apply(old);message('有一条记录格式异常，已忽略');return}
 if(!loaded)return;if($('modal').open&&focusId)refreshPanel(focusId);
 if(page===6&&mapMode==='city'&&id.startsWith('notes'))return;const active=document.activeElement;
 if(active?.matches('textarea,input,select')){
  active.addEventListener('blur',()=>setTimeout(()=>{if(!document.activeElement.matches('textarea,input,select'))render()},160),{once:true});
 }else render();
}
async function flush(){
 if(!online||writing||!dirty.size)return;
 writing=true;
 try{
  while(dirty.size){
   const [id,v]=dirty.entries().next().value;
   if(!fields.get(id)?.allowed)throw Error();
   await reference(id).set({v});
   if(dirty.get(id)===v)dirty.delete(id);
   persist()
  }
  message('● 已同步')
 }catch{message('未同步 · 已保留本机修改，请联网后刷新')}finally{writing=false}
}
async function leave(ready=false){
 if(dirty.size)return alert('还有更改未同步，请稍后再退出。');
 if(!ready){
   const m=$('modal');m.innerHTML='<div class="copy"><h3>退出旅人 '+(user?'B':'A')+'？</h3><p>本机缓存将清除，云端记录会保留。再次进入需要原邀请链接。</p><div class="tools">'+btn('取消',"$('modal').close()")+btn('确认退出','leave(true)','dark')+'</div></div>';m.showModal();return
 }
 subscriptions.forEach(fn=>fn());
 localStorage.removeItem('wj.seat.'+user);localStorage.removeItem(key);localStorage.removeItem(pendingKey);
 try{if(device)await device.delete();if(auth)await auth.signOut()}finally{location.replace(location.pathname+"?signedout")}
}
function script(url){return new Promise((ok,bad)=>{const el=document.createElement('script');el.onload=ok;el.onerror=bad;el.src=url;document.head.append(el)})}
async function start(){
 const gate=document.querySelector('#gate p');
 try{
 if(!navigator.onLine&&localStorage.getItem(key)){offlineView();return}
 const config=await (await fetch('firebase.json',{cache:'no-store'})).json();
 if(config.mode==='local'){
  localOnly=loaded=true;document.body.classList.remove('locked');$('gate').remove();render();
  message('仅本机保存 · 尚未同步');return
 }
 for(const part of ['app','auth','firestore'])await script('https://www.gstatic.com/firebasejs/10.14.1/firebase-'+part+'-compat.js');
 const app=firebase.initializeApp(config,'winter'+user);
 auth=app.auth();db=app.firestore();
 await new Promise((ok,bad)=>{const stop=auth.onAuthStateChanged(()=>{stop();ok()},bad)});
 if(!auth.currentUser)await auth.signInAnonymously();
 device=db.collection('devices').doc(auth.currentUser.uid);
 const check=await device.get({source:'server'});
 if(!check.exists)await device.set({role:user,proof:D.proof});
 else if(check.data().role!==user||check.data().proof!==D.proof)throw Error();
 const journal=db.collection('journal'),ledger=db.doc('owner/ledger');
 reference=id=>id==='ledger'?ledger:journal.doc(id);
 const failed=()=>{online=false;message('同步中断 · 请刷新重连')};
 const report=s=>{if(!dirty.size)message(s.metadata.fromCache?'等待连接…':'● 已同步')};
 const first=await journal.get({source:'server'});first.forEach(d=>receive(d.id,d.data().v));
 if(!user){
  const l=await ledger.get({source:'server'});if(l.exists)receive('ledger',l.data().v);
  subscriptions.push(ledger.onSnapshot(x=>{if(x.exists)receive('ledger',x.data().v)},failed))
 }
 subscriptions.push(journal.onSnapshot({includeMetadataChanges:true},s=>{s.docChanges().forEach(c=>receive(c.doc.id,c.doc.data().v));report(s)},failed));
 loaded=online=true;cache();document.body.classList.remove('locked');$('gate').remove();render();message('● 已连接');flush();
 window.addEventListener('online',flush);window.addEventListener('offline',()=>message('离线 · 修改暂存本机'));
 }catch(e){if(localStorage.getItem(key)&&(!navigator.onLine||e.code==='unavailable'||e.type==='error')){offlineView();return}gate.textContent='连接未完成，请检查网络后刷新。'+(e.code||'');}
}
function offlineView(){
 document.body.classList.remove('locked');$('gate').remove();$('who').hidden=true;
 $('nav').innerHTML=btn('重新连接','location.reload()');
 message('离线快照 · 只读 · 联网后请重新连接');
 $('main').innerHTML=head('Saved itinerary','已保存的行程')+D.days.map((d,i)=>'<section class="sheet"><small>'+d.date+' · '+d.weekday+'</small><h3>'+d.title+'</h3><p>'+E(state.plans[i][0])+'</p><p>'+E(state.plans[i][1])+'</p><b>'+state.plans[i][2].map(id=>by(id).name).join(' → ')+'</b></section>').join('');
 document.querySelector('header .brand').onclick=()=>location.reload()
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e});
async function installApp(){
 if(installEvent){await installEvent.prompt();installEvent=null;return}
 const m=$('modal');focusId='';
 m.innerHTML='<div class="copy"><h2>添加到手机桌面</h2><p>在 Safari 里点分享，选择“添加到主屏幕”。在 Chrome 菜单中找“安装应用”或“添加到主屏幕”。</p><p>如果独立窗口没有登录，在封面粘贴自己的完整邀请链接即可。请勿分享 A 入口。</p>'+btn('知道了',"$('modal').close()",'dark')+'</div>';m.showModal()
}
start()
