/* 02~05 절차 모션(가상 화면). build/gen_motion.js 가 만든다 */
(()=>{
const I={ai:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01"/></svg>',me:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>',re:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4"/></svg>',ps:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',pl:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>'};
const who=(w,old)=>`<span class="who ${old?'od':w}" title="${w=='ai'?'AI가 처리':'사람이 직접'}">${I[w]}</span>`;
/* ── 장면 부품: 640×360 */
const r=(x,y,w,h,c,k=4,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${k}" class="${c}" ${a}/>`, d=t=>`style="--d:${t.toFixed(2)}s"`;
const t=()=>'';   // 작은 화면이라 장면 안 글자는 뺀다
const cur=(a,b,x,y,dl=0,tm=1.2)=>`<g class="cur" style="--a:${a}px;--b:${b}px;--x:${x}px;--y:${y}px;--d:${dl}s;--t:${tm}s"><path class="cu" d="M0 0v26l7-6 5 11 5-2-5-11h9z"/></g>`;
const ok=(x,y,dl,c='ps')=>`<g class="pop" ${d(dl)}><circle cx="${x}" cy="${y}" r="13" class="${c}"/>${c=='ps'?`<path class="ck" d="M${x-6} ${y}l4 5 8-9"/>`:''}</g>`;
const svg=(b,n)=>`<svg class="fs" viewBox="0 0 640 360" aria-hidden="true"><rect width="640" height="360" class="${n?'deskn':'desk'}"/>${b}</svg>`;
const win=(x,y,w,h,tt,b='',c='',a='')=>`<g class="${c}" ${a}>${r(x,y,w,h,'w',4)}${r(x,y,w,30,'tb',4)}${t(x+12,y+21,tt)}${r(x+w-24,y+10,12,10,'dk',2)}${b}</g>`;
const card=(tt,b,chip='')=>`${r(40,28,560,304,'w',16)}${t(68,68,tt)}${chip?r(572-chip.length*12-24,46,chip.length*12+24,32,'bs',16)+t(572-chip.length*12-12,68,chip):''}${b}`;
const grid=(x,y,c,w,n)=>{let s='';for(let i=0;i<=n;i++)s+=`<path class="gr" d="M${x} ${y+i*28}h${c*w}"/>`;for(let i=0;i<=c;i++)s+=`<path class="gr" d="M${x+i*w} ${y}v${n*28}"/>`;return s};
const O={
 login:(n,c=4)=>svg([0,1,2,3].slice(0,c).map(i=>win(30+i*84,20+i*42,320,180,n+' '+(i+1),r(60+i*84,72+i*42,260,30,'ln')+r(60+i*84,112+i*42,260,30,'ln')+r(60+i*84,156+i*42,110,30,'dk'),'pop',d(i*.32))).join('')+cur(180,60,168+(c-1)*84,184+(c-1)*42,.2)),
 files:n=>svg(win(50,24,540,312,n,Array.from({length:15},(_,i)=>{const x=84+(i%5)*98,y=72+(i/5|0)*86;return `<g class="pop" ${d(i*.09)}>${r(x,y,52,64,'w')}${r(x,y+38,52,18,'ps',2)}${r(x+10,y+12,32,5,'ln',2)}${r(x+10,y+22,22,5,'ln',2)}</g>`}).join(''))+cur(560,300,320,180)),
 paste:(n,tabs)=>svg(win(24,16,592,328,n,grid(40,60,6,93,8)+[0,1,2,3,4,5].map(c=>[0,1,2,3,4,5,6,7].map(w=>r(50+c*93,69+w*28,50+(c*17+w*23)%24,10,'md',2)).join('')).map((s,i)=>`<g class="fd" ${d(i*.22)}>${s}</g>`).join('')+tabs.map((q,i)=>r(40+i*96,300,90,32,i==1?'w':'ln')+t(52+i*96,322,q,'mu')).join(''))+cur(70,80,560,270)),
 sum:(n,f)=>svg(win(24,16,592,328,n,r(40,54,560,32,'w')+`<g class="fd" ${d(.2)}>${t(54,76,f)}</g>`+grid(40,96,6,93,8)+[0,1,2,3,4,5,6,7].map(w=>r(50,105+w*28,60,10,'md',2)+r(143,105+w*28,44,10,'md',2)+`<g class="fd" ${d(.4+w*.12)}>${r(505,97+w*28,93,26,'bs',0)}${r(530,105+w*28,56,10,'dk',2)}</g>`).join(''))+cur(120,60,570,310,.3)),
 diff:(a,b)=>svg([[24,a],[330,b]].map(([x,n],k)=>win(x,40,286,280,n,[0,1,2,3,4,5,6].map(i=>r(x+16,86+i*32,90,12,'ln',2)+r(x+180,86+i*32,i==3&&k?52:86,12,i==3?'ng':'md',2)).join(''))).join('')+`<g class="pop" ${d(.9)}><circle cx="320" cy="188" r="24" class="ng"/><text x="313" y="198" class="bg iv">?</text></g>`+cur(180,90,350,204,0)),
 form:(n,b)=>svg(win(60,20,520,320,n,[0,1,2,3,4].map(i=>r(90,68+i*40,90,14,'md',2)+r(200,60+i*40,340,30,'ln')+`<g>${r(212,69+i*40,130+(i*47)%120,12,'dk',2,`style="--d:${i*.24}s"`).replace('class="dk"','class="dk sx"')}</g>`).join('')+r(420,284,120,40,'dk')+t(462,310,b,'iv'))+cur(260,80,500,308)),
 list:(n,q)=>svg(win(50,24,540,312,n,[0,1,2,3,4].map(i=>r(66,68+i*50,508,42,'ln')+r(84,83+i*50,150+(i*37)%90,12,'dk',2)+`<g class="fd" ${d(.2+i*.26)}>${r(480,76+i*50,78,26,'w')+t(492,95+i*50,q,'mu')}</g>`).join(''))+cur(530,86,530,290)),
 check:n=>svg(win(50,24,540,312,n,[0,1,2,3,4,5,6].map(i=>r(72,66+i*36,22,22,'w')+`<g class="pop" ${d(i*.18)}>${r(76,70+i*36,14,14,'dk',2)}</g>`+r(116,71+i*36,140+(i*41)%110,12,'md',2)+r(470,71+i*36,90,12,'ln',2)).join(''))+cur(90,76,90,300)),
 calc:n=>svg(win(40,24,320,312,n,[0,1,2,3,4,5].map(i=>r(64,76+i*40,120,12,'ln',2)+r(250,76+i*40,86,12,i==5?'dk':'md',2)).join(''))+`${r(400,70,190,236,'w',12)}${r(418,88,154,44,'ln')}<g class="fd" ${d(.7)}>${r(470,104,90,14,'dk',2)}</g>`+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`<g class="pop" ${d(i*.1)}>${r(418+(i%3)*54,146+(i/3|0)*38,46,30,'md')}</g>`).join('')+cur(440,170,560,290)),
 shop:(n,buy)=>svg(win(50,24,540,312,n,r(74,74,190,190,'ln',8)+r(112,118,114,100,'md',8)+r(292,80,220,16,'dk',3)+r(292,108,140,12,'md',3)+[0,1,2].map(i=>r(292,142+i*40,270,30,'w')+`<g class="fd" ${d(.25+i*.3)}>${r(304,152+i*40,120+i*24,10,'dk',2)}</g>`).join('')+r(292,276,270,42,buy?'ik':'dk',6)+(buy?ok(540,297,1.2):''))+cur(200,120,buy?430:540,buy?304:240)),
 msg:(n,s)=>svg(win(60,30,520,300,n,r(84,80,472,90,'ln')+r(104,100,200,12,'md',2)+r(104,124,280,12,'md',2)+r(84,190,472,70,'w')+`<g class="fd" ${d(.5)}>${t(104,232,s)}</g>`+r(446,276,110,38,'dk')+t(482,301,'등록','iv'))+cur(160,230,520,300,.3))
};
const N={
 collect:(n,ns,chip)=>svg(card(n,ns.map((q,i)=>t(68,118+i*44,q,'mu')+r(190,106+i*44,320,10,'ln',5)+`<rect x="190" y="${106+i*44}" width="320" height="10" rx="5" class="br sx" ${d(i*.14)}/>`+ok(552,111+i*44,.3+i*.14)).join(''),chip),1),
 match:(n,a,b)=>svg(card(n,t(68,108,a,'mu')+t(410,108,b,'mu')+[0,1,2,3,4].map(i=>{const w=110+(i*31)%50;return r(68,126+i*38,w,16,'md')+r(410,126+i*38,w,16,'md')+`<path class="lk fd" ${d(.2+i*.16)} d="M${78+w} ${134+i*38}H400"/>`+ok(320,134+i*38,.34+i*.16)}).join('')),1),
 rules:(n,ns)=>svg(card(n,ns.map((q,i)=>r(68,92+i*(220/ns.length),504,200/ns.length-4,'bs',10)+t(124,92+i*(220/ns.length)+100/ns.length+4,q)+ok(96,92+i*(220/ns.length)+100/ns.length-2,.25+i*.28)).join('')),1),
 queue:(n,s)=>svg(card(n,r(380,96,192,208,'bs',12)+t(400,128,s)+[0,1,2,3].map(i=>`<g class="sl" ${d(.1+i*.24)}>${r(400,144+i*38,152,30,'w',6)}${r(412,154+i*38,70,10,'md',2)}${r(506,154+i*38,34,10,'br',2)}</g>`).join('')+[0,1,2].map(i=>r(68,120+i*56,150,42,'ln',8)).join('')+`<path class="lk" d="M240 200h108m-14-12 14 12-14 12"/>`),1),
 talk:(n,s)=>svg(card(n,r(68,96,504,80,'ln',12)+r(92,118,220,12,'md',2)+r(92,142,300,12,'md',2)+`<g class="sl" ${d(.4)}>${r(68,200,400,76,'bs',12)}${t(128,246,s)}</g>`+ok(98,238,.7)),1),
 otp:n=>svg(card(n,r(68,96,140,214,'w',18)+r(110,108,56,8,'md',4)+`<g class="pop" ${d(.1)}>${r(82,136,112,62,'bs',10)}${r(94,152,70,10,'br',3)}${r(94,172,46,10,'md',3)}</g>`+t(250,142,'인증번호','mu')+[0,1,2,3,4,5].map(i=>r(250+i*54,160,44,56,'w',8)+`<circle cx="${272+i*54}" cy="188" r="8" class="ik pop" ${d(.4+i*.14)}/>`).join('')),1),
 pay:n=>svg(card(n,[0,1].map(i=>r(68,98+i*66,504,48,'w',8)+[0,1,2,3].map(j=>`<circle cx="${96+j*26}" cy="${122+i*66}" r="7" class="ik pop" ${d(.2+i*.6+j*.12)}/>`).join('')).join('')+r(68,240,220,48,'ln',8))+cur(560,300,250,120,0,1),1),
 press:(n,b)=>svg(card(n,[0,1,2].map(i=>r(68,98+i*40,504,30,'ln',6)+r(84,108+i*40,150+(i*43)%80,10,'md',2)+r(490,108+i*40,66,10,'dk',2)).join('')+r(212,236,216,64,'ik',14)+t(320-b.length*8.4,275,b,'iv')+ok(462,268,1.25))+cur(560,120,404,282,.1,.9),1),
 hold:(n,s)=>svg(card(n,[0,1,2,3].map(i=>r(68,94+i*54,504,44,i==2?'w':'ln',8)+r(116,110+i*54,130+(i*51)%90,12,'md',2)+(i==2?`<g class="pop" ${d(.5)}><circle cx="92" cy="224" r="13" class="wn"/><rect x="90.500" y="216" width="3" height="10" class="wh"/><rect x="90.500" y="229" width="3" height="3" class="wh"/></g>`+`<g class="fd" ${d(.6)}>${t(400,230,s)}</g>`:ok(92,116+i*54,.15+i*.1))).join(''))+cur(580,110,520,228,.5,.8),1)
};
/* ── 절차: 사이트 «수기 → AI» 에 이미 실린 단계만 */
const D={
 '04':{lb:'자사몰 정산',h:'자사몰 4곳 월마감, 버튼 세 번.',b:[['몰별 주문·취소·배송 내려받기',O.files('내려받기')],['결제대행사별 엑셀 받기',O.login('결제대행',3)],['정산 파일 9~13시트에 붙여넣기',O.paste('정산 파일',['주문','취소','배송','결제','환불','수수료'])],['전표입력 파일 작성',O.sum('전표입력 파일','=SUMIFS(금액, 몰, …)')],['회계시스템에 전표 입력',O.form('전표 입력','저장')]],
  a:[['결제사 인증번호',N.otp('결제사 로그인'),'me'],['매일 07:30 주문·환불·교환 수집',N.collect('자동 수집',['몰 1','몰 2','몰 3','몰 4'],'07:30'),'ai'],['결제대행 정산 매일 수집·대사',N.match('주문별 대사','주문','결제대행'),'ai'],['인식매출·확정월 재검증',N.rules('재검증',['인식매출','확정월']),'ai'],['전표 파일 생성·대기함 전송',N.queue('전표 전송','대기함'),'ai'],['전표 발행',N.press('전표 대기함','전표 발행'),'me']],p:[['4/4','몰 원 단위 일치'],['9,402','주문 대사 · 불일치 0'],['3번','월말 버튼']]},
 '03':{lb:'위탁 정산',h:'34채널 정산, 수기 파일 없이.',b:[['채널 사이트 34곳 로그인',O.login('채널')],['원천 파일 45개 내려받기',O.files('내려받기')],['시트에 붙여넣기',O.paste('정산 파일',['채널 1','채널 2','채널 3','채널 4','채널 5','채널 6'])],['SUMIFS로 집계',O.sum('정산 파일','=SUMIFS(금액, 채널, …)')],['차이를 손으로 대사',O.diff('정산서','집계표')],['전표 파일 작성',O.sum('전표 파일','=집계!F12')],['회계시스템에 입력',O.form('전표 입력','저장')]],
  a:[['문자 인증번호 입력',N.otp('채널 로그인'),'me'],['채널 수집',N.collect('자동 수집',['채널 1','채널 2','채널 3','채널 4','채널 5'],'34채널'),'ai'],['건별 정규화·사이트 화면 자동 대조',N.match('화면 대조','수집 값','사이트 화면'),'ai'],['입금·잔액 대사',N.match('입금 대사','정산서','입금'),'ai'],['전표 대기함 전송',N.queue('전표 전송','대기함'),'ai'],['전표 발행',N.press('전표 대기함','전표 발행'),'me']],p:[['34','채널 원 단위 대사'],['9,730','행 수기 파일 재현'],['35','장 전표 대기']]},
 '02':{lb:'법인카드 정리',h:'매달 몰아서 → 매일 전일분.',b:[['화면에서 전체 선택',O.check('카드 수집내역')],['휴폐업 조회',O.list('휴폐업 조회','조회')],['거래처를 하나씩 등록',O.form('거래처 등록','저장')],['업종 보고 불공제 변경',O.list('카드 수집내역','변경')],['가승인 취소분 정리',O.diff('승인','취소')]],
  a:[['휴폐업 조회',N.collect('휴폐업 조회',['거래처 1','거래처 2','거래처 3','거래처 4'],'전일분'),'ai'],['거래처 자동 등록',N.queue('거래처 등록','등록됨'),'ai'],['업종 기준 불공제 규칙 적용',N.rules('불공제 규칙',['업종 확인','불공제 적용']),'ai'],['가승인 취소분 삭제',N.hold('카드 수집내역','취소분'),'me'],['전표 발행',N.press('카드 전표','전표 발행'),'me']],p:[['555','건 조회'],['133','건 불공제'],['302','장 전표 점검']]},
 '05':{lb:'결재·등록',h:'신청서 검증·등록 자동화, 예외는 사람.',b:[['결재함에서 신청서 확인',O.list('결재함','열기')],['금액·첨부 서류 검산',O.calc('신청서')],['입금 확인',O.diff('신청서','입금')],['홈택스 로그인·발급 / ERP 등록',O.form('현금영수증 발급','발급')],['결재 댓글·합의',O.msg('결재 문서','발급 완료했습니다')]],
  a:[['평일 30분마다 결재함 확인',N.collect('결재함',['신청서 1','신청서 2','신청서 3','신청서 4'],'30분마다'),'ai'],['신청서 파싱·금액·서류 검증',N.rules('검증',['신청서','금액','첨부 서류']),'ai'],['입금 확인(팀 담당자)',N.press('입금 내역','입금 확인'),'me'],['홈택스 발급 / ERP 등록',N.queue('발급·등록','완료'),'ai'],['결과 댓글·본인 단계 합의',N.talk('결재 문서','등록 완료'),'ai'],['검증 미통과 건 판단·보완 요청',N.hold('처리 결과','보류'),'me']],p:[['26','건 처리'],['322','건 1~9월 같은 양식'],['정지','검증 미통과 건']]},
 '05b':{b:[['미시행 신청서 확인',O.list('','')],['결제 사이트에서 옵션·금액 맞추기',O.shop('',0)],['결제',O.shop('',1)],['매출전표 받기',O.files('')],['결재 댓글에 첨부',O.msg('','')],['협업툴 공유 글에 댓글',O.msg('','')],['시행 처리',O.form('','')]],
  a:[['신청서 읽어 표로 보고',N.collect('',['','','',''],''),'ai'],['결제 직전까지 세팅',N.rules('',['','']),'ai'],['로그인·카드번호',N.pay(''),'me'],['결제',N.press('',''),'me'],['매출전표 PDF 확보',N.queue('',''),'ai'],['결재·협업툴 댓글, 시행 처리',N.talk('',''),'ai']],p:[]}
};
/* 시간표: 기존은 한 칸씩, 변경 후는 사람 단계 한 박자 · 이어진 AI 단계는 잇달아. 재생 속도 ≠ 실제 소요 시간 */
const $=(s,e)=>e.querySelector(s),$$=(s,e)=>[...e.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches,TICK=1500,GAP=420,HOLD=4200;
document.querySelectorAll('.mo').forEach(el=>{
 const x=D[el.dataset.mo],L={o:$('.o',el),n:$('.n',el)},ev=[];let t0=0,e=0,on=!still,vis=false,tm,ready=false;
 x.b.forEach((_,i)=>ev.push([i*TICK,'o',i]));x.a.forEach((y,i)=>{ev.push([t0,'n',i]);t0+=y[2]=='ai'&&(x.a[i+1]||[])[2]=='ai'?GAP:TICK});ev.sort((a,b)=>a[0]-b[0]);
 const load=()=>{if(ready)return;ready=true;[['o',x.b],['n',x.a]].forEach(([r,st])=>$$('.m',L[r]).forEach((m,i)=>{m.innerHTML=st[i][1]}))};
 const reset=()=>{e=0;for(const r in L){const q=L[r];$$('.c',q).forEach(c=>{c.classList.remove('on');c.classList.add('wait')});$$('.pips .on',q).forEach(c=>c.classList.remove('on'));$('.big b',q).textContent=0;$('.tk.me',q).style.transform='none';const a=$('.tk.ai',q);if(a)a.style.opacity=0}};
 const fire=([,r,i])=>{const q=L[r],c=$$('.c',q)[i],ai=c.classList.contains('ai'),a=$('.tk.ai',q);c.classList.remove('wait');c.classList.add('on');$(ai?'.tk.ai':'.tk.me',q).style.transform='translateX('+i*100+'%)';if(a)a.style.opacity=ai?1:0;
  if(!ai){const h=$$('.c.me.on',q).length;$$('.pips .who',q).forEach((w,j)=>w.classList.toggle('on',j<h));$('.big b',q).textContent=h}};
 const all=()=>{load();clearTimeout(tm);while(e<ev.length)fire(ev[e++])};
 const arm=()=>{clearTimeout(tm);if(!on||!vis)return;if(e>=ev.length){tm=setTimeout(()=>{reset();arm()},HOLD);return}tm=setTimeout(()=>{fire(ev[e++]);arm()},e?ev[e][0]-ev[e-1][0]:300)};
 const ic=()=>{$('[data-pp]',el).innerHTML=on?I.ps:I.pl};
 $('[data-pp]',el).onclick=()=>{on=!on;ic();arm()};$('[data-re]',el).onclick=()=>{load();reset();on=true;ic();arm()};
 ic();addEventListener('beforeprint',all);if(still){all();return}
 reset();
 new IntersectionObserver((s,o)=>{if(s[0].isIntersecting){(window.requestIdleCallback||setTimeout)(load);o.disconnect()}},{rootMargin:'700px 0px'}).observe(el);
 new IntersectionObserver(s=>{vis=s[0].isIntersecting;clearTimeout(tm);if(vis)tm=setTimeout(()=>{load();arm()},400)},{rootMargin:'-25% 0px'}).observe(el);
});
})();
