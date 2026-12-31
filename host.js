(async()=>{const m=document.getElementById('m');let net;
try{net=await connect()}catch(e){m.innerHTML='<div class="mid"><div class="err">Could not connect. Check your internet and reload.<br><small class="en">'+esc(e.code||e.message||'')+'</small></div></div>';return}
const un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function open(code){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(code),'PBKDF2',false,['deriveKey']);const key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:un(BANK.s),iterations:300000},k,{name:'AES-GCM',length:256},false,['decrypt']);return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(BANK.i)},key,un(BANK.d))))}
let B,st,pl={},an={},cur=0,view='',busy=false,online=true,err='',arm=0;
const store={get(){try{return localStorage.getItem('hc')||''}catch(e){return''}},set(v){try{localStorage.setItem('hc',v)}catch(e){}}};
async function login(code){B=await open(code);await net.set('hosts/'+net.uid,code);store.set(code);
 net.on('state',v=>{st=v;const q=v&&v.q||0;if(q!==cur){cur=q;an={}}if(q&&!subs[q]){subs[q]=1;net.on('answers/'+q,a=>{if(q===cur){an=a||{};view='';}})}view='';tick()});net.on('players',v=>{pl=v||{};view='';tick();dedupe()});
 try{let l;const w=async()=>{if(document.visibilityState==='visible')l=await navigator.wakeLock.request('screen')};await w();document.addEventListener('visibilitychange',()=>w().catch(()=>{}))}catch(e){}setInterval(tick,100)}
const key=s=>String(s).normalize('NFC').trim().toLowerCase(),nm=u=>(st&&st.nm&&st.nm[u])||(pl[u]?pl[u].n:'');
// Same name twice: the later one becomes "Jay - 2". Names already given never change.
function rename(){const old=(st&&st.nm)||{},out={},used=new Set();for(const u in old)if(pl[u]&&old[u].startsWith(pl[u].n+' - ')){out[u]=old[u];used.add(key(old[u]))}
 for(const [u,x] of Object.entries(pl).sort((a,b)=>a[1].j-b[1].j||(a[0]<b[0]?-1:1))){if(out[u])continue;let n=x.n,k=2;while(used.has(key(n)))n=x.n+' - '+k++;used.add(key(n));if(n!==x.n)out[u]=n}return out}
let rt=0;function dedupe(){clearTimeout(rt);rt=setTimeout(()=>{if(st===undefined)return;if(busy)return dedupe();const old=(st&&st.nm)||{},out=rename(),up={};for(const u of new Set([...Object.keys(old),...Object.keys(out)]))if(old[u]!==out[u])up['state/nm/'+u]=out[u]||null;if(Object.keys(up).length)net.update(up).catch(()=>setTimeout(dedupe,1500))},250)}
const subs={};net.online(v=>{online=v;view=''});
function form(msg=''){m.innerHTML=`<form class="mid" id="f">${logo('સભા','ક્વિઝ')}<div class="box"><label for="c">Your host code</label><input id="c" autocapitalize="characters" autocomplete="off" required><button class="go">Open controller</button><p class="no">${msg}</p></div></form>`;f.onsubmit=async e=>{e.preventDefault();const v=c.value.trim().toUpperCase();try{await login(v)}catch(x){B=null;form(x.name==='OperationError'?'Wrong code. Check it and try again.':'The database refused this. Check that the rules are pasted and published.')}}}
const saved=store.get();if(saved){try{await login(saved)}catch(e){form()}}else form();
const act=async f=>{if(busy)return;busy=true;err='';view='';tick();try{await f()}catch(e){err='That did not go through. Check your internet and tap again.'}busy=false;view='';tick()};
const release=q=>{sfx.go();return act(()=>net.update({['answers/'+q]:null,state:{run:(st&&st.run)||String(Date.now()),q,total:B.length,t0:net.TS,g:B[q-1].g,e:B[q-1].e,o:B[q-1].o,won:(st&&st.won)||null,nm:rename()}}))};
const finish=()=>act(()=>net.update({'state/done':true}));
const reset=()=>act(()=>net.update({answers:null,players:null,state:{run:String(Date.now()),q:0}}));
function pick(q){const w=Object.values(st.won||{}).map(x=>x.uid),c=B[q-1].a;return Object.entries(an).filter(([u,a])=>a.c===c&&pl[u]).sort((x,y)=>w.includes(x[0])-w.includes(y[0])||x[1].t-y[1].t||(x[0]<y[0]?-1:1))[0]}
let judged='',cue=0,tk=0;
function judge(){const id=st.run+'/'+st.q+'/'+st.t0;if(judged===id||busy)return;judged=id;const q=st.q,w=pick(q),res=w?{uid:w[0],n:rename()[w[0]]||pl[w[0]].n,c:B[q-1].a}:{c:B[q-1].a};const u={'state/res':res};if(w)u['state/won/'+q]={uid:res.uid,n:res.n};net.update(u).catch(()=>{judged=''})}
function tick(){if(!B||st===undefined)return;const q=st&&st.q||0,d=q?net.now()-st.t0:0,p=!q?'lobby':st.done?'end':st.res?'res':d<READ?'read':d<READ+ANS?'ans':'calc';
 if(p==='calc'&&d>READ+ANS+GRACE&&online)judge();
 if(p==='calc'&&cue!==st.t0){cue=st.t0;sfx.roll(1.7)}
 if(p==='res'&&cue===st.t0){cue=0;if(st.res.uid){confetti();sfx.tada();const n=st.res.n;setTimeout(()=>sfx.say(n.replace(' - ',' ')),1900)}else sfx.low()}
 if(p==='ans'){const l=Math.ceil((READ+ANS-d)/1000);if(l<=3&&l!==tk){tk=l;sfx.tick()}}else tk=0;
 if(view!==p+q){view=p+q;draw(p,q)}
 const n=document.getElementById('n');if(n){const l=p==='read'?READ-d:READ+ANS-d;n.textContent=Math.max(0,Math.min(10,Math.ceil(l/1000)))}}
