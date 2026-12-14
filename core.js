/* Twingle 영어 — core: 유틸, 발음, 데이터, 저장·동기화, 음성 */
'use strict';
const {TOPICS,CATS,PRON,VERBS,T1,T2}=window.WUS_DATA;

/* ---------- icons ---------- */
const sv=(p,f)=>`<svg viewBox="0 0 24 24" fill="${f||'none'}" stroke="${f?'none':'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I={
home:sv('<path d="M4 10 12 4l8 6v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>'),
talk:sv('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M17 5.5a4 4 0 0 1 0 6M19.5 3a7.5 7.5 0 0 1 0 11"/>'),
explore:sv('<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>'),
saved:sv('<path d="M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.5L5 21V4.5a1 1 0 0 1 1-1z"/>'),
prac:sv('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
prof:sv('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
cal:sv('<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>'),
hist:sv('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>'),
heart:sv('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
heartf:sv('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>','currentColor'),
sliders:sv('<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>'),
user:sv('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>','currentColor'),
botf:sv('<path d="M6 20c-1.5-2-2-5-2-8a8 8 0 0 1 16 0c0 3-.5 6-2 8-1 1-2-.5-3 0s-2 1-3 1-2-.5-3-1-2 1-3 0z"/>','currentColor'),
wand:sv('<path d="m4 20 11-11M14 4v3M12.5 5.5h3M19 9v3M17.5 10.5h3M8 3v2M7 4h2"/>'),
edit:sv('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),
chal:sv('<path d="M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 13v4M8 21h8M9.5 17h5"/>'),
fire:'<svg viewBox="0 0 24 24" fill="#ff7a1a"><path d="M12 2s5 4.6 5 10.2A5 5 0 0 1 7 12c0-2 .8-3.4 2-4.6 0 2 1 3.2 2 3.6C11 7.6 12 2 12 2z"/><path d="M12 22a6 6 0 0 1-6-6c0-1.4.4-2.6 1-3.6.4 2.6 2.4 4 5 4s4.6-1.4 5-4c.6 1 1 2.2 1 3.6a6 6 0 0 1-6 6z" opacity=".55"/></svg>',
spk:sv('<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>'),
mic:sv('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
send:sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
play:sv('<path d="M8 5v14l11-7z"/>','currentColor'),
chat:sv('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>'),
apply:sv('<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="4"/>'),
book:sv('<path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M4 17a3 3 0 0 1 3-3h11"/>'),
check:sv('<path d="m5 12 5 5 9-10"/>'),
back:sv('<path d="m15 5-7 7 7 7"/>'),
x:sv('<path d="M6 6l12 12M18 6 6 18"/>'),
tr:sv('<path d="M4 5h8M8 3v2M6 5c0 4 3 7 6 8M10 5c-1 4-3 7-6 8"/><path d="m13 21 4-9 4 9M14.5 18h5"/>'),
eye:sv('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><path d="M3 3l18 18"/>'),
mark:sv('<path d="M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.5L5 21V4.5a1 1 0 0 1 1-1z"/>'),
markf:sv('<path d="M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.5L5 21V4.5a1 1 0 0 1 1-1z"/>','currentColor'),
gear:sv('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
phone:sv('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
kb:sv('<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'),
cc:sv('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 10.5a2.5 2.5 0 1 0 0 3M17 10.5a2.5 2.5 0 1 0 0 3"/>'),
hands:sv('<path d="M3 12a9 9 0 0 1 18 0"/><rect x="2" y="12" width="5" height="8" rx="2"/><rect x="17" y="12" width="5" height="8" rx="2"/>'),
blank:sv('<path d="M3 7h18M3 12h5M14 12h7M3 17h18"/><path d="M9 12h4" stroke-dasharray="1 2"/>'),
art:sv('<circle cx="6" cy="12" r="3"/><circle cx="12" cy="12" r="3"/><circle cx="18" cy="12" r="3"/>'),
order:sv('<rect x="3" y="4" width="7" height="6" rx="2"/><rect x="14" y="4" width="7" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/>'),
redo:sv('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),
bot:'<svg viewBox="0 0 48 48"><path d="M24 6V3" stroke="#ffb020" stroke-width="2" stroke-linecap="round"/><circle cx="24" cy="3" r="2.6" fill="#ffc23d"/><path d="M7 14a7 7 0 0 1 7-7h20a7 7 0 0 1 7 7v13a7 7 0 0 1-7 7H22l-9 7v-7h-1a5 5 0 0 1-5-5z" fill="#2f55ff"/><rect x="12" y="12" width="24" height="15" rx="7.5" fill="#fff"/><ellipse cx="19.5" cy="18.5" rx="2.2" ry="2.8" fill="#16206b"/><ellipse cx="28.5" cy="18.5" rx="2.2" ry="2.8" fill="#16206b"/><ellipse cx="15.5" cy="23" rx="1.8" ry="1.2" fill="#ff8a65"/><ellipse cx="32.5" cy="23" rx="1.8" ry="1.2" fill="#ff8a65"/><path d="M21 22.5q3 2.6 6 0" stroke="#16206b" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>'
};

/* ---------- tutor avatars (original illustrations) ---------- */
const AV={
emma:{n:'Emma',bg:'#dbe5ff',skin:'#f7d4bb',hair:'#f0bf4f',shirt:'#2f55ff',st:'bob'},
jake:{n:'Jake',bg:'#ffe5c4',skin:'#eab896',hair:'#6b4226',shirt:'#0f9f63',st:'beard'},
maya:{n:'Maya',bg:'#ffdbe3',skin:'#c98d63',hair:'#2b1d16',shirt:'#8b5cf6',st:'curly'},
leo:{n:'Leo',bg:'#d6f4e5',skin:'#f1caa6',hair:'#24242c',shirt:'#ff7a1a',st:'glasses'},
olivia:{n:'Olivia',bg:'#e6e0ff',skin:'#f3cfb3',hair:'#3a2a22',shirt:'#1f3a68',st:'bob'},
daniel:{n:'Daniel',bg:'#dff1ff',skin:'#d9a37f',hair:'#1c1c22',shirt:'#4b5563',st:'glasses'}
};
function avatar(k,cls){
 const A=AV[k]||AV.emma,h=A.hair,s=A.skin;let back='',front='',extra='';
 if(A.st==='bob'){back=`<ellipse cx="50" cy="47" rx="28" ry="29" fill="${h}"/><rect x="22" y="44" width="56" height="24" rx="10" fill="${h}"/>`;front=`<path d="M30 45c1-14 10-21 21-21s19 7 20 19c-9-7-19-9-28-5-5 2-8 5-13 7z" fill="${h}"/>`}
 else if(A.st==='beard'){front=`<path d="M30 45c-1-15 9-22 20-22s20 7 19 22c-3-7-8-10-15-11-9 1-17 4-24 11z" fill="${h}"/>`;extra=`<path d="M31 51c1 14 9 21 19 21s18-7 19-21c-3 6-9 9-19 9s-16-3-19-9z" fill="${h}"/><path d="M44 60q6 4 12 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".85"/>`}
 else if(A.st==='curly'){back=[[30,38],[70,38],[25,52],[75,52],[28,66],[72,66],[40,26],[60,26],[50,22]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="${h}"/>`).join('');front=[[36,33],[46,29],[56,29],[65,34]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="${h}"/>`).join('')}
 else{front=`<path d="M30 46c-2-15 8-23 21-23 12 0 20 8 19 21-6-9-14-11-22-11-7 0-13 5-18 13z" fill="${h}"/>`;extra=`<g fill="none" stroke="#24242c" stroke-width="2"><circle cx="43" cy="49" r="5.6"/><circle cx="57" cy="49" r="5.6"/><path d="M48.6 49h2.8"/></g>`}
 return `<svg class="${cls||'av'}" viewBox="0 0 100 100" style="border-radius:50%;overflow:hidden;display:block" aria-label="${A.n}" role="img"><rect width="100" height="100" fill="${A.bg}"/>${back}<rect x="44" y="62" width="12" height="13" rx="4" fill="${s}" style="filter:brightness(.93)"/><path d="M16 102c2-19 16-28 34-28s32 9 34 28z" fill="${A.shirt}"/><ellipse cx="50" cy="48" rx="19" ry="21.5" fill="${s}"/><circle cx="43" cy="49" r="2.3" fill="#2a2230"/><circle cx="57" cy="49" r="2.3" fill="#2a2230"/><circle cx="38.5" cy="56" r="3.2" fill="#ff8a95" opacity=".35"/><circle cx="61.5" cy="56" r="3.2" fill="#ff8a95" opacity=".35"/><path d="M44 58q6 5 12 0" stroke="#2a2230" stroke-width="2" fill="none" stroke-linecap="round"/>${front}${extra}</svg>`;
}

