if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
document.getElementById('unlock').onsubmit=e=>{
 e.preventDefault();const input=e.target.querySelector('input');
 try{const u=new URL(input.value.trim());if(u.origin!==location.origin||!/^#[01][.][A-Za-z0-9_-]{43}$/.test(u.hash))throw Error();
 input.value='';history.replaceState(null,'','./index.html?seat='+(u.hash[1]==='0'?'A':'B')+u.hash);location.reload()
 }catch{document.querySelector('#gate p').textContent='请粘贴完整的邀请链接。'}
};
(async()=>{
 const gate=document.querySelector('#gate'),status=gate.querySelector('p');
 try{
 const invite=location.hash.slice(1);
 if(!invite&&location.search==="?signedout")return;
 const seat=location.search==='?seat=A'?'0':location.search==='?seat=B'?'1':invite[0];
 if(!['0','1'].includes(seat))return;
 const manifest=document.createElement('link');manifest.rel='manifest';manifest.href=(seat==='0'?'A':'B')+'.webmanifest';document.head.append(manifest);
 const slot='wj.seat.'+seat;
 if(invite)history.replaceState(null,'',location.pathname+'?seat='+(seat==='0'?'A':'B'));
 const ticket=invite||localStorage.getItem(slot);if(ticket?.[0]!==seat)return;
 if(!ticket||!/^([01])\.[\w-]{43}$/.test(ticket))return;
 const [role,secret]=ticket.split('.');
 status.textContent='正在打开你的旅行手册…';
 const bytes=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
 const key=await crypto.subtle.importKey('raw',bytes(secret.replaceAll('-','+').replaceAll('_','/')+'='),'AES-GCM',false,['decrypt']);
 const blob=bytes(await (await fetch('book'+role+'.txt',{cache:'no-store'})).text());
 const data=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:blob.slice(0,12)},key,blob.slice(12))));
 if(data.user!==+role)throw Error();
 localStorage.removeItem('winter.ticket');localStorage.setItem(slot,ticket);
 window.tripData=data;
 const js=document.createElement('script');js.src='journal-v4.js?v=42';js.onerror=()=>status.textContent='加载失败，请刷新。';document.body.append(js);
 }catch{status.textContent='无法打开，请用完整邀请链接在系统浏览器中重试。'}
})();
