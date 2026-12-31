(async()=>{const m=document.getElementById('m');let net;
try{net=await connect()}catch(e){m.innerHTML='<div class="mid"><div class="err">Could not connect. Check your internet and reload.<br><small class="en">'+esc(e.code||e.message||'')+'</small></div></div>';return}
const un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function open(code){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(code),'PBKDF2',false,['deriveKey']);const key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:un(BANK.s),iterations:300000},k,{name:'AES-GCM',length:256},false,['decrypt']);return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(BANK.i)},key,un(BANK.d))))}
let B,st,pl={},an={},cur=0,view='',busy=false,online=true,err='',arm=0;
const store={get(){try{return localStorage.getItem('hc')||''}catch(e){return''}},set(v){try{localStorage.setItem('hc',v)}catch(e){}}};
async function login(code){B=await open(code);await net.set('hosts/'+net.uid,code);store.set(code);
 net.on('state',v=>{st=v;const q=v&&v.q||0;if(q!==cur){cur=q;an={}}if(q&&!subs[q]){subs[q]=1;net.on('answers/'+q,a=>{if(q===cur){an=a||{};view='';}})}view='';tick()});net.on('players',v=>{pl=v||{};view='';tick()});
 try{let l;const w=async()=>{if(document.visibilityState==='visible')l=await navigator.wakeLock.request('screen')};await w();document.addEventListener('visibilitychange',()=>w().catch(()=>{}))}catch(e){}setInterval(tick,100)}
const subs={};net.online(v=>{online=v;view=''});
function form(msg=''){m.innerHTML=`<form class="mid" id="f"><h1>Quiz controller</h1><label for="c">Your host code</label><input id="c" autocapitalize="characters" autocomplete="off" required><button class="go">Open</button><p class="no">${msg}</p></form>`;f.onsubmit=async e=>{e.preventDefault();const v=c.value.trim().toUpperCase();try{await login(v)}catch(x){B=null;form(x.name==='OperationError'?'Wrong code. Check it and try again.':'The database refused this. Check that the rules are pasted and published.')}}}
const saved=store.get();if(saved){try{await login(saved)}catch(e){form()}}else form();
const act=async f=>{if(busy)return;busy=true;err='';view='';tick();try{await f()}catch(e){err='That did not go through. Check your internet and tap again.'}busy=false;view='';tick()};
const release=q=>act(()=>net.update({['answers/'+q]:null,state:{run:(st&&st.run)||String(Date.now()),q,total:B.length,t0:net.TS,g:B[q-1].g,e:B[q-1].e,o:B[q-1].o,won:(st&&st.won)||null}}));
const finish=()=>act(()=>net.update({'state/done':true}));
const reset=()=>act(()=>net.update({answers:null,players:null,state:{run:String(Date.now()),q:0}}));
function pick(q){const w=Object.values(st.won||{}).map(x=>x.uid),c=B[q-1].a;return Object.entries(an).filter(([u,a])=>a.c===c&&pl[u]).sort((x,y)=>w.includes(x[0])-w.includes(y[0])||x[1].t-y[1].t||(x[0]<y[0]?-1:1))[0]}
let judged='';
function judge(){const id=st.run+'/'+st.q+'/'+st.t0;if(judged===id||busy)return;judged=id;const q=st.q,w=pick(q),res=w?{uid:w[0],n:pl[w[0]].n,c:B[q-1].a}:{c:B[q-1].a};const u={'state/res':res};if(w)u['state/won/'+q]={uid:res.uid,n:res.n};net.update(u).catch(()=>{judged=''})}
function tick(){if(!B||st===undefined)return;const q=st&&st.q||0,d=q?net.now()-st.t0:0,p=!q?'lobby':st.done?'end':st.res?'res':d<READ?'read':d<READ+ANS?'ans':'calc';
 if(p==='calc'&&d>READ+ANS+GRACE&&online)judge();
 if(view!==p+q){view=p+q;draw(p,q)}
 const n=document.getElementById('n');if(n){const l=p==='read'?READ-d:READ+ANS-d;n.textContent=Math.max(0,Math.min(10,Math.ceil(l/1000)))}}
function draw(p,q){const N=Object.keys(pl).length,A=Object.keys(an).length;let h=`<div class="top en"><span>${N} joined</span><span>${q?`Question ${q} of ${B.length}`:'Lobby'}</span></div>`;
 if(!online)h+='<div class="err">You are offline. Reconnecting…</div>';if(err)h+=`<div class="err">${err}</div>`;
 const nx=q+1<=B.length?`<div class="note"><span class="en">Next: question ${q+1}</span><br>${esc(B[q].g)}</div><button class="go" id="rel" ${busy?'disabled':''}>Release question ${q+1}</button>`:`<button class="go" id="fin" ${busy?'disabled':''}>Show all winners</button>`;
 if(p==='lobby')h+=`<h1>Ready when you are</h1>${nx}<p class="en">People in the quiz (tap a name to remove it)</p><div class="chips">${Object.entries(pl).map(([u,x])=>`<button data-u="${esc(u)}">${esc(x.n)}</button>`).join('')||'<span class="en">Nobody yet. Send the link in your group.</span>'}</div>`;
 if(p==='read'||p==='ans')h+=`<div class="mid c"><p class="en">${p==='read'?'Everyone is reading':'Answers are open'}</p><p class="n" id="n"></p><h2>${esc(st.g)}</h2><p class="en">${A} of ${N} answered</p></div>`;
 if(p==='calc')h+='<div class="mid c"><h1>Finding the winner…</h1></div>';
 if(p==='res'){const r=st.res,R=Object.values(an).filter(a=>a.c===r.c).length;h+=`<div class="win">${r.uid?`<span>વિજેતા 🎉</span><b>${esc(r.n)}</b>`:'<b>કોઈ વિજેતા નહીં</b><span class="en">Nobody got it right</span>'}</div><p class="c en">${A} answered, ${R} correct</p><div class="note"><b>${esc(st.o[r.c][0])}</b><br><span class="en">${esc(st.o[r.c][1])}</span></div>${nx}`}
 if(p==='end')h+=`<h1>આજના વિજેતાઓ 🎉</h1><ol class="w">${Object.keys(st.won||{}).map(k=>`<li><span>પ્રશ્ન ${k}</span><b>${esc(st.won[k].n)}</b></li>`).join('')||'<li>—</li>'}</ol>`;
 if(p==='lobby'||p==='res'||p==='end')h+=`<button id="rst" style="margin-top:auto">${arm?'Tap again: clears all names and winners':'Reset quiz'}</button>`;
 m.innerHTML=h;const g=i=>document.getElementById(i);if(g('rel'))g('rel').onclick=()=>release(q+1);if(g('fin'))g('fin').onclick=finish;
 if(g('rst'))g('rst').onclick=()=>{if(arm){clearTimeout(arm);arm=0;reset()}else{arm=setTimeout(()=>{arm=0;view=''},4000);view=''}};
 m.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{if(confirm('Remove '+b.textContent+'?'))act(()=>net.set('players/'+b.dataset.u,null))})}
})();
