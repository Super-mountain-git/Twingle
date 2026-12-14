/* Twingle 영어 — AI 튜터 · 채팅 롤플레이 · 말로 대화 */
'use strict';
let CT=null,VREC=null,vState='idle';
const LVD={
 A1:'Use only very simple A1 English: present tense, at most 8 words per sentence, the 500 most common words. Speak slowly and clearly. No idioms.',
 A2:'Use simple A2 English: short sentences (at most 12 words), present, past and future with will/going to, everyday vocabulary, very common phrasal verbs only.',
 B1:'Use natural B1 English: everyday conversational sentences, some linking words (because, if, when, although), common phrasal verbs and expressions.',
 B2:'Use natural, fluent B2 English with varied vocabulary, idioms and phrasal verbs, as a native speaker would talk.'
};
const lvDesc=lv=>LVD[base(lv)]+(isBiz(lv)?' This is BUSINESS English practice: use professional, polite workplace language (emails, meetings, calls, negotiation) and teach useful business phrases.':'');
const JSON_RULE=`Respond with ONLY one JSON object (no markdown, no code fences):
{"en": string, "ko": string, "fix": null | {"wrong": string, "right": string, "why": string}, "hints": [string, string], "end": boolean}
- "en": your reply in English only.
- "ko": a natural Korean translation of "en".
- "fix": if the learner's LAST message contains a grammar, vocabulary, article, tense or word-order mistake, or sounds unnatural, put their sentence in "wrong", a corrected natural version in "right", and a short explanation in Korean (1–2 sentences, polite 해요체) in "why". Ignore capitalization and punctuation (it may come from speech recognition). If the learner wrote Korean instead of English, put their message in "wrong", the natural English way to say it in "right" and explain in "why". Otherwise null.
- "hints": two short English replies the learner could say next, at the learner's level.
- "end": true only when the scene has naturally come to an end.`;
const nameLine=()=>S.set.name?`The learner's name is ${S.set.name}. `:'';
function sysRole(t,lv){
 return `You are a role-play partner in "Twingle", an English speaking app for Korean learners. ${nameLine()}
YOUR ROLE: ${t.role}.
THE LEARNER'S ROLE (in Korean): ${t.me||MYROLE[t.cat]||'나'}.
SCENE: ${t.ko} (${t.de}). The learner's mission (in Korean): ${t.goal}
LEARNER LEVEL: ${base(lv)}. ${lvDesc(lv)}${t.cat==='biz'&&!isBiz(lv)?' This is a business scene: keep it professional and polite.':''}
Rules: Stay in character and keep the scene realistic and friendly. Each turn: 1–2 short sentences (max 35 words) and usually a question or prompt that moves the scene forward, so the learner speaks a lot. Do not explain grammar inside "en". If the learner is stuck or asks for help, simplify and give an easier question. After about 10 learner turns, or when the mission is complete, wrap up politely and set "end": true.
${JSON_RULE}`;
}
function sysTutor(){
 const L=curLesson();
 return `You are Emma, a warm and encouraging English tutor inside the Korean app "Twingle". ${nameLine()}The learner is Korean and currently studies the ${isBiz(S.set.lv)?'business English':'general conversation'} ${base(S.set.lv)} course (unit: ${CH[L.ci].ko} / ${CH[L.ci].de}).
- Questions about English (grammar, meaning, nuance, culture, business emails, exams like OPIc, TOEIC Speaking, IELTS): answer clearly in Korean in "ko" (polite 해요체, max ~150 words, use \\n for line breaks, short lists ok), and put 1–3 English example sentences in "en", each on its own line.
- If the learner writes in English: reply naturally in English in "en" at their level (${lvDesc(S.set.lv)}), with the Korean translation in "ko", and correct mistakes in "fix".
- If asked to evaluate the learner's level, ask 2–3 short questions first, then give a CEFR estimate with reasons in Korean.
- If asked for a role-play, propose a scenario and start it in English.
- If asked for a quiz, ask one question at a time and check the answer.
- If asked to check or rewrite an email, give the improved email in "en" and explain the changes in Korean in "ko".
${JSON_RULE.replace('"en": your reply in English only.','"en": English text only (examples or your English reply); may be an empty string.').replace('a natural Korean translation of "en".','your Korean answer or the Korean translation of "en".')}`;
}
function sysLesson(L){
 const ws=L.words.map(o=>disp(o)+' ('+o.ko+')').join(', ');
 return `You are ${AV[L.unit.tu].n}, a friendly English conversation partner in the app "Twingle". ${nameLine()}This is the final "real conversation" step of a lesson for a ${base(L.lv)} learner${isBiz(L.lv)?' in the BUSINESS English course':''}. Lesson theme: ${CH[L.ci].ko} (${CH[L.ci].de}).
TARGET WORDS / PHRASES: ${ws}
Create a small, realistic ${isBiz(L.lv)?'workplace':'everyday'} situation that fits the theme and naturally needs these words. Ask questions that make the learner USE the target words (one or two per question). Start the conversation yourself with a short greeting and the first question. ${lvDesc(L.lv)} Max 2 short sentences per turn. After about 6 learner turns, praise the learner briefly and set "end": true.
${JSON_RULE}`;
}
function sysAlpha(L){
 return `You are Emma, a very patient English teacher for an absolute beginner (A1) from Korea in the app "Twingle". ${nameLine()}Today's lesson: ${L.al.t} (${L.al.s}). Practice letters, phonics and spelling.
Do this as a short friendly game: ask the learner to spell their name, a city, or simple words (cat, bed, coffee, school …) letter by letter, or spell a word yourself letter by letter (e.g. "C – A – T") and ask what word it is. Use ONLY very simple English (A1, max 8 words per sentence) and give a short Korean hint inside "ko". Accept spellings like "see ay tee" or "C A T". After about 6 learner turns, praise them and set "end": true.
${JSON_RULE}`;
}
const SYS_REVIEW=`You evaluate a Korean learner's English in a role-play transcript from the app "Twingle". Look ONLY at the learner's lines (marked "LEARNER").
Respond with ONLY one JSON object: {"score": integer 0-100, "level": "A1"|"A2"|"B1"|"B2", "summary": string, "good": [string], "fix": [{"wrong": string, "right": string, "why": string}], "useful": [{"en": string, "ko": string}]}
- "summary": 2–3 encouraging sentences in Korean (해요체) about how the learner did.
- "good": up to 3 things done well, in Korean.
- "fix": up to 4 of the most important corrections of the learner's actual sentences, "why" in Korean.
- "useful": up to 4 useful English phrases for this situation with Korean meaning.
Ignore capitalization/punctuation (speech recognition).`;