function draw(p,q){const N=Object.keys(pl).length,A=Object.keys(an).length;document.body.classList.toggle('run',p==='calc');let h=`<div class="top"><span>${N} joined</span><span class="P">${q?`LEVEL ${q}/${B.length}`:'LOBBY'}</span></div>`;
 if(!online)h+='<div class="err">You are offline. Reconnecting…</div>';if(err)h+=`<div class="err">${err}</div>`;
 const nx=q+1<=B.length?`<div class="box"><span class="en">Next: question ${q+1}</span><h2>${esc(B[q].g)}</h2></div><button class="go" id="rel" ${busy?'disabled':''}>Release question ${q+1}</button>`:`<button class="go" id="fin" ${busy?'disabled':''}>Show all winners</button>`;
 if(p==='lobby')h+=`${nx}<button class="snd" id="snd">Test the winner sound</button><p class="say">Tap a name to remove it</p><div class="chips">${Object.entries(pl).map(([u,x])=>`<button data-u="${esc(u)}">${sprite(hue(u),1.6,'')}${esc(nm(u))}</button>`).join('')||'<span class="say">Nobody yet. Send the link in your group.</span>'}</div>`;
 if(p==='read'||p==='ans')h+=`<div class="mid"><p class="say">${p==='read'?'Everyone is reading':'Answers are open!'}</p><p class="n" id="n"></p><div class="box c"><h2>${esc(st.g)}</h2></div>${p==='ans'?`<p class="say">${A} of ${N} answered</p>`:''}</div>`;
 if(p==='calc')h+=`<div class="mid c"><p class="P lv">WHO WON?</p></div><div class="stand">${sprite(1,5,'jog')}${sprite(0,5,'jog')}${sprite(4,5,'jog')}</div>`;
 if(p==='res'){const r=st.res,R=Object.values(an).filter(a=>a.c===r.c).length;h+=`<div class="win">`+(r.uid?`<p class="P lv">WINNER!</p><div class="hero">${sprite(hue(r.uid),7,'jmp')}${cup(6)}</div><div class="box"><span class="tag">વિજેતા</span><b class="${[...r.n].length>9?'s':''}">${esc(r.n)}</b></div>`:`<p class="P lv">NO WINNER</p><div class="box"><h1>કોઈ વિજેતા નહીં</h1><p class="en">Nobody got it right</p></div>`)+'</div>'+`<p class="say">${A} answered, ${R} correct</p><div class="box rt">${esc(st.o[r.c][0])}<span class="en">${esc(st.o[r.c][1])}</span></div>${nx}`}
 if(p==='end')h+=`${logo('આજના','વિજેતા')}<ol class="w">${Object.keys(st.won||{}).map(k=>`<li>${sprite(hue(st.won[k].uid),2.4,'idle')}<b>${esc(st.won[k].n)}</b><span class="P" style="font-size:13px">LV ${k}</span></li>`).join('')||'<li>—</li>'}</ol>`;
 if(p==='lobby'||p==='res'||p==='end')h+=`<button id="rst" style="margin-top:auto">${arm?'Tap again: clears all names and winners':'Reset quiz'}</button>`;
 m.innerHTML=h;const g=i=>document.getElementById(i);if(g('snd'))g('snd').onclick=()=>{sfx.roll(1.3);setTimeout(()=>{sfx.tada();setTimeout(()=>sfx.say('Player 1'),1900)},1350)};if(g('rel'))g('rel').onclick=()=>release(q+1);if(g('fin'))g('fin').onclick=finish;
 if(g('rst'))g('rst').onclick=()=>{if(arm){clearTimeout(arm);arm=0;reset()}else{arm=setTimeout(()=>{arm=0;view=''},4000);view=''}};
 m.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{if(confirm('Remove '+b.textContent+'?'))act(()=>net.set('players/'+b.dataset.u,null))})}
})();
