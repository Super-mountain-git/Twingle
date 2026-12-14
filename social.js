/* Twingle — 프로필 사진 · 친구(닉네임#번호) · 공부량 비교 · 친구 챌린지 · 단어 정보 채우기 */
'use strict';
let FR={list:[],chals:[],t:0,busy:false,err:''};

/* ---------- 내 아이디 · 사진 ---------- */
const myId=()=>ACC?(ACC.nick+(ACC.num?'#'+ACC.num:'')):'';
const fid=f=>f.nick+'#'+f.num;
function avaHTML(photo,name,cls){
 if(photo)return `<img class="${cls||''}" src="${esc(photo)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block">`;
 return `<span class="${cls||''}" style="display:grid;place-items:center;width:100%;height:100%">${esc(String(name||'?').slice(0,1).toUpperCase())}</span>`;
}
const myAva=()=>avaHTML(S.prof&&S.prof.photo,S.set.name||(ACC&&ACC.nick));
ACT.photo=()=>{
 const i=document.createElement('input');i.type='file';i.accept='image/*';
 i.onchange=async()=>{const f=i.files&&i.files[0];if(!f)return;
  try{
   const url=await squareJPEG(f,200);
   S.prof=S.prof||{};S.prof.photo=url;save();render();
   if(ACC&&ACC.srv&&API_URL()){await api('photo',{img:url});toast('프로필 사진을 바꿨어요')}
   else toast('프로필 사진을 바꿨어요 (이 기기에만 저장)');
  }catch(e){toast('사진을 바꾸지 못했어요: '+e.message,3000)}
 };
 i.click();
};
/* 가운데를 정사각형으로 잘라 작게 줄인 JPEG (친구 화면에도 보내기 위해 작게) */
function squareJPEG(file,size){
 return new Promise((res,rej)=>{
  const img=new Image();const u=URL.createObjectURL(file);
  img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d');const m=Math.min(img.width,img.height);x.drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,size,size);URL.revokeObjectURL(u);let q=.85,d=c.toDataURL('image/jpeg',q);while(d.length>45000&&q>.4){q-=.1;d=c.toDataURL('image/jpeg',q)}res(d)};
  img.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('이미지를 읽지 못했어요'))};img.src=u;
 });
}

/* ---------- 내 공부 통계 (서버에 같이 저장 → 친구가 봐요) ---------- */
const xpOf=x=>x?(x.n||0)+(x.t||0)*3+(x.l||0)*20+(x.g||0)*2+(x.ss||0):0;
function weekStart(){const dow=(new Date().getDay()+6)%7;return noToStr(dayNo()-dow)}
function myStats(){
 const t=today(),d=S.days[t]||{},ws=weekStart();let wxp=0,wm=0,wn=0,tm=0;
 for(const k in S.days){const x=S.days[k];tm+=x.m||0;if(k>=ws){wxp+=xpOf(x);wm+=x.m||0;wn+=x.n||0}}
 const d14={};for(let i=0;i<21;i++){const k=noToStr(dayNo()-i),x=S.days[k];if(x)d14[k]={xp:xpOf(x),m:x.m||0,n:x.n||0}}
 return{d:t,wk:ws,today:{m:d.m||0,n:d.n||0,t:d.t||0,l:d.l||0,s:d.s||0,xp:xpOf(d)},week:{xp:wxp,m:wm,n:wn},streak:streak(),words:W.filter(learned).length,tm,lv:S.set.lv,name:S.set.name||'',days:d14};
}
/* 친구 통계는 날짜가 지났으면 0으로 봐요 */
function fToday(st){return st&&st.d===today()?st.today:{m:0,n:0,t:0,l:0,s:0,xp:0}}
function fWeek(st){return st&&st.wk===weekStart()?st.week:{xp:0,m:0,n:0}}
function fStreak(st){if(!st)return 0;const gap=dayNo()-dayNo(st.d||today());return gap<=1?st.streak||0:0}