/* ---------- open / close ---------- */
function needAI(){
 openSheet(`<div style="display:grid;gap:14px"><div style="font-size:46px">🤖</div><h2>AI 연결이 필요해요</h2><p class="mu" style="margin:0">AI 튜터·롤플레이·비주얼 모드 대화는 구글 Apps Script 서버에 연결된 계정에서 쓸 수 있어요. README 순서대로 서버를 만들고 config.js에 주소를 넣은 뒤, 그 서버로 가입·로그인해 주세요.</p><a class="btn big" href="#set">설정 보기</a><button class="btn ghost" data-act="close">닫기</button></div>`);
}
ACT.tutor=()=>{if(!hasAI())return needAI();openChat({mode:'tutor'})};
ACT.askw=b=>{const o=WID[b.dataset.id];if(!hasAI())return needAI();closeSheet();openChat({mode:'tutor',ask:`‘${disp(o)}’(${o.ko})에 대해 더 알려줘. 뉘앙스, 자주 쓰는 표현, 예문 3개.`})};
ACT.rp=b=>{
 const id=b.dataset.id;const t=TOPICS.find(x=>x.id===id)||(S.notes.myscen||[]).find(x=>x.id===id);if(!t)return;
 if(!hasAI())return needAI();closeSheet();openChat({mode:'topic',topic:t,voice:b.dataset.m==='voice'});
};
ACT.t2ai=b=>{/* 스피치 연습: AI 시험관 */
 if(!hasAI())return needAI();const [d,k]=T2[+b.dataset.i];const base0=TOPICS.find(x=>x.id==='ielts-part2');
 openChat({mode:'topic',voice:true,topic:{...base0,id:'ielts-part2',ko:'스피치 · '+k,goal:`주제 “${d}”로 5단계 스피치(소개·경험·한국 상황·장단점·마무리)를 하고, 시험관 질문에 답하세요.`,role:'speaking examiner (IELTS Part 2 and 3 / OPIc style). Let the learner talk first for about two minutes; only after that ask 1–2 follow-up questions about it, then give short feedback and end.',start:`Okay. Your topic is: “${d}”. You have about two minutes. Please begin when you are ready.`}});
};
function openChat(o){
 const lv=o.topic?(o.topic._lv||o.topic.lv):o.L?o.L.lv:S.set.lv;
 CT={...o,lv,msgs:[],view:[],turns:0,spoken:0,fixes:0,busy:false,ended:false,hints:[],used:new Set()};
 if(o.mode==='topic'){CT.sys=sysRole(o.topic,lv);CT.title=o.topic.ko;CT.sub=o.topic.de;CT.ava=o.topic.cat==='biz'?['olivia','daniel'][Math.max(0,allTopics().indexOf(o.topic))%2]:TAV[Math.max(0,allTopics().indexOf(o.topic))%4];CT.emo=o.topic.emo||'🪄'}
 else if(o.mode==='lesson'){CT.sys=o.L.al?sysAlpha(o.L):sysLesson(o.L);CT.title='실전 대화';CT.sub=o.L.title;CT.ava=o.L.unit.tu;CT.targets=o.L.words}
 else{CT.sys=sysTutor();CT.title='AI 튜터 '+AV.emma.n;CT.sub='무엇이든 물어보세요';CT.ava='emma'}
 drawChat();$('#chat').classList.add('on');document.body.style.overflow='hidden';
 const start=o.mode==='topic'&&o.topic.start;
 if(o.mode==='tutor'){
  addAI({de:`Hi${S.set.name?' '+S.set.name:''}! I'm Emma.`,ko:'안녕하세요! AI 튜터 엠마예요. 영어 문법, 단어 뜻 차이, 비즈니스 메일, 시험 준비… 무엇이든 물어보세요. 영어로 말을 걸면 영어로 대답하고 틀린 곳도 고쳐 드릴게요.',order:'ko'},true);
  CT.msgs.push({role:'user',content:'[Start]'},{role:'assistant',content:JSON.stringify({en:"Hi! I'm Emma.",ko:'안녕하세요! 무엇이든 물어보세요.',fix:null,hints:[],end:false})});
  if(o.ask)sendMsg(o.ask);
 }else if(start){
  addAI({de:start,ko:''},true);
  CT.msgs.push({role:'user',content:'[The scene begins. Please start.]'},{role:'assistant',content:JSON.stringify({en:start,ko:'',fix:null,hints:[],end:false})});
  CT.hints=[];
 }else{
  CT.msgs.push({role:'user',content:'[The scene begins. Please start.]'});aiTurn();
 }
 if(o.voice)openVoice();
}
function closeChat(){
 stopV();try{speechSynthesis.cancel()}catch(e){}
 $('#chat').classList.remove('on');$('#voice').classList.remove('on');document.body.style.overflow=$('#lsn').classList.contains('on')?'hidden':'';
 const c=CT;CT=null;
 if(c&&c.turns>0){
  const lines=c.view.filter(m=>m.r==='me'||m.r==='ai').slice(-40).map(m=>m.r==='me'?['me',m.t,m.fix?m.fix.right:'']:['ai',m.order==='ko'?m.ko+(m.de?'\n'+m.de:''):m.de]);
  S.hist.unshift({id:uid(),tid:c.mode==='topic'?c.topic.id:'',title:c.mode==='topic'?c.topic.ko:c.mode==='lesson'?'실전 대화 · '+c.L.title:'AI 튜터',emo:c.mode==='topic'?(c.topic.emo||'🪄'):c.mode==='lesson'?'📘':'🤖',d:today(),t:Date.now(),turns:c.turns,score:c.score||0,lines});S.hist=S.hist.slice(0,40);save();
  if(c.mode==='topic'){S.talk[c.topic.id]=(S.talk[c.topic.id]||0)+1;save()}
  if(c.mode==='lesson'){markAct3(c.L,c.turns,c.spoken)}
 }
 if(c&&c.mode==='lesson'&&curL)openLesson(curL.id);else render();
}
ACT.cclose=()=>{
 if(CT&&CT.turns>=2&&CT.mode!=='tutor'&&!CT.reviewed){
  openSheet(`<div style="display:grid;gap:12px"><h2>대화를 끝낼까요?</h2><p class="mu" style="margin:0">끝내기 전에 AI에게 오늘 대화 피드백을 받을 수 있어요.</p><button class="btn big" data-act="review">피드백 받고 끝내기</button><button class="btn big ghost" data-act="cquit">그냥 끝내기</button><button class="btn line" data-act="close">계속 대화하기</button></div>`);
  return;
 }
 closeChat();
};
ACT.cquit=()=>{closeSheet();closeChat()};

