/* Twingle 영어 — 로그인 · 가입 · 처음 시작(온보딩) */
'use strict';
let MGN=0;
const MASCOT=(cls)=>{const g='mg'+(++MGN);return `<svg class="${cls||''}" viewBox="-22 0 164 120" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f8dff"/><stop offset="1" stop-color="#2a48e8"/></linearGradient><linearGradient id="${g}w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e3e9ff"/></linearGradient></defs><g><g><path d="M99 52C107 37 124 29 139 32C142 37 139 42 133 44C140 47 139 53 131 55C136 59 132 65 124 64C117 67 106 65 99 60Z" fill="url(#${g}w)" stroke="#c3cfff" stroke-width="2" stroke-linejoin="round"/><path d="M131 44C122 45 112 48 104 52M123 55C116 56 109 57 103 57" stroke="#c3cfff" stroke-width="1.8" fill="none" stroke-linecap="round"/></g></g><g transform="translate(120 0) scale(-1 1)"><g><path d="M99 52C107 37 124 29 139 32C142 37 139 42 133 44C140 47 139 53 131 55C136 59 132 65 124 64C117 67 106 65 99 60Z" fill="url(#${g}w)" stroke="#c3cfff" stroke-width="2" stroke-linejoin="round"/><path d="M131 44C122 45 112 48 104 52M123 55C116 56 109 57 103 57" stroke="#c3cfff" stroke-width="1.8" fill="none" stroke-linecap="round"/></g></g><path d="M60 16V8" stroke="#ffb020" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="7" r="6.5" fill="#ffc23d" stroke="#f59e0b" stroke-width="2"/><path d="M16 38a22 22 0 0 1 22-22h44a22 22 0 0 1 22 22v34a22 22 0 0 1-22 22H54l-22 18v-18h-2a14 14 0 0 1-14-14z" fill="url(#${g})"/><path d="M24 36a14 14 0 0 1 14-14h20" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round" fill="none"/><rect x="28" y="32" width="64" height="40" rx="20" fill="#fff"/><ellipse cx="47" cy="50" rx="6" ry="7.5" fill="#16206b"/><ellipse cx="73" cy="50" rx="6" ry="7.5" fill="#16206b"/><circle cx="49" cy="47" r="2.2" fill="#fff"/><circle cx="75" cy="47" r="2.2" fill="#fff"/><ellipse cx="37" cy="62" rx="5" ry="3.2" fill="#ff8a65" opacity=".85"/><ellipse cx="83" cy="62" rx="5" ry="3.2" fill="#ff8a65" opacity=".85"/><path d="M52 61q8 7 16 0" stroke="#16206b" stroke-width="3.2" fill="none" stroke-linecap="round"/><g transform="translate(76 70) scale(0.68)"><path d="M6 14a12 12 0 0 1 12-12h22a12 12 0 0 1 12 12v14a12 12 0 0 1-12 12h-4l6 10-16-10H18A12 12 0 0 1 6 28z" fill="#ff5a7a" stroke="#fff" stroke-width="3"/><path d="M29 31c-7-5-11-8-11-12a4.5 4.5 0 0 1 8.5-2h1a4.5 4.5 0 0 1 8.5 2c0 4-4 7-7 12z" fill="#fff"/></g><g transform="translate(6 92) rotate(-14) scale(0.8)"><rect width="26" height="17" rx="3" fill="#fff"/><rect y="0.0" width="26" height="1.3" fill="#e53935"/><rect y="2.6" width="26" height="1.3" fill="#e53935"/><rect y="5.2" width="26" height="1.3" fill="#e53935"/><rect y="7.8" width="26" height="1.3" fill="#e53935"/><rect y="10.4" width="26" height="1.3" fill="#e53935"/><rect y="13.0" width="26" height="1.3" fill="#e53935"/><rect y="15.6" width="26" height="1.3" fill="#e53935"/><rect width="11" height="9" rx="1.5" fill="#2a48e8"/><circle cx="3" cy="3" r=".9" fill="#fff"/><circle cx="7" cy="3" r=".9" fill="#fff"/><circle cx="5" cy="6" r=".9" fill="#fff"/></g></svg>`};
let AUTH={mode:'login',busy:false},OB=null;