/* ---------- 서버 ---------- */
async function loadFriends(force){
 if(!ACC||!ACC.srv||!API_URL()){FR.err='local';return FR}
 if(!force&&Date.now()-FR.t<45000)return FR;
 if(FR.busy)return FR;FR.busy=true;
 try{const j=await api('flist',{});FR.list=j.friends||[];FR.chals=j.chals||[];FR.t=Date.now();FR.err='';if(j.num&&ACC.num!==j.num){ACC.num=j.num;localStorage.setItem('wus.session',JSON.stringify(ACC))}if(j.photo&&!(S.prof&&S.prof.photo)){S.prof=S.prof||{};S.prof.photo=j.photo}}
 catch(e){FR.err=e.message}
 FR.busy=false;return FR;
}
const needSrv=()=>openSheet(`<div style="display:grid;gap:14px"><div style="font-size:46px">👥</div><h2>서버 계정이 필요해요</h2><p class="mu" style="margin:0">친구와 챌린지는 구글 Apps Script 서버에 연결된 계정에서 쓸 수 있어요. README 순서대로 서버를 만들고 그 서버로 로그인해 주세요.</p><button class="btn ghost" data-act="close">닫기</button></div>`);

/* ---------- 친구 화면 ---------- */
ACT.friends=async()=>{
 if(!ACC||!ACC.srv)return needSrv();
 friendsSheet(true);await loadFriends(true);if($('#sheet').classList.contains('on')&&$('#frs'))friendsSheet();
};
function frRow(f){
 const td=fToday(f.stats),wk=fWeek(f.stats);
 return `<button class="frow" data-act="fview" data-id="${esc(fid(f))}"><span class="fav">${avaHTML(f.photo,f.name||f.nick)}</span><span style="flex:1;text-align:left;min-width:0"><b>${esc(f.name||f.nick)}</b><small>${esc(fid(f))} · ${f.stats&&f.stats.lv?esc(COURSES[f.stats.lv]?COURSES[f.stats.lv].tr+' '+lvName(f.stats.lv):''):''}</small><span class="fst">오늘 ${td.m}분 · 이번 주 ${wk.xp} XP · 🔥${fStreak(f.stats)}</span></span><span class="mu">›</span></button>`;
}
function friendsSheet(loading){
 openSheet(`<div id="frs" style="display:grid;gap:14px"><div class="row" style="justify-content:space-between"><h2>친구</h2><button class="chip" data-act="close">닫기</button></div>
 <div class="myid"><small>내 아이디 · 친구에게 알려 주세요</small><div class="row" style="flex-wrap:nowrap;justify-content:space-between"><b>${esc(myId()||'번호 받는 중…')}</b><button class="chip" data-act="copyid">복사</button></div></div>
 <button class="btn big" data-act="fsearch">＋ 친구 추가</button>
 ${loading?'<div class="mu sm" style="text-align:center">불러오는 중…</div>':FR.err?`<div class="notice">친구 목록을 불러오지 못했어요 (${esc(FR.err)}). <button class="chip" data-act="friends">다시 시도</button></div>`:FR.list.length?`<div class="sm mu" style="font-weight:800">친구 ${FR.list.length}명</div><div class="frl">${FR.list.map(frRow).join('')}</div>`:'<div class="empty">아직 친구가 없어요. 친구의 <b>닉네임#번호</b>로 검색해서 추가해 보세요.</div>'}
 </div>`);
}
ACT.copyid=()=>{const t=myId();try{navigator.clipboard.writeText(t).then(()=>toast('내 아이디를 복사했어요: '+t),()=>toast(t))}catch(e){toast(t)}};
ACT.fsearch=()=>{
 openSheet(`<form id="fsf" style="display:grid;gap:12px"><div class="row" style="justify-content:space-between"><button type="button" class="chip" data-act="friends">← 친구</button><button type="button" class="chip" data-act="close">닫기</button></div><h2>친구 추가</h2>
 <p class="mu sm" style="margin:0">친구의 <b>닉네임#번호</b>를 입력해요. 예) 산#1 · 번호를 모르면 닉네임만 써도 찾아 드려요.</p>
 <div class="row" style="flex-wrap:nowrap"><input class="inp" name="q" id="fsq" required maxlength="24" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="닉네임#번호"><button class="btn">검색</button></div><div id="fsr"></div></form>`);
 setTimeout(()=>{const i=$('#fsq');if(i)i.focus()},60);
};
document.addEventListener('submit',async e=>{
 if(e.target.id!=='fsf')return;e.preventDefault();const q=(new FormData(e.target).get('q')||'').trim();if(!q)return;const box=$('#fsr');box.innerHTML='<div class="mu sm">찾는 중…</div>';
 try{const j=await api('fsearch',{q});const mine=new Set(FR.list.map(fid));
  box.innerHTML=(j.users||[]).length?`<div class="frl">${j.users.map(u=>{const id=fid(u),me=id===myId(),has=mine.has(id);return `<div class="frow"><span class="fav">${avaHTML(u.photo,u.name||u.nick)}</span><span style="flex:1;min-width:0"><b>${esc(u.name||u.nick)}</b><small>${esc(id)}</small></span>${me?'<span class="pill">나</span>':has?'<span class="pill">친구</span>':`<button class="btn" data-act="fadd" data-id="${esc(id)}">추가</button>`}</div>`}).join('')}</div>`:'<div class="empty">찾는 사람이 없어요. 닉네임과 번호를 다시 확인해 주세요.</div>'}
 catch(er){box.innerHTML=`<div class="notice">${esc(er.message)}</div>`}
});
ACT.fadd=async b=>{b.disabled=true;try{await api('fadd',{to:b.dataset.id});toast(b.dataset.id+' 님과 친구가 됐어요');b.outerHTML='<span class="pill">친구</span>';await loadFriends(true);if(route==='me'||route==='chal')render()}catch(e){b.disabled=false;toast(e.message,3000)}};
ACT.fview=b=>{const f=FR.list.find(x=>fid(x)===b.dataset.id);if(f)compareSheet(f)};
function cmpRow(label,a,b,unit){const mx=Math.max(1,a,b);return `<div class="cmp"><div class="row" style="justify-content:space-between"><span class="sm" style="font-weight:800">${label}</span><span class="sm mu">${a.toLocaleString()}${unit} : ${b.toLocaleString()}${unit}</span></div><div class="cmpb"><i class="me" style="width:${a/mx*100}%"></i></div><div class="cmpb"><i class="fr" style="width:${b/mx*100}%"></i></div></div>`}
function compareSheet(f){
 const me=myStats(),st=f.stats||{},ft=fToday(st),fw=fWeek(st);
 const ch=FR.chals.filter(c=>c.with===fid(f)&&c.status!=='done');
 openSheet(`<div style="display:grid;gap:14px"><div class="row" style="justify-content:space-between"><button class="chip" data-act="friends">← 친구</button><button class="chip" data-act="close">닫기</button></div>
 <div class="vsh"><div><span class="fav big">${myAva()}</span><b>나</b></div><span class="vs">VS</span><div><span class="fav big">${avaHTML(f.photo,f.name||f.nick)}</span><b>${esc(f.name||f.nick)}</b><small class="mu">${esc(fid(f))}</small></div></div>
 <div class="lgd"><span><i style="background:var(--pri)"></i>나</span><span><i style="background:#ff8a3d"></i>${esc(f.name||f.nick)}</span></div>
 ${cmpRow('오늘 공부 시간',me.today.m,ft.m,'분')}${cmpRow('오늘 단어 카드',me.today.n,ft.n,'장')}${cmpRow('이번 주 XP',me.week.xp,fw.xp,'')}${cmpRow('연속 학습',me.streak,fStreak(st),'일')}${cmpRow('외운 단어',me.words,st.words||0,'개')}${cmpRow('총 공부 시간',me.tm,st.tm||0,'분')}
 ${ch.length?`<div class="sm mu" style="font-weight:800">진행 중인 챌린지</div>${ch.map(chalCard).join('')}`:''}
 <button class="btn big" data-act="chnew" data-id="${esc(fid(f))}">🏁 챌린지 함께하기</button>
 <button class="btn line" data-act="fdel" data-id="${esc(fid(f))}">친구 삭제</button></div>`);
}
ACT.fdel=b=>confirmBox(b.dataset.id+' 님을 친구에서 삭제할까요?',async()=>{try{await api('fdel',{to:b.dataset.id});await loadFriends(true);toast('친구에서 삭제했어요');render()}catch(e){toast(e.message,3000)}});

