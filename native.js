/* =========================================================
   Twingle 아이폰 앱 전용 (Capacitor)
   - 웹(GitHub Pages)에서는 이 파일이 없고, 있어도 아무것도 하지 않아요.
   - core.js 바로 다음에 불러와서 마이크·음성 인식·읽어주기·효과음 진동·알림을
     아이폰 기능으로 바꿔 끼워요. 화면과 학습 로직은 웹과 똑같아요.
   ========================================================= */
(function(){
 const C=window.Capacitor;
 if(!C||typeof C.isNativePlatform!=='function'||!C.isNativePlatform())return;
 const reg=n=>window.capacitorExports.registerPlugin(n);
 const SR=reg('SpeechRecognition'),TTS=reg('TextToSpeech'),LN=reg('LocalNotifications'),HP=reg('Haptics');
 window.IS_APP=true;
 document.documentElement.classList.add('app');

 /* ---------- 읽어주기 (아이폰 기본 음성 엔진) ---------- */
 let NV=[];
 TTS.getSupportedVoices().then(r=>{
  NV=(r.voices||[]).map((v,i)=>({name:v.name,lang:v.lang,localService:true,voiceURI:v.voiceURI,idx:i})).filter(v=>/^en(-|_|$)/i.test(v.lang));
  loadVoices();
 }).catch(()=>{});
 loadVoices=function(){if(NV.length)VOICES=NV};
 const _cancel=window.speechSynthesis&&speechSynthesis.cancel.bind(speechSynthesis);
 try{speechSynthesis.cancel=function(){SAYID++;TTS.stop().catch(()=>{});try{_cancel&&_cancel()}catch(e){}}}catch(e){}
 say=function(t,opt){
  opt=opt||{};
  return new Promise(async res=>{
   try{
    if(!t){res();return}
    const id=++SAYID;
    const txt=cleanTTS(t);if(!txt){res();return}
    if(!VOICES.length)await voicesReady();
    if(id!==SAYID){res();return}
    const base=S.set.rate||.95,word=!/\s/.test(txt.replace(/^(der|die|das)\s/i,''));
    const rate=opt.rate||(word?base*.92:Math.min(1.25,base*1.05));
    const v=pickVoice(),parts=ttsChunks(txt);
    for(const part of parts){
     if(id!==SAYID)break;
     await TTS.speak({text:part,lang:(v&&v.lang)||'en-US',rate,pitch:1,volume:1,voice:(v&&v.idx!=null)?v.idx:-1,category:'playback',queueStrategy:0}).catch(()=>{});
    }
   }catch(e){}
   res();
  });
 };

 /* ---------- 효과음 + 진동 ---------- */
 const _chime=chime;
 chime=function(ok){
  _chime(ok);
  try{ok?HP.notification({type:'SUCCESS'}):HP.notification({type:'ERROR'})}catch(e){}
 };

 /* ---------- 음성 인식 (아이폰 자체 영어 인식) ---------- */
 STT_OK=true;
 listen=function(h){
  let last='',ended=false,stopped=false,aborted=false,timer=0,endT=0;const hs=[];
  const cleanup=()=>{clearTimeout(timer);clearTimeout(endT);hs.forEach(x=>{try{x.remove()}catch(e){}});hs.length=0};
  const done=()=>{if(ended)return;ended=true;cleanup();if(!aborted&&h.onEnd)h.onEnd(last.trim())};
  const ctl={
   stop(){if(stopped)return;stopped=true;SR.stop().catch(()=>{});endT=setTimeout(done,1200)},
   abort(){aborted=true;ctl.stop();done()}
  };
  /* 말을 멈추면 1.6초 뒤 자동으로 끝내요 (아무 말 없으면 8초) */
  const arm=()=>{clearTimeout(timer);timer=setTimeout(()=>ctl.stop(),last?1600:8000)};
  (async()=>{
   try{
    SAYID++;TTS.stop().catch(()=>{});
    let p=await SR.checkPermissions();
    if(p.speechRecognition!=='granted')p=await SR.requestPermissions();
    if(p.speechRecognition!=='granted'){ended=true;cleanup();h.onErr&&h.onErr('마이크·음성 인식이 꺼져 있어요. 아이폰 설정 → Twingle에서 켜 주세요.');h.onEnd&&h.onEnd('');return}
    if(stopped){done();return}
    hs.push(await SR.addListener('partialResults',d=>{const m=((d&&d.matches)||[])[0]||'';if(m){last=m;if(!ended&&h.onPart)h.onPart(m)}if(!stopped)arm()}));
    hs.push(await SR.addListener('listeningState',d=>{if(d&&d.status==='stopped'){stopped=true;clearTimeout(endT);endT=setTimeout(done,400)}}));
    if(stopped){done();return}
    await SR.start({language:'en-US',maxResults:1,partialResults:true,popup:false});
    arm();
   }catch(e){
    if(ended)return;
    const m=String((e&&e.message)||e||'');
    ended=true;cleanup();
    h.onErr&&h.onErr(/microphone|in use/i.test(m)?'마이크를 다른 앱이 쓰고 있어요. 잠시 후 다시 눌러 주세요.':'음성 인식 오류: '+m);
    h.onEnd&&h.onEnd(last.trim());
   }
  })();
  return ctl;
 };

 /* ---------- 알림 (서버 없이 이 아이폰에서 직접) ---------- */
 const NIDS=Array.from({length:14},(_,i)=>100+i);
 let NPERM='default';
 const permOf=p=>{const d=p&&p.display;return d==='granted'?'granted':d==='denied'?'denied':'default'};
 const refreshPerm=()=>LN.checkPermissions().then(p=>{NPERM=permOf(p)}).catch(()=>{});
 const notifOn=()=>!!ACC&&!!S.prof&&(S.prof.notif||'all')!=='none';
 const studied=k=>{const x=S.days&&S.days[k];return !!(x&&(x.n||x.t||x.l||x.s||x.g))};
 const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 async function resched(){
  try{
   await LN.cancel({notifications:NIDS.map(id=>({id}))}).catch(()=>{});
   if(!notifOn()||NPERM!=='granted')return;
   const [hh,mm]=String(S.prof.ntime||'20:00').split(':').map(Number);
   const now=new Date(),list=[];
   for(let i=0;i<14;i++){
    const at=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i,hh||0,mm||0,0);
    if(at<=now)continue;
    if(i===0&&studied(today()))continue;
    const st=i===0?streak():0;
    list.push({id:NIDS[i],title:'Twingle 영어',body:st>0?`🔥 ${st}일 연속 학습 중! 오늘 기록이 끊기지 않게 5분만 해 볼까요?`:'오늘 영어 아직이에요. 5분만 Twingle 해 볼까요?',schedule:{at,allowWhileIdle:true}});
   }
   if(list.length)await LN.schedule({notifications:list});
  }catch(e){console.warn('notif',e)}
 }
 let rsT=0;const reschedSoon=()=>{clearTimeout(rsT);rsT=setTimeout(resched,1500)};
 pushLoad=function(){refreshPerm().then(resched)};
 pushState=function(){if(!ACC)return'off';return NPERM};
 pushAsk=function(){
  return LN.requestPermissions().then(p=>{NPERM=permOf(p);resched();return NPERM==='granted'}).catch(()=>false);
 };
 pushLogout=function(){LN.cancel({notifications:NIDS.map(id=>({id}))}).catch(()=>{})};
 const _save=save;
 save=function(){const r=_save.apply(this,arguments);reschedSoon();return r};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ACC)pushLoad()});
 refreshPerm();
 window.addEventListener('load',()=>{
  if(window.ACT)ACT.pushtest=async b=>{
   b.disabled=true;
   try{await LN.schedule({notifications:[{id:99,title:'Twingle 영어',body:'알림이 잘 와요! 매일 정한 시간에 알려 드릴게요.',schedule:{at:new Date(Date.now()+5000)}}]});toast('5초 뒤에 알림이 와요 (홈 화면으로 나가 보세요)',3000)}
   catch(e){toast('보내지 못했어요: '+(e.message||e))}
   b.disabled=false;
  };
 });
})();
