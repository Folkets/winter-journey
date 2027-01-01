
const D=window.tripData,$=id=>document.getElementById(id),A=D.activities,by=id=>A.find(a=>a.id===id)||D.pool.find(a=>a.id===id),E=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),key='winter.v2.'+D.user;
const images={"brook": ["The_Club_House_Brooklands_-_geograph.org.uk_-_473347.jpg", "Tony Grant / Geograph · 缩放转码", "creativecommons.org/licenses/by-sa/2.0"], "wisley": ["Wisley_Gardens_laboratory_8_6_7-90.jpg", "Patche99z · 缩放转码", "PD"], "nhm": ["Natural_History_Museum_London_front_facade_2025_dllu.jpg", "Daniel Lu · 缩放转码", "creativecommons.org/licenses/by-sa/4.0"],"westminster":["Big_Ben_and_Westminster_Bridge_at_dusk_2017-unsplash.jpg","Pedro Carballo","creativecommons.org/publicdomain/zero/1.0"],"abbey":["Westminster_Abbey_(West_Face_-_01).jpg","Doyle of London","creativecommons.org/licenses/by-sa/4.0"],"buckingham":["Buckingham_Palace;_the_palace_façade.jpg","Fatih Renkligil","creativecommons.org/licenses/by-sa/4.0"],"eye":["London_Eye_and_the_River_Thames_at_night.jpg","APK","creativecommons.org/licenses/by/4.0"],"tower":["Aerial_Tower_of_London.jpg","Rafa Esteve","creativecommons.org/licenses/by-sa/3.0"],"bridge":["Tower_bridge_London_Twilight_-_November_2006.jpg","DAVID ILIFF","creativecommons.org/licenses/by-sa/3.0"],"stpaul":["St_Pauls_Cathedral_in_London.jpg","Chitrapa","creativecommons.org/licenses/by-sa/4.0"],"trafalgar":["London_MMB_20_Trafalgar_Square.jpg","mattbuck (category)","creativecommons.org/licenses/by-sa/2.0"],"british":["The_Great_Court._British_Museum.jpg","amandabhslater","creativecommons.org/licenses/by-sa/2.0"],"kensington":["Kensington-Palace.jpg","Steve Cadman","creativecommons.org/licenses/by-sa/2.0"],"greenwich":["Greenwich_Old_Royal_Naval_College.jpg","Nessy-Pic","creativecommons.org/licenses/by-sa/3.0"],"madame":["Tussaud-Madame-Tussauds-London.JPG","Immanuel Giel","creativecommons.org/licenses/by-sa/3.0"],"va":["Victoria_&_Albert_Museum_Courtyard.jpg","Dimosthenis Niforos","creativecommons.org/licenses/by-sa/4.0"],"design":["Design_Museum_inside_top_floor.jpg","Harry Wood","creativecommons.org/licenses/by-sa/4.0"],"esdevlin":["Design_Museum,_Kensington_exterior_2017-09-16.jpg","Ben Sutherland","creativecommons.org/licenses/by/2.0"],"national":["National_Gallery_Facade.JPG","Nathan Stazicker","creativecommons.org/licenses/by-sa/3.0"],"tate":["Tate_Modern_turbine_hall.jpg","Aaron Bihari","creativecommons.org/licenses/by-sa/2.0"],"csm":["Central_Saint_Martins_(UAL),_Granary_Square_-_geograph.org.uk_-_4502896.jpg","David Dixon","creativecommons.org/licenses/by-sa/2.0"],"lcc":["London_-_London_College_of_Communication.jpg","Fred Romero from Paris, France","creativecommons.org/licenses/by/2.0"],"ra":["Burlington_House_Royal_Academy_of_Arts_London.jpg","Bengt Oberger","creativecommons.org/licenses/by-sa/3.0"],"material":["Saffron_Hill,_EC1_-_geograph.org.uk_-_1930145.jpg","Mike Quinn","creativecommons.org/licenses/by-sa/2.0"],"hpstudio":["Hogwart‘s_Great_Hall,_Warner_Bros_Harry_Potter_Studio,_London_10.jpg","Ank Kumar","creativecommons.org/licenses/by-sa/4.0"],"platform":["Platform_9_3-4_(King's_Cross_station,_London,_2014).jpg","Bert Seghers","creativecommons.org/publicdomain/zero/1.0"],"leadenhall":["Leadenhall_market_inside.jpg","Matt.whitby","PD"],"sherlock":["Front_view_of_221B_Baker_Street.jpg","Kaartic","creativecommons.org/licenses/by-sa/4.0"],"speedys":["SpeedycafeSherlock0365.JPG","Maria Giulia Tolotti","creativecommons.org/licenses/by-sa/3.0"],"bond":["Royal_National_Theatre_Southbank.jpg","Mfkrzzz","creativecommons.org/licenses/by-sa/4.0"],"moriarty":["Conran_shop_Marylebone_High_Street.jpg","Philafrenzy","creativecommons.org/licenses/by-sa/4.0"],"mi6":["SIS_building_(26327425611).jpg","Laurie Nevay","creativecommons.org/licenses/by-sa/2.0"],"paddington":["Paddington_Bear,_Paddington_Station,_London.jpg","Rosser1954","creativecommons.org/licenses/by-sa/4.0"],"paddingexp":["County_Hall_(8710618372).jpg","Reading Tom","creativecommons.org/licenses/by/2.0"],"abbeyroad":["Abbey_Road_zebra_crossing_(uploaded_on_2021-02-28_by_It's_No_Game).jpg","It's No Game","creativecommons.org/licenses/by/2.0"],"notting":["View_of_coloured_houses_on_Colville_Terrace_from_Portobello_Road_-_geograph.org.uk_-_4192079.jpg","Robert Lamb","creativecommons.org/licenses/by-sa/2.0"],"windsor":["Round_Tower,_Windsor_Castle,_England_-_Nov_2006.jpg","DAVID ILIFF","creativecommons.org/licenses/by-sa/3.0"],"oxford":["Radcliffe_Camera,_Oxford.jpg","Photograph by Mike Peel (www.mikepeel.net).","creativecommons.org/licenses/by-sa/4.0"],"blenheim":["Blenheim_Palace_south_view_2016.jpg","DeFacto","creativecommons.org/licenses/by-sa/4.0"],"bicester":["Bicester_Village,_Bicester,_November_2022_(1).jpg","Gazamp","creativecommons.org/licenses/by-sa/4.0"],"bath":["Bath_royal_crescent.jpg","Velvet","creativecommons.org/licenses/by-sa/3.0"],"cots":["Bourton_on_the_Water.jpg","Saffron Blaze","creativecommons.org/licenses/by-sa/3.0"],"dover":["White_Cliffs,_Dover.jpg","darksidex","creativecommons.org/licenses/by/2.0"],"sevensisters":["Seven_Sisters_Cliffs.jpg","Matthew Black","creativecommons.org/licenses/by-sa/2.0"],"cambridge":["Kings_College_Cambridge_Chapel_from_the_river.jpg","Martinvl","creativecommons.org/licenses/by-sa/4.0"],"hampton":["Hampton_Court_Palace_-_east_facade_-_geograph.org.uk_-_2656613.jpg","Eirian Evans","creativecommons.org/licenses/by-sa/2.0"],"richmond":["Richmond_Riverside_from_Richmond_Bridge_-_geograph.org.uk_-_7757072.jpg","David Martin","creativecommons.org/licenses/by-sa/2.0"],"chatsworth":["Chatsworth_House_(1).jpg","Phil Sangwell from United Kingdom","creativecommons.org/licenses/by/2.0"],"fireworks":["London_Eye_-_New_Year_2020_Fireworks.jpg","sergejf","creativecommons.org/licenses/by/2.0"],"nyehotel":["Hotels_at_Heathrow_-_geograph.org.uk_-_6046986.jpg","Des Blenkinsopp","creativecommons.org/licenses/by-sa/2.0"],"nyeflat":["Toasting_Champagne.jpg","Waldo Jaquith","creativecommons.org/licenses/by-sa/2.0"],"kew":["Christmas_at_Kew_(16107907398).jpg","Mark from Brighton","creativecommons.org/licenses/by/2.0"],"winter":["Ferris_wheel_in_Winter_Wonderland.jpeg","McKay Savage from London, UK","creativecommons.org/licenses/by/2.0"],"lights":["Covent_Garden_Street_Christmas_2016_London_United_Kingdom.jpg","Simeon87","creativecommons.org/licenses/by-sa/4.0"],"somerset":["Somerset_House_ice_skating_rink.JPG","Editor5807","creativecommons.org/licenses/by/3.0"],"tea":["Afternoon_Tea_at_The_Ritz.jpg","RT6HPU","creativecommons.org/licenses/by-sa/4.0"],"fortnum":["Fortnum_and_mason,_christmas.jpg","Andrew Meredith","creativecommons.org/licenses/by-sa/3.0"],"roast":["Sunday_roast_-_roast_beef_1.jpg","Jeremy Keith (Flickr user \"adactio\")","creativecommons.org/licenses/by/2.0"],"fish":["Fish_and_chips_plate_with_peas.jpg","Grendelkhan","creativecommons.org/licenses/by-sa/4.0"],"ramsay":["Gordon_Ramsay_Restaurant.JPG","Tzahy Lerner","creativecommons.org/licenses/by-sa/3.0"],"breakfast":["Full_English_breakfast_on_a_plate.jpg","TorbeyCharbel","creativecommons.org/licenses/by/4.0"],"dinner":["The_Ivy_Restaurant,_West_Street,_London.jpg","DanielCahen01","creativecommons.org/licenses/by/4.0"],"theatre":["Shaftesbury_Avenue_at_night_-_geograph.org.uk_-_603619.jpg","RichTea","creativecommons.org/licenses/by-sa/2.0"],"cruise":["City_Cruises_Thames.jpg","Cnbrb","PD"],"harrods":["Harrods_at_night.jpg","Speedway","creativecommons.org/licenses/by-sa/3.0"],"liberty":["Liberty_-_Great_Marlborough_Street,_London_(4075877633).jpg","Elliott Brown from Birmingham, United Kingdom","creativecommons.org/licenses/by/2.0"],"westfield":["Westfield_London_-_Londýn.jpg","Ladislav Luppa","creativecommons.org/licenses/by-sa/3.0"],"wolseley":["WolseleyRestaurantInterior2014.jpg","Michaelmas1957","creativecommons.org/licenses/by-sa/3.0"],"rules":["Rules_(8370904528).jpg","James Petts from London, England","creativecommons.org/licenses/by-sa/2.0"],"dishoom":["Dishoom,_King's_Cross,_London.jpg","Ewan Munro from London, UK","creativecommons.org/licenses/by-sa/2.0"],"wallace":["Wallace_Collection_Londres.jpg","CVB","creativecommons.org/licenses/by-sa/4.0"],"poppies":["Poppies_fish_and_chips._Hanbury_Street.jpg","Maggie Jones","PD"]};
const venues=[
 ['wolseley','沃尔斯利 · 经典下午茶','The Wolseley Piccadilly','皮卡迪利','','挑一个下午坐进拱顶大厅。手指三明治、温热的水果司康和小蛋糕，配一壶自己选的茶。','只想短暂停留可询问 Cream Tea。订桌时说明饮食限制。','https://www.thewolseleypiccadilly.com/menu/afternoon-tea/',51.5072,-.1412,'茶','皇家艺术学院'],
 ['wallace','华莱士收藏馆 · 庭院茶歇','The Wallace Restaurant','马里波恩','','看过馆里的绘画、瓷器和家具，在玻璃顶庭院慢慢喝茶。图为馆区。','一月菜单、场次和供应日期须以餐厅回复为准。','https://www.heritageportfolio.co.uk/cafes/wallace-restaurant?menu=5851',51.5174,-.153,'茶','贝克街'],
 ['dishoom','国王十字 · 孟买风味','Dishoom King’s Cross','国王十字','点单制 · 查当日菜单','从中央圣马丁出来，找一张桌子分享招牌黑扁豆、烤鸡和馕，配一杯香料奶茶。','优先考虑午餐。没有订位时先问等位时间，避免在门外久站。','https://www.dishoom.com/kings-cross/',51.5361,-.1256,'餐','中央圣马丁'],
 ['poppies','东伦敦 · 炸鱼薯条','Poppies Fish & Chips Spitalfields','斯皮塔佛德','点单制 · 查当日菜单','在 Hanbury Street 老店坐下来吃一份炸鱼薯条，鳕鱼和黑线鳕可按当天供应选择。','与伦敦塔分开安排交通，别为了串联景点特地步行过去。','https://poppiesfishandchips.co.uk/poppies-spitalfields/',51.5202,-.0736,'餐','斯皮塔佛德市场'],
 ['rules','科文特花园 · 英式晚餐','Rules Restaurant','科文特花园','特色餐 · 先核对菜单','深色木饰面、红色座椅和墙上的画，适合把一顿传统英式晚餐当作今晚的主要安排。','先核对主菜、配菜。若同晚看剧，订位时说明离席时间。','https://rules.co.uk/our-menus/',51.5107,-.1231,'餐','西区剧院']
];
for(const [id,name,en,area,,description,tip,website,lat,lon,kind] of venues){
 A.push({id,name,en,area,description,tip,website,walk:'轻松',duration:kind==='茶'?'约 90 分钟':'约 60–90 分钟',category:'餐厅与下午茶',verification:'备选 · 请点官网查询当日菜单和空位'})
}
const salon=by('fortnum');Object.assign(salon,{website:'https://www.fortnumandmason.com/diamond-jubilee-tea-salon',tip:'图为百货外观。预留完整茶歇时间。'})
let foodTab=0;
const diningIds=['wolseley','wallace','fortnum','dishoom','poppies','rules'];
function dining(){
 const ids=[diningIds,diningIds.slice(0,3),diningIds.slice(3),diningIds.filter(id=>liked(id)||liked(id,1-user))][foodTab];
 return head('Table for two','餐厅与下午茶')+'<section class="feature">'+photo('wolseley')+'<div><div class="kicker">Pick of the day</div><h2>把一个下午留给皮卡迪利</h2><p>先看皇家艺术学院，再去 The Wolseley 喝茶。时间紧的话，可以只点司康和茶。</p>'+btn('看这家茶室',"detail('wolseley')",'dark')+'</div></section><div class="tools">'+['全部六家','下午茶','正餐','我们收藏的'].map((x,i)=>btn(x,'foodTab='+i+';render()',i===foodTab?'active':'')).join('')+'<p class="muted">节假日可能调整。点开卡片看官网、留言或安排日期。</p><div class="grid dining">'+ids.map(id=>tile(by(id),by(id).name,'顺路看 '+(venues.find(v=>v[0]===id)?.[10]||'皇家艺术学院'))).join('')+'</div>'+(!ids.length?'<p>餐厅收藏后会显示在这里。</p>':'')+head('British staples','想吃点什么？')+cards(['breakfast','fish','roast','tea'].map(by))
}

