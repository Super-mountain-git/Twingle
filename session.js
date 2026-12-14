/* Twingle 영어 — 카드 세션 엔진 · 레슨 활동 */
'use strict';
let SE=null,TM=null,REC=null;
function openSes(kind,items,meta){
 if(!items.length){toast('풀 문제가 없어요');return}
 SE={kind,q:items,i:0,miss:{},first:new Set(),seen:new Set(),t0:Date.now(),ans:0,ok:0,spoken:0,good:0,meta:meta||{},lt:{A1:[0,0],A2:[0,0],B1:[0,0],B2:[0,0]}};
 $('#ses').classList.add('on');document.body.style.overflow='hidden';
 drawQ();
}
function closeSes(){clearT();stopRec();$('#ses').classList.remove('on');SE=null;if(!$('#lsn').classList.contains('on'))document.body.style.overflow='';if(curL)openLesson(curL.id);else render()}
function clearT(){if(TM){cancelAnimationFrame(TM.raf);TM=null}}
function stopRec(){if(REC){try{REC.abort()}catch(e){}REC=null}}
function startT(sec){
 clearT();const el=$('#tmr');if(!el)return;const t0=performance.now(),ms=sec*1000;
 const tick=n=>{if(!TM)return;const left=Math.max(0,ms-(n-t0));el.style.setProperty('--p',left/ms);el.dataset.s=Math.ceil(left/1000);el.style.setProperty('--tc',left<2000?'var(--bad)':'var(--pri)');if(left<=0){TM=null;answer(false,'time');return}TM.raf=requestAnimationFrame(tick)};
 TM={raf:requestAnimationFrame(tick)};
}
function shell(inner,foot){
 const pct=Math.min(100,SE.i/Math.max(SE.q.length,1)*100);
 $('#ses').innerHTML=`<div class="shd"><button class="x" data-act="sclose" aria-label="닫기">✕</button><div class="bar"><b style="width:${pct}%"></b></div><button class="x" data-act="sset" aria-label="학습 설정">${I.sliders}</button></div><div class="sbody"><div class="sin">${inner}</div></div>${foot?`<div class="sfoot">${foot}</div>`:''}`;
}
function distract(o,field,n){
 const sn=x=>/[.?!]$/.test(x.w);const pool=W.filter(x=>x.id!==o.id&&x.ko&&x.t===o.t&&sn(x)===sn(o)&&x[field]!==o[field]&&isBiz(CH[x.ci].lv)===isBiz(CH[o.ci].lv));
 const same=pool.filter(x=>CH[x.ci].lv===CH[o.ci].lv);
 const src=same.length>20?same:pool;const out=[];const used=new Set([field==='ko'?o.ko:disp(o)]);
 let g=0;while(out.length<n&&g++<300){const x=rnd(src);const k=field==='ko'?x.ko:disp(x);if(!used.has(k)){used.add(k);out.push(x)}}
 return out;
}
function clozeTok(o){if(o.c)return o.c;const t=o.ex.split(/\s+/).map(x=>x.replace(/[.,!?;:„“"]/g,''));return t.find(x=>norm(x).startsWith(norm(o.w.split(' ').pop()).slice(0,4)))||''}
function hiKo(exk,ko){const keys=ko.split(/[,;·/()]/).map(x=>x.trim().replace(/(하다|되다|이다|다)$/,'')).filter(x=>x.length>=1).sort((a,b)=>b.length-a.length);const e=esc(exk);for(const k of keys){const kk=esc(k);if(kk&&e.includes(kk))return e.replace(kk,`<b class="hk">${kk}</b>`)}return e}
function mkItem(o){
 const lb=o.ci!=null&&CH[o.ci]?base(CH[o.ci].lv):'B1';
 let dir=S.set.dir==='mix'?(Math.random()<(lb==='A1'?.7:.5)?'d2k':'k2d'):S.set.dir;
 let k=S.set.mode==='mix'?(Math.random()<({A1:.9,A2:.75,B1:.6,B2:.45}[lb]||.6)?'mc':'ty'):S.set.mode==='type'?'ty':'mc';
 if(o.w.split(' ').length>3)k='mc';
 if(k==='ty')dir='k2d';
 return{o,k,dir};
}
const UML='';
const tinH=ph=>`<input class="tin" id="tin" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" lang="en" enterkeyhint="done" placeholder="${esc(ph)}">`;
function drawQ(){
 clearT();stopRec();
 if(SE.i>=SE.q.length)return summary();
 const it=SE.q[SE.i],o=it.o;SE.cur=it;SE.locked=false;
 const miss=o.id?SE.miss[o.id]||0:0;
 const tag=miss?`<span class="pill" style="background:color-mix(in srgb,var(--bad) 14%,var(--bg));color:var(--bad)">다시 · ${miss}번 틀림</span>`:`<span class="pill">${o.ci!=null&&CH[o.ci]?(isBiz(CH[o.ci].lv)?'💼 '+base(CH[o.ci].lv):CH[o.ci].lv)+' · '+(/[.?!]$/.test(o.w)?'문장':TY[o.t]):esc(it.tag||'')}</span>`;
 if(it.k==='intro'){
  shell(`<div class="nvh"><span class="nvi">${I.book}</span>새로운 어휘</div>
  <div class="nvc"><div class="nvw">${spkBtn(disp(o))}<div><div class="w">${dispH(o)}</div><div class="k">${esc(o.ko)}</div></div></div><div class="nvd"></div><p>${esc(koExp(o))}</p><div class="mu sm">[${esc(hangul(disp(o)))}] · ${esc(o.en)}</div>${STT_OK?`<div class="imic"><button class="mic-sm" data-act="intmic" id="intmic" aria-label="단어 말하기">${I.mic}</button><div><b class="sm" id="intst">눌러서 단어를 말해 보세요</b><div class="heard" id="heard" hidden></div></div></div>`:''}${o.exf?'':`<div class="nvex"><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div style="flex:1"><b>${esc(o.ex)}</b><div class="mu sm">${esc(o.exk)}</div></div>${spkBtn(o.ex)}</div></div>`}</div>`,`<button class="btn big" data-act="introok" id="nextb">계속하기</button>`);
  say(disp(o));return;
 }
 if(it.k==='match'){
  if(!it.L){it.L=shuf(it.ws.map(o=>o.id));it.R=shuf(it.ws.map(o=>o.id));it.done=new Set();it.selL=null;it.selR=null;it.bad=new Set()}
  const cell=(side,id)=>{const w=WID[id];const d=it.done.has(id);return `<button class="mt${d?' done':''}" data-act="mtap" data-s="${side}" data-id="${esc(id)}"${d?' disabled':''}>${side==='L'?esc(shortKo(w.ko)):esc(disp(w))}</button>`};
  shell(`<div class="fbt">의미가 일치하도록 짝을 지으세요</div><div class="mu sm" style="margin:-4px 0 14px">영어 카드를 누르면 발음이 들려요</div><div class="mtg">${it.L.map((id,j)=>cell('L',id)+cell('R',it.R[j])).join('')}</div><div id="fb"></div>`);
  return}
 if(it.k==='aintro'){const x=it.x;
  shell(`<div class="nvh"><span class="nvi" style="font-weight:900;font-size:18px">Aa</span>새로운 글자</div>
  <div class="nvc"><div class="alhero"><b>${esc(x[0])}</b>${x[1]?spkBtn(x[1]):''}</div><div class="alname">[${esc(x[2])}]</div><div class="nvd"></div><p>${esc(x[5])}</p>${STT_OK?`<div class="imic"><button class="mic-sm" data-act="intmic" id="intmic" aria-label="말하기">${I.mic}</button><div><b class="sm" id="intst">눌러서 예시 단어 “${esc(x[3])}”를 말해 보세요</b><div class="heard" id="heard" hidden></div></div></div>`:''}<div class="nvex"><div class="row" style="flex-wrap:nowrap;align-items:center"><div style="flex:1"><b style="font-size:20px">${esc(x[3])}</b><div class="mu sm">${esc(x[4])} · [${esc(hangul(x[3]))}]</div></div>${spkBtn(x[3])}</div></div></div>`,`<button class="btn big" data-act="introok" id="nextb">계속하기</button>`);
  say(x[1]||x[3]).then(()=>{if(x[1]&&SE&&SE.cur===it)say(x[3],{queue:1})});return}
 if(it.k==='aspell'){
  const sw=(it.a?it.a.split('/')[0]+' ':'')+it.w;
  shell(`<div class="fbt">듣고 받아쓰기</div><div class="fbc" style="padding-bottom:24px"><div class="lsn"><button class="lbig" data-act="asplay" aria-label="다시 듣기">${I.spk}</button><button class="chip" data-act="asslow">🐢 천천히</button></div><div class="fbk" style="text-align:center">단어를 듣고 철자를 써 보세요${it.ko?`<br><b style="color:var(--tx)">뜻: ${esc(it.ko)}</b>`:''}<div class="xs mu" style="margin-top:6px">대소문자 상관없어요</div></div></div>
  <form id="tf" style="display:grid;gap:10px;margin-top:16px">${tinH('들은 단어')}${UML}<button class="btn big">확인</button></form><div id="fb"></div>`);
  say(sw);return}
 if(it.k==='blank3'||it.k==='gq'||it.k==='listen'||it.k==='mp'||it.k==='apick'){
  let sent,trans,opts,title,extra='';
  if(it.k==='blank3'){title='빈칸 채우기';if(!it.opts){const pool=distract(o,'w',6).filter(x=>x.t===o.t);it.opts=shuf([o.c,...shuf(pool).map(x=>clozeTok(x)).filter(t=>t&&t!==o.c).slice(0,2)]);while(it.opts.length<3)it.opts.push(rnd(W).w.split(' ')[0])}
   const parts=o.ex.split(o.c);sent=`${esc(parts[0])}<span class="blk" id="blk"></span>${esc(parts.slice(1).join(o.c))}`;trans=hiKo(o.exk,o.ko);opts=it.opts}
  else if(it.k==='gq'){title='문법 · '+esc(it.g[2]);const q=it.q;const ps=q[0].split('___');sent=ps.map((p,i)=>esc(p)+(i<ps.length-1?`<span class="blk"${i===0?' id="blk"':''}></span>`:'')).join('');trans=`<span class="mu">${esc(it.g[3])}</span>`;opts=q[1]}
  else if(it.k==='listen'){title='듣고 고르기';if(!it.opts)it.opts=shuf([o.ex,...shuf(W.filter(x=>x.ex!==o.ex&&CH[x.ci].lv===CH[o.ci].lv&&Math.abs(x.ex.length-o.ex.length)<25)).slice(0,2).map(x=>x.ex)]);sent=`<div class="lsn"><button class="lbig" data-act="lplay" aria-label="다시 듣기">${I.spk}</button><button class="chip" data-act="lslow">🐢 천천히</button></div>`;trans='<span class="mu">들은 문장을 골라 주세요</span>';opts=it.opts}
  else if(it.k==='apick'){title='듣고 고르기';sent=`<div class="lsn"><button class="lbig" data-act="applay" aria-label="다시 듣기">${I.spk}</button></div>`;trans=`<span class="mu">${it.x[1]?'들린 글자를':'들린 단어에 들어 있는 소리를'} 골라 주세요</span>`;opts=it.opts}
  else{title='발음 구분';const m=it.m;if(!it.say)it.say=Math.random()<.5?0:1;sent=`<div class="lsn"><button class="lbig" data-act="mpplay" aria-label="다시 듣기">${I.spk}</button><button class="chip" data-act="mpslow">🐢 천천히</button></div>`;trans=`<span class="mu">${esc(m[4])}</span>`;opts=[m[0],m[2]];extra=`<div class="mpk">${[[m[0],m[1]],[m[2],m[3]]].map(([w,k])=>`<span><b>${esc(w)}</b> ${esc(k)}</span>`).join('')}</div>`}
  it.sel=null;
  shell(`<div class="fbt">${title}</div><div class="fbc"><div class="fbs">${sent}</div><div class="fbk">${trans}</div>${it.k==='blank3'||it.k==='gq'?`<button class="bkm${isSaved(o.ex||'')?' on':''}" data-act="bkm" aria-label="문장 저장">${isSaved(o.ex||'')?I.markf:I.mark}</button>`:''}</div>${extra}<div class="fbo">${opts.map((x,j)=>`<button class="fopt" data-act="fsel" data-j="${j}">${esc(x)}</button>`).join('')}</div><div id="fb"></div>`,`<button class="btn big" data-act="fchk" id="fchk" disabled>확인하기</button>`);
  if(it.k==='listen')say(o.ex);if(it.k==='mp')say(it.m[it.say*2]);if(it.k==='apick')say(it.x[1]||it.x[3]);
  return;
 }
 if(it.k==='mc'||it.k==='lt'){
  const dir=it.k==='lt'?'d2k':it.dir;
  if(!it.opts)it.opts=shuf([o,...distract(o,dir==='d2k'?'ko':'w',3)]);
  const pr=dir==='d2k'?`<div class="q">${dispH(o)}</div><div class="hint">[${esc(hangul(disp(o)))}]</div>${spkBtn(disp(o))}`:`<div class="q ko">${esc(o.ko)}</div><div class="hint">영어로 고르세요</div>`;
  shell(`<div class="qtop">${tag}${it.k==='lt'?'':`<div class="timer" id="tmr" data-s="${S.set.tc}"></div>`}</div><div class="prompt">${pr}</div><div class="opts">${it.opts.map((x,j)=>`<button class="opt" data-act="pick" data-id="${x.id}"><kbd>${j+1}</kbd><span>${dir==='d2k'?esc(x.ko):dispH(x)}</span></button>`).join('')}</div><div id="fb"></div>`);
  if(it.k!=='lt')startT(S.set.tc);
  if(dir==='d2k'&&it.k!=='lt')speak(disp(o));
 }else if(it.k==='ty'){
  shell(`<div class="qtop">${tag}<div class="timer" id="tmr" data-s="${S.set.tt}"></div></div><div class="prompt"><div class="q ko">${esc(o.ko)}</div><div class="hint">영어로 쓰세요${o.t==='v'?' · to는 써도 되고 안 써도 돼요':''}</div></div>
  <form id="tf" style="display:grid;gap:10px">${tinH(o.w[0]+'…')}${UML}<button class="btn big">확인</button></form><div id="fb"></div>`);
  $('#tin').focus();startT(S.set.tt);
 }else if(it.k==='cloze'){
  const tok=o.c;const parts=o.ex.split(tok);it.rev=it.rev||1;
  shell(`<div class="qtop">${tag}<div class="row" style="gap:6px">${spkBtn(o.ex)}<button class="chip" data-act="hint">힌트</button></div></div><div class="prompt"><div class="sent">${esc(parts[0])}<span class="gap" id="gap">${esc(tok.slice(0,it.rev)+'_'.repeat(tok.length-it.rev))}</span>${esc(parts.slice(1).join(tok))}</div><div class="hint">${esc(o.exk)}</div><div class="hint">뜻: ${esc(o.ko)}</div></div>
  <form id="tf" style="display:grid;gap:10px">${tinH(tok[0]+'_'.repeat(tok.length-1))}${UML}<button class="btn big">확인</button></form><div id="fb"></div>`);
  $('#tin').focus();
 }else if(it.k==='art'){
  shell(`<div class="qtop">${tag}<div class="timer" id="tmr" data-s="${S.set.tc}"></div></div><div class="prompt"><div class="q">${esc(o.w)}</div><div class="hint">${esc(o.ko)}</div></div><div class="artb">${['der','die','das'].map(a=>`<button class="art ${a}" data-act="artp" data-a="${a}">${a}</button>`).join('')}</div><div id="fb"></div>`);
  startT(S.set.tc);
 }else if(it.k==='order'){
  const toks=o.ex.split(/\s+/);it.toks=it.toks||shuf(toks.map((t,j)=>({t,j})));it.built=[];
  shell(`<div class="qtop">${tag}<span class="sm mu">순서대로 눌러 문장을 만드세요</span></div><div class="prompt"><div class="q ko" style="font-size:20px">${esc(o.exk)}</div></div><div class="built" id="built"></div><div class="chips" id="pool">${it.toks.map((x,j)=>`<button class="wchip" data-act="chip" data-j="${j}">${esc(x.t)}</button>`).join('')}</div><div id="fb"></div>`,`<button class="btn big" data-act="ordchk">확인</button>`);
 }else if(it.k==='say'){
  shell(`<div class="qtop"><span class="pill">${esc(it.tag||'말하기')}</span>${STT_OK?`<button class="chip" data-act="saymic" id="saymic">${I.mic} 말하기</button>`:''}</div><div class="prompt"><div class="q ko" style="font-size:22px">${esc(o.k)}</div><div class="hint">영어로 소리 내어 말한 뒤 확인하세요</div></div><textarea id="sayin" lang="de" autocapitalize="sentences" placeholder="${STT_OK?'말하기 버튼을 누르거나 직접 써 보세요':'키보드의 🎤 받아쓰기로 말하거나 써 보세요 (선택)'}" style="min-height:90px"></textarea><div id="fb"></div>`,`<button class="btn big" data-act="sayshow">정답 확인</button>`);
 }else if(it.k==='rep'){
  shell(`<div class="qtop"><span class="pill" style="background:color-mix(in srgb,var(--red) 14%,var(--bg));color:var(--red)">따라 말하기</span>${spkBtn(o.de)}</div>
  <div class="prompt"><div class="sent">${esc(o.de)}</div><div class="hint">${esc(o.ko)}</div><div class="hint">[${esc(hangul(o.de))}]</div></div>
  ${STT_OK?`<button class="mic-big" data-act="repmic" id="repmic" aria-label="말하기">${I.mic}</button><div class="sm mu" style="text-align:center" id="repst">버튼을 누르고 문장을 말해 보세요</div>`:`<div class="row" style="flex-wrap:nowrap"><input class="inp" id="repin" lang="de" placeholder="키보드 🎤 받아쓰기로 말하기" autocomplete="off"><button class="btn" data-act="repchk">확인</button></div><div class="xs mu">이 브라우저는 음성 인식을 지원하지 않아요. 영어 키보드에서 🎤를 눌러 말하면 받아써져요.</div>`}
  <div class="heard" id="heard" hidden></div><div id="fb"></div>`,`<div class="row" style="flex-wrap:nowrap"><button class="btn ghost" style="flex:1" data-act="repskip">건너뛰기</button></div>`);
  say(o.de);
 }
}
function answer(ok,why,pickedId){
 if(!SE||SE.locked)return;SE.locked=true;clearT();
 const it=SE.cur,o=it.o;SE.ans++;
 if(it.k==='lt'){const l=CH[o.ci].lv;SE.lt[l][1]++;if(ok)SE.lt[l][0]++;}
 $$('.artb button').forEach(b=>{if(b.dataset.a===o.a)b.classList.add('ok');b.disabled=true});
 $$('.opt').forEach(b=>{if(b.dataset.id===o.id)b.classList.add('ok');else if(b.dataset.id===pickedId)b.classList.add('no');b.disabled=true});
 const sent=['cloze','order','blank3','listen'].includes(it.k);
 if(ok){
  if(!SE.miss[o.id]){SE.first.add(o.id);SE.ok++}SE.seen.add(o.id);
  if(it.k!=='lt')speak(sent?o.ex:disp(o));
  const fb=$('#fb');
  if(fb)fb.innerHTML=`<div class="fb ok"><h3>정답이에요!</h3><div class="ans">${sent?esc(o.ex):dispH(o)}</div>${it.k==='lt'?'':`<div class="mu sm">[${esc(hangul(sent?o.ex:disp(o)))}] · ${esc(sent?o.exk:o.ko)}</div>`}</div>`;
  const tf=$('#tf');if(tf)tf.style.display='none';
  if(it.k==='lt'||S.set.auto){setTimeout(()=>{if(SE&&SE.cur===it){SE.i++;drawQ()}},it.k==='lt'?450:(it.k==='mc'||it.k==='art'?800:1300))}else setFoot();
  return;
 }
 if(it.k==='lt'){setTimeout(()=>{if(SE&&SE.cur===it){SE.i++;drawQ()}},900);const fb=$('#fb');if(fb)fb.innerHTML=`<div class="fb no"><h3>정답: ${esc(o.ko)}</h3></div>`;return}
 const m=SE.miss[o.id]=(SE.miss[o.id]||0)+1;SE.seen.add(o.id);
 const sb=$('.sin');if(sb){sb.classList.remove('shake');void sb.offsetWidth;sb.classList.add('shake')}
 const head=why==='time'?'시간 초과!':'아쉬워요!';const tf=$('#tf');if(tf)tf.style.display='none';
 const ansT=sent?`<div class="ans">${esc(o.ex)} ${spkBtn(o.ex)}</div>`:`<div class="ans">${dispH(o)} ${spkBtn(disp(o))}</div><div class="mu">${esc(o.ko)}</div>`;
 $('#fb').innerHTML=`<div class="fb no"><h3>${head} 맞힐 때까지 다시 나와요</h3>${ansT}${expBlock(o,m)}</div>`;
 let copy={...it,opts:null,rev:it.k==='cloze'?Math.min((it.rev||1)+1,Math.max(1,o.c.length-1)):it.rev};
 // 같은 단어를 2번 넘게 틀리면 더 쉬운 형식(뜻 고르기)으로 다시 내요
 if(m>=2&&o.ci!=null&&['ty','cloze','blank3','listen','order'].includes(it.k))copy={o,k:'mc',dir:'d2k'};
 SE.q.splice(Math.min(SE.i+3,SE.q.length),0,copy);
 setFoot();
 $('#fb').scrollIntoView({behavior:'smooth',block:'nearest'});
}
function setFoot(extra){let f=$('.sfoot');if(!f){f=document.createElement('div');f.className='sfoot';$('#ses').appendChild(f)}f.innerHTML=(extra||'')+'<button class="btn big" data-act="next" id="nextb">다음</button>';$('#nextb').focus({preventScroll:true})}
function applySRS(ids){
 const t=dayNo();
 for(const id of ids){if(!WID[id])continue;const p=P(id)||{b:0,d:t,w:0,s:0,st:0};const m=SE.miss[id]||0;
  if(m===0){p.b=Math.min(6,(p.b||0)+1);p.d=t+INT[p.b]}else{p.b=1;p.d=t+1;p.w+=m}
  p.s=(p.s||0)+1;setP(id,p)}
}
function summary(){
 clearT();stopRec();
 const mins=Math.max(1,Math.round((Date.now()-SE.t0)/60000));
 const close=`<div class="shd"><button class="x" data-act="sclose">✕</button></div>`;
 if(SE.kind==='lt'){
  const r=SE.lt;const rec=r.A1[0]<4?'A1':r.A2[0]<4?'A2':r.B1[0]<4?'B1':'B2';
  $('#ses').innerHTML=`${close}<div class="sbody"><div class="sin sum"><div class="mu">추천 코스</div><div class="bigv">${rec}</div><b style="font-size:22px">${COURSES[rec].n} 코스부터 시작해요</b><div class="kv" style="grid-template-columns:repeat(4,1fr)">${LVS.map(l=>`<div><b>${r[l][0]}/${r[l][1]}</b><span class="sm mu">${l}</span></div>`).join('')}</div><button class="btn big" data-act="ltset" data-v="${rec}">${rec} 코스로 시작하기</button></div></div>`;
  return;
 }
 if(SE.kind==='ck')return ckSummary();
 const ids=[...SE.seen].filter(id=>WID[id]),allIds=[...SE.seen];
 if(['word','cloze','art','order','l0','l2'].includes(SE.kind))applySRS(ids);
 const d=dayRec();const nc=['rep','say','l1','l3','gram','listen','mp'].includes(SE.kind);d.n+=nc?0:SE.ans;d.c+=nc?0:SE.ok;d.m+=mins;d.s=(d.s||0)+SE.spoken;
 const acc=allIds.length?Math.round([...SE.first].length/allIds.length*100):100;
 const L=SE.meta.L;
 if(L){
  const r=S.les[L.id]=S.les[L.id]||{a:[0,0,0,0]};r.a=r.a||[0,0,0,0];
  const ai=SE.meta.act;const wasDone=lesDone(L);r.a[ai]=1;
  if(ai===0)r.c0=acc;if(ai===2)r.c2=acc;if(ai===1)r.sp=(r.sp||0)+SE.spoken;
  const nowDone=lesDone(L);
  if(nowDone){const avg=((r.c0??100)+(r.c2??100))/2;r.st=Math.max(r.st||0,avg>=90?3:avg>=70?2:1)}
  if(nowDone&&!wasDone)d.l=(d.l||0)+1;
  save();
  if(nowDone&&!wasDone)return lessonDone(L,r);
  const names=['오늘의 수업','스피킹 연습','상황별 응용 연습','실전 대화'];const nx=r.a.findIndex(x=>!x);
  $('#ses').innerHTML=`${close}<div class="sbody"><div class="sin sum"><div style="font-size:48px">${['📘','🎙️','🧩','💬'][ai]}</div><h2 style="font-size:25px">${names[ai]} 완료!</h2>
  <div class="kv">${ai===1||ai===3?`<div><b>${SE.good}/${SE.q.length}</b><span class="sm mu">통과한 문장</span></div><div><b>${SE.spoken}</b><span class="sm mu">말한 단어</span></div>`:`<div><b>${ids.length}</b><span class="sm mu">단어</span></div><div><b>${acc}%</b><span class="sm mu">한 번에 정답</span></div>`}<div><b>${mins}분</b><span class="sm mu">학습 시간</span></div></div>
  ${nx>=0?`<button class="btn big" data-act="lnext" data-i="${nx}">다음: ${names[nx]}</button>`:''}<button class="btn big ghost" data-act="sclose">레슨으로</button></div></div>`;
  return;
 }
 save();
 if(SE.kind==='say'||SE.kind==='rep'){$('#ses').innerHTML=`${close}<div class="sbody"><div class="sin sum"><div style="font-size:48px">🗣️</div><h2 style="font-size:26px">Great speaking!</h2><div class="kv"><div><b>${SE.q.length}</b><span class="sm mu">문장</span></div><div><b>${SE.spoken}</b><span class="sm mu">말한 단어</span></div><div><b>${mins}분</b><span class="sm mu">학습 시간</span></div></div><button class="btn big" data-act="sclose">닫기</button></div></div>`;return}
 const wl=ids.filter(id=>SE.miss[id]).map(id=>WID[id]);
 $('#ses').innerHTML=`${close}<div class="sbody"><div class="sin sum">
 <div style="font-size:48px">${acc>=80?'🎉':'💪'}</div><h2 style="font-size:26px">${acc>=80?'Awesome job!':'Good job!'}</h2><div class="mu">${streak()}일 연속 학습 중</div>
 <div class="kv"><div><b>${allIds.length}</b><span class="sm mu">${{gram:'문법 문제',listen:'들은 문장',mp:'발음 문제'}[SE.kind]||'학습한 카드'}</span></div><div><b>${acc}%</b><span class="sm mu">한 번에 정답</span></div><div><b>${mins}분</b><span class="sm mu">학습 시간</span></div></div>
 ${wl.length?`<div style="width:100%;text-align:left"><h3 style="margin:10px 0 4px">틀린 단어 · 내일 다시 나와요</h3><div class="wlist">${wl.map(wRow).join('')}</div></div>`:''}
 <button class="btn big" data-act="sclose">완료</button></div></div>`;
}
function lessonDone(L,r){
 const spoken=r.sp||0,tot=L.al?L.al.it.length:L.words.length;
 const good=Math.round(tot*((r.c0??100)+(r.c2??100))/200);
 $('#ses').innerHTML=`<div class="shd"><button class="x" data-act="sclose">✕</button></div><div class="sbody"><div class="sin sum">
 <h1 style="font-size:34px;line-height:1.15">레슨<br>완료</h1><div class="starsbig">${[1,2,3].map(k=>`<i class="${k<=r.st?'on':''}">★</i>`).join('')}</div>
 <div class="row" style="justify-content:center;gap:34px"><div><b style="font-size:30px">${good}/${tot}</b><div class="xs mu">훌륭한 답변</div></div><div><b style="font-size:30px">${spoken}</b><div class="xs mu">말한 단어</div></div></div>
 <p class="mu" style="margin:0">${esc(L.title)} ${L.al?'글자':'단어'} ${tot}개를 익혔어요. ${streak()}일 연속 학습 중!</p>
 <button class="btn big" data-act="lnextles">다음 레슨</button><button class="btn big ghost" data-act="sclose">레슨으로</button></div></div>`;
 try{say(r.st===3?'Excellent!':'Good job!')}catch(e){}
}

/* ---------- lesson activities ---------- */
ACT.lact=b=>startAct(curL,+b.dataset.i);
ACT.lnext=b=>{const L=SE&&SE.meta.L;$('#ses').classList.remove('on');SE=null;startAct(L,+b.dataset.i)};
/* 아직 뜻·예문이 없는 단어는 시작 전에 AI로 채워요 (한 번 채우면 모두 같이 써요) */
/* 단계별 문제 구성
   A1: 단어 카드 → 뜻 고르기(한→영 위주) → 4개마다 짝 맞추기, 마지막에 전체 짝 맞추기
   A2: 카드 → 고르기·빈칸 → 4개마다 짝 맞추기
   B1: 카드 → 빈칸·고르기 → 예문 듣고 고르기
   B2: 카드 → 빈칸·영어로 쓰기 → 예문 듣고 고르기 */
/* ---------- 처음 5일 · 5일 점검 ---------- */
const actDay=x=>x&&(x.n||x.t||x.l||x.s||x.g);
const studyDays=()=>Object.keys(S.days).filter(k=>actDay(S.days[k])).sort();
const CKN=5;
function ckState(){S.ck=S.ck||{last:0,mode:'normal',hist:[],t0:0};return S.ck}
const firstDays=()=>studyDays().length<CKN;          // 처음 5일
const slowMode=()=>ckState().mode==='slow';          // 점검 60% 미만 → 다음 5일은 천천히
function ckDue(){const c=ckState(),n=studyDays().length;
 if(n-c.last>=CKN+3){c.hist.push({d:today(),lv:S.set.lv,skip:1});c.last=n;c.mode='normal';save();toast('5일 점검을 3일 동안 미뤄서 이번 점검은 넘어갔어요');return false}
 return n-c.last>=CKN}
/* 지난 5일 동안 배운 단어 */
function ckWords(){const c=ckState(),days=studyDays(),from=days[c.last]||today();const t0=Date.parse(from+'T00:00:00');
 return W.filter(o=>{const p=P(o.id);return p&&p.t>=t0&&o.ko})}
ACT.ckstart=async()=>{
 let ws=shuf(ckWords());const lv=S.set.lv,b=base(lv);
 if(ws.length<8)ws=ws.concat(shuf((LORDER[lv]||[]).filter(lesDone).flatMap(L=>L.words).filter(o=>o.ko&&!ws.includes(o)))).slice(0,15);
 ws=ws.slice(0,15);if(ws.length<5){toast('점검할 단어가 아직 부족해요. 레슨을 조금 더 해 주세요');return}
 const m=matchSets(ws.slice(0,5),5),rest=ws.slice(5),items=[...m];
 rest.forEach((o,i)=>{const hasEx=!o.exf&&o.ex&&o.ex.split(/\s+/).length>=3;
  const k=i%4===0&&hasEx?'listen':i%4===1&&o.c&&!o.exf?'blank3':(b==='B1'||b==='B2')&&i%4===2&&o.w.split(' ').length<=3?'ty':'mc';
  items.push(k==='mc'?{o,k,dir:i%2?'k2d':'d2k'}:k==='ty'?{o,k,dir:'k2d'}:{o,k})});
 openSes('ck',items,{ck:1});
};
function ckFinish(score){
 const c=ckState(),n=studyDays().length,res=score>=85?'up':score>=60?'keep':'more';
 c.hist.push({d:today(),lv:S.set.lv,score,res});c.hist=c.hist.slice(-40);c.last=n;c.mode=res==='more'?'slow':res==='up'?'fast':'normal';
 // 틀린 단어는 다음 5일 동안 복습에 더 자주
 const t=dayNo();for(const id in SE.miss){const p=P(id);if(p){p.d=t;setP(id,p)}}
 save();return res;
}
/* 점수 좋으면: 지금 단원의 남은 레슨을 끝낸 걸로 하고 다음 단원으로 */
ACT.ckskip=()=>{const cur=curLesson(),u=cur.unit;u.ls.forEach(L=>{const r=S.les[L.id]=S.les[L.id]||{a:[0,0,0,0]};r.a=[1,1,1,r.a&&r.a[3]?1:0];r.skip=1});save();closeSes();toast("다음 단원으로 넘어갔어요!")};
ACT.cknextlv=()=>{const nx={A1:'A2',A2:'B1',B1:'B2',bA1:'bA2',bA2:'bB1',bB1:'bB2'}[S.set.lv];if(!nx)return;S.set.lv=nx;S.set.ts=Date.now();save();closeSes();toast(lvName(nx)+' 단계로 올라갔어요!')};
function ckSummary(){
 const ids=[...SE.seen].filter(id=>WID[id]);const score=ids.length?Math.round([...SE.first].filter(id=>WID[id]).length/ids.length*100):0;
 applySRS(ids);const d=dayRec();d.n+=SE.ans;d.c+=SE.ok;d.m+=Math.max(1,Math.round((Date.now()-SE.t0)/60000));
 const res=ckFinish(score),lv=S.set.lv,Ls=LORDER[lv]||[],dn=Ls.filter(lesDone).length;
 const nextLv={A1:'A2',A2:'B1',B1:'B2',bA1:'bA2',bA2:'bB1',bB1:'bB2'}[lv];
 const msg=res==='up'?['🚀','아주 잘했어요!','다음 단원으로 넘어가도 좋아요. 앞으로 5일은 새 단어를 조금 더 많이 드릴게요.']
  :res==='keep'?['👍','좋아요, 이 속도로 가요','틀린 단어는 다음 5일 복습에 더 자주 나와요.']
  :['🌱','조금 더 다져 볼게요','다음 5일은 새 단어를 절반으로 줄이고, 틀린 단어와 짝 맞추기 위주로 복습해요.'];
 $('#ses').innerHTML=`<div class="shd"><button class="x" data-act="sclose">✕</button></div><div class="sbody"><div class="sin sum"><div style="font-size:48px">${msg[0]}</div><div class="mu">5일 점검</div><div class="bigv">${score}%</div><h2 style="font-size:24px">${msg[1]}</h2><p class="mu" style="text-align:center">${msg[2]}</p>
 ${res==='up'?`<button class="btn big" data-act="ckskip">다음 단원으로 넘어가기</button>${nextLv&&dn>=Ls.length*.8?`<button class="btn big ghost" data-act="cknextlv">${lvName(nextLv)} 단계로 올라가기</button>`:''}`:''}
 <button class="btn big ${res==='up'?'ghost':''}" data-act="sclose">확인</button></div></div>`;
}
function lessonMix(ws,lv){
 const b=(firstDays()||slowMode())?'A1':base(lv),items=[];const hasEx=o=>!o.exf&&o.ex&&o.ex.split(/\s+/).length>=3;
 for(let k=0;k<ws.length;k+=2){
  const g=ws.slice(k,k+2);g.forEach(o=>items.push({o,k:'intro'}));
  g.forEach((o,j)=>{const n=k/2+j;
   if(b==='A1')items.push({o,k:'mc',dir:n%3===2?'k2d':'d2k'});
   else if(b==='A2')items.push(o.c&&!o.exf&&n%2===0?{o,k:'blank3'}:{o,k:'mc',dir:n%2?'k2d':'d2k'});
   else if(b==='B1')items.push(o.c&&!o.exf&&n%3!==2?{o,k:'blank3'}:{o,k:'mc',dir:'k2d'});
   else items.push(o.c&&!o.exf&&n%2===0?{o,k:'blank3'}:o.w.split(' ').length<=3?{o,k:'ty',dir:'k2d'}:{o,k:'mc',dir:'k2d'});
  });
  if((b==='A1'||b==='A2')&&(k+2)%4===0){const m=matchSets(ws.slice(Math.max(0,k-2),k+2),5);if(m.length)items.push(m[0])}
 }
 if(b==='A1'){const m=matchSets(shuf(ws.slice()),5);if(m.length)items.push(m[0]);shuf(ws.filter(hasEx)).slice(0,2).forEach(o=>items.push({o,k:'listen'}))}
 if(b==='B1'||b==='B2')shuf(ws.filter(hasEx)).slice(0,2).forEach(o=>items.push({o,k:'listen'}));
 return items;
}
/* 레슨 시작 전: 뜻이 없는 단어만 최대 3초 기다리고, 예문·영영 뜻은 뒤에서 채워요 */
async function readyWords(ws){
 const noKo=ws.filter(o=>!o.ko);
 if(hasAI()){
  const bg=ws.filter(needFill);
  const p=bg.length?fillWords(bg).catch(()=>0):Promise.resolve(0);
  if(noKo.length&&noKo.length>=ws.length/2){toast('단어 뜻을 불러오고 있어요…',2500);await Promise.race([p,new Promise(r=>setTimeout(r,3000))])}
 }
 return ws.filter(o=>o.ko);
}
ACT.lnextles=()=>{const L=SE&&SE.meta.L;$('#ses').classList.remove('on');SE=null;const n=LORDER[L.lv][LORDER[L.lv].indexOf(L)+1];if(n){openLesson(n.id)}else{ACT.lclose();toast('코스의 마지막 레슨이에요!')}};
async function startAct(L,i){
 if(!L)return;const ws=L.al?L.words:await readyWords(L.words);
 if(!L.al&&!ws.length){toast('이 레슨 단어를 준비하지 못했어요. 서버 연결을 확인해 주세요',3500);return}
 if(L.al){
  const X=L.al.it,disp0=X.map(x=>x[0]);
  if(i===0){const items=[];for(let k=0;k<X.length;k+=3){const g=X.slice(k,k+3);g.forEach(x=>items.push({o:{id:'ai'+L.k+x[0]},k:'aintro',x}));shuf(g).forEach(x=>items.push({o:{id:'ap'+L.k+x[0]},k:'apick',x,opts:shuf([x[0],...shuf(disp0.filter(d=>d!==x[0])).slice(0,2)])}))}openSes('l0',items,{L,act:0})}
  else if(i===1)openSes('l1',X.map(x=>({o:{id:'ar'+L.k+x[0],de:x[3],ko:x[4]+' · '+x[2]},k:'rep'})),{L,act:1});
  else if(i===2){const fb=X.filter(x=>/^[\p{L}]+$/u.test(x[3])).map(x=>({w:x[3],a:'',ko:x[4]}));openSes('l2',spellSet(8,fb).map(x=>({o:{id:'as'+x.w},k:'aspell',...x})),{L,act:2})}
  else{if(hasAI())openChat({mode:'lesson',L});else openSes('l3',(L.al.sp?X:X.slice(0,6)).map(x=>({o:{id:'ad'+x[3]},de:x[3],k:'rep',o:{id:'ad'+x[3],de:L.k===5?x[3]:`${x[3]}. ${spellOut(x[3]).replace(/, /g,' ')}`.slice(0,80),ko:x[4]}})),{L,act:3})}
  return;
 }
 if(i===0){
  openSes('l0',lessonMix(ws,L.lv),{L,act:0});
 }else if(i===1){
  openSes('l1',ws.map(o=>({o:{id:'r'+o.id,de:o.ex,ko:o.exk},k:'rep'})),{L,act:1});
 }else if(i===2){
  const cz=ws.filter(o=>o.c).map(o=>({o,k:'cloze'}));
  const od=shuf(ws.filter(o=>{const n=o.ex.split(/\s+/).length;return n>=3&&n<=9&&!o.c})).concat(shuf(ws.filter(o=>{const n=o.ex.split(/\s+/).length;return n>=3&&n<=9}))).slice(0,2).map(o=>({o,k:'order'}));
  const items=[...cz,...od.filter(x=>!cz.some(c=>c.o===x.o&&false))];
  const sy=shuf(ws).slice(0,2).map(o=>({o:{id:'s'+o.id,k:o.exk,d:o.ex},k:'say',tag:'한국어 → 영어'}));
  openSes('l2',[...shuf(items),...sy],{L,act:2});
 }else{
  if(hasAI())openChat({mode:'lesson',L});
  else openSes('l3',ws.slice(0,6).map(o=>({o:{id:'d'+o.id,de:o.ex,ko:o.exk},k:'rep'})),{L,act:3});
 }
}
function markAct3(L,turns,spoken){
 const r=S.les[L.id]=S.les[L.id]||{a:[0,0,0,0]};r.a=r.a||[0,0,0,0];r.a[3]=1;r.sp=(r.sp||0)+spoken;save();
}

/* ---------- builders ---------- */
/* 오늘 카드: 복습할 단어 먼저, 나머지는 현재 코스 순서대로 새 단어 */
function newWords(n,lv){lv=lv||S.set.lv;const out=[];for(const L of LORDER[lv]||[]){for(const o of L.words){if(!learned(o))out.push(o);if(out.length>=n)return out}}return out}
function plan(n){const md=ckState().mode;const nn=md==='slow'?Math.ceil(n/2):md==='fast'?Math.round(n*1.3):n;const rev=due().filter(o=>isBiz(CH[o.ci].lv)===isBiz(S.set.lv)).slice(0,Math.ceil(nn/2));return{rev,nw:newWords(Math.max(2,nn-rev.length))}}
async function startDaily(){const pl=plan(S.set.n);pl.nw=await readyWords(pl.nw);const all=shuf([...pl.rev,...pl.nw]);const items=all.map(mkItem);if(!items.length){toast('오늘 할 카드가 없어요');return}
 if(firstDays()||slowMode()||['A1','A2'].includes(base(S.set.lv))){const ms=matchSets(all,5);ms.forEach((m,k)=>items.splice(Math.min(items.length,(k+1)*6+k),0,m))}
 openSes('word',items)}
function pool(filter,n,ci){
 let base=ci!=null?(BY[ci]||[]).filter(filter):W.filter(o=>learned(o)&&filter(o));
 if(base.length<n&&ci==null){const extra=curLesson().unit.ls.flatMap(l=>l.words).concat(newWords(60)).filter(o=>filter(o)&&!base.includes(o));base=base.concat(extra)}
 return shuf([...new Set(base)]).slice(0,n);
}
ACT.start=()=>startDaily();
ACT.cloze=b=>{const ci=b.dataset.ci!=null?+b.dataset.ci:null;closeSheet();openSes('cloze',pool(o=>!!o.c,Math.min(S.set.n,15),ci).map(o=>({o,k:'cloze'})))};
/* 비즈니스 표현 카드: 복습할 것 + 현재 비즈니스 코스의 새 표현 */
ACT.bizq=async()=>{const lv=isBiz(S.set.lv)?S.set.lv:'bA1';const t=dayNo();const d=W.filter(o=>isBiz(CH[o.ci].lv)&&learned(o)&&P(o.id).d<=t);let nw=await readyWords(newWords(Math.max(5,Math.min(S.set.n,15)-d.length),lv));openSes('word',shuf([...d.slice(0,8),...nw]).slice(0,Math.min(S.set.n,15)).map(mkItem))};
ACT.order=()=>openSes('order',pool(o=>{const n=o.ex.split(/\s+/).length;return n>=4&&n<=9},10).map(o=>({o,k:'order'})));
ACT.speak1=()=>openSes('say',shuf(T1).slice(0,8).map(([k,d],i)=>({o:{id:'t1-'+i,k,d},k:'say',tag:'약속·계획 잡기'})));
ACT.repsav=b=>{
 const kind=b&&b.dataset.v;let src=S.saved.filter(x=>!kind||(x.k||'s')===kind).slice(0,12).map(x=>({id:'sv'+x.id,de:x.de,ko:x.ko&&x.k!=='fix'?x.ko:''}));
 if(src.length<4)src=src.concat(pool(o=>{const n=o.ex.split(/\s+/).length;return n>=3&&n<=10},10-src.length).map(o=>({id:'r'+o.id,de:o.ex,ko:o.exk})));
 openSes('rep',src.map(o=>({o,k:'rep'})));
};
ACT.starq=()=>{const ws=W.filter(o=>{const p=P(o.id);return p&&p.st});openSes('word',shuf(ws).slice(0,S.set.n).map(mkItem))};
ACT.ltest=()=>{closeSheet();const pick=(l,n)=>shuf(W.filter(o=>CH[o.ci].lv===l&&o.ko)).slice(0,n);openSes('lt',[...pick('A1',5),...pick('A2',5),...pick('B1',5),...pick('B2',5)].map(o=>({o,k:'lt'})))};
ACT.ltset=b=>{S.set.lv=isBiz(S.set.lv)?'b'+b.dataset.v:b.dataset.v;S.set.home='course';S.set.ts=Date.now();save();curL=null;closeSes();location.hash='home';scrolledCur=false;render()};
ACT.themego=b=>{const ci=+b.dataset.ci;closeSheet();const ws=BY[ci]||[];const t=dayNo();const dueT=ws.filter(o=>{const p=P(o.id);return p&&p.d<=t});const nw=ws.filter(o=>!learned(o));let items=[...dueT.slice(0,Math.ceil(S.set.n/2)),...nw].slice(0,S.set.n);if(items.length<S.set.n)items=items.concat(shuf(ws.filter(o=>!items.includes(o))).slice(0,S.set.n-items.length));openSes('word',shuf(items).map(mkItem))};
ACT.rev=()=>openSes('word',due().slice(0,S.set.n).map(mkItem));
ACT.wrongs=()=>{const ws=W.filter(o=>{const p=P(o.id);return p&&p.w>0}).sort((x,y)=>P(y.id).w-P(x.id).w).slice(0,S.set.n);openSes('word',shuf(ws).map(mkItem))};


/* ---------- 빈칸·문법·리스닝·발음 카드 ---------- */
/* 짝 맞추기: 한국어 ↔ 영어. 영어 카드를 누르면 발음, 맞으면 사라지고 틀리면 흔들려요 */
const shortKo=k=>String(k||'').split(/[,;]/)[0].trim().slice(0,14);
ACT.mtap=b=>{
 if(!SE)return;const it=SE.cur;if(!it||it.k!=='match')return;
 const side=b.dataset.s,id=b.dataset.id;if(it.done.has(id))return;
 if(side==='R')say(disp(WID[id]));
 if(side==='L')it.selL=it.selL===id?null:id;else it.selR=it.selR===id?null:id;
 $$('.mt').forEach(x=>x.classList.toggle('sel',(x.dataset.s==='L'&&x.dataset.id===it.selL)||(x.dataset.s==='R'&&x.dataset.id===it.selR)));
 if(!it.selL||!it.selR)return;
 const L=it.selL,R=it.selR;it.selL=it.selR=null;SE.ans++;
 const els=$$('.mt').filter(x=>(x.dataset.s==='L'&&x.dataset.id===L)||(x.dataset.s==='R'&&x.dataset.id===R));
 if(L===R){
  it.done.add(L);SE.seen.add(L);if(!SE.miss[L]&&!it.bad.has(L)){SE.first.add(L);SE.ok++}
  els.forEach(x=>{x.classList.remove('sel');x.classList.add('ok');setTimeout(()=>{x.classList.add('done');x.disabled=true},380)});
  if(it.done.size===it.ws.length){const fb=$('#fb');if(fb)fb.innerHTML='<div class="fb ok"><h3>모두 맞혔어요!</h3></div>';setTimeout(()=>{if(SE&&SE.cur===it){SE.i++;drawQ()}},700)}
 }else{
  it.bad.add(L);SE.miss[L]=(SE.miss[L]||0)+1;SE.seen.add(L);
  els.forEach(x=>{x.classList.remove('sel');x.classList.add('no');setTimeout(()=>x.classList.remove('no'),450)});
  const sb=$('.mtg');if(sb){sb.classList.remove('shake');void sb.offsetWidth;sb.classList.add('shake')}
 }
};
/* 단어 목록 → 짝 맞추기 카드 (뜻이 겹치지 않는 3~5개씩) */
function matchSets(ws,size){
 size=size||5;const out=[];let cur=[];
 for(const o of ws){if(!o.ko||o.w.split(' ').length>3)continue;if(cur.some(x=>shortKo(x.ko)===shortKo(o.ko)||x.w===o.w))continue;cur.push(o);if(cur.length===size){out.push(cur);cur=[]}}
 if(cur.length>=3)out.push(cur);
 return out.map((ws,k)=>({o:{id:'mt'+k+ws[0].id},k:'match',ws}));
}
ACT.fsel=b=>{if(!SE||SE.locked)return;const it=SE.cur;it.sel=+b.dataset.j;$$('.fopt').forEach(x=>x.classList.toggle('sel',x===b));const bl=$('#blk');if(bl&&(it.k==='blank3'||it.k==='gq')){bl.textContent=b.textContent;bl.classList.add('fill')}const c=$('#fchk');if(c)c.disabled=false;if(it.k==='mp')say(it.m[it.sel*2])};
ACT.fchk=()=>{
 if(!SE||SE.locked)return;const it=SE.cur;if(it.sel==null)return;
 const right=j=>it.k==='apick'?it.opts[j]===it.x[0]:it.k==='gq'?j===it.q[2]:it.k==='mp'?j===it.say:it.k==='blank3'?it.opts[j]===it.o.c:it.opts[j]===it.o.ex;
 const ok=right(it.sel);
 $$('.fopt').forEach((x,j)=>{x.disabled=true;if(right(j))x.classList.add('ok');else if(j===it.sel)x.classList.add('no')});
 const bl=$('#blk');if(bl&&it.k==='blank3'){bl.textContent=it.o.c;bl.classList.add(ok?'ok':'no')}
 if(it.k==='blank3'){answer(ok,'wrong');return}
 SE.locked=true;SE.ans++;const id=it.o.id;SE.seen.add(id);
 if(ok){if(!SE.miss[id]){SE.first.add(id);SE.ok++}}else{SE.miss[id]=(SE.miss[id]||0)+1;SE.q.splice(Math.min(SE.i+3,SE.q.length),0,{...it,sel:null,opts:it.k==='listen'?null:it.opts,say:null})}
 const d=dayRec();let body='';
 if(it.k==='gq'){if(ok)S.gq[it.g[0]]=(S.gq[it.g[0]]||0)+1;d.g=(d.g||0)+1;const full=it.q[0].split('___');const ans=it.q[1][it.q[2]].split(' / ');const sen=full.map((p,i)=>p+(i<full.length-1?(ans[i]||ans[0]).replace(/^–$/,''):'')).join('').replace(/\s+/g,' ');body=`<div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div class="ans" style="font-size:20px;flex:1">${esc(sen)}</div>${spkBtn(sen)}</div><div class="exp"><span class="tag">해설</span><div>${esc(it.q[3])}</div></div>`;speak(sen)}
 else if(it.k==='listen'){d.ss=(d.ss||0)+1;body=`<div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div class="ans" style="font-size:20px;flex:1">${esc(it.o.ex)}</div>${spkBtn(it.o.ex)}</div><div class="mu">${esc(it.o.exk)}</div>`}
 else if(it.k==='apick'){const x=it.x;body=`<div class="row" style="flex-wrap:nowrap"><div class="ans" style="flex:1">${esc(x[0])} <span class="mu" style="font-size:16px">[${esc(x[2])}]</span></div>${spkBtn(x[1]||x[3])}</div><div class="mu">${esc(x[3])} · ${esc(x[4])}</div>`}
 else{const m=it.m;body=`<div>들린 단어: <b>${esc(m[it.say*2])}</b> (${esc(m[it.say*2+1])})</div><div class="row">${[0,1].map(j=>`<button class="chip" data-act="say" data-t="${esc(m[j*2])}">${I.spk} ${esc(m[j*2])}</button>`).join('')}</div>`}
 save();
 $('#fb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><h3>${ok?'정답이에요!':'아쉬워요! 나중에 다시 나와요'}</h3>${body}</div>`;
 setFoot();
};
ACT.bkm=b=>{const it=SE&&SE.cur;if(!it)return;let de,ko;if(it.k==='gq'){const ans=it.q[1][it.q[2]].split(' / ');const f=it.q[0].split('___');de=f.map((p,i)=>p+(i<f.length-1?(ans[i]||ans[0]):'')).join('');ko=it.g[2]}else{de=it.o.ex;ko=it.o.exk}const on=saveSentence(de,ko,'학습','s');b.classList.toggle('on',on);b.innerHTML=on?I.markf:I.mark;toast(on?'좋아하는 문장에 담았어요':'저장을 취소했어요')};
ACT.lplay=()=>{if(SE)say(SE.cur.o.ex)};
ACT.lslow=()=>{if(SE)say(SE.cur.o.ex,{rate:.7})};
ACT.mpplay=()=>{if(SE)say(SE.cur.m[SE.cur.say*2])};
ACT.mpslow=()=>{if(SE)say(SE.cur.m[SE.cur.say*2],{rate:.6})};
ACT.sset=()=>{
 const seg=(k,opts)=>`<div class="seg">${opts.map(([v,t])=>`<button class="${S.set[k]===v?'on':''}" data-act="ssv" data-k="${k}" data-v="${v}">${t}</button>`).join('')}</div>`;
 openSheet(`<div style="display:grid;gap:14px"><div class="row" style="justify-content:space-between"><h2>학습 설정</h2><button class="chip" data-act="close">닫기</button></div>
 <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">발음 자동 재생</span>${seg('voice',[[1,'켜기'],[0,'끄기']])}</div>
 <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">말하기 속도</span>${seg('rate',[[.8,'천천히'],[.95,'보통'],[1.05,'빠르게']])}</div>
 <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">고르기 제한 시간</span>${seg('tc',[[5,'5초'],[7,'7초'],[10,'10초']])}</div>
 <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">쓰기 제한 시간</span>${seg('tt',[[10,'10초'],[15,'15초'],[20,'20초']])}</div>
 <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">정답이면 자동으로 다음</span>${seg('auto',[[1,'켜기'],[0,'끄기']])}</div>
 <p class="xs mu" style="margin:0">제한 시간은 다음 카드부터 적용돼요.</p></div>`);
};
ACT.ssv=b=>{S.set[b.dataset.k]=+b.dataset.v;S.set.ts=Date.now();save();ACT.sset()};
ACT.gstart=()=>{
 const li=Math.max(1,LVS.indexOf(S.set.lv));const T=GRAM.filter(g=>LVS.indexOf(g[1])<=li);
 const all=shuf(T.flatMap(g=>g[6].map((q,i)=>({g,q,i})))).sort((a,b)=>(S.gq[a.g[0]]||0)-(S.gq[b.g[0]]||0));
 openSes('gram',shuf(all.slice(0,S.set.gn)).map(x=>({o:{id:'g-'+x.g[0]+'-'+x.i},k:'gq',g:x.g,q:x.q})));
};
ACT.gquiz=b=>{const g=GRAM.find(x=>x[0]===b.dataset.id);openSes('gram',g[6].map((q,i)=>({o:{id:'g-'+g[0]+'-'+i},k:'gq',g,q})))};
ACT.estart=()=>{
 const lv=S.set.lv,E=W.filter(o=>o.t==='p');const t=dayNo();
 const d=E.filter(o=>{const p=P(o.id);return p&&p.d<=t}),nw=E.filter(o=>!learned(o)).sort((a,b)=>(CH[a.ci].lv===lv?0:1)-(CH[b.ci].lv===lv?0:1));
 openSes('word',shuf([...d.slice(0,6),...nw].slice(0,Math.min(S.set.n,15))).map(mkItem));
};
ACT.lstart=()=>{
 const ok=o=>{const n=o.ex.split(/\s+/).length;return n>=3&&n<=12};
 let src=W.filter(o=>learned(o)&&ok(o));if(src.length<10)src=src.concat(curLesson().unit.ls.flatMap(l=>l.words).filter(ok));
 openSes('listen',shuf([...new Set(src)]).slice(0,10).map(o=>({o:{...o,id:'ls'+o.id},k:'listen'})));
};
function startMP(){openSes('mp',shuf(MP).slice(0,10).map(m=>({o:{id:'mp-'+m[0]},k:'mp',m})))}


ACT.applay=()=>{if(SE)say(SE.cur.x[1]||SE.cur.x[3])};
ACT.asplay=()=>{const c=SE&&SE.cur;if(c)say((c.a?c.a.split('/')[0]+' ':'')+c.w)};
ACT.asslow=()=>{const c=SE&&SE.cur;if(c)say(c.w,{rate:.55})};
/* 오늘 공부한 단어(최근 것부터)로 받아쓰기 문제를 만들고, 모자라면 fb로 채워요 */
function todayWords(){
 const d0=new Date();d0.setHours(0,0,0,0);const t0=d0.getTime(),out=[];
 for(const id in S.p){const p=P(id),o=WID[id];if(!p||!o||p.t<t0)continue;if(!/^[\p{L}-]{2,18}$/u.test(o.w))continue;out.push({w:o.w,a:o.a||'',ko:o.ko||'',t:p.t})}
 return out.sort((a,b)=>b.t-a.t);
}
function spellSet(n,fb){const seen=new Set(),r=[];for(const x of [...shuf(todayWords().slice(0,20)),...shuf(fb||[])]){const k=x.w.toLowerCase();if(seen.has(k))continue;seen.add(k);r.push(x);if(r.length>=n)break}return r}
const spellRaw=s=>String(s).replace(/^\s*(der|die|das)\s+/i,'').toLowerCase().replace(/\s+/g,'').normalize('NFC');
const spellNorm=s=>norm(String(s).replace(/^\s*(der|die|das)\s+/i,'')).replace(/ /g,'');
function gradeSpell(v){
 const it=SE.cur,exact=spellRaw(v)===spellRaw(it.w),ok=exact||spellNorm(v)===spellNorm(it.w);
 SE.locked=true;SE.ans++;const id=it.o.id;SE.seen.add(id);
 if(ok){if(!SE.miss[id]){SE.first.add(id);SE.ok++}}else{SE.miss[id]=(SE.miss[id]||0)+1;SE.q.splice(Math.min(SE.i+3,SE.q.length),0,{...it})}
 const tf=$('#tf');if(tf)tf.style.display='none';
 $('#fb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><h3>${ok?(exact?'정답이에요!':'정답이에요! 원래 철자는 이렇게 써요'):'아쉬워요! 나중에 다시 나와요'}</h3><div class="row" style="flex-wrap:nowrap"><div class="ans" style="flex:1">${it.a?`<span class="art ${esc(it.a.split('/')[0])}">${esc(it.a)}</span> `:''}${esc(it.w)}</div>${spkBtn((it.a?it.a.split('/')[0]+' ':'')+it.w)}</div>${it.ko?`<div class="mu">${esc(it.ko)}</div>`:''}${!ok?`<div class="mu">내가 쓴 답: ${esc(v)}</div>`:''}</div>`;
 chime(ok);setFoot();
}
/* ---------- session actions ---------- */
ACT.sclose=()=>{if(SE&&SE.kind!=='lt'&&SE.ans>0&&SE.i<SE.q.length&&!SE.meta.L){confirmBox('지금까지 푼 카드만 저장하고 나갈까요?',()=>{SE.q=SE.q.slice(0,SE.i);summary()})}else closeSes()};
ACT.pick=b=>{if(!SE||SE.locked)return;answer(b.dataset.id===SE.cur.o.id,'wrong',b.dataset.id)};
ACT.artp=b=>{if(!SE||SE.locked)return;const ok=SE.cur.o.a===b.dataset.a;b.classList.add(ok?'ok':'no');answer(ok,'wrong')};
ACT.next=()=>{if(SE){SE.i++;drawQ()}};
ACT.introok=()=>{if(SE){stopRec();SE.i++;drawQ()}};
ACT.uml=b=>{const i=$('#tin');if(i){i.value+=b.dataset.c;i.focus()}};
ACT.hint=()=>{const it=SE.cur;it.rev=Math.min((it.rev||1)+1,it.o.c.length-1);$('#gap').textContent=it.o.c.slice(0,it.rev)+'_'.repeat(it.o.c.length-it.rev)};
ACT.chip=b=>{const it=SE.cur;it.built.push(+b.dataset.j);b.classList.add('used');drawBuilt()};
ACT.unchip=b=>{const it=SE.cur;const j=it.built.splice(+b.dataset.k,1)[0];$(`#pool [data-j="${j}"]`).classList.remove('used');drawBuilt()};
function drawBuilt(){const it=SE.cur;$('#built').innerHTML=it.built.map((j,k)=>`<button class="wchip" data-act="unchip" data-k="${k}">${esc(it.toks[j].t)}</button>`).join('')}
ACT.ordchk=()=>{if(!SE||SE.locked)return;const it=SE.cur;const s=it.built.map(j=>it.toks[j].t).join(' ');answer(s===it.o.ex,'wrong')};
ACT.saymic=b=>{
 if(REC){REC.stop();return}
 const ta=$('#sayin');const base=ta.value;b.classList.add('on');b.innerHTML=I.mic+' 듣는 중…';
 REC=listen({onPart:t=>{ta.value=(base+' '+t).trim()},onEnd:()=>{REC=null;b.classList.remove('on');b.innerHTML=I.mic+' 말하기'},onErr:m=>toast(m,3500)});
 if(!REC){b.classList.remove('on');b.innerHTML=I.mic+' 말하기';toast('음성 인식을 시작할 수 없어요')}
};
ACT.sayshow=()=>{
 if(!SE||SE.locked)return;SE.locked=true;stopRec();const it=SE.cur;const said=($('#sayin').value||'').trim();let sc='';
 if(said){const m=matchScore(it.o.d,said);SE.spoken+=m.words;sc=`<div class="score" style="color:${m.pct>=70?'var(--ok)':'var(--bad)'}">내 문장과 ${m.pct}% 일치</div><div class="heard">${heardHTML(it.o.d,m.marks)}</div>`;if(m.pct>=70)SE.good++}
 SE.seen.add(it.o.id);SE.ans++;
 $('#fb').innerHTML=`<div class="fb ok"><h3>모범 답안</h3><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div class="ans" style="font-size:20px;flex:1">${esc(it.o.d)}</div>${spkBtn(it.o.d)}</div>${sc}</div>`;
 speakNow(it.o.d);setFoot();
};
ACT.repmic=b=>{
 if(REC){REC.stop();return}
 if(SE.locked)return;
 const it=SE.cur,h=$('#heard'),st=$('#repst');h.hidden=false;h.textContent='…';b.classList.add('on');st.textContent='듣고 있어요 — 다 말하면 잠시 멈추세요';
 REC=listen({onPart:t=>{h.textContent=t},onEnd:t=>{REC=null;b.classList.remove('on');if(!t){st.textContent='잘 안 들렸어요. 다시 눌러 말해 보세요';h.hidden=true;return}repGrade(t)},onErr:m=>{st.textContent=m}});
 if(!REC){b.classList.remove('on');st.textContent='음성 인식을 시작할 수 없어요'}
};
ACT.intmic=b=>{
 if(REC){REC.stop();return}
 const it=SE&&SE.cur;if(!it||(it.k!=='intro'&&it.k!=='aintro')||it.done)return;const al=it.k==='aintro',o=al?{w:it.x[3]}:it.o,full=al?it.x[3]:disp(o),h=$('#heard'),st=$('#intst');
 h.hidden=false;h.textContent='…';b.classList.add('on');st.textContent='듣고 있어요…';
 REC=listen({onPart:t=>{h.textContent=t},onEnd:t=>{REC=null;b.classList.remove('on');if(!t){st.textContent='잘 안 들렸어요. 다시 눌러 말해 보세요';h.hidden=true;return}
  const a=matchScore(o.w,t),f=matchScore(full,t),ok=a.pct>=70||f.pct>=70||(al&&letterHit(it.x,t));it.tries=(it.tries||0)+1;SE.spoken+=a.words;
  h.innerHTML=(ok&&al&&f.pct<70&&a.pct<70?`<span class="hit">${esc(it.x[0])}</span>`:heardHTML(full,f.marks))+`<div class="xs mu" style="margin-top:4px">들린 말: ${esc(t)}</div>`;chime(ok);
  if(ok){it.done=true;st.innerHTML='<span style="color:var(--ok)">✓ 좋아요!</span>';setTimeout(()=>{if(SE&&SE.cur===it){SE.i++;drawQ()}},1000)}
  else{st.textContent=it.tries>=2?'괜찮아요! 다시 들어 보고 말하거나 계속하기를 눌러요':'조금 달라요. 다시 눌러 말해 보세요';if(it.tries>=2)say(full)}
 },onErr:m=>{st.textContent=m;b.classList.remove('on')}});
 if(!REC){b.classList.remove('on');st.textContent='음성 인식을 시작할 수 없어요'}
};
const LNAME={a:'a ay eh hey',b:'b be bee',c:'c see sea she',d:'d dee the',e:'e ee',f:'f ef',g:'g gee jee',h:'h aitch age eh',i:'i eye aye hi',j:'j jay',k:'k kay okay',l:'l el elle',m:'m em',n:'n en and',o:'o oh owe',p:'p pee pea',q:'q queue cue',r:'r are our',s:'s es ess yes',t:'t tea tee',u:'u you yu',v:'v vee we',w:'w double you',x:'x ex',y:'y why',z:'z zee zed'};
function letterHit(x,said){const L=norm(x[0]);if(!L||L.length>2)return false;const ws=norm(said).split(' ');return ws.length<=3&&ws.some(w=>w===L||(LNAME[L]||'').split(' ').includes(w))}
ACT.repchk=()=>{const v=($('#repin').value||'').trim();if(v)repGrade(v)};
function repGrade(said){
 const it=SE.cur;const m=matchScore(it.o.de,said);it.tries=(it.tries||0)+1;
 SE.spoken+=m.words;
 const h=$('#heard');h.hidden=false;h.innerHTML=heardHTML(it.o.de,m.marks)+`<div class="xs mu" style="margin-top:6px">들린 문장: ${esc(said)}</div>`;
 const ok=m.pct>=70;
 $('#fb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><h3>${ok?(m.pct>=95?'완벽해요! 발음이 훌륭해요':'좋아요! 잘 말했어요'):'조금만 더! 빨간 단어를 다시 말해 보세요'}</h3><div class="score">일치율 ${m.pct}%</div></div>`;
 chime(ok);{const st=$('#repst');if(st)st.textContent=ok?'✓ 다음으로 넘어가요':''}
 if(ok){if(it.tries===1)SE.first.add(it.o.id);SE.good++;SE.seen.add(it.o.id);SE.ans++;SE.locked=true;setFoot();setTimeout(()=>{if(SE&&SE.cur===it){SE.i++;drawQ()}},1100)}
 else if(it.tries>=3){SE.seen.add(it.o.id);SE.ans++;SE.locked=true;setFoot();setTimeout(()=>{if(SE&&SE.cur===it)say(it.o.de)},500)}
 else{const st=$('#repst');if(st)st.textContent='마이크를 다시 눌러 말해 보세요 ('+it.tries+'/3)'}
}
ACT.repskip=()=>{if(!SE)return;stopRec();SE.seen.add(SE.cur.o.id);SE.i++;drawQ()};

document.addEventListener('submit',e=>{if(e.target.id==='tf'){e.preventDefault();if(!SE||SE.locked)return;const v=$('#tin').value;const it=SE.cur;if(!v.trim())return;if(it.k==='aspell'){$('#tin').blur();gradeSpell(v);return}const ok=it.k==='cloze'?norm(v)===norm(it.o.c):typedOk(v,it.o);$('#tin').blur();answer(ok,'wrong')}});
document.addEventListener('keydown',e=>{
 if(!SE||!$('#ses').classList.contains('on'))return;
 if(e.key==='Escape'){ACT.sclose();return}
 const ae=document.activeElement;const typing=ae&&(ae.tagName==='INPUT'||ae.tagName==='TEXTAREA');
 if(e.key==='Enter'&&$('#nextb')&&!typing){e.preventDefault();$('#nextb').click();return}
 if(!SE.locked&&/^[1-4]$/.test(e.key)&&!typing){const o=$$('.opt')[+e.key-1];if(o)o.click()}
});

/* ---------- boot ---------- */
async function boot(){
 const msg=$('#loadmsg');
 try{
  const pr=fetch('pron.json',{cache:'no-cache'}).then(r=>r.json()).then(j=>{PRONW=j}).catch(()=>{});
  const r=await fetch('words.json',{cache:'no-cache'});const rd=r.body&&r.body.getReader?r.body.getReader():null;let txt;
  if(rd){const parts=[];let got=0;const dec=new TextDecoder();for(;;){const {done,value}=await rd.read();if(done)break;got+=value.length;parts.push(dec.decode(value,{stream:true}));if(msg)msg.textContent=`단어 불러오는 중… ${Math.round(got/1024)} KB`}parts.push(dec.decode());txt=parts.join('')}else txt=await r.text();
  const j=JSON.parse(txt);CH=j.ch;
  W=j.w.map(r=>({id:r[0],ci:r[1],ti:r[2],a:null,w:r[4],pl:null,f:null,t:r[7],ko:r[8],en:r[9],ex:r[10],exk:r[11],c:r[12]||null,nt:r[13]?r[13].split(' '):[],k:r[14]||r[4].toLowerCase()}));
  for(const o of W){if(!o.ex){o.ex=o.w;o.exk=o.ko;o.exf=1}(BY[o.ci]=BY[o.ci]||[]).push(o);WID[o.id]=o}
  loadWX();
  await pr;
 }catch(e){if(msg)msg.textContent='단어 파일을 불러오지 못했어요. 새로고침해 주세요.';return}
 try{
  buildLessons();
  if(restoreSession()){if(!ALLV.includes(S.set.lv))S.set.lv='A1';await migrateLocal();if(!S.prof)startOnboarding();else{go();initSync();pushLoad();afterBoot()}}
  else showAuth();
 }catch(e){
  console.error(e);
  // 화면이 멈추지 않게: 오류 내용을 보여 주고 로그인 화면으로
  if(msg)msg.textContent='시작 중 오류: '+(e&&e.message||e);
  try{if(!ACC)showAuth('앱을 시작하다 오류가 났어요: '+(e&&e.message||e))}catch(er){}
 }
}

boot();
