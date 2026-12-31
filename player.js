(async()=>{const m=document.getElementById('m');let net;
try{net=await connect()}catch(e){m.innerHTML='<div class="mid"><div class="err">જોડાણ થયું નહીં. ઇન્ટરનેટ ચેક કરીને પેજ ફરી ખોલો.<br><span class="en">Could not connect. Check your internet and reopen the page.</span><br><small class="en">'+esc(e.code||e.message||'')+'</small></div></div>';return}
let me,st,view='',mine={},online=true,sending=false,fail='';
const T='<div class="top"><span id="who"></span><span class="en" id="qn"></span></div>';
const order=q=>{let s=0;for(const c of net.uid+q)s=(s*31+c.charCodeAt(0))>>>0;const a=[0,1,2,3];for(let i=3;i;i--){s=(s*1103515245+12345)>>>0;const j=(s>>>8)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const won=()=>st&&st.won&&Object.values(st.won).find(w=>w.uid===net.uid);
net.online(v=>{online=v;tick()});
net.on('players/'+net.uid,v=>{me=v;view='';tick()});net.on('state',v=>{const o=st;st=v;if(!v||!o||o.run!==v.run)mine={};view='';tick()});
function phase(){if(me===undefined||st===undefined)return'load';if(!me)return'join';if(!st||!st.q)return'wait';if(st.done)return'end';if(st.res)return'res';const d=net.now()-st.t0;return d<READ?'read':d<READ+ANS?'ans':'calc'}
function head(){const w=document.getElementById('who'),q=document.getElementById('qn');if(w)w.textContent=me.n;if(q&&st)q.textContent=st.q+' / '+st.total}
const Q=()=>`<h2>${esc(st.g)}</h2><p class="en">${esc(st.e)}</p>`;
function draw(p){
 if(p==='load')return;
 if(p==='join'){m.innerHTML='<form class="mid" id="f"><h1 class="c">સભા ક્વિઝ</h1><label for="nm">તમારું નામ <span class="en">Your name</span></label><input id="nm" maxlength="22" autocomplete="given-name" required><button class="go">જોડાઓ <span style="font-family:system-ui">· Join</span></button><p class="no" id="je"></p></form>';
  f.onsubmit=async e=>{e.preventDefault();const n=nm.value.trim().replace(/\s+/g,' ').slice(0,22);if(!n)return;try{await net.set('players/'+net.uid,{n,j:net.TS})}catch(x){je.textContent='ફરી પ્રયત્ન કરો. / Please try again.'}};return}
 if(p==='wait')m.innerHTML=T+'<div class="mid c"><h1>તમે જોડાઈ ગયા!</h1><p>પ્રશ્ન આવે ત્યાં સુધી રાહ જુઓ. આ પેજ ખુલ્લું રાખો.</p><p class="en">You are in. Keep this page open and wait for the question.</p></div>';
 if(p==='read')m.innerHTML=T+`<div class="mid">${Q()}<p class="n c" id="n"></p><div class="bar"><i id="b"></i></div><p class="c">વાંચો, પછી જવાબ ખુલશે<br><span class="en">Read first, then the answers open</span></p></div>`;
 if(p==='ans'){const wn=won();m.innerHTML=T+Q()+'<div class="bar"><i id="b"></i></div><div class="opts">'+order(st.q).map(i=>`<button class="o" data-i="${i}">${esc(st.o[i][0])}<span class="en">${esc(st.o[i][1])}</span></button>`).join('')+'</div><p class="c" id="msg" role="status"></p>';
  const paint=()=>{const k=mine[st.q];m.querySelectorAll('.o').forEach(b=>{b.disabled=k!=null;b.classList.toggle('pick',k==b.dataset.i);b.classList.toggle('dim',k!=null&&k!=b.dataset.i)});msg.innerHTML=fail||(k!=null?'જવાબ મોકલાઈ ગયો. પરિણામ 10 સેકન્ડ પૂરી થયા પછી.<br><span class="en">Answer sent. Result comes when time is up.</span>':wn?'તમે જીતી ગયા છો! બીજા કોઈનો જવાબ સાચો ન હોય, તો તમે ફરી જીતશો.<br><span class="en">You already won. You win again only if nobody else is right.</span>':'ઝડપથી જવાબ આપો! એક જ તક.<br><span class="en">Be quick. Only one try.</span>')};
  m.querySelectorAll('.o').forEach(b=>b.onclick=async()=>{const q=st.q;if(mine[q]!=null)return;mine[q]=+b.dataset.i;fail='';paint();try{await net.set('answers/'+q+'/'+net.uid,{c:+b.dataset.i,t:net.TS})}catch(e){fail='જવાબ પહોંચ્યો નહીં. <span class="en">Your answer did not arrive in time.</span>';if(document.getElementById('msg'))paint()}});paint()}
 if(p==='calc')m.innerHTML=T+'<div class="mid c"><h1>સમય પૂરો!</h1><p>વિજેતા આવી રહ્યા છે…</p><p class="en">Time is up. Finding the winner…</p></div>';
 if(p==='res'){const r=st.res,k=mine[st.q];m.innerHTML=T+`<div class="mid"><div class="win">${r.uid?(r.uid===net.uid?'<span>તમે જીત્યા! 🎉</span>':'<span>વિજેતા 🎉</span>')+`<b>${esc(r.n)}</b><span class="en">Fastest correct answer</span>`:'<b>કોઈ વિજેતા નહીં</b><span class="en">No winner this time</span>'}</div>${Q()}<div class="o right" style="border:2px solid var(--ok);border-radius:14px;padding:14px 16px">${esc(st.o[r.c][0])}<span class="en">${esc(st.o[r.c][1])}</span></div>${k==null?'':k===r.c?'<p class="c ok">તમારો જવાબ સાચો હતો <span class="en">· You were right</span></p>':'<p class="c no">તમારો જવાબ જુદો હતો <span class="en">· You chose another answer</span></p>'}</div>`}
 if(p==='end')m.innerHTML=T+`<div class="mid"><h1 class="c">આજના વિજેતાઓ 🎉</h1><ol class="w">${Object.keys(st.won||{}).map(q=>`<li><span>પ્રશ્ન ${q}</span><b>${esc(st.won[q].n)}</b></li>`).join('')||'<li>—</li>'}</ol><p class="c">જય સ્વામિનારાયણ</p></div>`;
 head()}
function tick(){const p=phase(),v=p+(st?st.q:'');if(v!==view){view=v;draw(p)}
 const b=document.getElementById('b'),n=document.getElementById('n');if(b){const d=net.now()-st.t0,l=p==='read'?READ-d:READ+ANS-d;b.style.transform=`scaleX(${Math.max(0,Math.min(1,l/10000))})`;if(n)n.textContent=Math.max(1,Math.min(10,Math.ceil(l/1000)))}
 let x=document.getElementById('off');if(!online&&me){if(!x){x=document.createElement('div');x.id='off';x.className='err';x.textContent='ઇન્ટરનેટ નથી, ફરી જોડાય છે… / Reconnecting…';m.prepend(x)}}else if(x)x.remove()}
setInterval(tick,100);tick()})();