for(const dayInfo of D.days)for(const r of dayInfo.routes){
 const g=r[9],en=g.park;
 if(!D.pool.some(p=>p.en===en))D.pool.push({name:en,en,category:'抵达与接送',tip:g.drive,website:g.url,id:'park'+D.days.indexOf(dayInfo)+'x'+dayInfo.routes.indexOf(r)})
}
for(const [id,en] of [['bond','National Theatre South Bank London'],['moriarty','Marylebone High Street London']])D.pool.push({...by(id),en,tip:'区域参考，实际起点按活动通知。'+by(id).tip})

let state={likes:[[],[]],plans:D.days.map(d=>[d.day,d.night,[]]),checks:D.todos.map(t=>t.done),},user=D.user,page=0,day=travelDay(),cat='',walk='',area='',q='',mode=0,timer;
function valid(s){return s&&[s.likes,s.plans,s.checks].every(Array.isArray)&&s.likes.length===2&&s.likes.every(l=>Array.isArray(l)&&l.every(x=>by(x)))&&s.plans.length===11&&s.plans.every(r=>Array.isArray(r)&&typeof r[0]==='string'&&typeof r[1]==='string'&&Array.isArray(r[2])&&r[2].every(x=>by(x)))&&s.checks.length===D.todos.length&&s.checks.every(v=>typeof v==='boolean')}
try{const s=JSON.parse(localStorage.getItem(key));if(valid(s)){state=s;delete state.cash;delete state.limits}}catch{}
if(state.plans[10][0].startsWith('BA'+'169 计划12:00'))state.plans[10][0]=state.plans[10][0].replace('12:00','12:25');
function cache(){try{localStorage.setItem(key,JSON.stringify(state))}catch{$('storage').textContent='当前浏览器不能持久保存，请在离开前导出备份。'}}
function toast(t){$('toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2400)}
const photoNotes={esdevlin:'设计博物馆外观 · 展览场馆',material:'Saffron Hill 街景 · 工作室所在街道',bond:'国家剧院 · 南岸街区参考',moriarty:'Marylebone High Street · 街区参考',paddingexp:'County Hall · 体验场馆外观',lcc:'院校建筑历史照片',nyehotel:'希思罗周边酒店 · 区域参考，非晚宴场地',nyeflat:'举杯场景 · 非公寓内景',kew:'往年圣诞灯展',winter:'往年冬季游乐场',lights:'往年节庆街景',fireworks:'往年跨年烟花',tea:'英式下午茶 · 茶点参考',fortnum:'皮卡迪利门店外观',roast:'烤牛肉 · 菜品参考',fish:'炸鱼薯条 · 菜品参考',breakfast:'英式早餐 · 菜品参考',dinner:'The Ivy · 西区餐厅外观参考',theatre:'沙夫茨伯里大道夜景',cruise:'泰晤士河游船 · 船型参考',wallace:'华莱士收藏馆外观',dishoom:'国王十字店餐点',madame:'馆内蜡像',ramsay:'餐厅历史照片',somerset:'往年冰场'};
function photo(id,c='',inside=''){
 const a=by(id);
 return '<div class="photo '+c+'"><img '+(c==='cover'?'fetchpriority="high"':'loading="lazy"')+' decoding="async" src="./scenes/'+id+'.webp" alt="'+E(photoNotes[id]||a?.name||'伦敦实景')+'" onerror="this.hidden=true;this.parentElement.classList.add(\'miss\')">'+inside+'</div>'
}
function attribution(id){
 const [file,author,license]=images[id],lic=license==='PD'?'公有领域':license.includes('zero')?'CC0 1.0':license.split('/').slice(-2).join(' ').toUpperCase().replace('BY','CC BY');
 return '<div class="credits"><strong>'+E(photoNotes[id]||by(id).name)+'</strong> · '+link('原图与作者','https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file))+' · '+E(author)+' · '+(license==='PD'?lic:link(lic,'https://'+license+'/'))+'</div>'
}
function album(){
 focusId='';const m=$('modal');
 m.innerHTML=btn('×',"$('modal').close()",'close')+'<div class="copy"><div class="kicker">Photography</div><h2>影像与出处</h2><p>实景照片来自 Wikimedia Commons，已缩放、压缩为 WebP 并按版面裁切。各图保留其原许可。历史照片不代表本季布置、菜单或预订。</p>'+A.map(a=>'<section class="albumRow">'+photo(a.id)+'<div><b>'+a.name+'</b>'+attribution(a.id)+'</div></section>').join('')+'</div>';m.showModal();m.scrollTop=0
}
function viewPic(id){
 const m=$('modal'),old=m.scrollTop;
 m.innerHTML='<button class="plain" id="backPic">← 返回详情</button><img class="fullPhoto" alt="'+E(by(id).name)+'" src="./scenes/'+id+'.webp"><div class="copy">'+attribution(id)+'</div>';
 $('backPic').onclick=()=>{detail(id);m.scrollTop=old};m.scrollTop=0
}
const titles=['首页','探索','每日行程','收藏夹','行前清单'],head=(en,cn,r='')=>'<div class="between section"><div><div class="kicker">'+en+'</div><h2>'+cn+'</h2></div>'+r+'</div>',btn=(t,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+t+'</button>',link=(t,u)=>'<a class="btn" target="_blank" rel="noopener noreferrer" href="'+E(u)+'">'+t+' ↗</a>',liked=(id,i=user)=>state.likes[i].includes(id),both=id=>liked(id,0)&&liked(id,1);
function go(i){page=i;render();scrollTo(0,0)}

function render(){if(atlas){atlas.remove();atlas=null}if(page===5||user&&page===4)page=0;$('nav').innerHTML=titles.slice(0,user?4:6).map((t,i)=>btn(t,'go('+i+')',page===i?'on':'')).join('')+btn('地图','showMap(\'city\')',page===6?'on':'')+btn('餐饮','go(7)',page===7?'on':'');$('who').textContent='旅人 '+(user?'B':'A')+' · 退出';$('main').innerHTML=[home,explore,plan,wishes,tasks,home,atlasPage,dining][page]();if(page===6)draw();if(page===1)results();if(page===2)document.querySelector('.days .active').scrollIntoView({block:'nearest',inline:'center'})}
function travelDay(){
 const date=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',day:'2-digit',month:'2-digit'}).format(new Date()).split('/').reverse().join('/');
 return Math.max(3,D.days.findIndex(d=>d.date===date))
}
function prefKey(i,j){return 'route'+rCode(i,j)}
function marked(i,j,u=user){return state.votes[u][prefKey(i,j)]===2}
function chooseIdea(j){
 const key=prefKey(day,j),v=state.votes[user],y=marked(day,j);
 if(y)delete v[key];else v[key]=2;
 save();const top=document.getElementById('pref'+j)?.getBoundingClientRect?.().top;render();
 if(top!=null)window.scrollBy(0,document.getElementById('pref'+j).getBoundingClientRect().top-top);
 toast(y?'已取消标记':'偏好已记录，未改动当天安排')
}
function prefButton(j){
 const mine=marked(day,j),other=marked(day,j,1-user);
 return '<div class="pref8" id="pref'+j+'">'+btn(mine?'✓ 我想选这条':'我想选这条','chooseIdea('+j+')',mine?'dark':'plain')+'<small>'+(other?(mine?'两人都选了':'同行者已标记'):'可多选')+'</small></div>'
}
function itinerary8(){
 return head('02 — 09 JAN','接下来去哪里？')+'<p class="muted">点日期看路线。「我想选这条」只标记偏好，双方都能看到。确定后再选为当天行程。</p><div class="board8">'+D.days.slice(3).map((d,k)=>{
 const i=k+3,p=d.show&&!d.show.includes(routePick(i))?-1:routePick(i),r=d.routes[p>=0?p:d.order[0]];
 const marks=d.routes.map((a,j)=>d.show&&!d.show.includes(j)?'':marked(i,j)||marked(i,j,1-user)?(marked(i,j)&&marked(i,j,1-user)?'共同':marked(i,j)?'我':'同行者')+' · '+a[0]:'').filter(Boolean)
 return '<button class="trip8" onclick="jumpTrip('+i+')">'+photo(r[3][0],'mini8')+'<span><small>'+d.date+'　'+d.weekday+'　'+(p>=0?'已选路线':i===3?'已定 · 选机位':i===5?'14:30 接车计划':i===6||i===7?'已定 · 选路线':'备选方案')+'</small><strong>'+E(d.title)+'</strong><span>'+E(p>=0?r[0]:d.order.slice(0,3).map(j=>d.routes[j][0]).join(' / '))+'</span>'+(marks.length?'<em>'+E(marks.join('　'))+'</em>':'')+'</span></button>'
 }).join('')+'</div>'
}
function updateBase(i,k,x){
 const d=D.days[i];return (d.before?.[k]===x||d.prev?.[k]===x)?(k?d.night:d.day):x
}

function home(){return '<section class="hero"><div class="intro"><div class="kicker">'+D.trip.start+'　—　'+D.trip.end+'</div><h1>冬日英伦</h1><div class="en">Winter in Britain</div><p>七姐妹白崖、剑桥学院与伦敦地标。<br>每天选一条路线，其他站点随时增减。</p><div class="row">'+btn('按天选路线　→','jumpTrip(travelDay())','gold')+btn('浏览全部地点','go(1)','plain')+'</div></div>'+photo('sevensisters','cover','<span class="cap">Seven Sisters · East Sussex</span>')+'</section>'+itinerary8()+'<div class="quick">'+btn('双方喜欢 · '+A.filter(a=>both(a.id)).length,'mode=0;go(3)')+btn('轻松游',"resetFilters();walk='轻松';go(1)")+btn('餐厅与下午茶','go(7)')+btn('11 天一览','overview()')+'</div>'+head('The shortlist','想过怎样的一天？',btn('全部地点 ↗','resetFilters();go(1)','plain'))+'<div class="grid">'+[['windsor','温莎半日','城堡与河畔小镇'],['cambridge','坐火车去剑桥','国王学院与康河'],['tea','坐下来喝茶','留一个下午给茶和司康'],['sevensisters','去海边看白崖','晴朗少风的一天再出发']].map(([id,t,s])=>tile(by(id),t,s)).join('')+'</div>'+head('The perfect day','按天挑路线',btn('比较路线 →','go(2)','dark'))+'<p class="muted">每天有多条备选，展开看餐厅和停车，或从全程自由组合。选用后，两个人都能在每日行程里看到。</p>'+head('Our journey','这一路怎么走')+'<div class="two">'+D.trip.stays.map((s,i)=>'<div class="sheet"><div class="kicker">'+s.dates+'　/　5 NIGHTS</div><h3 class="gap">'+s.area+'</h3><p>'+s.name+'</p><small>'+s.details+'</small><div>'+btn('打开这段行程 →','day='+(i?5:0)+';go(2)','plain')+'</div></div>').join('')+'</div>'+head('Winter dates','别错过的日子')+['sevensisters','windsor','cambridge','tower'].map((id,i)=>'<button class="line wide" onclick="detail(\''+id+'\')"><span class="date">'+['01/02','01/03','01/06','01/07'][i]+'</span><span class="grow">'+by(id).name+'<br><small>'+['日落前完成摄影','周日自驾三选一','先查列车和学院时段','王冠珠宝与塔桥'][i]+'</small></span>↗</button>').join('')}
function tile(a,t=a.name,s=a.duration+' · '+a.walk){return '<article class="tile"><button onclick="detail(\''+a.id+'\')">'+photo(a.id)+'<div class="copy"><small>'+a.category+' / '+a.area+'</small><h3>'+t+'</h3><p>'+s+'</p>'+'<small class="choice">'+summary(a.id)+(state.notes.some(n=>n[a.id])?' · 有留言':'')+'</small>'+(both(a.id)?'<div class="tag">两人都想去</div>':'')+'</div></button><button class="heart '+(liked(a.id)?'loved':'')+'" aria-label="收藏 '+a.name+'" aria-pressed="'+liked(a.id)+'" onclick="like(\''+a.id+'\')">'+(liked(a.id)?'♥':'♡')+'</button></article>'}
function like(id){rating(id,liked(id)?-1:2)}
function options(arr,v,def){return '<option value="">'+def+'</option>'+arr.map(x=>'<option '+(v===x?'selected':'')+'>'+x+'</option>').join('')}
function resetFilters(){scope='all';light=false;cat=walk=area=q=''}
function explore(){return head('Find your favourites','探索英国')+'<div class="tools"><input aria-label="搜索" placeholder="搜索中文、英文或兴趣" value="'+E(q)+'" oninput="q=this.value;results()">'+['category','area','walk'].map((k,i)=>'<select aria-label="'+k+'" onchange="'+['cat','area','walk'][i]+'=this.value;results()">'+options([...new Set(A.map(a=>a[k]))],[cat,area,walk][i],['所有主题','所有地区','步行强度'][i])+'</select>').join('')+btn('重置','resetFilters();render()')+btn('轻松模式',"walk=walk==='轻松'?'':'轻松';render()",walk==='轻松'?'dark':'')+btn('还没选',"scope=scope==='new'?'all':'new';render()",scope==='new'?'dark':'')+'</div><div id="results"></div>'}
function results(){let arr=A.filter(a=>(scope!=='new'||score(a.id)===-1)&&(!cat||a.category===cat)&&(!walk||a.walk===walk)&&(!area||a.area===area)&&[a.name,a.en,a.description,a.area,a.category,a.tip].join(' ').toLowerCase().includes(q.trim().toLowerCase()));$('results').innerHTML='<p class="muted">'+arr.length+' 项候选　·　点爱心收藏，双方喜欢的地点会自动标出</p>'+cards(arr)}
function cards(arr){return arr.length?'<div class="grid">'+arr.map(a=>tile(a)).join('')+'</div>':'<div class="sheet">这里还没有匹配的活动。'+btn('浏览全部','resetFilters();go(1)','plain')+'</div>'}
function detail(id){if(!A.some(a=>a.id===id))return custom7(id);focusId=id;let a=by(id),m=$('modal'),dest=({bond:'National Theatre London',moriarty:'Marylebone High Street London',speedys:'North Gower Street London',cots:'Bourton-on-the-Water',material:'120 Saffron Hill London',platform:'Kings Cross Station London',fireworks:'London Eye',esdevlin:'Kensington High Street London',tea:'Westminster London',cruise:'Westminster Pier London',theatre:'West End London',nyehotel:'Heathrow Airport',dinner:'Covent Garden London',lights:'Covent Garden London',roast:'Sunday roast London',breakfast:'English breakfast London',fish:'Fish and chips London'})[id]||a.en;
m.innerHTML=btn('×',"$('modal').close()",'close')+photo(a.id,'',btn('查看大图',"viewPic('"+id+"')",'zoom'))+'<div class="copy"><div class="kicker">'+a.category+' / '+a.area+'</div><h2>'+a.name+'</h2><div class="location">'+a.en+'</div>'+attribution(id)+'<p>'+a.duration+'　·　步行'+a.walk+'</p><p>'+a.description+'</p><div class="notice">'+a.tip+'</div><p class="muted">'+a.verification+'。尚未确认预订。</p><div class="tools">'+'<button id="detailHeart" class="loved" onclick="like(\''+id+'\')">'+(liked(id)?'♥ 已收藏':'♡ 想去')+'</button>'+(id==='nyeflat'?'':link('地图搜索','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(dest+', UK')))+(a.website?link('官网',a.website):'')+'</div><div class="tools"><select id="pick" aria-label="安排日期">'+D.days.map((d,i)=>'<option value="'+i+'" '+(i===day?'selected':'')+'>'+d.date+' '+d.title+'</option>').join('')+'</select>'+btn('加入行程',"addTo('"+id+"')",'dark')+'</div>'+panel(id)+'</div>';if(!m.open)m.showModal();m.scrollTop=0}
function addTo(id){let i=+$('pick').value;if((id==='kew'&&i>4)||(['fireworks','nyehotel','nyeflat'].includes(id)&&i!==1))return alert('这个日期不在活动窗口内，请换一天。');let l=state.plans[i][2];if(!l.includes(id))l.push(id);day=i;save();$('modal').close();go(2)}
function move(j,k){let a=state.plans[day][2];if(!k)a.splice(j,1);else if(a[j+k])[a[j],a[j+k]]=[a[j+k],a[j]];save();render()}
const routeDay=()=>D.days[day],routeList=()=>routeDay().routes;
let chooseFilter=0;
const rCode=(i,j)=>String(i+1).padStart(2,'0')+String.fromCharCode(65+j)
function routePick(i){return D.days[i].routes.findIndex((o,j)=>state.plans[i][0].startsWith('【'+rCode(i,j)+'】'))}
function jumpTrip(i){day=i;chooseFilter=0;go(2)}
function modIntro(){
return head('Day by day','按天挑选路线',btn('查看全程','overview()','plain'))+
 '<div class="stages">'+[0,5,6].map((i,j)=>btn(['01 — 05　自驾与小镇','06　还车与换住','07 — 11　伦敦与返程'][j],'jumpTrip('+i+')',day>=i&&day<[5,6,11][j]?'dark':'')).join('')+'</div>'}
function modBoard(){
 const d=routeDay(),idx=routePick(day);
 let cards8=d.routes.map((r,j)=>{
 let [title,pace,range,ids,am,pm,note,indoor,url]=r;
 if(chooseFilter===1&&pace!=='轻松'||chooseFilter===2&&!indoor)return '';
 let id=ids[0],pick=idx===j;
 return '<article class="choice '+(pick?'picked':'')+'">'+photo(id,'rimg','<span>'+rCode(day,j)+(pick?' · 已选':j===(d.order?.[0]??0)?' · 建议':'')+'</span>')+
 '<div class="rcopy"><small>'+pace+'步行　·　'+range+(indoor?'　·　室内优先':'')+'</small><h3>'+E(title)+'</h3>'+
 '<div class="rtime"><b>起</b>'+E(am)+'</div><div class="rtime"><b>续</b>'+E(pm)+'</div><p>'+E(note)+'</p><div class="rmore">'+(day===0||day===5||day===10?'':ids.map(a=>btn(E(by(a).name),"detail('"+a+"')",'plain')).join(''))+
 (url?link('查时段',url):'')+'</div>'+guide7(r[9])+prefButton(j)+btn(pick?'查看当天安排':'选为当天行程',pick?'editDay()':'useRoute('+j+')',pick?'':'dark')+'</div></article>'
 });
 const order=d.order||d.routes.map((r,j)=>j);
 const opts=order.map(j=>cards8[j]).join('');
 const other=d.show?[]:cards8.filter((c,j)=>c&&!order.includes(j));
 return '<section class="routeTop"><div class="kicker">DAY '+(day+1)+'　/　'+E(d.area)+'</div><h2>'+E(d.title)+'</h2><p>'+E(d.backup)+'</p><small>标记偏好可多选。选为当天行程后会同步给同行者，不会自动预订。</small><div class="stages">'+['全部 '+d.routes.length,'少走路','室内优先'].map((x,k)=>btn(x,'chooseFilter='+k+';render()',chooseFilter===k?'dark':'')).join('')+btn('当天文字 ↓',"$('dayEdit').scrollIntoView({block:'center'})",'plain')+'</div></section><div class="choices">'+(opts||'<p>当天没有符合条件的路线。'+btn('清除筛选','chooseFilter=0;render()')+'</p>')+'</div>'+(other.length?'<details class="more8" '+(!opts||idx>=0&&!order.includes(idx)?'open':'')+'><summary>更多备选 · '+other.length+'</summary><div class="choices">'+other.join('')+'</div></details>':'')
}
function editDay(){document.getElementById('mix7').scrollIntoView({block:'start',behavior:'smooth'})}
function useRoute(j){
 const d=routeDay(),p=state.plans[day],r=d.routes[j],prefix='【'+rCode(day,j)+'】';
 if(!confirm('选用「'+r[0]+'」？将更新当天白天和晚上的文字，原有手写补充及另外添加的活动会保留。'))return;
 let ix=routePick(day),old=d.routes[ix],prior=old?'【'+rCode(day,ix)+'】':'',manual=(s,base,generated)=>s===base?'':generated&&s.startsWith(generated)?s.slice(generated.length).trim():s.replace(/^【\d\d[A-Z]】/,'').trim();
 let a=manual(p[0],d.day,old&&prior+old[4]),b=manual(p[1],d.night,old&&old[5]);
 const parts=[prefix+r[4]+(a?'\n'+a:''),r[5]+(b?'\n'+b:'')];
 if(parts.some(x=>x.length>5000))return alert('当天文字过长，请先整理笔记。');
 const keep=p[2].filter(x=>!old||!old[3].includes(x)&&!old[9].stops.some(y=>spot(y).id===x));
 state.plans[day]=[...parts,[...new Set([...r[9].stops.map(x=>spot(x).id),...keep])]];
 save();render();toast('已选 '+rCode(day,j)+' · 不会自动订票');editDay()
}

function plan(){let d=D.days[day],r=state.plans[day];return modIntro()+head('Eleven days','每日行程','<div class="navPlan">'+btn('自由组合','editDay()','plain')+btn('智能编排','suggest()','dark')+btn('地图',"showMap('day')")+btn('全程','overview()')+'</div>')+'<div class="days">'+D.days.map((v,i)=>btn(v.date+'<small>'+v.weekday+(routePick(i)>=0?' · '+rCode(i,routePick(i)):'')+'</small>','day='+i+';chooseFilter=0;render()',day===i?'active':'')).join('')+'</div>'+modBoard()+combo7()+'<div class="sheet" id="dayEdit"><div class="kicker">DAY '+(day+1)+'</div><h2>当天安排</h2><div class="two">'+['白天','晚上'].map((v,i)=>'<label>'+v+'<textarea maxlength="5000" rows="3" oninput="state.plans[day]['+i+']=this.value;save()">'+E(r[i])+'</textarea></label>').join('')+'</div></div>'+(d.activities.length?head('Ideas','当天备选')+cards(d.activities.map(by)):'')}
function overview(){$('main').innerHTML=head('Itinerary','11 天一览')+D.days.map((d,i)=>'<button class="line wide" onclick="jumpTrip('+i+')"><span class="date">'+d.date+'</span><span class="grow"><strong>'+d.title+'</strong>'+E(state.plans[i].slice(0,2).join('　'))+'<br><small>'+state.plans[i][2].map(id=>by(id).name).join(' → ')+'</small></span>›</button>').join('')}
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
 return '<section class="opinions"><div class="between"><h3>想去吗？</h3>'+btn('清除选择',"rating('"+id+"',-1)",'plain')+'</div><div id="ratings">'+choices(id)+'</div><h3>地点备注</h3><div id="comments">'+noteList(id)+'</div><textarea id="draft" aria-label="我的留言" rows="2" maxlength="120" placeholder="说说想去的理由，或约个时间…">'+E(state.notes[user][id]||'')+'</textarea><div class="between"><small>每人一条 · 120 字内</small>'+btn('保存留言',"note('"+id+"')",'dark')+'</div>'+btn('删除我的留言',"note('"+id+"',true)",'plain')+'</section>'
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
 return head('Our shortlist','收藏与偏好')+'<div class="summary"><div><strong>'+lists[0].length+'</strong> 处共同想去</div><div>两人都选「一定想去」 · '+lists[0].filter(a=>match(a)===6).length+'</div>'+btn('查看地图',"showMap('both')",'gold')+'</div><div class="tools">'+['共同想去','旅人 A','旅人 B','有留言','等我选'].map((v,i)=>btn(v+' '+lists[i].length,'mode='+i+';render()',mode===i?'active':'')).join('')+'</div><p>选「感兴趣」或「一定想去」会加入收藏。共同收藏按双方兴趣排序。</p>'+cards(lists[mode])
}
const coords={brook:[51.3535,-.465],wisley:[51.313,-.474],nhm:[51.4967,-.1764],
westminster:[51.5007,-.1246],abbey:[51.4994,-.1273],buckingham:[51.501,-.142],eye:[51.5033,-.1196],tower:[51.5081,-.0759],bridge:[51.5055,-.0754],stpaul:[51.5138,-.0984],trafalgar:[51.508,-.128],british:[51.5194,-.127],kensington:[51.505,-.188],greenwich:[51.481,-.009],madame:[51.523,-.155],va:[51.4966,-.1722],design:[51.4999,-.2],esdevlin:[51.4999,-.2],national:[51.509,-.128],tate:[51.5076,-.0994],csm:[51.536,-.125],ra:[51.5094,-.1397],material:[51.52,-.108],hpstudio:[51.691,-.418],platform:[51.532,-.124],leadenhall:[51.5128,-.0835],sherlock:[51.5246,-.1585],speedys:[51.526,-.137],mi6:[51.487,-.124],paddington:[51.5154,-.1755],paddingexp:[51.502,-.119],abbeyroad:[51.532,-.178],notting:[51.515,-.204],windsor:[51.484,-.604],oxford:[51.753,-1.255],blenheim:[51.842,-1.361],bicester:[51.893,-1.148],bath:[51.382,-2.36],dover:[51.132,1.346],sevensisters:[50.775,.152],cambridge:[52.205,.119],hampton:[51.403,-.338],richmond:[51.46,-.306],chatsworth:[53.228,-1.61],kew:[51.478,-.295],winter:[51.507,-.163],lights:[51.512,-.123],somerset:[51.511,-.117],fortnum:[51.5084,-.1384],harrods:[51.4994,-.163],liberty:[51.514,-.141],westfield:[51.508,-.221]};
function showMap(m){mapMode=m;mapDay=day;go(6)}
for(const x of venues)coords[x[0]]=[x[7],x[8]];
let pace=1,anchor='',draftPlan=[],plannedDay=-1;
const dayPools=[
 [],['windsor','richmond','nyehotel','nyeflat','fireworks'],
 ['richmond','hampton','kew','windsor'],
 ['sevensisters'],
 ['windsor','brook','wisley','oxford','cots'],
 ['kensington','westfield','design','notting'],
 ['westminster','abbey','buckingham','eye','cruise','national','trafalgar','fortnum','wolseley','ra','rules'],
 ['cambridge'],
 ['tower','bridge','stpaul','leadenhall','greenwich','platform'],
 ['british','nhm','sherlock','notting','madame','tower','bridge','leadenhall','stpaul','tate','poppies','british','hpstudio','lights','rules','fortnum','ra','wolseley'],[]
];
const far=new Set(['bath','cots','cambridge','dover','sevensisters','hpstudio','chatsworth']);
const distance=(a,b)=>{const p=coords[a],q=coords[b];return !p||!q?Infinity:Math.hypot((p[0]-q[0])*111,(p[1]-q[1])*69)};
const rank=id=>[0,1].reduce((n,i)=>n+([0,-100,1,5,9][score(id,i)+1]),0)+(both(id)?10:0);
function propose(d,style,first){
 if(d===0||d===10)return [];
 const existing=state.plans[d][2],taken=new Set(state.plans.flatMap(p=>p[2]));
 const allowed=id=>by(id)&&!taken.has(id)&&score(id,0)!==0&&score(id,1)!==0&&(style!==0||by(id).walk==='轻松')&&(id!=='somerset'||likedEither(id))&&(id!=='kew'||d<=4)&&(!['nyehotel','nyeflat','fireworks'].includes(id)||d===1);
 let pool=[...new Set([...dayPools[d],...A.filter(a=>d>=6&&d!==7&&coords[a.id]&&distance('westminster',a.id)<10&&likedEither(a.id)&&!['winter','fireworks','somerset','esdevlin','material'].includes(a.id)).map(a=>a.id)])].filter(allowed);
 const value=id=>rank(id)+(dayPools[d].includes(id)?3:0)+(dayPools[d][0]===id?2:0)+(by(id).walk==='轻松'?1:0);
 pool.sort((a,b)=>value(b)-value(a));
 if(!pool.length||existing.length>=(style?3:2))return [];
 let base=existing.at(-1)||(pool.includes(first)?first:pool[0]),added=existing.length?[]:[base];
 let trip=[...existing,...added];
 if(d===1&&trip.every(x=>['windsor','richmond'].includes(x))){const event=pool.find(x=>['nyehotel','nyeflat','fireworks'].includes(x)&&likedEither(x));if(event)added.push(event);return added}
 const radius=d===3?22:d<5?10:style?2.4:1.1;
 while(trip.length<(style?3:2)&&!trip.some(id=>far.has(id))){
  let from=trip.at(-1);
  let rest=pool.filter(id=>!trip.includes(id)&&!far.has(id)&&distance(from,id)<=radius&&distance(base,id)<=radius&&!(diningIds.includes(id)&&trip.some(t=>diningIds.includes(t)))&&!(['design','esdevlin'].includes(id)&&trip.some(t=>['esdevlin','design'].includes(t)))&&!(by(id).walk==='较高'&&trip.length));
  if(!rest.length||by(from).walk==='较高')break;
  rest.sort((a,b)=>value(b)-distance(from,b)*2-value(a)+distance(from,a)*2);
  trip.push(rest[0]);added.push(rest[0])
 }
 return added
}
function likedEither(id){return liked(id,0)||liked(id,1)}
function suggest(reset=true){
 if(reset){anchor='';pace=1}
 plannedDay=day;focusId='';
 const m=$('modal'),d=D.days[day],existing=state.plans[day][2];
 draftPlan=propose(day,pace,anchor);
 const candidates=dayPools[day].filter(id=>propose(day,pace,id)[0]===id);
 let prev=existing.at(-1);
 const blocks=draftPlan.map((id,i)=>{
 const a=by(id),km=distance(prev,id);prev=id;
 return '<div class="stop">'+photo(id)+'<div><small>'+(both(id)?'双方都喜欢':likedEither(id)?'来自收藏':'当日备选')+(Number.isFinite(km)?' · 直线约 '+km.toFixed(1)+' km':'')+'</small><h3>'+a.name+'</h3><p>'+a.duration+' · '+a.walk+'</p></div></div>'}).join('');
 m.innerHTML='<div class="copy"><div class="between"><div class="kicker">DAY '+(day+1)+' / '+d.date+'</div>'+btn('关闭',"$('modal').close()")+'</div><h2>这一天，怎么逛？</h2><p>按两人的偏好和地点距离推荐。会避开已安排的活动和任何一方选了「暂时不去」的项目。</p><div class="tools">'+btn('轻松 · 最多两站',"pace=0;anchor='';suggest(false)",pace===0?'dark':'')+btn('常规 · 最多三站',"pace=1;anchor='';suggest(false)",pace?'dark':'')+'</div>'+(existing.length?'<p>从已选末站「'+by(existing.at(-1)).name+'」接着排。</p>':candidates.length?'<label>首站 <select aria-label="首站" onchange="anchor=this.value;suggest(false)"><option value="">自动推荐</option>'+candidates.map(id=>'<option value="'+id+'" '+(anchor===id?'selected':'')+'>'+by(id).name+'</option>').join('')+'</select></label>':'')+(blocks||'<p class="notice">'+([0,10].includes(day)?'抵达和返程日留给交通与休息。':'没有可追加的合适地点。可以换个节奏或手动选点。')+'</p>')+'<p class="muted">仅追加到已选活动，保留原有文字。距离不等于步行路程，出发前核对营业时间与票务。</p>'+(blocks?btn('加入这 '+draftPlan.length+' 站','applyPlan()','dark'):'')+'</div>';
 if(!m.open)m.showModal();m.scrollTop=0
}
function applyPlan(){
 if(day!==plannedDay||JSON.stringify(draftPlan)!==JSON.stringify(propose(day,pace,anchor))){toast('行程已有变化，请重新确认');return suggest(false)}
 state.plans[day][2].push(...draftPlan);draftPlan=[];save();$('modal').close();render();toast('已加入当日活动')
}

function places(){
 if(mapMode==='day')return state.plans[mapDay][2].map(by);
 return A.filter(a=>mapMode==='both'?both(a.id):mapMode==='mine'?liked(a.id):mapMode==='all'||(coords[a.id]&&Math.abs(coords[a.id][0]-51.51)<.07&&Math.abs(coords[a.id][1]+.13)<.12))
}
const spot=x=>D.pool.find(p=>p.en===x||p.id===x);
function nav7(x,mode=''){return 'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(x+', UK')+(mode?'&travelmode='+mode:'')}
function row7(x){
 const p=spot(x),has=p&&state.plans[day][2].includes(p.id)
 return '<div class="row7">'+link(E(x),nav7(x))+(p?(has?'<small>已加入</small>':btn('＋ 加入',"append7('"+p.id+"')")):'')+'</div>'
}
function guide7(g){
 return '<details class="guide7"><summary>沿途站点 · 餐厅 · 导航</summary><h4>01　沿途各站</h4>'+g.stops.map(row7).join('')+'<h4>02　餐饮备选</h4>'+E(g.eat)+g.food.map(row7).join('')+'<h4>03　抵达与接送</h4>'+E(g.drive)+'<div class="row7">'+link(E(g.park),nav7(g.park,day>=6?'transit':'driving'))+'</div>'+link('出行参考',g.url)+'<h4>下雨时</h4>'+E(g.rain)+'<h4>'+(day===10?'候机':'晚间')+'</h4>'+E(g.night)+'</details>'
}
function custom7(id){
 const a=spot(id),m=$('modal');focusId='';
 m.innerHTML='<div class="copy">'+btn('关闭',"$('modal').close()")+'<h2>'+E(a.name)+'</h2><p>'+E(a.tip)+'</p>'+link('地图导航',nav7(a.en))+(a.website?link('官网',a.website):'')+'</div>';if(!m.open)m.showModal()
}
function append7(id){
 let list=state.plans[day][2];if(list.includes(id))return toast('已在当天安排中')
 if(((id==='kew'||spot(id)?.en.includes('Kew Gardens'))&&day>4)||(['fireworks','nyehotel','nyeflat'].includes(id)&&day!==1))return toast('请换到活动日期')
 list.push(id);save();const pos=$('rows7')?.scrollTop||0;render();if($('rows7'))$('rows7').scrollTop=pos;toast('已加入 '+routeDay().date+' · '+by(id).name)
}
function hops7(items){
 const pts=items.map(a=>spot(a.id)?.en||((coords[a.id]&&!['nyehotel','nyeflat','breakfast','tea','dinner','theatre','roast','fish','bond','moriarty','ramsay','fireworks'].includes(a.id))?a.en:'' )).filter(Boolean).filter((x,i,arr)=>!i||x!==arr[i-1]);
 if(!pts.length)return '';
 let out=link('去首站',nav7(pts[0]));
 for(let i=0;i<pts.length-1;i+=4){
 let part=pts.slice(i,i+5).map(x=>x+', UK'),u=new URLSearchParams({api:'1',origin:part[0],destination:part.at(-1)});
 if(part.length>2)u.set('waypoints',part.slice(1,-1).map(x=>x).join('|'));
 out+=link('顺序导航 '+(i+1)+'–'+(i+part.length),'https://www.google.com/maps/dir/?'+u)
 }
 return '<div class="tools">'+out+'</div><small>只串联具体地点，相邻同站合并。船、铁路及地铁另查班次。</small>'
}
let tag7='',query7='';
function list7(){
 let rows=D.pool.filter(p=>(!tag7||tag7===p.category)&&[p.en,p.name,p.category,p.tip].join(' ').toLowerCase().includes(query7.trim().toLowerCase()))
 return rows.map(p=>'<article><small>'+E(p.category)+'</small><strong>'+E(p.name)+'</strong><div>'+E(p.tip)+'</div><div class="tools">'+(state.plans[day][2].includes(p.id)?'<b>已加入</b>':btn('＋ 加入',"append7('"+p.id+"')",'dark'))+link('导航',nav7(p.en))+(p.website?link('官网',p.website):'')+'</div></article>').join('')||'没有匹配，试试英文地名或换个类别。'
}
function combo7(){
 const items=state.plans[day][2].map(by)
 return '<section class="sheet mix7" id="mix7"><div class="kicker">YOUR DAY　 /　'+routeDay().date+'</div><h2>自由组合 · '+items.length+' 站</h2><p>可从不同路线添加地点，用箭头调整先后。站点与下方手写日程分开保存，请核对距离与预约。</p>'+
 (items.map((a,j)=>'<div class="line"><button class="plain grow" onclick="detail(\''+a.id+'\')">'+(j+1)+'　'+E(a.name)+'</button>'+btn('↑','move('+j+',-1)')+btn('↓','move('+j+',1)')+btn('移除','move('+j+',0)')+'</div>').join(''))+hops7(items)+
 '<details class="pool7" '+(window.open7?'open':'')+' ontoggle="window.open7=this.open;if(this.open&&!this.querySelector(&quot;#rows7&quot;).childElementCount)this.querySelector(&quot;#rows7&quot;).innerHTML=list7()"><summary>＋ 从全程挑选 · 景点、餐厅与体验</summary><div class="tools"><select aria-label="地点类别" onchange="tag7=this.value;$(\'rows7\').innerHTML=list7()">'+['',...new Set(D.pool.map(p=>p.category))].map(t=>'<option value="'+E(t)+'" '+(t===tag7?'selected':'')+'>'+E(t||'所有类别')+'</option>').join('')+'</select><input placeholder="搜地名、工坊、爵士…" aria-label="搜索地点" value="'+E(query7)+'" oninput="query7=this.value;$(\'rows7\').innerHTML=list7()"></div><div id="rows7">'+(window.open7?list7():'')+'</div></details></section>'
}

function route(arr){return hops7(arr)}
function atlasPage(){
 let arr=places(),count=arr.filter(a=>coords[a.id]).length;
 return head('Atlas','旅行地图')+'<div class="tools">'+['伦敦市区','英国全览','我的收藏','共同收藏','按天查看'].map((n,i)=>{let m=['city','all','mine','both','day'][i];return btn(n,"mapMode='"+m+"';render()",mapMode===m?'dark':'')}).join('')+'</div>'+(mapMode==='day'?'<select aria-label="选择日期" onchange="mapDay=+this.value;render()">'+D.days.map((d,i)=>'<option value="'+i+'" '+(mapDay===i?'selected':'')+'>'+d.date+' · '+d.title+'</option>').join('')+'</select><div class="tools">'+btn('编辑这一天','day=mapDay;go(2)')+route(arr)+'</div>':'')+(count?'<div id="atlas"></div><p id="mapstatus" class="muted">正在加载地图…</p><small>数字代表附近地点数，点开可选择。绿色表示含共同收藏。位置仅供参考。导航仅含有定位的项目，实际入口以场馆为准。</small>':'<p class="sheet">附加站点请使用上方顺序导航或点开名称。</p>')+arr.map(a=>'<div class="line"><button class="plain grow locationTitle" onclick="detail(\''+a.id+'\')">'+a.name+'<small>'+(a.area||a.category)+' · '+(a.walk||'导航点')+'</small></button>'+(coords[a.id]?btn('定位',"locate('"+a.id+"')"):'<small>查看详情</small>')+'</div>').join('')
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
function tasks(){let n=state.checks.filter((x,i)=>x&&!D.todos[i].skip).length;return head('Before we go','行前与旅途清单',n+' / '+D.todos.filter(t=>!t.skip).length)+'<div class="thin"><div style="width:'+n/D.todos.filter(t=>!t.skip).length*100+'%"></div></div>'+[...new Set(D.todos.map(t=>t.group))].map(g=>'<section class="sheet"><h3>'+g+'</h3>'+D.todos.map((t,i)=>t.skip||t.group!==g?'':'<label class="line"><input type="checkbox" '+(state.checks[i]?'checked':'')+' onchange="state.checks['+i+']=this.checked;save();render()"><span>'+t.title+'<br><small>'+t.note+'</small></span></label>').join('')+'</section>').join('')+head('Useful links','交通与备份')+'<div class="tools">'+link('伦敦交通','https://tfl.gov.uk/plan-a-journey/')+link('航班查询','https://www.heathrow.com/')+link('铁路','https://www.nationalrail.co.uk/')+'</div><p>仅你可以查看清单。备份包含私人信息，请妥善保管。</p>'+btn('导出备份',"download('Journal.json',{state})")}
function download(n,x){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(x)],{type:'application/json'}));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
const message=t=>$('sync').textContent=t, pendingKey=key+'.pending',fields=new Map(),dirty=new Map(JSON.parse(localStorage.getItem(pendingKey)||'[]'));
if(dirty.has('ledger')){try{const {checks}=JSON.parse(dirty.get('ledger'));dirty.set('ledger',JSON.stringify({checks}))}catch{dirty.delete('ledger')}}
for(const p of state.plans)for(const j of [0,1])p[j]=updateBase(state.plans.indexOf(p),j,legacy7(p[j]))
function legacy7(x){return typeof x==='string'?x.replace(/烟花另..，/g,'烟花另预约，').replace(/核对..和余位/g,'核对余位').replace(/特展单独../g,'特展另约时段'):x}
let localOnly=false;
let db,auth,device,online=false,subscriptions=[],writing=false,timeout,loaded=false,reference;
function bind(id,read,apply,allowed=true){fields.set(id,{read,apply,allowed,last:JSON.stringify(read())})}
for(let i=0;i<2;i++)bind('likes'+i,()=>state.likes[i],x=>state.likes[i]=x,i===user);
for(let i=0;i<11;i++)for(let j=0;j<3;j++)bind('d'+i+'_'+j,()=>state.plans[i][j],x=>state.plans[i][j]=j<2?updateBase(i,j,x):x);
if(!user)bind('ledger',()=>({checks:state.checks}),x=>{state.checks=x.checks});
for(let i=0;i<2;i++)for(const type of ['votes','notes']){
 bind(type+i,()=>state[type][i],v=>{
 if(!v||Array.isArray(v)||typeof v!=='object'||Object.entries(v).some(([id,x])=>(!by(id)&&!(type==='votes'&&/^route(0[1-9]|1[01])[A-Z]$/.test(id)))||(type==='votes'?![0,1,2,3].includes(x):typeof x!=='string'||x.length>120)))throw Error();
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
  f.apply(legacy7(JSON.parse(v)));if(id==='d10_0'&&state.plans[10][0].startsWith('BA'+'169 计划12:00'))state.plans[10][0]=state.plans[10][0].replace('12:00','12:25');if(!valid(state))throw Error();
  f.last=JSON.stringify(f.read());cache();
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
  const l=await ledger.get({source:'server'});if(l.exists){receive('ledger',l.data().v);if(/"(cash|limits)"/.test(l.data().v))dirty.set('ledger',JSON.stringify({checks:state.checks}))}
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