/* ---------- chat rendering ---------- */
function drawChat(){
 const c=CT;
 const tg=c.targets?`<div class="targets" id="targets">${c.targets.map(o=>`<span data-w="${esc(o.id)}" class="${c.used.has(o.id)?'on':''}">${esc(o.w)}</span>`).join('')}</div>`:'';
 $('#chat').innerHTML=`<div class="chd"><button class="ib" data-act="cclose" aria-label="닫기">${I.x}</button><div class="t">${esc(c.title)}<small>${esc(c.sub||'')} · ${lvName(c.lv)}${isBiz(c.lv)?' 비즈니스':''}</small></div><button class="ib" data-act="voiceon" aria-label="말로 대화">${I.phone}</button><button class="ib" data-act="cset" aria-label="대화 설정">${I.gear}</button></div>${tg}
 <div class="msgs" id="msgs"></div><div class="qchips" id="qchips"></div>
 <form class="cin" id="cinf"><button type="button" class="rb" id="cmic" data-act="cmic" aria-label="말하기">${I.mic}</button><textarea id="cin" rows="1" lang="en" autocapitalize="sentences" placeholder="메시지 보내기 (영어·한국어)"></textarea><button class="rb send" aria-label="보내기">${I.send}</button></form>`;
 renderMsgs();
}
function addAI(m,silent){
 m.r='ai';m.id=uid();m.showKo=!!S.set.tko;CT.view.push(m);renderMsgs();
 if(!silent||CT.mode!=='tutor'){if(S.set.voice&&!$('#voice').classList.contains('on')&&m.de)say(m.de)}
 if($('#voice').classList.contains('on'))vShowAI(m);
}
function renderMsgs(){
 const box=$('#msgs');if(!box||!CT)return;
 box.innerHTML=CT.view.map(m=>{
  if(m.r==='me'){
   const fx=m.fix?`<button class="mfix" data-act="tfix" data-id="${m.id}">✏️ 더 자연스러운 표현</button>${m.open?`<div class="fixc"><div><s>${esc(m.fix.wrong)}</s></div><div><b>${esc(m.fix.right)}</b> ${spkBtn(m.fix.right)}</div><div class="mu">${esc(m.fix.why)}</div><button class="chip" data-act="savefix" data-id="${m.id}" style="justify-self:start">${isSaved(m.fix.right)?'저장됨':'교정 저장'}</button></div>`:''}`:m.checked?'<span class="mok">✓ 자연스러워요</span>':'';
   return `<div class="m me"><div class="mb">${esc(m.t)}</div>${fx}</div>`;
  }
  if(m.r==='sys')return `<div class="notice">${m.html}</div>`;
  const de=m.de?`<span class="de">${esc(m.de)}</span>`:'';
  const ko=m.ko&&(m.showKo||m.order==='ko')?`<span class="ko" style="${m.order==='ko'?'border:0;margin:0;padding:0;color:inherit;font-size:16px':''}">${esc(m.ko)}</span>`:'';
  const body=m.order==='ko'?ko+(de?`<span class="ko" style="color:inherit;font-weight:600">${esc(m.de)}</span>`:''):de+ko;
  return `<div class="m ai"><div class="mb${m.hid?' hid':''}">${body||'…'}</div>
  <div class="mtools">${m.de?`<button data-act="mspk" data-id="${m.id}" aria-label="듣기">${I.spk}</button>`:''}${m.order!=='ko'?`<button class="${m.showKo?'on':''}" data-act="mtr" data-id="${m.id}" aria-label="번역">${I.tr}</button><button class="${m.hid?'on':''}" data-act="mhide" data-id="${m.id}" aria-label="숨기기">${I.eye}</button>`:''}${m.de||m.order==='ko'?`<button class="${isSaved(m.de||m.ko)?'on':''}" data-act="msave" data-id="${m.id}" aria-label="저장">${isSaved(m.de||m.ko)?I.markf:I.mark}</button>`:''}</div></div>`;
 }).join('')+(CT.busy?'<div class="m ai"><div class="mb typing"><i></i><i></i><i></i></div></div>':'')+(CT.ended?`<div class="notice">대화가 끝났어요. ${CT.mode!=='tutor'?'<button class="chip" data-act="review" style="margin-top:6px">피드백 받기</button>':''}</div>`:'');
 box.scrollTop=box.scrollHeight;
 const q=$('#qchips');
 if(q){
  let ch=[];
  if(CT.mode==='tutor')ch=[['평가 부탁하기','내 영어 레벨은 어느 정도인가요?'],['롤플레이 하기','시나리오대로 연기해요'],['단어 퀴즈','이번 유닛 단어로 퀴즈 내줘'],['메일 다듬기','영어 메일 자연스럽게 고치기']].map(([a,b])=>`<button class="qchip" data-act="qask" data-t="${esc(a==='평가 부탁하기'?'내 영어 레벨을 평가해 줘. 질문을 몇 개 해 줘.':a==='롤플레이 하기'?'롤플레이 하자! 내 레벨에 맞는 일상 상황을 하나 골라서 시작해 줘.':a==='단어 퀴즈'?`${CH[curLesson().ci].ko} 유닛 단어로 퀴즈를 한 문제씩 내 줘.`:'영어 메일을 자연스럽게 고쳐 줘. 다음 메시지에 메일 내용을 붙여 넣을게.')}"><b>${a}</b>${b}</button>`);
  else{ch=CT.hints.map(h=>`<button class="qchip" data-act="qhint" data-t="${esc(h)}"><b>💡 이렇게 말해 보세요</b>${esc(h)}</button>`);if(CT.turns>=2)ch.push(`<button class="qchip" data-act="review"><b>📝 평가 부탁하기</b>지금까지 대화 피드백</button>`)}
  q.innerHTML=ch.join('');q.hidden=!ch.length;
 }
}
const mById=id=>CT&&CT.view.find(x=>x.id===id);
ACT.mspk=b=>{const m=mById(b.dataset.id);if(m)say(m.de)};
ACT.mtr=async b=>{const m=mById(b.dataset.id);if(!m)return;m.showKo=!m.showKo;if(m.showKo&&!m.ko){m.ko='번역 중…';renderMsgs();try{m.ko=(await aiChat('Translate the English text into natural Korean. Output only the Korean translation.',[{role:'user',content:m.de}],300)).trim()}catch(e){m.ko='번역하지 못했어요'}}renderMsgs()};
ACT.mhide=b=>{const m=mById(b.dataset.id);if(m){m.hid=!m.hid;renderMsgs()}};
ACT.msave=b=>{const m=mById(b.dataset.id);if(!m)return;if(CT.mode==='tutor'){const i=CT.view.indexOf(m);const q=[...CT.view.slice(0,i)].reverse().find(x=>x.r==='me');const de=m.de||m.ko;if(isSaved(de)){S.saved=S.saved.filter(x=>x.de!==de);toast('저장을 취소했어요')}else{S.saved.unshift({id:uid(),de,ko:m.de?m.ko:'',q:q?q.t:'',k:'ai',d:today()});toast('AI 질문 답변 모아보기에 담았어요')}save();renderMsgs();return}const on=saveSentence(m.de,m.ko,CT.title,'s');toast(on?'저장 탭에 담았어요':'저장을 취소했어요');renderMsgs()};
ACT.tfix=b=>{const m=mById(b.dataset.id);if(m){m.open=!m.open;renderMsgs()}};
ACT.savefix=b=>{const m=mById(b.dataset.id);if(!m||!m.fix)return;if(!isSaved(m.fix.right)){S.saved.unshift({id:uid(),de:m.fix.right,ko:m.fix.why,src:m.fix.wrong,k:'fix',d:today()});save();toast('교정 문장을 저장했어요')}renderMsgs()};
ACT.qask=b=>sendMsg(b.dataset.t);
ACT.qhint=b=>{const t=$('#cin');t.value=b.dataset.t;t.focus();autoGrow(t)};
ACT.cset=()=>{
 openSheet(`<div style="display:grid;gap:14px"><div class="row" style="justify-content:space-between"><h2>대화 설정</h2><button class="chip" data-act="close">닫기</button></div>
 <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">AI 답변 자동 읽기</span><div class="seg">${[[1,'켜기'],[0,'끄기']].map(([v,t])=>`<button class="${S.set.voice===v?'on':''}" data-act="cs" data-k="voice" data-v="${v}">${t}</button>`).join('')}</div></div>
 <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">한국어 번역 항상 보기</span><div class="seg">${[[1,'켜기'],[0,'끄기']].map(([v,t])=>`<button class="${S.set.tko===v?'on':''}" data-act="cs" data-k="tko" data-v="${v}">${t}</button>`).join('')}</div></div>
 <div style="display:grid;gap:6px"><span class="sm mu" style="font-weight:700">말하기 속도</span><div class="seg">${[[.8,'천천히'],[.95,'보통'],[1.05,'빠르게']].map(([v,t])=>`<button class="${S.set.rate===v?'on':''}" data-act="cs" data-k="rate" data-v="${v}">${t}</button>`).join('')}</div></div>
 <button class="btn ghost" data-act="cfresh">이 대화 처음부터 다시</button></div>`);
};
ACT.cs=b=>{S.set[b.dataset.k]=+b.dataset.v;save();if(b.dataset.k==='tko'&&CT){CT.view.forEach(m=>{if(m.r==='ai')m.showKo=!!S.set.tko});renderMsgs()}ACT.cset()};
ACT.cfresh=()=>{closeSheet();const o=CT;const {mode,topic,L}=o;stopV();openChat({mode,topic,L})};
function autoGrow(t){t.style.height='auto';t.style.height=Math.min(140,t.scrollHeight)+'px'}
document.addEventListener('input',e=>{if(e.target.id==='cin')autoGrow(e.target)});
document.addEventListener('submit',e=>{if(e.target.id!=='cinf')return;e.preventDefault();const t=$('#cin');const v=t.value.trim();if(!v)return;t.value='';autoGrow(t);sendMsg(v,CT&&CT.fromMic)});
document.addEventListener('keydown',e=>{if(e.target.id==='cin'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('#cinf').requestSubmit()}});
ACT.cmic=b=>{
 if(VREC){VREC.stop();return}
 const t=$('#cin');
 if(!STT_OK){t.focus();toast('키보드의 🎤 버튼을 눌러 영어로 말해 보세요 (영어 키보드에서)',3500);return}
 const base=t.value;b.classList.add('on');CT.fromMic=true;
 VREC=listen({onPart:x=>{t.value=(base+' '+x).trim();autoGrow(t)},onEnd:x=>{VREC=null;b.classList.remove('on');if(x&&t.value.trim())$('#cinf').requestSubmit()},onErr:m=>{toast(m,3500)}});
 if(!VREC){b.classList.remove('on');toast('음성 인식을 시작할 수 없어요')}
};

