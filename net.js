// One small layer over Firebase. net.on(path,cb) net.set net.update net.remove net.now() net.uid TS
window.READ=10000;window.ANS=10000;window.GRACE=1500;
window.esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
window.connect=async()=>{
  if(window.MOCK_NET)return window.MOCK_NET();
  if(!window.FB_CONFIG)throw Error('config');
  firebase.initializeApp(FB_CONFIG);
  const cr=await firebase.auth().signInAnonymously(),db=firebase.database();let off=0;
  db.ref('.info/serverTimeOffset').on('value',s=>off=s.val()||0);
  await new Promise(r=>{let d=0;db.ref('.info/connected').on('value',s=>{if(s.val()&&!d){d=1;setTimeout(r,250)}});setTimeout(r,8000)});
  return{uid:cr.user.uid,now:()=>Date.now()+off,TS:firebase.database.ServerValue.TIMESTAMP,
    on:(p,cb,er)=>db.ref(p).on('value',s=>cb(s.val()),er),online:cb=>db.ref('.info/connected').on('value',s=>cb(!!s.val())),
    set:(p,v)=>db.ref(p).set(v),update:(v)=>db.ref().update(v)}};