/* ---------- 챌린지 ---------- */
const CTY={xp:['⚡','XP 대결','기간 동안 XP를 더 많이 모은 사람이 이겨요'],daily:['🃏','매일 카드 함께하기','둘 다 매일 목표 카드를 채우면 성공이에요'],min:['⏱️','공부 시간 대결','기간 동안 더 오래 공부한 사람이 이겨요']};
let CNEW={type:'xp',days:7,target:20};
ACT.chnew=b=>{CNEW.to=b.dataset.id;chalForm()};
function chalForm(){
 const seg=(k,opts)=>`<div class="seg">${opts.map(([v,t])=>`<button class="${CNEW[k]===v?'on':''}" data-act="chset" data-k="${k}" data-v="${v}">${t}</button>`).join('')}</div>`;
 openSheet(`<div style="display:grid;gap:14px"><div class="row" style="justify-content:space-between"><h2>챌린지 만들기</h2><button class="chip" data-act="close">닫기</button></div>
 <div class="sm mu">함께할 친구 · <b style="color:var(--ink)">${esc(CNEW.to)}</b></div>
 <div style="display:grid;gap:8px">${Object.entries(CTY).map(([k,[e,t,d]])=>`<button class="obopt${CNEW.type===k?' on':''}" data-act="chset" data-k="type" data-v="${k}" style="text-align:left"><b>${e} ${t}</b><span>${d}</span></button>`).join('')}</div>
 ${CNEW.type==='daily'?`<div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">하루 목표</span>${seg('target',[[10,'10장'],[20,'20장'],[30,'30장'],[50,'50장']])}</div>`:''}
 <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">기간 (오늘부터)</span>${seg('days',[[3,'3일'],[7,'7일'],[14,'14일'],[30,'30일']])}</div>
 <button class="btn big" data-act="chgo">챌린지 시작하기</button></div>`);
}
ACT.chset=b=>{const k=b.dataset.k,v=b.dataset.v;CNEW[k]=isNaN(+v)?v:+v;chalForm()};
ACT.chgo=async b=>{b.disabled=true;try{await api('chal',{to:CNEW.to,type:CNEW.type,days:CNEW.days,target:CNEW.type==='daily'?CNEW.target:0,start:today()});await pushSync();await loadFriends(true);closeSheet();toast('챌린지를 시작했어요! 친구 화면에도 보여요');if(route!=='chal')location.hash='chal';else render()}catch(e){b.disabled=false;toast(e.message,3000)}};
ACT.chend=b=>confirmBox('이 챌린지를 그만둘까요? 친구 화면에서도 사라져요.',async()=>{try{await api('chalend',{id:b.dataset.id});await loadFriends(true);render();closeSheet()}catch(e){toast(e.message,3000)}});
/* 기간 안의 날짜별 값 */
function rangeDays(c){const s=dayNo(c.start),e=s+c.days-1,t=Math.min(e,dayNo());const out=[];for(let d=s;d<=t;d++)out.push(noToStr(d));return{s,e,list:out,left:Math.max(0,e-dayNo()),over:dayNo()>e}}
function chalScore(c){
 const r=rangeDays(c),f=FR.list.find(x=>fid(x)===c.with),fd=(f&&f.stats&&f.stats.days)||{};
 const mine=k=>{const x=S.days[k];return x?{xp:xpOf(x),m:x.m||0,n:x.n||0}:{xp:0,m:0,n:0}},theirs=k=>fd[k]||{xp:0,m:0,n:0};
 if(c.type==='daily'){const okA=r.list.map(k=>mine(k).n>=c.target),okB=r.list.map(k=>theirs(k).n>=c.target);return{r,f,a:okA.filter(Boolean).length,b:okB.filter(Boolean).length,okA,okB}}
 const key=c.type==='min'?'m':'xp';let a=0,b=0;for(const k of r.list){a+=mine(k)[key];b+=theirs(k)[key]}return{r,f,a,b};
}
function chalCard(c){
 const sc=chalScore(c),[e,t]=CTY[c.type]||CTY.xp,f=sc.f,name=f?(f.name||f.nick):c.with,unit=c.type==='min'?'분':c.type==='daily'?'일 성공':' XP';
 const mx=c.type==='daily'?c.days:Math.max(1,sc.a,sc.b);
 const res=sc.r.over?(c.type==='daily'?(sc.a===c.days&&sc.b===c.days?'🎉 둘 다 성공!':'끝났어요'):sc.a===sc.b?'🤝 무승부':sc.a>sc.b?'🏆 내가 이겼어요!':`🏆 ${esc(name)} 님 승리`):`${sc.r.left}일 남음`;
 const dots=c.type==='daily'?`<div class="cdots">${[...Array(c.days)].map((_,i)=>{const k=noToStr(sc.r.s+i);const j=sc.r.list.indexOf(k);return `<span class="${j<0?'':sc.okA[j]&&sc.okB[j]?'both':sc.okA[j]||sc.okB[j]?'one':'none'}"></span>`}).join('')}</div>`:'';
 return `<div class="chalc"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><b>${e} ${t}${c.type==='daily'?` · 하루 ${c.target}장`:''}</b><span class="pill">${res}</span></div>
 <div class="sm mu">${esc(name)} 님과 · ${c.start.slice(5).replace('-','/')}부터 ${c.days}일</div>
 <div class="cmp"><div class="row" style="justify-content:space-between"><span class="sm">나</span><b class="sm">${sc.a.toLocaleString()}${unit}</b></div><div class="cmpb"><i class="me" style="width:${sc.a/mx*100}%"></i></div></div>
 <div class="cmp"><div class="row" style="justify-content:space-between"><span class="sm">${esc(name)}</span><b class="sm">${sc.b.toLocaleString()}${unit}</b></div><div class="cmpb"><i class="fr" style="width:${sc.b/mx*100}%"></i></div></div>
 ${dots}<div class="row" style="justify-content:flex-end"><button class="chip" data-act="chend" data-id="${esc(c.id)}">${sc.r.over?'목록에서 지우기':'그만두기'}</button></div></div>`;
}
function friendChalSec(){
 if(!ACC||!ACC.srv)return '';
 if(!FR.t){loadFriends().then(()=>{if(route==='chal')render()});return `<div class="sec"><h2>친구 챌린지</h2><div class="mu sm">불러오는 중…</div></div>`}
 const L=FR.chals;
 return `<div class="sec"><div class="row" style="justify-content:space-between"><h2>친구 챌린지</h2><button class="chip" data-act="friends">👥 친구</button></div>
 ${L.length?L.map(chalCard).join(''):`<div class="card" style="display:grid;gap:8px"><b>친구와 같이 하면 더 오래가요</b><div class="sm mu">친구를 추가하고 XP 대결, 매일 카드 함께하기, 공부 시간 대결을 해 보세요.</div><button class="btn" data-act="friends">친구 추가하러 가기</button></div>`}</div>`;
}
function friendMini(){
 if(!ACC||!ACC.srv)return '';
 if(!FR.t){loadFriends().then(()=>{if(route==='me')render()});}
 const n=FR.list.length,c=FR.chals.filter(x=>!rangeDays(x).over).length;
 const top=[...FR.list].sort((a,b)=>fWeek(b.stats).xp-fWeek(a.stats).xp).slice(0,3);
 return `<div class="card lvc" data-act="friends" role="button" tabindex="0"><span class="lvq" style="background:#fff3e6">👥</span><div style="flex:1"><b>친구 ${n}명${c?` · 챌린지 ${c}개 진행 중`:''}</b><div class="sm mu">${n?'이번 주 1위: '+esc((top[0].name||top[0].nick))+' · '+fWeek(top[0].stats).xp+' XP':'닉네임#번호로 친구를 추가해 보세요'}</div></div>${top.length?`<span class="fstack">${top.map(f=>`<span class="fav">${avaHTML(f.photo,f.name||f.nick)}</span>`).join('')}</span>`:''}<span class="mu">›</span></div>`;
}

/* ---------- 단어 정보 채우기 (설정) ---------- */
function fillCard(){
 const miss=W.filter(needFill).length;
 return `<div class="card" style="display:grid;gap:10px"><b style="font-size:18px">단어 뜻·예문 채우기</b>
 <div class="sm">엑셀에 뜻이나 예문이 없던 단어는 AI가 한 번 만들어 서버에 저장하고, 모든 사용자가 같이 써요. 레슨을 시작하면 그 레슨 단어는 자동으로 채워져요.</div>
 <div class="row" style="justify-content:space-between"><span>아직 비어 있는 단어</span><b id="fillN">${miss.toLocaleString()}개</b></div>
 <div class="bar"><b id="fillB" style="width:${(1-miss/Math.max(1,W.length))*100}%"></b></div>
 ${hasAI()?`<div class="row"><button class="btn ghost" data-act="fillcur">지금 코스 채우기</button><button class="btn ghost" data-act="fillall">${FILLRUN?'멈추기':'전체 채우기'}</button></div><div class="xs mu" id="fillst">${FILLRUN?'채우는 중… 앱을 켜 둔 채로 기다려 주세요':''}</div>`:'<div class="xs mu">서버 계정으로 로그인하면 채울 수 있어요.</div>'}</div>`;
}
let FILLRUN=false;
function paintFill(msg){const miss=W.filter(needFill).length,n=$('#fillN'),b=$('#fillB'),st=$('#fillst');if(n)n.textContent=miss.toLocaleString()+'개';if(b)b.style.width=(1-miss/Math.max(1,W.length))*100+'%';if(st&&msg!=null)st.textContent=msg}
async function fillLoop(list){
 FILLRUN=true;render();
 try{for(let i=0;i<list.length&&FILLRUN;i+=45){await syncWX();const part=list.slice(i,i+45).filter(needFill);if(part.length)await fillWords(part);paintFill(`채우는 중… ${Math.min(list.length,i+45).toLocaleString()} / ${list.length.toLocaleString()}`)}}
 catch(e){paintFill('멈췄어요: '+e.message)}
 const done=FILLRUN;FILLRUN=false;if(route==='set')render();if(done)toast('단어 정보를 채웠어요');
}
ACT.fillcur=()=>{if(FILLRUN)return;const lv=S.set.lv;fillLoop(W.filter(o=>CH[o.ci].lv===lv&&needFill(o)))};
ACT.fillall=()=>{if(FILLRUN){FILLRUN=false;render();return}const order=[S.set.lv,...ALLV.filter(l=>l!==S.set.lv)];fillLoop(order.flatMap(lv=>W.filter(o=>CH[o.ci].lv===lv&&needFill(o))))};