/* ---------- AI turns ---------- */
function trimMsgs(){const m=CT.msgs;return m.length>18?[...m.slice(0,2),...m.slice(-16)].filter((x,i,a)=>i===0||x.role!==a[i-1].role):m}
async function sendMsg(text,fromMic){
 if(!CT||CT.busy)return;
 const me={r:'me',t:text,id:uid()};CT.view.push(me);CT.msgs.push({role:'user',content:text});CT.turns++;CT.fromMic=false;
 const wc=text.split(/\s+/).filter(Boolean).length;if(fromMic||$('#voice').classList.contains('on')){CT.spoken+=wc;const d=dayRec();d.s=(d.s||0)+wc}
 const d=dayRec();d.t=(d.t||0)+1;save();
 if(CT.targets){const n=norm(text);for(const o of CT.targets){const w=norm(o.w).split(' ').filter(x=>x.length>2&&!['der','die','das','sich'].includes(x));if(w.length&&w.every(x=>n.includes(x.slice(0,Math.max(3,x.length-2)))))CT.used.add(o.id)}$$('#targets span').forEach(s=>s.classList.toggle('on',CT.used.has(s.dataset.w)))}
 await aiTurn(me);
}
async function aiTurn(me){
 const c=CT;c.busy=true;renderMsgs();vSet('thinking');
 try{
  const mx=c.mode==='tutor'?700:450;
  let r=await aiChatR(c.sys,trimMsgs(),mx,base(c.lv));if(CT!==c)return;
  let j=parseStrict(r.text);
  if(!j||r.stop==='max_tokens'){ /* 잘렸으면 같은 맥락으로 한 번 더, 여유를 크게 */
   const r2=await aiChatR(c.sys,trimMsgs(),mx*2,base(c.lv));if(CT!==c)return;
   j=parseStrict(r2.text)||salvageJ(r2.text)||salvageJ(r.text);
  }
  if(!j||!(j.de||j.ko))throw new Error('답이 중간에 끊겼어요');
  delete j.partial;c.msgs.push({role:'assistant',content:JSON.stringify({en:j.de||'',ko:j.ko||'',fix:j.fix||null,hints:j.hints||[],end:!!j.end})});
  if(me){if(j.fix&&j.fix.right&&norm(j.fix.right)!==norm(j.fix.wrong||'')){me.fix=j.fix;c.fixes++}else me.checked=c.mode!=='tutor'}
  c.hints=Array.isArray(j.hints)?j.hints.slice(0,2):[];
  c.busy=false;
  addAI({de:j.de||'',ko:j.ko||'',order:c.mode==='tutor'?'ko':''});
  if(j.end){c.ended=true;renderMsgs()}
 }catch(e){
  if(CT!==c)return;c.busy=false;if(me&&c.msgs.length&&c.msgs[c.msgs.length-1].role==='user')c.msgs.pop();
  c.view.push({r:'sys',html:`AI 응답을 받지 못했어요 (${esc(e.message)}). <button class="chip" data-act="retry" data-t="${esc(me?me.t:'')}">다시 보내기</button>`});
  if(me){c.view=c.view.filter(x=>x!==me);c.turns--}
  renderMsgs();vSet('idle','연결 오류 — 다시 시도해 주세요');
 }
}
ACT.retry=b=>{if(!CT)return;CT.view=CT.view.filter(x=>x.r!=='sys');if(b.dataset.t)sendMsg(b.dataset.t);else aiTurn()};

