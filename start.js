(async()=>{
 const gate=document.querySelector('#gate'),status=gate.querySelector('p');
 try{
 const invite=location.hash.slice(1);
 if(!invite&&location.search==="?signedout")return;
 if(invite)history.replaceState(null,'',location.pathname);
 const ticket=invite||sessionStorage.getItem('winter.tab')||localStorage.getItem('winter.ticket');
 if(!ticket||!/^([01])\.[\w-]{43}$/.test(ticket))return;
 const [role,secret]=ticket.split('.');
 status.textContent='正在打开你的旅行手册…';
 const bytes=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
 const key=await crypto.subtle.importKey('raw',bytes(secret.replaceAll('-','+').replaceAll('_','/')+'='),'AES-GCM',false,['decrypt']);
 const blob=bytes(await (await fetch('book'+role+'.txt',{cache:'no-store'})).text());
 const data=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:blob.slice(0,12)},key,blob.slice(12))));
 if(data.user!==+role)throw Error();
 sessionStorage.setItem('winter.tab',ticket);if(invite||!localStorage.getItem('winter.ticket'))localStorage.setItem('winter.ticket',ticket);
 window.tripData=data;
 const js=document.createElement('script');js.src='journal.js';js.onerror=()=>status.textContent='加载失败，请刷新。';document.body.append(js);
 }catch{status.textContent='无法打开，请用完整邀请链接在系统浏览器中重试。'}
})();