/* ---------- utils ---------- */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const josa=(s,a,b)=>{const m=String(s).match(/[가-힣](?=[^가-힣]*$)/);if(!m)return b;return (m[0].charCodeAt(0)-0xAC00)%28?a:b};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function toast(m,ms){$$('.toast').forEach(t=>t.remove());const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),ms||2300)}

/* ---------- 한글 발음 (참고용 근사 표기 — CMU 발음사전 기반, pron.json) ---------- */
let PRONW={};
const hWord=t=>{const w=t.toLowerCase().replace(/[’‘]/g,"'");return PRONW[w]||(w.endsWith("'s")&&PRONW[w.slice(0,-2)]?PRONW[w.slice(0,-2)]+'스':'')||(w.endsWith('s')&&PRONW[w.slice(0,-1)]?PRONW[w.slice(0,-1)]+'스':'')||t};
const hangul=s=>String(s).replace(/\(.*?\)|\[.*?\]/g,' ').split(/[^A-Za-z'’]+/).filter(Boolean).map(hWord).join(' ');

/* ---------- data ---------- */
let CH=[],W=[],BY={},WID={};
const LVS=['A1','A2','B1','B2'],LVB=['bA1','bA2','bB1','bB2'],ALLV=[...LVS,...LVB];
const base=lv=>String(lv||'A1').replace(/^b/,'');
const isBiz=lv=>String(lv||'').startsWith('b');
const lvName=lv=>base(lv);
const trackLvs=lv=>isBiz(lv)?LVB:LVS;
const COURSES={
 A1:{n:'왕초보',t:'영어 첫마디 떼기',tu:['emma','jake'],d:'알파벳·파닉스부터 인사, 숫자, 가족, 장보기처럼 매일 쓰는 말까지. 가장 자주 쓰는 단어 900개로 짧은 문장을 듣고 따라 말해요.',c:['#dbe5ff','#ffe5c4'],tr:'일반 회화'},
 A2:{n:'초급',t:'일상 대화 자신 있게',tu:['maya','jake'],d:'여행, 집, 건강, 일 같은 상황에서 필요한 단어 1,500개와 예문을 익혀요. 교육부 기본 어휘와 기초 회화 문장으로 구성했어요.',c:['#ffdbe3','#ffe5c4'],tr:'일반 회화'},
 B1:{n:'중급',t:'내 생각을 말하는 영어',tu:['leo','emma'],d:'의견을 말하고 계획을 세우고 경험을 이야기해요. 수능·교육부 어휘와 원어민이 자주 쓰는 표현으로 대화를 넓혀요.',c:['#d6f4e5','#dbe5ff'],tr:'일반 회화'},
 B2:{n:'고급',t:'깊이 있는 영어',tu:['maya','leo'],d:'사회, 환경, 일, 토론 표현까지. 수능특강 어휘와 관용 표현으로 자연스럽고 깊이 있게 말해요.',c:['#ffdbe3','#d6f4e5'],tr:'일반 회화'},
 bA1:{n:'비즈니스 왕초보',t:'회사에서 쓰는 첫 영어',tu:['olivia','daniel'],d:'자기소개, 핵심 업무 용어, 짧은 인사와 확인 표현부터 시작해요.',c:['#e6e0ff','#dff1ff'],tr:'비즈니스'},
 bA2:{n:'비즈니스 초급',t:'메일·전화 기본기',tu:['daniel','olivia'],d:'메일 첫 인사, 전화 걸고 받기, 일정 잡기처럼 매일 쓰는 업무 표현을 익혀요.',c:['#dff1ff','#e6e0ff'],tr:'비즈니스'},
 bB1:{n:'비즈니스 중급',t:'회의에서 말하기',tu:['olivia','leo'],d:'진행 상황 보고, 의견 제시, 문제 상황 설명처럼 회의와 협업에 필요한 문장을 연습해요.',c:['#e6e0ff','#d6f4e5'],tr:'비즈니스'},
 bB2:{n:'비즈니스 고급',t:'협상·발표·계약',tu:['daniel','maya'],d:'가격 협상, 계약 조건, 발표와 성과 면담까지. 길고 정확한 비즈니스 문장을 자연스럽게 말해요.',c:['#dff1ff','#ffdbe3'],nw:1,tr:'비즈니스'}
};
const TY={n:'명사',v:'동사',a:'형용사·부사',p:'표현'};
const disp=o=>(o.a?o.a+' ':'')+o.w;
const dispH=o=>(o.a?`<span class="art ${o.a.split('/')[0]}">${esc(o.a)}</span> `:'')+esc(o.w);
let LESS={},UNITS={},LORDER={};
let ALCI=-1;
const spellOut=w=>[...String(w)].filter(c=>/[A-Za-z]/.test(c)).map(c=>c.toUpperCase()).join(', ');
function buildLessons(){
 LESS={};UNITS={};LORDER={};ALLV.forEach(l=>{UNITS[l]=[];LORDER[l]=[]});
 const AL=window.WUS_GRAMMAR.AL;
 if(ALCI<0){CH.push({lv:'A1',de:'Alphabet & Phonics',ko:'알파벳과 파닉스',tp:''});ALCI=CH.length-1;BY[ALCI]=[]}
 const au={ci:ALCI,no:0,ls:[],tu:'emma',alpha:true};
 AL.forEach((a,k)=>{const L={id:'al.'+k,ci:ALCI,k,no:k+1,unit:au,words:[],al:a,ks:{ex:a.ks[0],exk:a.ks[1]},lv:'A1',day:k+1,title:a.t};au.ls.push(L);LESS[L.id]=L;LORDER.A1.push(L)});
 UNITS.A1.push(au);
 CH.forEach((c,ci)=>{
  const ws=BY[ci]||[];if(!ws.length)return;
  const n=Math.max(1,Math.round(ws.length/8)),sz=Math.ceil(ws.length/n);
  const lv=c.lv,nu=UNITS[lv].filter(x=>!x.alpha).length,u={ci,no:nu+1,ls:[],tu:COURSES[lv].tu[nu%2]};
  for(let k=0;k<n;k++){
   const words=ws.slice(k*sz,(k+1)*sz);if(!words.length)continue;
   const ks=words.find(o=>{const n=o.ex.split(/\s+/).length;return n>=3&&n<=9})||words[0];
   const L={id:ci+'.'+k,ci,k,no:u.ls.length+1,unit:u,words,ks,lv,day:LORDER[lv].length+1,title:c.ko+(n>1?' · '+(k+1):'')};
   u.ls.push(L);LESS[L.id]=L;LORDER[lv].push(L);
  }
  UNITS[lv].push(u);
 });
}

/* ---------- state (계정별) ---------- */
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayNo=s=>{const [y,m,d]=(s||today()).split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/864e5)};
const noToStr=n=>{const d=new Date(n*864e5);return d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0')+'-'+String(d.getUTCDate()).padStart(2,'0')};
const DEF={n:20,gn:10,mode:'mix',dir:'mix',tc:7,tt:15,voice:1,auto:1,name:'',lv:'A1',rate:.95,vname:'',model:'claude-haiku-5-5',sync:1,hf:0,cap:1,tko:0,ts:0};
const blank=()=>({set:{...DEF},p:{},days:{},notes:{},saved:[],les:{},talk:{},hist:[],prof:null,gq:{},fav:{}});
let S=blank();
/* 계정: ACC={nick,key,ph,srv} — srv=true면 서버(구글 드라이브) 계정 */
let ACC=null;
const API_URL=()=>(localStorage.getItem('wus.api')||(window.WUS_CONFIG&&WUS_CONFIG.API_URL)||'').trim();
const nickKey=n=>String(n).trim().toLowerCase();
const LSK=()=>'wus.u.'+encodeURIComponent(ACC?ACC.key:'guest');
async function sha(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const pwHash=(nick,pw)=>sha('wus-english:'+nickKey(nick)+':'+pw);
function loadLocal(){S=blank();try{const j=JSON.parse(localStorage.getItem(LSK())||'null');if(j)S={...S,...j,set:{...DEF,...j.set}}}catch(e){}}
const P=id=>{const v=S.p[id];if(!v)return null;const a=v.split(',');return{b:+a[0],d:+a[1],w:+a[2],s:+a[3],t:+a[4],st:+a[5]||0}};
const setP=(id,o)=>{S.p[id]=[o.b,o.d,o.w,o.s,Date.now(),o.st?1:0].join(',')};
const INT=[0,1,3,7,14,30,60];
function dayRec(){const k=today();return S.days[k]=S.days[k]||{n:0,c:0,m:0,s:0,t:0,l:0,g:0,ss:0}}
function bump(f,v){const d=dayRec();d[f]=(d[f]||0)+v;save()}
function save(){if(!ACC)return;try{localStorage.setItem(LSK(),JSON.stringify(S))}catch(e){}queueSync()}
const learned=o=>{const p=P(o.id);return p&&p.s>0};
function streak(){let n=0,d=dayNo();const act=x=>x&&(x.n||x.t||x.l||x.s||x.g);if(!act(S.days[today()]))d--;while(act(S.days[noToStr(d)])){n++;d--}return n}
function due(){const t=dayNo();return W.filter(o=>{const p=P(o.id);return p&&p.s>0&&p.d<=t}).sort((a,b)=>P(a.id).d-P(b.id).d||P(a.id).b-P(b.id).b)}
const lesDone=L=>{const r=S.les[L.id];return r&&r.a&&r.a.slice(0,3).every(Boolean)};
function curLesson(lv){lv=lv||S.set.lv;const Ls=LORDER[lv]||LORDER.A1;return Ls.find(L=>!lesDone(L))||Ls[Ls.length-1]}

/* ---------- 서버 (Google Apps Script) ---------- */
const hasAI=()=>!!(ACC&&ACC.srv&&API_URL());
async function rawApi(action,data,opt){
 const url=API_URL();if(!url)throw new Error('noapi');
 const r=await fetch(url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action,...data}),keepalive:!!(opt&&opt.keep)});
 const t=await r.text();let j;try{j=JSON.parse(t)}catch(e){throw new Error('서버 응답을 읽지 못했어요')}
 if(!j.ok)throw new Error(j.error||'서버 오류');return j;
}
async function api(action,data,opt){if(!hasAI())throw new Error('noapi');return rawApi(action,{nick:ACC.nick,ph:ACC.ph,...data},opt)}
async function aiChatR(system,messages,max,lv){const j=await api('chat',{system,messages,max_tokens:max||500,model:S.set.model,lv:lv||''});return{text:j.text||'',stop:j.stop||''}}
async function aiChat(system,messages,max,lv){return(await aiChatR(system,messages,max,lv)).text}
/* JSON 답을 엄격하게 읽기 — 실패하면 null */
function parseStrict(t){
 t=String(t||'').replace(/^\s*```(json)?/i,'').replace(/```\s*$/,'').trim();
 const fx=j=>{if(j&&typeof j==='object'){if(j.en!=null&&j.de==null)j.de=j.en;return j}return null};
 try{const j=fx(JSON.parse(t));if(j)return j}catch(e){}
 const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a>=0&&b>a){try{const j=fx(JSON.parse(t.slice(a,b+1)));if(j)return j}catch(e){}}
 return null;
}
/* 잘린 JSON에서 완성된 문장만 건져내기 */
function jField(t,k){const m=String(t).match(new RegExp('"'+k+'"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)("?)'));if(!m)return{v:'',done:false};let v=m[1];try{v=JSON.parse('"'+v.replace(/\\$/,'')+'"')}catch(e){v=v.replace(/\\n/g,'\n').replace(/\\"/g,'"')}return{v,done:m[2]==='"'}}
function wholeSent(s){s=String(s).trim();const m=s.match(/^[\s\S]*[.!?…](?=\s|$|["“”»])/);return m?m[0].trim():''}
function salvageJ(t){
 t=String(t||'');
 if(!/^\s*(```(json)?\s*)?\{/i.test(t)){const s=t.replace(/```/g,'').trim();return s?{de:s,ko:'',fix:null,hints:[]}:null}
 let d=jField(t,'en');if(!d.v)d=jField(t,'de');const k=jField(t,'ko');
 const de=d.done?d.v:wholeSent(d.v);const ko=k.done?k.v:wholeSent(k.v);
 return de||ko?{de,ko,fix:null,hints:[],partial:true}:null;
}
function parseJ(t){return parseStrict(t)||salvageJ(t)||{de:'',ko:'',fix:null,hints:[]}}


/* ---------- 알림 (OneSignal 웹 푸시) ---------- */
const OS_ID=()=>((window.WUS_CONFIG&&WUS_CONFIG.ONESIGNAL_APP_ID)||'').trim();
const IS_IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const IS_STANDALONE=()=>!!(navigator.standalone||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches));
let OS_READY=false;
const pushExt=()=>ACC?'wus_'+encodeURIComponent(ACC.key):'';
function pushLoad(){
 if(!OS_ID()||!ACC||!ACC.srv||window.__osLoading)return;window.__osLoading=true;
 if(IS_IOS&&!IS_STANDALONE())return; // 아이폰은 홈 화면 앱에서만 알림 가능
 window.OneSignalDeferred=window.OneSignalDeferred||[];
 OneSignalDeferred.push(async OS=>{
  try{await OS.init({appId:OS_ID(),safari_web_id:(window.WUS_CONFIG&&WUS_CONFIG.ONESIGNAL_SAFARI_ID)||undefined,serviceWorkerParam:{scope:location.pathname.replace(/[^/]*$/,'')},serviceWorkerPath:location.pathname.replace(/[^/]*$/,'').slice(1)+'OneSignalSDKWorker.js'});OS_READY=true;
   if(ACC&&ACC.srv)try{await OS.login(pushExt())}catch(e){}
   try{OS.Notifications.addEventListener('permissionChange',()=>{if(location.hash==='#set')render()})}catch(e){}
  }catch(e){console.warn('OneSignal',e)}
 });
 const s=document.createElement('script');s.src='https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';s.defer=true;document.head.appendChild(s);
}
function pushState(){
 if(!OS_ID()||!ACC||!ACC.srv)return'off';
 if(IS_IOS&&!IS_STANDALONE())return'ios';
 if(!('Notification' in window))return'unsupported';
 return Notification.permission; // granted | denied | default
}
/* 반드시 버튼 클릭 안에서 바로 불러야 해요 (아이폰 규칙) */
function pushAsk(){
 const st=pushState();
 if(st==='ios'){toast('Safari 공유 버튼 → 홈 화면에 추가 후, 홈 화면의 Twingle 앱에서 켜 주세요');return Promise.resolve(false)}
 if(st!=='default'&&st!=='granted')return Promise.resolve(false);
 let p;
 try{p=(window.OneSignal&&OneSignal.Notifications)?OneSignal.Notifications.requestPermission():Notification.requestPermission()}catch(e){p=Promise.resolve()}
 return Promise.resolve(p).then(async()=>{
  const ok=('Notification' in window)&&Notification.permission==='granted';
  if(ok&&window.OneSignal&&OS_READY){try{await OneSignal.login(pushExt());if(OneSignal.User&&OneSignal.User.PushSubscription)await OneSignal.User.PushSubscription.optIn()}catch(e){}}
  return ok;
 });
}
function pushLogout(){try{if(window.OneSignal&&OS_READY)OneSignal.logout()}catch(e){}}

/* ---------- 로그인 · 가입 ---------- */
function localAccounts(){try{return JSON.parse(localStorage.getItem('wus.accounts')||'{}')}catch(e){return{}}}
async function signIn(nick,pw,mode,invite){
 nick=String(nick).trim().replace(/#\d*$/,'');if(!/^[\p{L}\p{N}_.\-]{1,16}$/u.test(nick))throw new Error('닉네임은 1~16자 (한글·영문·숫자·_ . -)로 정해 주세요');
 if(String(pw).length<4)throw new Error('비밀번호는 4자 이상이에요');
 const ph=await pwHash(nick,pw),key=nickKey(nick);
 if(API_URL()){
  const j=await rawApi(mode==='signup'?'signup':'login',{nick,ph,invite:invite||''});
  ACC={nick:j.nick||nick,key,ph,srv:true,num:j.num||0};loadLocal();if(j.data)mergeRemote(j.data);if(j.photo){S.prof=S.prof||{};if(!S.prof.photo)S.prof.photo=j.photo}
 }else{
  const accs=localAccounts();
  if(mode==='signup'){if(accs[key])throw new Error('이미 이 기기에 있는 닉네임이에요');accs[key]={nick,ph,c:today()};localStorage.setItem('wus.accounts',JSON.stringify(accs))}
  else{if(!accs[key])throw new Error('이 기기에 없는 닉네임이에요. “처음이에요”로 만들어 주세요');if(accs[key].ph!==ph)throw new Error('비밀번호가 맞지 않아요')}
  ACC={nick:accs[key].nick,key,ph,srv:false};loadLocal();
 }
 localStorage.setItem('wus.session',JSON.stringify(ACC));
 if(!S.set.name)S.set.name=ACC.nick;
 save();syncState=ACC.srv?'구글 드라이브와 동기화 중':'이 기기에만 저장';
 return ACC;
}
function restoreSession(){try{const a=JSON.parse(localStorage.getItem('wus.session')||'null');if(a&&a.key){ACC=a;loadLocal();return true}}catch(e){}return false}
function signOut(){pushLogout();if(syncT){clearTimeout(syncT);syncT=0}localStorage.removeItem('wus.session');ACC=null;S=blank()}

/* ---------- 동기화 ---------- */
let syncT=0,syncState='이 기기에만 저장',syncBusy=false;
const syncBody=()=>({v:2,resetAt:S.resetAt||0,set:S.set,p:S.p,days:S.days,notes:S.notes,saved:S.saved,les:S.les,talk:S.talk,hist:S.hist,prof:S.prof,gq:S.gq,fav:S.fav,ck:S.ck});
/* 예전 단어 번호(A1-0001 …) → 새 단어 ID로 학습 기록 옮기기. 레슨 진행 표시는 새 커리큘럼에 맞게 새로 시작해요 */
let IDMAP=null,IDMAPP=null;
const OLDID=/^b?[AB][12]-\d{4}$/;
const hasOld=p=>{for(const k in p||{})if(OLDID.test(k))return true;return false};
function loadIdMap(){return IDMAPP=IDMAPP||fetch('idmap.json',{cache:'no-cache'}).then(r=>r.json()).then(j=>{IDMAP=j}).catch(()=>{IDMAP={}})}
function migP(d){
 if(!d||!IDMAP||!hasOld(d.p))return false;const np={};
 for(const k in d.p){const nk=OLDID.test(k)?IDMAP[k]:k;if(!nk)continue;const r=d.p[k],l=np[nk];if(!l||+r.split(',')[4]>+l.split(',')[4])np[nk]=r}
 d.p=np;d.les={};return true;
}
async function migrateLocal(){try{if(!hasOld(S.p))return;await loadIdMap();if(migP(S))save()}catch(e){console.warn('migrate',e)}}
function mergeRemote(d){
 if(!d)return;
 if(hasOld(d.p)||hasOld(S.p)){if(!IDMAP){loadIdMap().then(()=>{try{mergeRemote(d);save();if(ACC&&typeof route!=='undefined'&&route&&!$('#onb.on'))render()}catch(er){console.warn('merge',er)}});return}migP(d);migP(S)}
 if((d.resetAt||0)<(S.resetAt||0))return;
 if((d.resetAt||0)>(S.resetAt||0)){const keep=S.set;S={...blank(),...d,set:{...DEF,...(d.set||keep)}};return}
 if(d.set&&(d.set.ts||0)>(S.set.ts||0))S.set={...S.set,...d.set};
 for(const id in d.p||{}){const r=d.p[id],l=S.p[id];if(!l||(+r.split(',')[4]>+l.split(',')[4]))S.p[id]=r}
 for(const k in d.days||{}){const a=S.days[k]||{},b=d.days[k],o={};for(const f of ['n','c','m','s','t','l','g','ss'])o[f]=Math.max(a[f]||0,b[f]||0);S.days[k]=o}
 for(const k in d.notes||{})if(!(k in S.notes))S.notes[k]=d.notes[k];
 const ids=new Set(S.saved.map(x=>x.id));for(const x of d.saved||[])if(!ids.has(x.id))S.saved.push(x);
 for(const k in d.les||{}){const a=S.les[k],b=d.les[k];if(!a){S.les[k]=b;continue}a.a=(a.a||[0,0,0,0]).map((v,i)=>Math.max(v,(b.a||[])[i]||0));a.st=Math.max(a.st||0,b.st||0)}
 for(const k in d.talk||{})S.talk[k]=Math.max(S.talk[k]||0,d.talk[k]);
 const hs=new Set(S.hist.map(x=>x.id));for(const x of d.hist||[])if(!hs.has(x.id))S.hist.push(x);S.hist.sort((a,b)=>b.t-a.t);S.hist=S.hist.slice(0,40);
 if(d.prof&&!S.prof)S.prof=d.prof;
 for(const k in d.gq||{})S.gq[k]=Math.max(S.gq[k]||0,d.gq[k]);
 for(const k in d.fav||{})if(!(k in S.fav))S.fav[k]=d.fav[k];
 if(d.ck&&(!S.ck||(d.ck.hist||[]).length>(S.ck.hist||[]).length))S.ck=d.ck;
}
async function initSync(){
 if(!hasAI()||!S.set.sync){syncState=hasAI()?'동기화 꺼짐 — 이 기기에만 저장':'이 기기에만 저장';return}
 syncState='불러오는 중…';paintSync();
 try{const j=await api('load',{});mergeRemote(j.data);try{localStorage.setItem(LSK(),JSON.stringify(S))}catch(e){}syncState='구글 드라이브와 동기화 중';paintSync();if(typeof render==='function'&&!$('#onb.on'))render();queueSync()}
 catch(e){syncState='동기화 실패 — '+e.message;paintSync()}
}
function queueSync(){if(!hasAI()||!S.set.sync)return;clearTimeout(syncT);syncT=setTimeout(pushSync,4000)}
async function pushSync(keep){
 if(!hasAI()||!S.set.sync||syncBusy)return;syncBusy=true;
 try{await api('save',{data:syncBody(),stats:(typeof myStats==='function'?myStats():null)},{keep});syncState='구글 드라이브와 동기화 중 · '+new Date().toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'})}
 catch(e){syncState='동기화 실패 — '+e.message}
 syncBusy=false;paintSync();
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&syncT){clearTimeout(syncT);syncT=0;pushSync(true)}});
function paintSync(){const e=$('#syncst');if(e)e.textContent=syncState}

/* ---------- speech: TTS ---------- */
let VOICES=[];
const GOODV=/premium|enhanced|향상|고음질|프리미엄|neural|natural/i;
const vkey=v=>(v.name||'')+' '+(v.voiceURI||'');
const isGood=v=>!!v&&GOODV.test(vkey(v));
const BADV=/eloquence|grandma|grandpa|rocko|shelley|flo|reed|sandy|bahh|bells|boing|bubbles|cellos|wobble|good news|bad news|jester|organ|superstar|trinoids|whisper|zarvox|albert|fred|junior|ralph|kathy/i;
function loadVoices(){try{VOICES=speechSynthesis.getVoices().filter(v=>/^en(-|_|$)/i.test(v.lang))}catch(e){}}
if('speechSynthesis' in window){loadVoices();try{speechSynthesis.addEventListener('voiceschanged',loadVoices)}catch(e){speechSynthesis.onvoiceschanged=loadVoices}}
/* 아이폰은 목소리 목록을 늦게 줘요 — 준비될 때까지 잠깐 기다려요 (최대 1.5초) */
function voicesReady(){
 if(VOICES.length||!('speechSynthesis' in window))return Promise.resolve();
 return new Promise(r=>{let n=0;const t=setInterval(()=>{loadVoices();if(VOICES.length||++n>15){clearInterval(t);r()}},100)});
}
function pickVoice(){
 if(!VOICES.length)loadVoices();
 if(S.set.vname){const v=VOICES.find(v=>v.name===S.set.vname);if(v)return v}
 const us=VOICES.filter(v=>/en[-_]US/i.test(v.lang));const pool=us.length?us:VOICES;
 const ok=v=>!BADV.test(vkey(v));
 // 1) 프리미엄 → 2) 향상된 → 3) 자연스러운 기본 목소리 순서
 const good=[...pool,...VOICES].filter(v=>isGood(v)&&ok(v));
 const pg=good.find(v=>/premium|프리미엄/i.test(vkey(v))&&/en[-_]US/i.test(v.lang))||good.find(v=>/premium|프리미엄/i.test(vkey(v)))||good.find(v=>/en[-_]US/i.test(v.lang))||good[0];
 if(pg)return pg;
 const pref=[/ava|samantha|zoe|evan|nathan|allison|susan|tom|aaron|nicky|alex/i,/google/i];
 for(const r of pref){const v=pool.find(v=>r.test(v.name)&&ok(v));if(v)return v}
 return pool.find(v=>v.localService)||pool[0]||null;
}
const hasGoodVoice=()=>VOICES.some(isGood);
/* 레벨별 말하기 속도: 왕초보일수록 천천히. 설정의 천천히/보통/빠르게는 여기에 곱해져요 */
const LVRATE={A1:.75,A2:.82,B1:.9,B2:.95};
function ttsRate(txt,opt){
 if(opt&&opt.rate)return opt.rate;
 const lr=LVRATE[base(S.set.lv)]||.85,mult=(S.set.rate||.95)/.95,word=!/\s/.test(txt);
 return Math.max(.5,Math.min(1.1,lr*mult*(word?.9:1)));
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
/* 처음 한 번: 기계음 같은 기본 목소리만 있으면 프리미엄 목소리 받는 법 안내 */
function voiceTip(){
 try{if(S.set.vtip||!VOICES.length||hasGoodVoice())return;S.set.vtip=1;save();
  setTimeout(()=>toast(IS_IOS?'🎧 더 자연스러운 목소리: 아이폰 설정 → 손쉬운 사용 → 읽기 및 말하기 → 음성 → 영어 → Ava (프리미엄) 다운로드':'🎧 더 자연스러운 목소리는 설정 → 소리·말하기에서 안내를 확인하세요',9000),1500)}catch(e){}
}
const ABBR=[[/\be\.g\./gi,'for example'],[/\bi\.e\./gi,'that is'],[/\betc\./gi,'et cetera'],[/\bsb\b/g,'somebody'],[/\bsth\b/g,'something'],[/\bsth\./g,'something'],[/\bsb\./g,'somebody'],[/\bMr\./g,'Mister'],[/\bMrs\./g,'Missus'],[/\bDr\./g,'Doctor'],[/\bvs\./g,'versus']];
const cleanTTS=t=>{
 let s=String(t||'');
 s=s.replace(/\([^)]*[가-힣][^)]*\)|\[[^\]]*\]/g,' ');                 // 괄호 속 한글·발음 표기
 s=s.replace(/[가-힣ㄱ-ㅎㅏ-ㅣ]+/g,' ');                                   // 남은 한글
 s=s.replace(/~/g,' ');
 s=s.replace(/(\p{L})\/(\p{L}+)/gu,'$1 or $2');                          // A/B → A or B
 for(const [r,v] of ABBR)s=s.replace(r,v);
 s=s.replace(/[*_#>`~„“”«»"]/g,'').replace(/\p{Extended_Pictographic}/gu,'').replace(/\s*[—–]\s*/g,', ').replace(/\.\.\.|…/g,'.');
 return s.replace(/\s+/g,' ').replace(/\s+([,.!?])/g,'$1').trim();
};
/* 긴 글은 문장 단위로 나눠 이어 읽어요 (아이폰은 긴 글을 단조롭게 읽거나 끊어요) */
const ttsChunks=s=>{const out=[];for(const p of s.match(/[^.!?]+[.!?]*/g)||[s]){const q=p.trim();if(!q)continue;if(out.length&&q.split(/\s+/).length<=1)out[out.length-1]+=' '+q;else out.push(q)}return out};
const PAUSE=350;   // 문장 사이 쉬는 시간(ms)
/* 오디오 모드는 처음 한 번만 정하고 바꾸지 않아요 — 모드를 바꿀 때마다 아이폰 볼륨 표시가 떠요 */
let AUD_SET=false;
function audioPlay(){if(AUD_SET)return;AUD_SET=true;try{if(navigator.audioSession&&navigator.audioSession.type==='auto')navigator.audioSession.type='playback'}catch(e){}}
let SAYID=0;
function say(t,opt){
 opt=opt||{};
 return new Promise(async res=>{
  if(!t||!('speechSynthesis' in window)){res();return}
  try{
   audioPlay();
   const id=++SAYID;
   const txt=cleanTTS(t);if(!txt){res();return}
   if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();await new Promise(r=>setTimeout(r,80))}
   if(!VOICES.length)await voicesReady();
   if(id!==SAYID){res();return}
   const rate=ttsRate(txt,opt);
   const v=pickVoice(),parts=ttsChunks(txt);voiceTip();
   for(let pi=0;pi<parts.length;pi++){const part=parts[pi];
    if(id!==SAYID)break;
    if(pi)await sleep(PAUSE);if(id!==SAYID)break;
    await new Promise(done=>{
     const u=new SpeechSynthesisUtterance(part);u.lang=(v&&v.lang)||'en-US';if(v)u.voice=v;u.rate=rate;u.pitch=1;
     let ok=false;const fin=()=>{if(!ok){ok=true;clearTimeout(g);done()}};
     const g=setTimeout(fin,Math.max(3500,part.length*120/rate));
     u.onend=fin;u.onerror=fin;
     try{speechSynthesis.resume()}catch(e){}
     try{speechSynthesis.speak(u)}catch(e){fin()}
    });
   }
   res();
  }catch(e){res()}
 });
}
function speak(t){if(S.set.voice)say(t)}
function speakNow(t){say(t)}
/* 효과음: 띠링(정답) / 뚜둥(오답) — 파일 없이 Web Audio로 만들어요 */
let ACX=null;
function acx(){try{if(!ACX){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ACX=new C()}if(ACX.state==='suspended')ACX.resume();return ACX}catch(e){return null}}
document.addEventListener('pointerdown',()=>{audioPlay();acx()},{capture:true});
function chime(ok){
 const c=acx();if(!c)return;audioPlay();
 const t0=c.currentTime+.02;
 const notes=ok?[[1318.5,0,.5],[1975.5,.11,.75]]:[[311,0,.16],[233,.15,.32]];
 for(const [f,d,len] of notes){
  const o=c.createOscillator(),g=c.createGain();o.type=ok?'sine':'triangle';o.frequency.value=f;
  g.gain.setValueAtTime(0,t0+d);g.gain.linearRampToValueAtTime(ok?.28:.22,t0+d+.012);g.gain.exponentialRampToValueAtTime(.0008,t0+d+len);
  o.connect(g);g.connect(c.destination);o.start(t0+d);o.stop(t0+d+len+.05);
  if(ok){const o2=c.createOscillator(),g2=c.createGain();o2.type='sine';o2.frequency.value=f*2;g2.gain.setValueAtTime(0,t0+d);g2.gain.linearRampToValueAtTime(.06,t0+d+.012);g2.gain.exponentialRampToValueAtTime(.0008,t0+d+len*.6);o2.connect(g2);g2.connect(c.destination);o2.start(t0+d);o2.stop(t0+d+len)}
 }
 try{navigator.vibrate&&navigator.vibrate(ok?30:[40,60,40])}catch(e){}
}

/* ---------- speech: STT (Safari/Chrome SpeechRecognition) ---------- */
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;
let STT_OK=!!SRC;
function listen(h){
 if(!SRC)return null;
 let r;try{r=new SRC()}catch(e){STT_OK=false;return null}
 r.lang='en-US';r.interimResults=true;r.continuous=false;r.maxAlternatives=1;
 let fin='',ended=false;
 r.onresult=e=>{let inter='';for(let i=e.resultIndex;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)fin+=(fin?' ':'')+t.trim();else inter+=t}h.onPart&&h.onPart((fin+' '+inter).trim())};
 r.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'){STT_OK=false;h.onErr&&h.onErr(e.error==='not-allowed'?'마이크 권한이 꺼져 있어요. 설정에서 마이크를 허용해 주세요.':'이 환경에서는 음성 인식을 쓸 수 없어요. 키보드의 🎤 받아쓰기를 이용해 주세요.')}else if(e.error!=='no-speech'&&e.error!=='aborted'){h.onErr&&h.onErr('음성 인식 오류: '+e.error)}};
 r.onend=()=>{if(ended)return;ended=true;h.onEnd&&h.onEnd(fin.trim())};
 try{speechSynthesis.cancel()}catch(e){}
 try{r.start()}catch(e){return null}
 return r;
}

/* ---------- answer checking & explanations ---------- */
function norm(s){return String(s).toLowerCase().replace(/[’‘`]/g,"'").replace(/\(.*?\)/g,'').replace(/\b(sb|sth|someone|something|one's)\b/g,' ').replace(/~/g,' ').replace(/[^a-z0-9 /']/g,' ').replace(/'/g,'').replace(/\s+/g,' ').trim()}
function typedOk(inp,o){
 const strip=x=>norm(x).replace(/^(to|a|an|the) /,'');
 const a=strip(inp);if(!a)return false;
 const w=norm(o.w);const alts=[w,...w.split(' / '),...w.split('/').map(s=>s.trim())].filter(Boolean).map(strip);
 return alts.some(x=>x===a||x.replace(/ /g,'')===a.replace(/ /g,''));
}
function matchScore(target,said){
 const tw=norm(target).split(' ').filter(Boolean),sw=norm(said).split(' ').filter(Boolean);
 const pool=sw.slice();let hit=0;const marks=tw.map(w=>{const i=pool.findIndex(x=>x===w||(w.length>4&&x.length>4&&(x.startsWith(w.slice(0,-1))||w.startsWith(x.slice(0,-1)))));if(i>=0){pool.splice(i,1);hit++;return 1}return 0});
 return{pct:tw.length?Math.round(hit/tw.length*100):0,marks,words:sw.length};
}
function heardHTML(target,marks){const raw=target.split(/\s+/);let k=0;return raw.map(t=>{const n=norm(t);if(!n)return esc(t);const m=marks[k++];return `<span class="${m?'hit':'miss'}">${esc(t)}</span>`}).join(' ')}
const KIND={n:'a noun',v:'a verb',a:'an adjective or adverb'};
function enExp(o){
 const d=(o.en||'').replace(/\.$/,'');
 if(o.t==='p'&&o.w.split(' ').length>3)return d?`“${o.w}” means: ${d}.`:`Listen to the sentence again and say it slowly, word by word.`;
 let s=o.t==='p'?`“${o.w}” is an expression.`:`“${o.w}” is ${KIND[o.t]||'a word'}.`;
 if(d)s+=` It means: ${d}.`;
 if(o.t==='v')s+=` Use it like this: “to ${o.w.replace(/^to /,'')}”.`;
 if(o.nt.includes('idiom'))s+=' It is an idiom that native speakers use in everyday talk.';
 return s;
}
function koExp(o){
 const m=o.ko||'';let s;
 if(o.t==='n')s=`‘${o.w}’는 명사로, ‘${m}’라는 뜻이에요.`;
 else if(o.t==='v')s=`‘${o.w}’는 동사로, ‘${m}’라는 뜻이에요.`;
 else if(o.t==='a')s=`‘${o.w}’는 형용사·부사로, ‘${m}’라는 뜻이에요.`;
 else if(o.w.split(' ').length>3)s=`이 문장은 ‘${m}’라는 뜻이에요. 끊어서 천천히 따라 말해 보세요.`;
 else s=`‘${o.w}’는 ‘${m}’라는 뜻의 표현이에요.`;
 if(o.nt.includes('idiom'))s+=' 원어민이 자주 쓰는 관용 표현이에요.';
 if(o.nt.includes('biz'))s+=' 회사·업무 상황에서 자주 써요.';
 return s;
}
const spkBtn=t=>`<button class="spk" data-act="say" data-t="${esc(t)}" aria-label="발음 듣기">${I.spk}</button>`;
function expBlock(o,miss){
 const en=`<div class="exp"><span class="tag">ENGLISH</span><div>${esc(enExp(o))}</div><div class="exs">${esc(o.ex)}</div></div>`;
 const ko=`<div class="exp"><span class="tag">한국어 설명</span><div>${esc(koExp(o))}</div><div>발음 <b>[${esc(hangul(disp(o)))}]</b></div><div class="exs">${esc(o.ex)}<br>${esc(o.exk)}</div></div>`;
 return miss>=2?ko+en:en;
}

/* ---------- AI로 단어 정보 채우기 (서버 시트에 저장해서 모두 같이 써요) ---------- */
const needFill=o=>!!o&&(!o.ko||o.exf||!o.exk||!o.en);
const clozeOf=o=>{const k=(o.k||o.w).split(' ')[0].toLowerCase();const t=String(o.ex||'').match(/[A-Za-z][A-Za-z'’-]*/g)||[];return t.find(x=>{const l=x.toLowerCase();return l===k||(k.length>=4&&l.startsWith(k.slice(0,Math.max(3,k.length-2))))})||null};
let WXTS=0;
function applyWX(id,x){
 const o=WID[id];if(!o||!x)return;
 if(x.ko&&!o.ko)o.ko=x.ko;if(x.en&&!o.en)o.en=x.en;
 if(x.ex&&o.exf){o.ex=x.ex;o.exk=x.exk||o.ko;o.c=x.c&&String(x.ex).includes(x.c)?x.c:clozeOf(o);o.exf=0}
 else if(x.exk&&!o.exk)o.exk=x.exk;
 if(o.exf&&o.ko)o.exk=o.ko;
}
function loadWX(){try{const j=JSON.parse(localStorage.getItem('wus.wx')||'null');if(j){WXTS=j.ts||0;for(const id in j.d)applyWX(id,j.d[id])}}catch(e){}}
function storeWX(rows){
 let j;try{j=JSON.parse(localStorage.getItem('wus.wx')||'null')}catch(e){}j=j||{ts:0,d:{}};
 for(const r of rows){j.d[r.id]={ko:r.ko,en:r.en,ex:r.ex,exk:r.exk,c:r.c};if(r.ts>j.ts)j.ts=r.ts;applyWX(r.id,r)}
 WXTS=j.ts;try{localStorage.setItem('wus.wx',JSON.stringify(j))}catch(e){}
}
/* 다른 사람이 채운 단어 정보 받아 오기 */
async function syncWX(){if(!API_URL())return;try{const j=await rawApi('wx',{since:WXTS});if(j.rows&&j.rows.length)storeWX(j.rows)}catch(e){}}
let FILLQ=Promise.resolve();
function fillWords(list){
 const todo=list.filter(needFill);if(!todo.length||!hasAI())return Promise.resolve(0);
 const run=async()=>{
  let n=0;
  for(let i=0;i<todo.length;i+=15){
   const part=todo.slice(i,i+15).filter(needFill);if(!part.length)continue;
   const j=await api('fill',{items:part.map(o=>({id:o.id,w:o.w,t:o.t,ko:o.ko||'',en:o.en||'',ex:o.exf?'':o.ex,exk:o.exk&&!o.exf?o.exk:'',lv:CH[o.ci].lv,biz:isBiz(CH[o.ci].lv)?1:0}))});
   if(j.rows){storeWX(j.rows);n+=j.rows.length}
  }
  return n;
 };
 const p=FILLQ.then(run,run);FILLQ=p.catch(()=>0);return p;
}
/* 로그인 후: 공유된 단어 정보 받고, 지금 코스의 다음 레슨 3개를 미리 채워 둬요 */
async function afterBoot(){
 await syncWX();
 if(!hasAI())return;
 const cur=curLesson(),Ls=LORDER[S.set.lv]||[],i=Ls.indexOf(cur);
 const ws=Ls.slice(Math.max(0,i),i+3).flatMap(L=>L.words);
 try{await fillWords(ws)}catch(e){}
}

/* ---------- saved sentences ---------- */
function saveSentence(de,ko,src,kind){
 de=String(de||'').trim();if(!de)return false;
 const ex=S.saved.find(x=>x.de===de);if(ex){S.saved=S.saved.filter(x=>x!==ex);save();return false}
 S.saved.unshift({id:uid(),de,ko:ko||'',src:src||'',k:kind||'s',d:today()});save();return true;
}
const isSaved=de=>S.saved.some(x=>x.de===String(de||'').trim());
