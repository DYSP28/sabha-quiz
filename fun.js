// pixel characters, world, confetti, sound
(()=>{
const HEAD=['....OOOOOOOO....','..OOHHHHHHHHOO..','.OHHhhHHHHHHHHO.','.OHhHHHHHHHHHHO.','OHHSSSTSSTSSSHHO','OHSSSSTRRTSSSSHO','OHSSSSTSSTSSSSHO','OSSSEESTTSEESSSO','OSSSEWSSSSEWSSSO','OSBBSMSSSSMSBBSO','.OSSSSMMMMSSSSO.','..OOSSSSSSSSOO..'];
const BODY=[['...OOCCCCCCOO...','..OCCCCCCCCCDO..','.OSCCCCCCCCDDSO.','.OSOCCCCCCDDOSO.','..O.OPPPPPPO.O..','....OPPOOPPO....','....OKKOOKKO....','....OOO..OOO....'],
['...OOCCCCCCOO...','..OCCCCCCCCCDO..','.OSCCCCCCCCDDSO.','..OOCCCCCCDDOO..','...OPPPPPPPPO...','..OKKOO.OPPO....','..OOO..OKKO.....','.......OOO......'],
['.OSOOCCCCCCOOSO.','.OOCCCCCCCCCCOO.','...OCCCCCCCDO...','...OCCCCCCDDO...','..OPPPPOOPPPPO..','..OKKO....OKKO..','..OOO......OOO..','................']];
const PAL=[{H:'#2b2058',h:'#5f6fd0',S:'#e8ad86',C:'#f6ecd6',D:'#cdb994',P:'#4a5080'},{H:'#1f1a30',h:'#58608c',S:'#e6aa82',C:'#4f93e6',D:'#2f66ad',P:'#3a3f66'},{H:'#3a2430',h:'#7a5870',S:'#dfa07a',C:'#6fae52',D:'#48793a',P:'#5a4a3a'},{H:'#201820',h:'#6a5560',S:'#c98a62',C:'#ffb52e',D:'#c97f12',P:'#3d4a78'},{H:'#5a2a24',h:'#c46a4a',S:'#e3a47c',C:'#ee5a6f',D:'#ab3049',P:'#3a3f66'},{H:'#1d1a2c',h:'#6b6b88',S:'#d9966e',C:'#9a6be8',D:'#6a42b0',P:'#46506e',g:1}];
const B={O:'#1a1030',T:'#f07f13',R:'#c9202b',E:'#1a1030',W:'#ffffff',B:'#f08a7c',M:'#8a2a3a',K:'#fff3e0'};
const sheet=PAL.map(p=>{const c=document.createElement('canvas');c.width=48;c.height=20;const x=c.getContext('2d');for(let f=0;f<3;f++)[...HEAD,...BODY[f]].forEach((r,j)=>[...r].forEach((k,i)=>{if(k==='.')return;x.fillStyle=p[k]||B[k];x.fillRect(f*16+i,j,1,1)}));
 if(p.g)for(let f=0;f<3;f++){x.fillStyle='#1a1030';for(const s of[3,9]){x.fillRect(f*16+s,6,4,1);x.fillRect(f*16+s-(s===3?0:0),9,4,1);x.fillRect(f*16+s-1+(s===3?0:0),7,1,2);x.fillRect(f*16+s+4,7,1,2)}}return c.toDataURL()});
window.hue=u=>{let s=0;for(const c of u)s=(s*31+c.charCodeAt(0))>>>0;return s%6};
window.sprite=(i,u=5,m='idle')=>`<span class="sp ${m}" role="img" aria-label="" style="--u:${u}px;background-image:url(${sheet[i%6]})"></span>`;
const icon=(rows,pal,u,cls='')=>{const c=document.createElement('canvas');c.width=rows[0].length;c.height=rows.length;const x=c.getContext('2d');rows.forEach((r,j)=>[...r].forEach((k,i)=>{if(pal[k]){x.fillStyle=pal[k];x.fillRect(i,j,1,1)}}));return`<img class="px ${cls}" alt="" src="${c.toDataURL()}" width="${c.width*u}" height="${c.height*u}">`};
window.cup=u=>icon(['..OOOOOOOOOO..','.OOYYYYYYyyOO.','OYOYwYYYYyyOYO','OYOYwYYYYyyOYO','OYOYwYYYYyyOYO','.OOYYYYYYyyOO.','..OOYYYYyyOO..','...OOYYyyOO...','.....OYyO.....','.....OYyO.....','...OOYYyyOO...','...OOOOOOOO...'],{O:'#1a1030',Y:'#ffcf2e',y:'#e09a10',w:'#fff6c4'},u,'bob');
window.logo=(a,b)=>`<h1 class="logo">${a} <i>${b}</i></h1>`;
window.confetti=()=>{const d=document.createElement('div');d.className='cf';const C=['#ff5d8f','#2fd0b0','#ffcf2e','#9a6be8','#ff7a3c','#fff'];let h='';for(let i=0;i<60;i++)h+=`<i style="left:${Math.random()*100}%;background:${C[i%6]};animation-delay:${(Math.random()*1.1).toFixed(2)}s;animation-duration:${(2.2+Math.random()*1.6).toFixed(2)}s"></i>`;d.innerHTML=h;document.body.append(d);setTimeout(()=>d.remove(),5000)};
// world: low resolution canvas, scaled up
const w=document.createElement('div');w.id='sky';const c=document.createElement('canvas');c.width=130;c.height=260;const x=c.getContext('2d'),R=(f,a,b,q,z)=>{x.fillStyle=f;x.fillRect(a,b,q,z)};
['#3b7fd6','#4c9be6','#66b7f0','#8bd0f5','#b5e3f3','#e6efcf','#ffe2a3','#ffcf8a'].forEach((f,i)=>R(f,0,i*27,130,i===7?80:28));
x.fillStyle='#fff3b8';for(let j=-13;j<14;j++){const h=Math.round(Math.sqrt(182-j*j));x.fillRect(96-h,150+j,h*2,1)}
x.fillStyle='#9bbf8a';for(let i=0;i<130;i++){const h=Math.round(16+7*Math.sin(i/13)+4*Math.sin(i/5));x.fillRect(i,204-h,1,h)}
const sh=(cx,h,ww)=>{for(let j=0;j<h;j++){const k=j/h,hw=Math.max(1,Math.round(ww*Math.sqrt(k)));R('#f3d6a0',cx-hw,204-14-h+j,hw*2,1);R('#d3a566',cx+Math.ceil(hw*.3),204-14-h+j,hw-Math.ceil(hw*.3),1);if(j%6===5)R('#b98748',cx-hw,204-14-h+j,hw*2,1)}R('#1a1030',cx,204-14-h-9,1,9);R('#f0651f',cx+1,204-14-h-9,5,3)};
sh(30,24,7);sh(66,24,7);sh(39,32,8);sh(57,32,8);sh(48,46,10);R('#f3d6a0',20,190,56,14);R('#b98748',20,190,56,2);for(let i=0;i<6;i++){R('#7a4a2a',24+i*9,195,5,9)}
[[8,196],[92,197],[112,194],[122,198]].forEach(([a,b])=>{R('#6d4630',a-1,b+2,3,8);R('#3f9a52',a-7,b-8,15,9);R('#3f9a52',a-4,b-12,9,5);R('#66bd66',a-5,b-7,5,3)});
w.innerHTML='<div class="cl a"></div><div class="cl b"></div><div id="gr"></div>';w.prepend(c);document.body.prepend(w);
const G=document.createElement('canvas');G.width=16;G.height=20;const y=G.getContext('2d'),Q=(f,...r)=>{y.fillStyle=f;y.fillRect(...r)};Q('#1a1030',0,0,16,20);Q('#5cc65a',0,1,16,3);Q('#8ae07a',0,1,16,1);Q('#5cc65a',2,4,2,1);Q('#5cc65a',9,4,3,1);Q('#8a6bb8',0,6,7,5);Q('#8a6bb8',8,6,8,5);Q('#8a6bb8',0,12,3,5);Q('#8a6bb8',4,12,8,5);Q('#8a6bb8',13,12,3,5);Q('#a98ad6',0,6,7,1);Q('#a98ad6',8,6,8,1);Q('#a98ad6',4,12,8,1);Q('#5d4487',0,18,16,2);
document.getElementById('gr').style.backgroundImage=`url(${G.toDataURL()})`;
// ---- sound: soft chip tones, no harsh highs
let A,out;const on=()=>{try{if(!A){A=new(window.AudioContext||webkitAudioContext)();const l=A.createBiquadFilter();l.type='lowpass';l.frequency.value=3400;out=A.createGain();out.gain.value=.55;const k=A.createDynamicsCompressor();out.connect(l);l.connect(k);k.connect(A.destination)}if(A.state==='suspended')A.resume();return A}catch(e){}};
addEventListener('pointerdown',on);
const tone=(f,t,d,g=.16,ty='square',to)=>{const o=A.createOscillator(),v=A.createGain(),n=A.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+d);v.gain.setValueAtTime(0,n);v.gain.linearRampToValueAtTime(g,n+.008);v.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(v);v.connect(out);o.start(n);o.stop(n+d+.02)};
const hit=(t,d,g,f)=>{const l=A.sampleRate*d|0,b=A.createBuffer(1,l,A.sampleRate),q=b.getChannelData(0);for(let i=0;i<l;i++)q[i]=(Math.random()*2-1)*Math.pow(1-i/l,2.5);const s=A.createBufferSource(),v=A.createGain(),z=A.createBiquadFilter();z.type='bandpass';z.frequency.value=f;z.Q.value=.7;v.gain.value=g;s.buffer=b;s.connect(z);z.connect(v);v.connect(out);s.start(A.currentTime+t)};
window.sfx={on,jump(){if(on())tone(300,0,.18,.13,'square',760)},go(){if(on())[392,523,659].forEach((f,i)=>tone(f,i*.09,.14,.12))},tick(){if(on())tone(520,0,.07,.1,'triangle')},
 roll(s=1.5){if(!on())return;const n=Math.round(s*22);for(let i=0;i<n;i++)hit(i/22,.09,.35+.75*i/n,230)},
 tada(){if(!on())return;hit(0,.5,1.1,500);[[523,0,.16],[523,.17,.16],[523,.34,.16],[784,.52,.9]].forEach(([f,t,d])=>{tone(f,t,d,.17);tone(f*1.26,t,d,.1);tone(f*1.5,t,d,.1);tone(f/2,t,d,.2,'triangle')});for(let i=0;i<46;i++)hit(.6+Math.random()*1.7,.06,.5,1100+Math.random()*500)},
 low(){if(on()){tone(330,0,.25,.13,'triangle');tone(247,.24,.4,.13,'triangle')}},
 say(n){try{const S=speechSynthesis,V=S.getVoices(),f=l=>V.find(v=>v.lang.replace('_','-').toLowerCase().startsWith(l)),gj=/[\u0A80-\u0AFF]/.test(n),g=f('gu');const u=new SpeechSynthesisUtterance(g?`વિજેતા છે... ${n}!`:gj?n:`And the winner is... ${n}!`);const v=g||(gj?f('hi'):f('en-in')||f('en'));if(v)u.voice=v;u.lang=v?v.lang:'gu-IN';u.rate=.9;u.pitch=1.1;S.cancel();S.speak(u)}catch(e){}}};
try{speechSynthesis.getVoices()}catch(e){}
})();
