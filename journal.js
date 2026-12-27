
const D=window.tripData,$=id=>document.getElementById(id),A=D.activities,by=id=>A.find(a=>a.id===id),E=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),key='winter.v2.'+D.user;
let state={likes:[[],[]],plans:D.days.map(d=>[d.day,d.night,[]]),checks:D.todos.map(t=>t.done),cash:[],limits:[null,null,null]},user=D.user,page=0,day=1,cat='',walk='',area='',q='',mode=0,timer;
function valid(s){return s&&[s.likes,s.plans,s.checks,s.cash,s.limits].every(Array.isArray)&&s.likes.length===2&&s.likes.every(l=>Array.isArray(l)&&l.every(x=>by(x)))&&s.plans.length===11&&s.plans.every(r=>Array.isArray(r)&&typeof r[0]==='string'&&typeof r[1]==='string'&&Array.isArray(r[2])&&r[2].every(x=>by(x)))&&s.checks.length===D.todos.length&&s.checks.every(v=>typeof v==='boolean')&&s.limits.length===3&&s.limits.every(v=>v===null||Number.isFinite(v))&&s.cash.every(c=>typeof c.name==='string'&&Number.isFinite(c.amount)&&coins.includes(c.currency))}
const coins=['GBP','SEK','CNY'];try{const s=JSON.parse(localStorage.getItem(key));if(valid(s))state=s}catch{}
function cache(){try{localStorage.setItem(key,JSON.stringify(state))}catch{$('storage').textContent='当前浏览器不能持久保存，请在离开前导出备份。'}}
function toast(t){$('toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2400)}
function photo(p,c='',inside=''){let i=['london','windsor','village','museum','tea','cliffs'].indexOf(p);return '<div class="photo '+c+'" style="--x:'+i%3*50+'%;--y:'+Math.floor(i/3)*100+'%">'+inside+'</div>'}
const titles=['首页','探索','每日行程','心愿单','行前清单','预算'],head=(en,cn,r='')=>'<div class="between section"><div><div class="kicker">'+en+'</div><h2>'+cn+'</h2></div>'+r+'</div>',btn=(t,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+t+'</button>',link=(t,u)=>'<a class="btn" target="_blank" rel="noopener noreferrer" href="'+E(u)+'">'+t+' ↗</a>',liked=(id,i=user)=>state.likes[i].includes(id),both=id=>liked(id,0)&&liked(id,1);
function go(i){page=i;render();scrollTo(0,0)}

function render(){if(user&&page>3)page=0;$('nav').innerHTML=titles.slice(0,user?4:6).map((t,i)=>btn(t,'go('+i+')',page===i?'on':'')).join('');$('who').textContent='旅人 '+(user?'B':'A')+' · 退出';$('main').innerHTML=[home,explore,plan,wishes,tasks,money][page]();if(page===1)results();if(page===2)document.querySelector('.days .active').scrollIntoView({block:'nearest',inline:'center'})}
function home(){return '<section class="hero"><div class="intro"><div class="kicker">'+D.trip.start+'　—　'+D.trip.end+'</div><h1>冬日英伦</h1><div class="en">Our winter in Britain</div><p>11 天，10 晚，两个人。<br>从温莎的石墙，到泰晤士河畔的暮色。</p><div class="row">'+btn('一起挑去处　→','go(1)','gold')+btn('看行程','go(2)','plain')+'</div></div>'+photo('london','cover','<span class="cap">Westminster, London</span>')+'</section>'+head('The shortlist','想过怎样的一天？',btn('全部 64 项 ↗','resetFilters();go(1)','plain'))+'<div class="grid">'+[['windsor','温莎半日','城堡与河畔小镇'],['va','走进设计馆','从珠宝到舞台装置'],['tea','坐下来喝茶','留一个下午给茶和司康'],['dover','去海边看白崖','晴朗少风的一天再出发']].map(([id,t,s])=>tile(by(id),t,s)).join('')+'</div>'+head('Our journey','这一路怎么走')+'<div class="two">'+D.trip.stays.map((s,i)=>'<div class="sheet"><div class="kicker">'+s.dates+'　/　5 NIGHTS</div><h3 class="gap">'+s.area+'</h3><p>'+s.name+'</p><small>'+s.details+'</small><div>'+btn('打开这段行程 →','day='+(i?5:0)+';go(2)','plain')+'</div></div>').join('')+'</div>'+head('Winter dates','别错过的日子')+['fireworks','kew','esdevlin','material'].map((id,i)=>'<button class="line wide" onclick="detail(\''+id+'\')"><span class="date">'+['12/31','01/03','01/06','01/07'][i]+'</span><span class="grow">'+by(id).name+'<br><small>'+['仅限持票入场','灯光展最后一天','建议参观日，未订票','拟访，假期开放待确认'][i]+'</small></span>↗</button>').join('')}
function tile(a,t=a.name,s=a.duration+' · '+a.walk){return '<article class="tile"><button onclick="detail(\''+a.id+'\')">'+photo(a.photo)+'<div class="copy"><small>'+a.category+' / '+a.area+'</small><h3>'+t+'</h3><p>'+s+'</p>'+(both(a.id)?'<div class="tag">两人都想去</div>':'')+'</div></button><button class="heart '+(liked(a.id)?'loved':'')+'" aria-label="收藏 '+a.name+'" aria-pressed="'+liked(a.id)+'" onclick="like(\''+a.id+'\')">'+(liked(a.id)?'♥':'♡')+'</button></article>'}
function like(id){let l=state.likes[user];if(l.includes(id))l.splice(l.indexOf(id),1);else l.push(id);save();render();if($('modal').open)detail(id);toast((liked(id)?'已收藏':'已取消收藏')+' · 旅人 '+(user?'B':'A'))}
function options(arr,v,def){return '<option value="">'+def+'</option>'+arr.map(x=>'<option '+(v===x?'selected':'')+'>'+x+'</option>').join('')}
function resetFilters(){cat=walk=area=q=''}
function explore(){return head('Find your favourites','探索英国')+'<div class="tools"><input aria-label="搜索" placeholder="搜索中文、英文或兴趣" value="'+E(q)+'" oninput="q=this.value;results()">'+['category','area','walk'].map((k,i)=>'<select aria-label="'+k+'" onchange="'+['cat','area','walk'][i]+'=this.value;results()">'+options([...new Set(A.map(a=>a[k]))],[cat,area,walk][i],['所有主题','所有地区','步行强度'][i])+'</select>').join('')+btn('重置','resetFilters();render()')+'</div><div id="results"></div>'}
function results(){let arr=A.filter(a=>(!cat||a.category===cat)&&(!walk||a.walk===walk)&&(!area||a.area===area)&&[a.name,a.en,a.description,a.area,a.category,a.tip].join(' ').toLowerCase().includes(q.trim().toLowerCase()));$('results').innerHTML='<p class="muted">'+arr.length+' 项候选　·　点爱心收藏，双方喜欢的地点会自动标出</p>'+cards(arr)}
function cards(arr){return arr.length?'<div class="grid">'+arr.map(a=>tile(a)).join('')+'</div>':'<div class="sheet">这里还没有匹配的活动。'+btn('浏览全部','resetFilters();go(1)','plain')+'</div>'}
function detail(id){let a=by(id),m=$('modal'),dest=({bond:'National Theatre London',moriarty:'Marylebone High Street London',speedys:'North Gower Street London',cots:'Bourton-on-the-Water',material:'120 Saffron Hill London',platform:'Kings Cross Station London',fireworks:'London Eye',esdevlin:'Design Museum London',tea:'Westminster London',cruise:'Westminster Pier London',theatre:'West End London',nyehotel:'Heathrow Airport',dinner:'Covent Garden London',lights:'Covent Garden London',roast:'Sunday roast London',breakfast:'English breakfast London',fish:'Fish and chips London'})[id]||a.en;
m.innerHTML=btn('×',"$('modal').close()",'close')+photo(a.photo)+'<div class="copy"><div class="kicker">'+a.category+' / '+a.area+'</div><h2>'+a.name+'</h2><div class="location">'+a.en+'</div><p>'+a.duration+'　·　步行'+a.walk+'　·　'+a.price+'</p><p>'+a.description+'</p><div class="notice">'+a.tip+'</div><p class="muted">'+a.verification+'。尚未确认预订。</p><div class="tools">'+btn(liked(id)?'♥ 已收藏':'♡ 想去',"like('"+id+"')",'loved')+(id==='nyeflat'?'':link('地图搜索','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(dest+', UK')))+(a.website?link('官网',a.website):'')+'</div><div class="tools"><select id="pick" aria-label="安排日期">'+D.days.map((d,i)=>'<option value="'+i+'" '+(i===day?'selected':'')+'>'+d.date+' '+d.title+'</option>').join('')+'</select>'+btn('加入行程',"addTo('"+id+"')",'dark')+'</div></div>';if(!m.open)m.showModal();m.scrollTop=0}
function addTo(id){let i=+$('pick').value;if((id==='kew'&&i>4)||(['fireworks','nyehotel','nyeflat'].includes(id)&&i!==1))return alert('这个日期不在活动窗口内，请换一天。');let l=state.plans[i][2];if(!l.includes(id))l.push(id);day=i;save();$('modal').close();go(2)}
function move(j,k){let a=state.plans[day][2];if(!k)a.splice(j,1);else if(a[j+k])[a[j],a[j+k]]=[a[j+k],a[j]];save();render()}
function plan(){let d=D.days[day],r=state.plans[day];return head('Eleven days','每日行程',btn('查看全程','overview()'))+'<div class="days">'+D.days.map((v,i)=>btn(v.date+'<small>'+v.weekday+'</small>','day='+i+';render()',day===i?'active':'')).join('')+'</div><div class="sheet"><div class="kicker">DAY '+(day+1)+'　/　'+d.area+'</div><h2>'+d.title+'</h2><p class="muted">'+d.backup+'</p><div class="two">'+['白天','晚上'].map((v,i)=>'<label>'+v+'<textarea rows="3" oninput="state.plans[day]['+i+']=this.value;save()">'+E(r[i])+'</textarea></label>').join('')+'</div><div class="between"><h3>已选活动</h3>'+btn('＋ 挑活动','resetFilters();go(1)')+'</div>'+(r[2].map((id,j)=>'<div class="line"><button class="plain grow" onclick="detail(\''+id+'\')">'+by(id).name+'</button>'+btn('↑','move('+j+',-1)')+btn('↓','move('+j+',1)')+btn('移除','move('+j+',0)')+'</div>').join('')||'<p class="muted">当天建议可以直接修改。选定的活动会在这里按顺序显示。</p>')+'</div>'+(d.activities.length?head('Ideas','当天备选')+cards(d.activities.map(by)):'')}
function overview(){$('main').innerHTML=head('Itinerary','11 天一览')+D.days.map((d,i)=>'<button class="line wide" onclick="day='+i+';render();scrollTo(0,0)"><span class="date">'+d.date+'</span><span class="grow"><strong>'+d.title+'</strong>'+E(state.plans[i].slice(0,2).join('　'))+'<br><small>'+state.plans[i][2].map(id=>by(id).name).join(' → ')+'</small></span>›</button>').join('')}
function wishes(){let lists=[A.filter(a=>both(a.id)),...state.likes.map(l=>l.map(by))];return head('Our wishlist','两个人的心愿单')+'<div class="tools">'+['共同想去','旅人 A','旅人 B'].map((v,i)=>btn(v+' '+lists[i].length,'mode='+i+';render()',mode===i?'active':'')).join('')+'</div><p>两人的心愿单会自动同步。你可以修改自己的收藏。</p>'+cards(lists[mode])}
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
 if(!loaded)return;
 const active=document.activeElement;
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
 if(localStorage.getItem('winter.ticket')===sessionStorage.getItem('winter.tab'))localStorage.removeItem('winter.ticket');sessionStorage.removeItem('winter.tab');localStorage.removeItem(key);localStorage.removeItem(pendingKey);
 try{if(device)await device.delete();if(auth)await auth.signOut()}finally{location.replace(location.pathname+"?signedout")}
}
function script(url){return new Promise((ok,bad)=>{const el=document.createElement('script');el.onload=ok;el.onerror=bad;el.src=url;document.head.append(el)})}
async function start(){
 const gate=document.querySelector('#gate p');
 try{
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
 loaded=online=true;document.body.classList.remove('locked');$('gate').remove();render();message('● 已连接');flush();
 window.addEventListener('online',flush);window.addEventListener('offline',()=>message('离线 · 修改暂存本机'));
 }catch(e){gate.textContent='连接未完成，请检查网络后刷新。'+(e.code||'');}
}
start()