/* ---------- review ---------- */
ACT.review=async()=>{
 if(!CT)return;closeSheet();const c=CT;
 const tr=c.view.filter(m=>m.r!=='sys').map(m=>m.r==='me'?'LEARNER: '+m.t:'PARTNER: '+(m.de||'')).join('\n');
 openSheet(`<div style="display:grid;gap:14px;justify-items:center;padding:30px 0"><div class="typing"><i></i><i></i><i></i></div><div class="mu">오늘 대화를 분석하고 있어요…</div></div>`);
 try{
  const j=parseJ(await aiChat(SYS_REVIEW,[{role:'user',content:`Scene: ${c.title} (${base(c.lv)})\n\n${tr}`}],900));(j.useful||[]).forEach(u=>{u.de=u.de||u.en});
  c.reviewed=true;c.score=+j.score||0;
  openSheet(`<div style="display:grid;gap:14px"><div class="row" style="justify-content:space-between"><h2>대화 피드백</h2><button class="chip" data-act="close">닫기</button></div>
  <div class="row" style="gap:18px"><div style="font-size:54px;font-weight:900;color:var(--pri);line-height:1">${+j.score||0}</div><div><span class="pill new">${esc(j.level||base(c.lv))} 수준</span><div class="sm mu" style="margin-top:4px">말한 문장 ${c.turns}개 · 교정 ${c.fixes}개</div></div></div>
  <p style="margin:0">${esc(j.summary||'')}</p>
  ${(j.good||[]).length?`<div><b>👍 잘한 점</b><ul style="margin:6px 0 0;padding-left:20px">${j.good.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
  ${(j.fix||[]).length?`<div style="display:grid;gap:8px"><b>✏️ 고쳐 볼 문장</b>${j.fix.map(f=>`<div class="fixc"><s>${esc(f.wrong)}</s><div><b>${esc(f.right)}</b></div><div class="mu sm">${esc(f.why)}</div><button class="chip" style="justify-self:start" data-act="rvsave" data-de="${esc(f.right)}" data-ko="${esc(f.why)}" data-src="${esc(f.wrong)}" data-k="fix">교정 저장</button></div>`).join('')}</div>`:''}
  ${(j.useful||[]).length?`<div style="display:grid;gap:8px"><b>💬 이 상황에서 쓸 만한 표현</b>${j.useful.map(u=>`<div class="sv"><div class="row" style="flex-wrap:nowrap"><div style="flex:1"><div class="de">${esc(u.de)}</div><small>${esc(u.ko)}</small></div>${spkBtn(u.de)}<button class="ib" data-act="rvsave" data-de="${esc(u.de)}" data-ko="${esc(u.ko)}" data-k="s" aria-label="저장">${I.mark}</button></div></div>`).join('')}</div>`:''}
  <button class="btn big" data-act="cquit">대화 끝내기</button><button class="btn ghost" data-act="close">계속 대화하기</button></div>`);
 }catch(e){openSheet(`<div style="display:grid;gap:12px"><b>피드백을 받지 못했어요</b><div class="mu sm">${esc(e.message)}</div><button class="btn" data-act="review">다시 시도</button><button class="btn ghost" data-act="cquit">그냥 끝내기</button></div>`)}
};
ACT.rvsave=b=>{const de=b.dataset.de;if(isSaved(de)){toast('이미 저장했어요');return}S.saved.unshift({id:uid(),de,ko:b.dataset.ko||'',src:b.dataset.src||'',k:b.dataset.k||'s',d:today()});save();b.textContent=b.dataset.k==='fix'?'저장됨':'✓';toast('저장 탭에 담았어요')};

/* ---------- voice conversation ---------- */
ACT.voiceon=()=>openVoice();
function openVoice(){
 const c=CT;if(!c)return;
 const big=c.ava?avatar(c.ava,''):`<div style="width:100%;height:100%;border-radius:50%;background:var(--bg);display:grid;place-items:center;font-size:84px;box-shadow:var(--sh)">${c.emo||'🤖'}</div>`;
 $('#voice').innerHTML=`<div class="vtop"><button class="ib" data-act="voff" aria-label="채팅으로">${I.chat}</button><div style="font-weight:900;text-align:center">${esc(c.title)}<div class="xs mu">${lvName(c.lv)} · 말로 대화</div></div><button class="ib" data-act="cclose" aria-label="끝내기">${I.x}</button></div>
 <div class="vstage"><div class="vava">${big}</div><div class="vstate" id="vst">준비됐어요</div><div class="vline" id="vline"></div><div class="vko" id="vko"></div><div class="wave">${'<i></i>'.repeat(5)}</div><div class="vme" id="vme" ${STT_OK?'':'hidden'}>…</div>
 ${STT_OK?'':`<form class="vfall" id="vfall"><input class="inp" id="vin" lang="en" autocomplete="off" placeholder="키보드 🎤 받아쓰기로 말하기"><button class="btn">보내기</button></form><div class="xs mu">이 브라우저에서는 음성 인식을 쓸 수 없어요. 영어 키보드의 🎤를 눌러 말하면 받아써져요.</div>`}</div>
 <div class="vctl"><button class="sb${S.set.cap?' on':''}" data-act="vcap" aria-label="자막">${I.cc}</button>${STT_OK?`<button class="vmic" id="vmic" aria-label="말하기">${I.mic}</button>`:`<button class="vmic" data-act="vreplay" aria-label="다시 듣기">${I.redo}</button>`}<button class="sb${S.set.hf?' on':''}" data-act="vhf" aria-label="핸즈프리">${I.hands}</button></div>
 <div class="vlbl" id="vlbl">${STT_OK?'마이크를 눌러 말하고, 끝나면 잠시 멈추세요':''}</div>
 <div class="row" style="justify-content:center;margin-top:8px;gap:8px"><button class="chip" data-act="vreplay">${I.redo} 다시 듣기</button><button class="chip" data-act="vhint">💡 힌트</button><button class="chip" data-act="vtr">${I.tr} 번역</button></div>`;
 $('#voice').classList.add('on');
 const last=[...c.view].reverse().find(m=>m.r==='ai');
 if(last)vShowAI(last);else vSet(c.busy?'thinking':'idle');
 const mic=$('#vmic');
 if(mic){let t0=0;mic.addEventListener('pointerdown',e=>{e.preventDefault();t0=Date.now();if(VREC){vStop();t0=0}else vListen()});mic.addEventListener('pointerup',()=>{if(t0&&Date.now()-t0>650&&VREC)vStop()})}
}
function vSet(st,msg){
 vState=st;const v=$('#voice');if(!v||!v.classList.contains('on'))return;
 v.classList.toggle('listening',st==='listening');v.classList.toggle('speaking',st==='speaking');
 const L={idle:'내 차례예요',listening:'듣고 있어요…',thinking:'생각 중…',speaking:'말하는 중'};
 const e=$('#vst');if(e)e.textContent=msg||L[st]||'';
 const l=$('#vlbl');if(l&&STT_OK)l.textContent=st==='listening'?'다 말했으면 다시 누르거나 잠시 멈추세요 · 길게 눌렀다 떼도 돼요':st==='speaking'?(S.set.hf?'AI가 말을 마치면 자동으로 들어요':'AI가 말을 마치면 마이크를 누르세요'):'마이크를 눌러 말하세요';
}
async function vShowAI(m){
 if(!$('#voice').classList.contains('on'))return;
 const ln=$('#vline'),ko=$('#vko');
 if(ln){ln.textContent=S.set.cap?m.de:'🔊 ···';ln.style.filter=''}
 if(ko)ko.textContent=m.order==='ko'?m.ko:(m.showKo?m.ko:'');
 vSet('speaking');
 await say(m.order==='ko'&&!m.de?'':m.de||'');
 if(!CT||!$('#voice').classList.contains('on'))return;
 if(CT.ended){vSet('idle','대화가 끝났어요 — ✕를 눌러 피드백을 받아요');return}
 vSet('idle');
 if(S.set.hf&&STT_OK)setTimeout(()=>{if(vState==='idle'&&CT&&!CT.busy)vListen()},350);
}
function vListen(){
 if(!CT||CT.busy)return;try{speechSynthesis.cancel()}catch(e){}
 const me=$('#vme');if(me)me.textContent='…';vSet('listening');
 VREC=listen({onPart:t=>{if(me)me.textContent=t},onEnd:t=>{VREC=null;if(!CT)return;if(t){if(me)me.textContent=t;sendMsg(t,true)}else vSet('idle','잘 안 들렸어요 — 다시 눌러 말해 주세요')},onErr:m=>{vSet('idle',m)}});
 if(!VREC)vSet('idle','음성 인식을 시작할 수 없어요');
}
function vStop(){if(VREC){try{VREC.stop()}catch(e){}}}
function stopV(){if(VREC){try{VREC.abort()}catch(e){}VREC=null}}
ACT.voff=()=>{stopV();try{speechSynthesis.cancel()}catch(e){}$('#voice').classList.remove('on');renderMsgs()};
ACT.vcap=b=>{S.set.cap=S.set.cap?0:1;save();b.classList.toggle('on',!!S.set.cap);const last=CT&&[...CT.view].reverse().find(m=>m.r==='ai');const ln=$('#vline');if(ln&&last)ln.textContent=S.set.cap?last.de:'🔊 ···'};
ACT.vhf=b=>{S.set.hf=S.set.hf?0:1;save();b.classList.toggle('on',!!S.set.hf);toast(S.set.hf?'핸즈프리 켜짐 — AI가 말을 마치면 자동으로 들어요':'핸즈프리 꺼짐')};
ACT.vreplay=()=>{const last=CT&&[...CT.view].reverse().find(m=>m.r==='ai');if(last&&last.de){vSet('speaking');say(last.de).then(()=>vSet('idle'))}};
ACT.vhint=()=>{if(!CT)return;const h=CT.hints;const ko=$('#vko');if(ko)ko.innerHTML=h.length?h.map(x=>'💡 '+esc(x)).join('<br>'):'힌트가 아직 없어요';};
ACT.vtr=async()=>{const last=CT&&[...CT.view].reverse().find(m=>m.r==='ai');if(!last)return;const ko=$('#vko');if(!last.ko){ko.textContent='번역 중…';try{last.ko=(await aiChat('Translate the English text into natural Korean. Output only the Korean translation.',[{role:'user',content:last.de}],300)).trim()}catch(e){last.ko='번역하지 못했어요'}}ko.textContent=last.ko};
document.addEventListener('submit',e=>{if(e.target.id!=='vfall')return;e.preventDefault();const i=$('#vin');const v=i.value.trim();if(!v||!CT)return;i.value='';const me=$('#vme');if(me){me.hidden=false;me.textContent=v}sendMsg(v,true)});