/* ---------- 로그인 화면 ---------- */
function showAuth(msg){
 const srv=!!API_URL();const accs=Object.values(localAccounts());
 const last=(()=>{try{return localStorage.getItem('wus.lastnick')||''}catch(e){return''}})();
 $('#onb').className='onb on';document.body.style.overflow='hidden';
 $('#onb').innerHTML=`<div class="auth">
 <div class="ahero">${MASCOT('amas')}<h1>Twingle</h1><p>함께 말하며 반짝이는 영어</p></div>
 <div class="seg">${[['login','로그인'],['signup','처음이에요']].map(([k,t])=>`<button class="${AUTH.mode===k?'on':''}" data-act="amode" data-v="${k}">${t}</button>`).join('')}</div>
 <form id="authf" class="aform" autocomplete="on">
  <label class="f"><span>닉네임</span><input class="inp" name="nick" required maxlength="16" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="username" value="${esc(last)}" placeholder="1~16자"></label>
  <label class="f"><span>비밀번호</span><input class="inp" name="pw" type="password" required minlength="4" autocomplete="${AUTH.mode==='signup'?'new-password':'current-password'}" placeholder="4자 이상"></label>
  ${AUTH.mode==='signup'?`<label class="f"><span>비밀번호 확인</span><input class="inp" name="pw2" type="password" required minlength="4" autocomplete="new-password"></label>`:''}
  <div class="aerr" id="aerr">${esc(msg||'')}</div>
  <button class="btn big" id="authb">${AUTH.mode==='signup'?'계정 만들고 시작하기':'로그인'}</button>
 </form>
 ${!srv&&accs.length&&AUTH.mode==='login'?`<div class="accs"><span class="xs mu">이 기기의 계정</span><div class="row">${accs.map(a=>`<button class="chip" data-act="pickacc" data-n="${esc(a.nick)}">${esc(a.nick)}</button>`).join('')}</div></div>`:''}
 <div class="anote">${srv?'🔒 계정과 학습 기록은 구글 드라이브에 저장돼요. 아이폰·PC 어디서든 같은 닉네임으로 이어서 할 수 있어요.':'📱 지금은 계정이 이 기기에만 저장돼요. 서버를 연결하면 아이폰·PC에서 같이 쓰고 AI와 대화할 수 있어요.'}<br><button class="lnk" data-act="srvset">서버 주소 ${srv?'바꾸기':'연결하기'}</button></div>
 </div>`;
}
ACT.amode=b=>{AUTH.mode=b.dataset.v;showAuth()};
ACT.pickacc=b=>{const i=$('#authf [name=nick]');i.value=b.dataset.n;$('#authf [name=pw]').focus()};
ACT.srvset=()=>{
 openSheet(`<form id="srvf" style="display:grid;gap:14px"><div class="row" style="justify-content:space-between"><h2>서버 주소</h2><button type="button" class="chip" data-act="close">닫기</button></div>
 <p class="mu sm" style="margin:0">구글 Apps Script로 배포한 웹 앱 주소(…/exec)를 넣어요. README의 순서를 따라 만들 수 있어요. config.js에 넣어 두면 이 단계가 필요 없어요.</p>
 <input class="inp" name="u" value="${esc(API_URL())}" placeholder="https://script.google.com/macros/s/…/exec" autocapitalize="off" autocorrect="off" spellcheck="false" inputmode="url">
 <div class="row"><button class="btn">저장</button><button type="button" class="btn ghost" data-act="srvclear">이 기기에서만 쓰기</button></div></form>`);
};
ACT.srvclear=()=>{localStorage.setItem('wus.api','');closeSheet();showAuth()};
document.addEventListener('submit',async e=>{
 if(e.target.id==='srvf'){e.preventDefault();const u=new FormData(e.target).get('u').trim();if(u&&!/^https:\/\/script\.google(usercontent)?\.com\//.test(u)){toast('Apps Script 주소(https://script.google.com/…)를 넣어 주세요');return}localStorage.setItem('wus.api',u);closeSheet();if(u){try{const j=await rawApi('ping',{});toast(j.hasKey?'서버 연결 성공!':'서버는 연결됐지만 API 키가 없어요',3000)}catch(er){toast('연결 실패: '+er.message,3500)}}showAuth();return}
 if(e.target.id!=='authf')return;e.preventDefault();if(AUTH.busy)return;
 const f=new FormData(e.target),nick=(f.get('nick')||'').trim(),pw=f.get('pw')||'';
 if(AUTH.mode==='signup'&&pw!==f.get('pw2')){$('#aerr').textContent='비밀번호 확인이 달라요';return}
 AUTH.busy=true;const b=$('#authb');b.disabled=true;b.textContent='확인 중…';
 try{
  await signIn(nick,pw,AUTH.mode,f.get('inv'));
  try{localStorage.setItem('wus.lastnick',ACC.nick)}catch(er){}
  AUTH.busy=false;afterLogin(AUTH.mode==='signup');
 }catch(er){AUTH.busy=false;b.disabled=false;b.textContent=AUTH.mode==='signup'?'계정 만들고 시작하기':'로그인';$('#aerr').textContent=er.message==='noapi'?'서버 주소를 확인해 주세요':er.message}
});
function afterLogin(isNew){
 if(!S.prof||isNew&&!S.prof){startOnboarding();return}
 closeOnb();if(location.hash!=='#home')history.replaceState(null,'','#home');go();initSync();pushLoad();afterBoot();
}
function closeOnb(){$('#onb').className='onb';$('#onb').innerHTML='';document.body.style.overflow=''}
ACT.logout=()=>confirmBox('로그아웃할까요? 기록은 계정에 남아 있어요.',async()=>{if(hasAI()&&syncT){clearTimeout(syncT);syncT=0;await pushSync()}signOut();AUTH.mode='login';showAuth()});

/* ---------- 온보딩 ---------- */
const OBQ={
 self:[['zero','완전 처음이에요','A1'],['hello','인사·자기소개 정도 할 수 있어요','A1'],['daily','간단한 일상 대화를 할 수 있어요','A2'],['opinion','내 생각을 말할 수 있어요','B1'],['fluent','꽤 유창하게 말해요','B2']],
 why:[['study','🎓 유학·해외 생활 준비'],['travel','✈️ 여행'],['work','💼 회사 업무·취업'],['exam','📝 오픽·토익 스피킹·아이엘츠'],['people','💬 외국인 친구와 대화'],['hobby','🌱 취미·자기계발']],
 track:[['gen','🗣️ 일반 회화','일상·여행·사교 대화부터'],['biz','💼 비즈니스 영어','메일·전화·회의·협상 표현부터']],
 until:[['1m','1개월 안에'],['3m','3개월 안에'],['6m','6개월 안에'],['1y','1년 안에'],['slow','천천히 꾸준히']],
 mins:[[5,'5분'],[15,'15분'],[30,'30분'],[45,'45분 이상']],
 hard:['단어를 몰라서','문법이 헷갈려서','말할 기회가 없어서','듣기가 어려워서','발음이 어려워서','자신감이 없어서']
};
const PERDAY={5:8,15:20,30:34,45:48};
const NEXT={A1:'A2',A2:'B1',B1:'B2',B2:'B2 완성',bA1:'비즈니스 A2',bA2:'비즈니스 B1',bB1:'비즈니스 B2',bB2:'비즈니스 B2 완성'};
function obPlan(){
 const a=OB.a,lv0=a.rec||lvFromSelf(),lv=a.track==='biz'?'b'+lv0:lv0,n=W.filter(o=>CH[o.ci].lv===lv).length||300;
 const days=Math.max(14,Math.ceil(n/PERDAY[a.mins||15]*1.15));
 const d=new Date();d.setDate(d.getDate()+days);
 // 실제 수준 도달: 케임브리지 영어 학습 시간 기준(처음→A1 약 100시간, A1→A2 약 100, A2→B1 약 175, B1→B2 약 175)
 const hrs={A1:100,A2:100,B1:175,B2:175}[base(lv)]||100,rd=Math.ceil(hrs*60/(a.mins||15)),r=new Date();r.setDate(r.getDate()+rd);
 const mo=Math.max(1,Math.round(rd/30));
 return{lv,next:NEXT[lv],days,date:d,ds:`${d.getMonth()+1}월 ${d.getDate()}일`,hrs,realDays:rd,realMo:mo,real:r,rs:`${r.getFullYear()}년 ${r.getMonth()+1}월`};
}
const lvFromSelf=()=>((OBQ.self.find(x=>x[0]===OB.a.self)||[0,0,'A1'])[2]);
function startOnboarding(){
 OB={i:0,a:{name:S.set.name||ACC.nick,why:[],track:'',mins:15,notif:'all',ntime:'20:00',quiz:null,qi:0,qs:[],qok:{A1:0,A2:0,B1:0,B2:0}}};
 $('#onb').className='onb on';document.body.style.overflow='hidden';obDraw();
}
const OBSTEPS=['name','exp','expr','self','why','track','until','mins','goal','notif','hard','hardr','quiz','result','loading','final'];
function bubble(t,extra){return `<div class="obq">${extra||''}<div class="obav">${MASCOT()}${OB.badge?`<span class="obbadge">${esc(OB.badge)}</span>`:''}</div><div class="obb">${t}</div></div>`}
function obShell(body,btn,opt){
 opt=opt||{};const pct=Math.round(OB.i/(OBSTEPS.length-2)*100);
 $('#onb').innerHTML=`<div class="obw${opt.cls?' '+opt.cls:''}">${opt.bare?'':`<div class="obtop"><button class="obx" data-act="obquit" aria-label="닫기">${I.x}</button><div class="bar"><b style="width:${Math.min(100,pct)}%"></b></div></div>`}<div class="obbody">${body}</div>${btn===null?'':`<div class="obfoot">${btn||`<button class="btn big" data-act="obnext" id="obn">계속하기</button>`}</div>`}</div>`;
}
function obComposer(ph,chips){return `<div class="obcomp">${chips?`<div class="obchips">${chips.map(c=>`<button class="chip" data-act="obchip" data-v="${esc(c)}">${esc(c)}</button>`).join('')}</div>`:''}<form id="obcf" class="obcin"><textarea id="obt" rows="1" placeholder="${esc(ph)}"></textarea><button class="rb send" aria-label="보내기">${I.send}</button></form></div>`}
function obDraw(){
 const st=OBSTEPS[OB.i],a=OB.a;
 if(st==='name'){obShell(bubble('뭐라고 불러드릴까요?')+`<label class="f obin"><span>이름</span><input class="inp" id="obname" maxlength="20" value="${esc(a.name)}"></label>`);setTimeout(()=>{const i=$('#obname');if(i)i.focus()},50);return}
 if(st==='exp'){obShell(bubble('영어를 배운 경험은 어떻게 되시나요?'),obComposer('예) 독학으로 3개월 했어요',['처음이에요','학교에서 배운 게 전부예요','학원·과외를 다녔어요','해외에 살아 본 적 있어요']));return}
 if(st==='expr'){const t=/처음/.test(a.exp||'')?'좋아요! 처음이라도 걱정 마세요. 인사부터 차근차근 시작하면 금방 말문이 트여요.':'좋아요!\n\n이미 해 둔 경험이 큰 힘이 될 거예요. 아는 건 빠르게 넘어가고, 말하는 연습에 집중해 볼게요.';obShell(bubble(esc(t).replace(/\n/g,'<br>')));return}
 if(st==='self'){obShell(bubble('지금 영어 실력은 어느 정도라고 생각하세요?')+`<div class="obopts">${OBQ.self.map(([k,t])=>`<button class="obopt${a.self===k?' on':''}" data-act="obpick" data-k="self" data-v="${k}">${t}</button>`).join('')}</div>`,`<button class="btn big" data-act="obnext" id="obn" ${a.self?'':'disabled'}>계속하기</button>`);return}
 if(st==='why'){obShell(bubble('영어를 왜 배우세요?')+`<div class="obhint">해당되는 항목을 모두 골라 주세요</div><div class="obopts">${OBQ.why.map(([k,t])=>`<button class="obopt${a.why.includes(k)?' on':''}" data-act="obmulti" data-v="${k}">${t}</button>`).join('')}</div>`,`<button class="btn big" data-act="obnext" id="obn" ${a.why.length?'':'disabled'}>계속하기</button>`);return}
 if(st==='track'){obShell(bubble('어떤 영어부터 시작할까요? 나중에 코스에서 언제든 바꿀 수 있어요.')+`<div class="obopts">${OBQ.track.map(([k,t,d])=>`<button class="obopt${a.track===k?' on':''}" data-act="obpick" data-k="track" data-v="${k}"><b>${t}</b><span>${d}</span></button>`).join('')}</div>`,`<button class="btn big" data-act="obnext" id="obn" ${a.track?'':'disabled'}>계속하기</button>`);return}
 if(st==='until'){obShell(bubble('언제까지 준비하고 싶으세요?')+`<div class="obopts">${OBQ.until.map(([k,t])=>`<button class="obopt${a.until===k?' on':''}" data-act="obpick" data-k="until" data-v="${k}">${t}</button>`).join('')}</div>`,`<button class="btn big" data-act="obnext" id="obn" ${a.until?'':'disabled'}>계속하기</button>`);return}
 if(st==='mins'){const p=obPlan();obShell(bubble('연습이 완벽함을 만들어요. 매일 얼마나 연습할 건가요?')+`<div class="obchart">${chartSVG(p)}</div><div class="obgrid">${OBQ.mins.map(([m,t])=>`<button class="obopt c${a.mins===m?' on':''}" data-act="obmins" data-v="${m}">${t}</button>`).join('')}</div>`);return}
 if(st==='goal'){const p=obPlan();OB.badge=p.ds;obShell(`<div class="obgoal"><div class="obb big">감사합니다.<br><br>매일 ${a.mins}분이면 <b>${p.ds}</b>에 이 코스를 완주해요.<br><br>실제로 <b>${p.next}</b> 수준으로 말하려면 평균 약 ${p.hrs}시간 공부가 필요해서, 이 속도라면 <b>약 ${p.realMo}개월(${p.rs})</b> 걸려요.<div class="xs mu" style="margin-top:8px">케임브리지 영어 학습 시간 기준 · 5일마다 점검해서 속도를 맞춰 드려요</div></div><div class="cal"><div class="calh">⤴ 다음 레벨</div><div class="cald">${p.date.getDate()}일</div><div class="calm">${p.date.getMonth()+1}월</div></div>${MASCOT('obmas')}</div>`);return}
 if(st==='notif'){obShell(bubble('정한 시간에 알림을 드릴게요. 하루에 한 번씩 알림을 받으면 습관을 만드는 데 도움이 돼요.')+`<div class="obopts">${[['all','모든 알림','학습 팁 및 챌린지 포함'],['lesson','레슨 및 연속 학습 알림만',''],['none','알림 받지 않기','']].map(([k,t,s])=>`<button class="obopt${a.notif===k?' on':''}" data-act="obpick" data-k="notif" data-v="${k}"><b>${t}</b>${s?`<span>${s}</span>`:''}</button>`).join('')}</div>${a.notif!=='none'?`<label class="f obin"><span>알림 시간</span><input class="inp" type="time" id="obtime" value="${a.ntime}"></label>`:''}<div class="obhint">나중에 설정에서 바꿀 수 있어요</div>`);return}
 if(st==='hard'){obShell(bubble('영어를 유창하게 말하는 데 가장 어려운 점이 뭐라고 생각하세요?'),obComposer('예) 단어를 몰라서',OBQ.hard));return}
 if(st==='hardr'){const h=a.hard||'';const tip=/단어/.test(h)?['📚','단어는 매일 조금씩, 문장 속에서','레슨마다 새 단어 8개를 예문과 함께 배우고, 틀린 단어는 맞힐 때까지 다시 나와요. 복습 시기도 알아서 맞춰 드려요.']:/문법/.test(h)?['🧩','문법은 말하면서 익혀요','연습 탭의 문법 학습과 문법 사전으로 헷갈리는 규칙을 짧게 확인하고, AI가 내 문장을 바로 고쳐 줘요.']:/듣기/.test(h)?['🎧','귀가 트이는 리스닝','원어민 속도와 천천히 듣기를 오가며 문장을 듣고 고르는 리스닝 연습을 할 수 있어요.']:/발음/.test(h)?['🗣️','발음은 비교하며 연습','r·l, th, f·p처럼 헷갈리는 소리를 발음 구분 연습으로 듣고, 따라 말하면 일치율로 바로 확인해요.']:['💬','말할 기회는 AI와 매일','프리톡에서 카페·공항·회의 같은 상황을 골라 AI와 채팅이나 음성으로 마음껏 말해 보세요. 어색한 문장은 바로 고쳐 줘요.'];obShell(bubble('그 고민, Twingle이 도와드릴게요!')+`<div class="obcard"><div style="font-size:42px">${tip[0]}</div><b>${tip[1]}</b><p>${tip[2]}</p></div>`);return}
 if(st==='quiz'){return obQuiz()}
 if(st==='result'){const p=obPlan(),C=COURSES[p.lv];OB.badge=p.ds;obShell(bubble(`${esc(a.name)}님, 딱 맞는 코스를 찾았어요!`)+`<div class="obcard"><div>🎓</div><span class="mu">추천 시작 레벨</span><b style="font-size:26px">${lvName(p.lv)} ${C.n} 영어</b></div><div class="obcard"><div class="tuts">${[...C.tu,...ALLV.flatMap(l=>COURSES[l].tu)].filter((x,i,ar)=>ar.indexOf(x)===i).slice(0,4).map(t=>avatar(t,'')).join('')}</div><b>${esc(C.t)}</b><p>${esc(C.d)}</p></div>`);return}
 if(st==='loading'){obShell(`<div class="obload"><div class="pct" id="obpct">0%</div><div class="mu" style="font-size:20px;font-weight:800">나만의 코스 만들기</div><div class="obcheck">${MASCOT('obmas2')}<div class="ckl">${['스킬 레벨 확인','목표 세팅','코스 만드는 중'].map((t,i)=>`<div id="ck${i}"><i>✓</i>${t}</div>`).join('')}</div></div></div>`,null,{bare:1,cls:'white'});let n=0;const iv=setInterval(()=>{if(!OB||OBSTEPS[OB.i]!=='loading'){clearInterval(iv);return}n=Math.min(100,n+Math.ceil(Math.random()*6));const e=$('#obpct');if(e)e.textContent=n+'%';[25,60,92].forEach((v,i)=>{if(n>=v){const c=$('#ck'+i);if(c)c.classList.add('on')}});if(n>=100){clearInterval(iv);setTimeout(()=>{OB.i++;obDraw()},500)}},70);return}
 if(st==='final'){const p=obPlan();const cards=obCards(p);OB.ci=OB.ci||0;obShell(`<div class="obfinal"><h1>이 날짜에 코스를 완주해요<br><small style="font-size:15px;font-weight:700;color:var(--mu)">실제 ${p.next} 수준 회화까지는 약 ${p.realMo}개월</small></h1><div class="fcal"><svg viewBox="0 0 400 140" class="fline"><path d="M-10 110 C60 100 70 60 120 50 S190 70 230 60 S300 20 330 30 S380 10 420 0" fill="none" stroke="#2bb39a" stroke-width="5"/><circle cx="120" cy="50" r="8" fill="#2a9fb8"/><circle cx="330" cy="30" r="8" fill="#2bb39a"/></svg><div class="cal"><div class="cald">${p.date.getDate()}</div><div class="calm">${p.date.getMonth()+1}월</div></div></div><div class="mu" style="font-weight:800;font-size:18px">들으신 내용</div><div class="obsw" id="obsw">${cards.map(c=>`<div class="obsc"><div style="font-size:40px">${c[0]}</div><b>${esc(c[1])}</b><hr><p>${esc(c[2])}</p></div>`).join('')}</div><div class="dots" id="obdots">${cards.map((_,i)=>`<i class="${i===0?'on':''}"></i>`).join('')}</div></div>`,`<button class="btn big" data-act="obdone">결심했어요</button>`,{bare:1});const sw=$('#obsw');sw.addEventListener('scroll',()=>{const i=Math.round(sw.scrollLeft/sw.clientWidth);$$('#obdots i').forEach((d,k)=>d.classList.toggle('on',k===i))},{passive:true});return}
}
function obCards(p){
 const a=OB.a,W2={study:['🌴','해외 생활을 준비하고 있군요','집 구하기, 은행, 병원, 룸메이트 면접처럼 해외 생활에 꼭 필요한 상황을 프리톡에서 미리 연습할 수 있어요.'],travel:['✈️','여행을 계획하고 있군요','공항, 호텔, 식당, 길 묻기 같은 여행 필수 상황을 AI와 실전처럼 연습해요.'],work:['💼','일에서 영어가 필요하군요','비즈니스 코스에서 메일·전화·회의·협상 표현을 익히고, 프리톡 비즈니스 상황으로 실전처럼 연습해요.'],exam:['📝','말하기 시험을 준비하고 있군요','오픽 자기소개·경험 말하기, 아이엘츠 Part 2 스피치를 AI 시험관과 연습해요.'],people:['💬','외국인 친구와 영어로 이야기하고 싶군요','처음 만난 사람과의 대화, 약속 잡기, 데이트까지 자연스러운 표현을 연습해요.'],hobby:['🌱','새로운 언어에 도전하고 있군요','매일 조금씩, 연속 학습 불꽃을 키우면서 즐겁게 이어 가요.']};
 const c=a.why.slice(0,2).map(k=>W2[k]);
 c.push(['⏱️',`매일 ${a.mins}분 연습`,`하루 단어 카드 ${minsToN(a.mins)}장과 레슨 1개를 목표로 했어요. ${p.ds}까지 ${p.next} 수준을 목표로 함께해요.`]);
 if(a.hard)c.push(['🎯',`“${a.hard}”`,'이 고민을 줄이는 연습을 홈과 연습 탭에서 먼저 추천해 드릴게요.']);
 return c;
}
const minsToN=m=>({5:10,15:20,30:30,45:40})[m]||20;
function chartSVG(p){
 const X=t=>20+Math.min(t,90)/90*320,Y=t=>196-172*(1-Math.exp(-(t/p.days)*1.1));
 let d='',f='',s='';for(let t=0;t<=90;t+=2){d+=(t?' L':'M')+X(t).toFixed(1)+' '+Y(t).toFixed(1);s+=(t?' L':'M')+X(t).toFixed(1)+' '+(196-58*(1-Math.exp(-t/60))).toFixed(1)}
 f=d+` L${X(90)} 196 L20 196 Z`;const px=X(p.days),py=Y(Math.min(p.days,90)),ly=Y(p.days);
 return `<svg viewBox="0 0 360 230"><path d="${f}" fill="#e6f5ef"/><line x1="20" y1="${ly}" x2="${px}" y2="${ly}" stroke="#3b6b5c" stroke-width="3" stroke-dasharray="9 7"/><text x="34" y="${ly+24}" fill="#3b6b5c" font-size="14" font-weight="800">⤴ 다음 레벨</text><path d="${s}" fill="none" stroke="#3b6b5c" stroke-width="2"/><text x="300" y="${196-58*(1-Math.exp(-1.5))-10}" fill="#3b6b5c" font-size="14" font-weight="700" text-anchor="middle">혼자서</text><path d="${d}" fill="none" stroke="#4aac8c" stroke-width="4"/><circle cx="${px}" cy="${py}" r="8" fill="#4aac8c" stroke="#fff" stroke-width="3"/><g transform="translate(${Math.min(Math.max(px,70),290)} ${py-22})"><rect x="-58" y="-38" width="116" height="34" rx="12" fill="#55b59a"/><path d="M${Math.max(-50,Math.min(50,px-Math.min(Math.max(px,70),290)))-7} -4 h14 l-7 8z" fill="#55b59a"/><text y="-15" fill="#fff" font-size="17" font-weight="900" text-anchor="middle">${p.ds}</text></g><text x="20" y="222" fill="#555" font-size="14" font-weight="700">지금</text><text x="340" y="222" fill="#555" font-size="14" font-weight="700" text-anchor="end">3개월</text></svg>`;
}
function obQuiz(){
 const a=OB.a;
 if(!a.qs.length){const pick=(l)=>shuf(W.filter(o=>CH[o.ci].lv===l&&o.t!=='p'&&o.ko&&o.ko.length<16)).slice(0,2);a.qs=[...pick('A1'),...pick('A2'),...pick('B1'),...pick('B2')];a.qi=0}
 if(a.qi>=a.qs.length){const q=a.qok;let lv='A1';if(q.A1>=2&&q.A2>=1)lv='A2';if(lv==='A2'&&q.A2>=2&&q.B1>=1)lv='B1';if(lv==='B1'&&q.B1>=2&&q.B2>=1)lv='B2';const sl=lvFromSelf();a.rec=LVS.indexOf(sl)>LVS.indexOf(lv)+1?LVS[LVS.indexOf(lv)+1]:lv;a.quiz=q;OB.i++;obDraw();return}
 const o=a.qs[a.qi],opts=shuf([o,...distract(o,'ko',3)]);
 obShell(bubble(a.qi===0?'마지막으로 짧게 실력을 확인해 볼게요. 뜻을 골라 주세요!':`${a.qi+1} / ${a.qs.length}`)+`<div class="obqw"><div class="obword">${dispH(o)} ${spkBtn(disp(o))}</div><div class="obopts">${opts.map(x=>`<button class="obopt" data-act="obqa" data-id="${x.id}">${esc(x.ko)}</button>`).join('')}<button class="obopt ghost" data-act="obqa" data-id="">잘 모르겠어요</button></div></div>`,`<button class="btn big ghost" data-act="obqskip">테스트 건너뛰기</button>`);
}
ACT.obqa=b=>{const a=OB.a,o=a.qs[a.qi];const ok=b.dataset.id===o.id;if(ok)a.qok[CH[o.ci].lv]++;$$('.obopt').forEach(x=>{x.disabled=true;if(x.dataset.id===o.id)x.classList.add('ok');else if(x===b)x.classList.add('no')});setTimeout(()=>{a.qi++;obQuiz()},ok?450:900)};
ACT.obqskip=()=>{OB.a.rec=lvFromSelf();OB.i++;obDraw()};
ACT.obnext=()=>{
 const st=OBSTEPS[OB.i],a=OB.a;
 if(st==='name'){const v=($('#obname').value||'').trim();if(!v){toast('이름을 넣어 주세요');return}a.name=v}
 if(st==='notif'){const t=$('#obtime');if(t)a.ntime=t.value||'20:00';if(a.notif!=='none'&&pushState()==='default'){pushAsk()}}
 OB.i++;obDraw();
};
ACT.obpick=b=>{OB.a[b.dataset.k]=b.dataset.v;obDraw()};
ACT.obmulti=b=>{const w=OB.a.why,v=b.dataset.v;const i=w.indexOf(v);if(i>=0)w.splice(i,1);else w.push(v);obDraw()};
ACT.obmins=b=>{OB.a.mins=+b.dataset.v;obDraw()};
ACT.obchip=b=>{const t=$('#obt');t.value=b.dataset.v;t.focus()};
ACT.obquit=()=>confirmBox('처음 설정을 건너뛸까요? 기본 설정(왕초보 코스, 하루 20장)으로 시작해요.',()=>{OB.a.rec=OB.a.rec||lvFromSelf();finishOb()});
document.addEventListener('submit',e=>{if(e.target.id!=='obcf')return;e.preventDefault();const v=($('#obt').value||'').trim();if(!v){toast('한 줄만 적어 주세요');return}const st=OBSTEPS[OB.i];if(st==='exp')OB.a.exp=v;if(st==='hard')OB.a.hard=v;OB.i++;obDraw()});
document.addEventListener('keydown',e=>{if(e.target.id==='obt'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();$('#obcf').requestSubmit()}});
ACT.obdone=()=>finishOb();
function finishOb(){
 const a=OB.a,p=obPlan();
 S.prof={exp:a.exp||'',self:a.self||'',why:a.why,track:a.track||'gen',until:a.until||'',mins:a.mins,notif:a.notif,ntime:a.ntime,hard:a.hard||'',quiz:a.quiz,rec:p.lv,goal:p.date.toISOString().slice(0,10),next:p.next,created:today()};
 S.set.name=a.name||ACC.nick;S.set.lv=p.lv;S.set.n=minsToN(a.mins);S.set.ts=Date.now();
 save();OB=null;closeOnb();history.replaceState(null,'','#home');go();initSync();pushSync();afterBoot();
 toast(`${S.set.name}님의 코스가 준비됐어요!`);
}
