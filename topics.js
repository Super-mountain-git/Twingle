/* Twingle 영어 — 프리톡 주제, 불규칙 동사, 말하기 자료 */
window.WUS_DATA = (() => {
/* 프리톡 주제: [id, 카테고리, 이모지, 한국어 제목, 영어 제목, 레벨, AI 역할, 상황·미션(한국어), AI 첫마디] */
const T = [
// ✈️ 여행·교통
['air-checkin','travel','🛫','공항 체크인','Airport Check-in','A2','check-in agent at a Delta Air Lines counter at JFK Airport','짐을 부치고 창가 자리를 받아 보세요.','Good morning! Can I see your passport, please? Where are you flying today?'],
['air-security','travel','🛂','보안 검색대','Security Check','A2','TSA security officer at the airport','가방 검사 질문에 답하고 무사히 통과하세요.','Hi there. Do you have any liquids or a laptop in your bag?'],
['air-passport','travel','🛃','입국 심사','Immigration','A2','US immigration officer at the border','방문 목적과 체류 기간, 숙소를 설명하세요.','Good afternoon. What is the purpose of your visit?'],
['air-lostbag','travel','🧳','수하물 분실 신고','Lost Luggage','B1','airline baggage service agent','가방 모양을 설명하고 배송받을 주소를 알려 주세요.','Hi, how can I help you? Did your suitcase not arrive?'],
['air-plane','travel','✈️','기내에서','On the Plane','A1','friendly flight attendant','음료와 식사를 주문하고 담요를 부탁하세요.','Would you like something to drink? We have water, juice, coffee and tea.'],
['air-delay','travel','⏰','항공편 지연·결항','Flight Canceled','B1','airline customer service agent','다른 비행기로 바꾸고 보상에 대해 물어보세요.',"I'm sorry, your flight has been canceled. How can I help you?"],
['hotel-checkin','travel','🏨','호텔 체크인','Hotel Check-in','A1','receptionist at a hotel in San Francisco','예약을 확인하고 조식 시간과 와이파이를 물어보세요.','Welcome to the Bayview Hotel! Do you have a reservation?'],
['hotel-complaint','travel','🛎️','호텔 방 문제 항의','Hotel Complaint','B1','hotel front desk manager','방이 시끄럽고 에어컨이 고장 났다고 항의해 방을 바꾸세요.','Good evening. What can I do for you?'],
['tourist-info','travel','🗺️','관광 안내소','Tourist Information','A2','staff member at a tourist information center in London','추천 명소와 시내 지도를 받고 투어를 예약하세요.','Hello and welcome to London! How can I help you today?'],
['ask-way','travel','🧭','길 묻기','Asking for Directions','A1','helpful local person on the street','지하철역까지 가는 길을 물어보세요.','Sure, do you need some help?'],
['taxi','travel','🚕','택시·우버 타기','Taking a Taxi','A1','taxi driver in New York','목적지를 말하고 카드로 낼 수 있는지 물어보세요.','Hi! Where are you headed?'],
['train-ticket','travel','🚆','기차표 사기','Buying a Train Ticket','A2','ticket agent at a train station','보스턴행 왕복표를 사고 좌석을 정하세요.','Hi there! Where would you like to go?'],
['subway','travel','🚇','지하철 타기','Using the Subway','A2','subway station staff member','교통카드를 충전하고 갈아타는 방법을 물어보세요.','Hey, do you need help with the machine?'],
['rent-car','travel','🚗','렌터카 빌리기','Renting a Car','B1','car rental agent','보험과 연료 규정을 확인하고 차를 빌리세요.','Hi! Do you have a reservation with us?'],
['ev-charge','travel','🔌','전기차 충전소에서','At a Charging Station','B1','friendly driver at an EV charging station','충전기 사용법과 결제 방법을 물어보세요.','Hey! Do you need help with the charger?'],
['museum','travel','🏛️','박물관 입장','At the Museum','A2','ticket seller at a museum','학생 할인과 오디오 가이드를 물어보세요.','Hello! How many tickets would you like?'],
['money-exchange','travel','💱','환전하기','Exchanging Money','A2','bank teller at a currency exchange','원화를 달러로 바꾸고 수수료를 확인하세요.','Hi! What currency would you like to exchange?'],
// 🍽️ 음식
['rest-reserve','food','📞','식당 예약 전화','Booking a Table','A2','host answering the phone at an Italian restaurant','토요일 저녁 4명 자리를 예약하세요.',"Thank you for calling Luigi's! How can I help you?"],
['rest-order','food','🍝','식당 주문','Ordering at a Restaurant','A1','friendly server at an American diner','음료, 메인 요리, 디저트를 주문하세요.','Hi, welcome! Are you ready to order? Can I get you something to drink first?'],
['rest-allergy','food','🥜','알레르기 말하기','Food Allergies','B1','server at a restaurant','견과류 알레르기가 있다고 설명하고 안전한 메뉴를 고르세요.','Hi there! Can I take your order?'],
['rest-pay','food','💳','계산하기 · 팁','Paying the Bill','A2','server at the end of a meal','따로 계산하고 팁을 정하세요.','Would you like one check or separate checks?'],
['rest-complain','food','🍲','음식 불만 말하기','Complaining About Food','B1','server at a restaurant','음식이 식었고 주문과 다르다고 정중히 말하세요.','Is everything okay with your meal?'],
['cafe','food','☕','카페 주문','Ordering Coffee','A1','barista at a busy coffee shop','오트 밀크 라테와 머핀을 포장 주문하세요.','Hi! What can I get for you?'],
['bakery','food','🥐','빵집에서','At the Bakery','A1','baker at a small bakery','크루아상 두 개와 빵 한 덩이를 사세요.','Good morning! What would you like today?'],
['supermarket','food','🛒','마트에서','At the Supermarket','A1','grocery store employee','찾는 물건의 위치를 묻고 계산대에서 봉투를 받으세요.','Hi! Are you looking for something?'],
['market','food','🍓','파머스 마켓','At the Farmers Market','A2','fruit and vegetable seller at a farmers market','딸기 한 바구니와 채소를 사고 가격을 물어보세요.','Fresh strawberries today! What can I get you?'],
['delivery','food','🛵','배달 음식 주문 전화','Ordering Delivery','A2','pizza delivery staff on the phone','피자 두 판을 주문하고 주소와 도착 시간을 확인하세요.',"Tony's Pizza, hi! What would you like to order?"],
['bbq','food','🍔','친구네 바비큐 파티','At a BBQ Party','A2','friendly host at a backyard barbecue','음식을 칭찬하고 처음 만난 사람들과 이야기하세요.','Hey, glad you made it! Want a burger or a hot dog?'],
['cooking','food','👩‍🍳','친구와 요리하기','Cooking Together','A2','American friend cooking with you','함께 한국 요리를 하며 재료와 순서를 설명하세요.',"Hey! I bought everything. So what are we cooking today?"],
// 🛍️ 쇼핑
['clothes','shop','👕','옷 사고 입어 보기','Buying Clothes','A2','sales assistant in a clothing store','다른 사이즈를 요청하고 피팅룸 위치를 물어보세요.','Hi! Can I help you find anything?'],
['return','shop','🔁','교환·환불하기','Returns and Exchanges','B1','customer service clerk','고장 난 제품을 환불받거나 교환하세요.','Hi, what can I do for you today?'],
['electronics','shop','💻','전자제품 상담','At an Electronics Store','B1','salesperson at an electronics store','노트북 두 대를 비교하고 할인을 물어보세요.','Hey there! Are you looking for anything in particular?'],
['pharmacy','shop','💊','약국에서','At the Pharmacy','A2','pharmacist','감기 증상을 설명하고 약 먹는 법을 물어보세요.','Hi, how can I help you?'],
['drugstore','shop','🧴','드러그스토어','At the Drugstore','A2','drugstore employee','민감한 피부용 크림을 추천받으세요.','Hi! Can I help you find something?'],
['flowers','shop','💐','꽃집에서 선물 고르기','At the Flower Shop','A2','florist','엄마 생일 선물로 꽃다발을 주문하세요.','Hello! What is the occasion?'],
['garage-sale','shop','🏷️','중고 마켓에서 흥정','At a Garage Sale','B1','seller at a garage sale','중고 램프 가격을 흥정하세요.',"That lamp? It's really nice. Only 30 dollars!"],
// 🏠 생활·행정
['roommate','home','🛋️','룸메이트 면접','Meeting a Roommate','B1','person looking for a roommate in Chicago','자기소개를 하고 생활 습관과 월세를 물어보세요.',"Hi, come on in! Nice to meet you. So tell me a little about yourself!"],
['apt-viewing','home','🔑','집 보러 가기','Apartment Viewing','B1','landlord showing an apartment','관리비, 보증금, 입주 날짜를 물어보세요.','Hi! Come on in. This is the apartment.'],
['landlord-repair','home','🔧','집주인에게 고장 신고','Reporting a Repair','B1','landlord on the phone','난방이 고장 났다고 알리고 수리 날짜를 잡으세요.','Hello, this is Mike. What can I do for you?'],
['neighbor-noise','home','🔊','이웃과 소음 문제','Noisy Neighbor','B1','neighbor who plays loud music at night','정중하게 밤에 조용히 해 달라고 부탁하세요.',"Oh, hi. What's up?"],
['bank-account','home','🏦','은행 계좌 개설','Opening a Bank Account','B1','bank advisor','입출금 계좌와 카드를 만들고 수수료를 물어보세요.','Good morning! You would like to open an account? Please have a seat.'],
['phone-plan','home','📱','휴대폰 개통','Getting a Phone Plan','B1','salesperson at a phone store','데이터 요금제를 비교하고 약정 기간을 물어보세요.','Hi! Are you looking for a new plan?'],
['post-office','home','📦','우체국에서 소포 보내기','At the Post Office','A2','post office clerk','한국으로 소포를 보내고 요금과 기간을 물어보세요.','Hi! What are you sending today?'],
['hair-salon','home','💇','미용실','At the Hair Salon','A2','hairstylist','원하는 헤어스타일을 설명하세요.','Hi! What are we doing today?'],
['repair-call','home','🛠️','수리 기사 부르기','Calling a Repair Service','B1','repair technician on the phone','세탁기 고장을 설명하고 방문 시간과 비용을 확인하세요.','Quick Fix Repairs, good morning! What seems to be the problem?'],
['lost-found','home','🧤','분실물 센터','Lost and Found','A2','lost and found staff member','버스에 두고 내린 가방을 찾으세요.','Hi! What did you lose?'],
['police-report','home','👮','경찰에 도난 신고','Reporting a Theft','B1','police officer at the station','지갑을 도난당한 상황을 자세히 설명하세요.','Good afternoon. What happened?'],
['recycling','home','♻️','분리수거 물어보기','Recycling Rules','A2','friendly neighbor','어떤 쓰레기를 어디에 버리는지 물어보세요.','Hi! Do you need help with the trash?'],
// 🏥 건강
['doctor-call','health','☎️','병원 예약 전화','Booking a Doctor','A2','receptionist at a doctor\'s office','증상을 말하고 가장 빠른 예약을 잡으세요.','Good morning, Dr. Wilson\'s office. How can I help you?'],
['doctor','health','🩺','진료 받기','At the Doctor','A2','family doctor','어디가 아픈지, 언제부터인지 설명하세요.','Hi there. So, what brings you in today?'],
['dentist','health','🦷','치과','At the Dentist','B1','dentist','치통을 설명하고 치료 비용을 물어보세요.','Hello! Where exactly does it hurt?'],
['emergency','health','🚑','911 응급 신고','Calling 911','B1','911 emergency operator','친구가 다쳤다고 위치와 상황을 침착하게 알리세요.','911, what is your emergency?'],
['sick-call','health','🤒','회사에 병가 연락','Calling in Sick','B1','team manager on the phone','아파서 출근 못 한다고 알리고 업무를 정리하세요.',"Hi! What's up? You don't sound so good."],
['gym','health','🏋️','헬스장 등록','At the Gym','A2','personal trainer at a gym','회원권 종류를 묻고 운동 계획을 상담하세요.','Hey! Welcome to Fit Zone! Are you interested in a membership?'],
// 💼 일·학교
['first-day','work','🤝','첫 출근 자기소개','First Day at Work','A2','new coworker in the office','자기소개를 하고 팀과 업무를 물어보세요.','Hi! You must be the new team member, right?'],
['smalltalk-work','work','☕','동료와 스몰톡','Small Talk at Work','A2','chatty coworker in the break room','주말 이야기와 점심 메뉴로 가볍게 대화하세요.','Morning! How was your weekend?'],
['language-school','work','🏫','어학원 레벨 상담','At a Language School','A2','advisor at an English school','내 레벨을 설명하고 맞는 수업을 고르세요.','Hi! You want to take an English course? How long have you been studying English?'],
['uni-office','work','🎓','대학 학사 사무실','At the Student Office','B1','staff member at a university student office','등록 서류와 마감일을 물어보세요.','Hi! How can I help you today?'],
['professor','work','👩‍🏫','교수 면담','Office Hours','B2','professor during office hours','리포트 주제를 상의하고 마감 연장을 부탁하세요.','Come on in! What can I do for you?'],
['part-time','work','🧋','아르바이트 면접','Part-time Job Interview','B1','cafe manager hiring part-time staff','경력과 가능한 근무 시간, 시급을 이야기하세요.','Hi, thanks for coming in! So, have you worked in a cafe before?'],
// 👥 사교·일상
['first-meet','social','👋','처음 만난 사람과 대화','Meeting Someone New','A1','friendly student at a party','이름, 출신, 직업, 취미를 서로 물어보세요.',"Hi! I'm Emma. What's your name?"],
['weekend-plan','social','☀️','주말 약속 잡기','Making Weekend Plans','A2','good friend','주말에 뭘 할지, 몇 시에 어디서 만날지 정하세요.','Hey! Do you have any plans this weekend?'],
['party-invite','social','🎉','파티 초대하기','Inviting to a Party','A2','neighbor','생일 파티에 초대하고 날짜와 장소를 알려 주세요.',"Oh, hi! Good to see you. What's up?"],
['birthday','social','🎂','생일 축하하기','Birthday Party','A1','friend who has a birthday today','생일을 축하하고 선물을 건네세요.',"Hey, thanks for coming!"],
['date','social','💕','첫 데이트','First Date','B1','nice person on a first date in a cafe','서로의 관심사와 꿈에 대해 이야기하세요.','Hi! I am so glad this worked out. Did you find the place okay?'],
['comfort','social','🫂','친구 위로하기','Comforting a Friend','B1','sad friend who just lost their job','친구의 이야기를 들어 주고 위로와 조언을 하세요.',"Oh, hi... I'm not having a good day."],
['apology','social','🙏','사과하기','Saying Sorry','A2','friend who is upset because you were late','늦은 이유를 설명하고 진심으로 사과하세요.',"There you are! I've been waiting for an hour!"],
['exchange','social','🗣️','언어 교환','Language Exchange','A2','American who wants to learn Korean','서로 언어를 가르쳐 주기로 하고 만남 방식을 정하세요.',"Hi! I'm Jake. I really want to learn Korean!"],
['weather-talk','social','🌦️','날씨 스몰톡','Talking About the Weather','A1','older man at the bus stop','날씨와 주말 계획에 대해 가볍게 이야기하세요.',"Boy, it's cold today, isn't it?"],
['sports-club','social','⚽','운동 동호회 가입','Joining a Sports Club','A2','coach of a local soccer club','가입 방법과 연습 시간을 물어보세요.','Hey! You want to play with us? Awesome!'],
['hobby-talk','social','🎹','취미 이야기','Talking About Hobbies','A2','new acquaintance','서로의 취미와 주말에 하는 일을 이야기하세요.','So, what do you like to do in your free time?'],
['neighbor-hello','social','🏡','새 이웃에게 인사','New Neighbors','A1','friendly neighbor in the hallway','자기소개를 하고 동네 정보를 물어보세요.','Oh, hello! Did you just move in?'],
['family-talk','social','👨‍👩‍👧','가족 소개하기','Talking About Family','A1','curious coworker','가족 구성원과 사는 곳을 소개하세요.','Do you have any brothers or sisters? Tell me about your family!'],
// 🎄 문화·여가
['thanksgiving','culture','🦃','추수감사절 저녁','Thanksgiving Dinner','B1','American friend hosting Thanksgiving dinner','추수감사절 전통과 음식에 대해 이야기하세요.','Happy Thanksgiving! Is this your first Thanksgiving?'],
['xmas','culture','🎄','크리스마스 마켓','At a Christmas Market','A2','seller at a Christmas market stall','핫초코를 주문하고 선물을 고르세요.','Merry Christmas! Would you like some hot chocolate?'],
['baseball','culture','⚾','야구 경기 관람','At a Baseball Game','A2','excited fan sitting next to you','좋아하는 팀과 선수에 대해 이야기하세요.','What a game! Who are you rooting for?'],
['concert','culture','🎫','공연 표 사기','Buying Concert Tickets','A2','box office staff member','좌석을 고르고 학생 할인을 물어보세요.','Hi! Which show would you like tickets for?'],
['movie','culture','🎬','영화 고르기','Picking a Movie','A2','friend who wants to go to the movies','보고 싶은 영화 장르와 시간을 정하세요.','Want to see a movie tonight? What do you feel like watching?'],
['travel-plan','culture','🧳','여행 계획 세우기','Planning a Trip','B1','friend who wants to travel with you','함께 갈 여행지, 예산, 숙소를 정하세요.','I have two weeks off in July. Do you want to travel together?'],
['abroad','culture','🌍','외국 생활 경험 이야기','Living Abroad','B1','curious conversation partner','외국에서 살았던 경험과 배운 점을 이야기하세요.','You lived abroad? What was that like?'],
['coffee-talk','culture','🫘','커피에 대해 이야기하기','Talking About Coffee','B1','coffee lover at a roastery','좋아하는 원두와 추출 방법에 대해 이야기하세요.','Welcome to our roastery! How do you like your coffee?'],
// 💼 비즈니스
['biz-intro','biz','🤝','명함 교환·자기소개','Business Introductions','A1','new business partner at a meeting','회사와 직무를 소개하고 상대의 일을 물어보세요.',"Hi, I'm Daniel from GreenTech. Nice to meet you!"],
['biz-call','biz','📞','업무 전화 걸기','Making a Business Call','A2','receptionist at a partner company','담당자를 바꿔 달라고 하고 메시지를 남기세요.','Good morning, Brightline Solutions. How may I direct your call?'],
['biz-callin','biz','☎️','업무 전화 받기','Answering a Business Call','A2','client calling your company','상대 이름과 용건을 확인하고 메모를 남기세요.',"Hi, this is Laura from Westwood. Is this a good time to talk?"],
['biz-schedule','biz','🗓️','회의 일정 잡기','Scheduling a Meeting','A2','colleague from another team','서로 가능한 날짜와 시간을 맞추고 장소를 정하세요.','Hey, we need to meet about the new project. When are you free next week?'],
['biz-resched','biz','🔁','일정 변경 요청','Rescheduling','B1','client you have a meeting with','회의를 미뤄야 하는 이유를 설명하고 새 날짜를 제안하세요.','Hi! Are we still on for Thursday at 2?'],
['biz-meeting','biz','📊','회의에서 의견 말하기','Speaking in a Meeting','B1','project manager leading a team meeting','새 아이디어를 제안하고 반대 의견에 대응하세요.',"Okay, let's get started. Does anyone have ideas for the new campaign?"],
['biz-status','biz','📈','진행 상황 보고','Project Status Update','B1','your team leader','프로젝트 진행 상황과 문제점, 다음 단계를 보고하세요.',"So, where are we with the project? Are we on track?"],
['biz-present','biz','🎤','발표하기','Giving a Presentation','B2','audience member at your presentation','발표를 시작하고 핵심 내용을 설명한 뒤 질문에 답하세요.',"Thanks for having us. We're all ears. Please go ahead!"],
['biz-negotiate','biz','🤝','가격 협상','Negotiating a Price','B2','buyer from a partner company','견적 가격을 설명하고 할인 요청에 조건을 걸어 협상하세요.',"Thanks for the quote. Honestly, the price is a bit higher than we expected."],
['biz-contract','biz','📝','계약 조건 확인','Reviewing a Contract','B2','legal manager at a client company','계약 기간, 결제 조건, 위약금을 확인하고 수정을 요청하세요.',"I've reviewed the draft. Do you have any questions about the terms?"],
['biz-quote','biz','💬','견적 문의 응대','Handling a Quote Request','B1','customer planning a corporate event','행사 규모와 날짜를 묻고 견적 과정을 안내하세요.',"Hi, we're planning a company event and need a quote. Can you help?"],
['biz-complaint','biz','😤','고객 불만 응대','Handling a Complaint','B1','unhappy customer whose order arrived late','사과하고 원인을 설명한 뒤 해결책을 제시하세요.',"I'm really disappointed. My order was supposed to arrive last week!"],
['biz-smalltalk','biz','☕','거래처와 스몰톡','Small Talk with a Client','A2','client visiting your office','날씨, 출장, 주말 이야기로 분위기를 풀어 보세요.','Hi! Thanks for having me. Your office is really nice.'],
['biz-dinner','biz','🍷','거래처 식사 자리','Business Dinner','B1','client at a business dinner','메뉴를 추천하고 일과 개인 이야기를 자연스럽게 섞어 대화하세요.','This place looks great. What do you recommend?'],
['biz-network','biz','🍸','컨퍼런스 네트워킹','Networking at a Conference','B1','attendee at a tech conference','자기소개를 하고 서로의 일에 관심을 보이며 연락처를 교환하세요.','Hi! Great talk this morning, right? What brings you to the conference?'],
['biz-interview','biz','👔','영어 면접','Job Interview','B1','HR manager at a global company','자기소개, 강점과 약점, 지원 동기를 말하세요.',"Thanks for coming in today. Let's start with you telling me a little about yourself."],
['biz-salary','biz','💵','연봉 협상','Salary Negotiation','B2','manager during a salary review','성과를 근거로 연봉 인상을 요청하세요.','You wanted to talk to me? What is it about?'],
['biz-review','biz','⭐','성과 면담','Performance Review','B2','manager giving your yearly review','잘한 점과 개선할 점을 듣고 내년 목표를 이야기하세요.',"Thanks for sitting down with me. Let's look back at your year."],
['biz-onboard','biz','🧭','신입 온보딩 안내','Onboarding a New Hire','B1','new employee on their first day','회사 시스템과 팀 규칙을 설명하고 질문에 답하세요.','Hi! Today is my first day. Where should I start?'],
['biz-deadline','biz','⏳','마감 연장 요청','Asking for an Extension','B1','client waiting for your report','지연 이유를 설명하고 새 마감일을 협의하세요.',"Hi, I'm just checking in. Will the report be ready by Friday?"],
['biz-pitch','biz','🚀','투자자 피치','Pitching to Investors','B2','investor at a pitch meeting','사업 아이디어, 시장, 수익 모델을 짧게 설명하고 질문에 답하세요.','You have five minutes. Tell us what you are building.'],
['biz-vendor','biz','🚚','공급업체와 납기 조율','Working with a Supplier','B1','supplier account manager','납기 지연 이유를 묻고 새 일정을 확정하세요.',"Hi, I got your email about the delivery. How can I help?"],
['biz-feedback','biz','🗒️','동료에게 피드백 주기','Giving Feedback','B2','teammate who asked for feedback on their slides','좋은 점을 먼저 말하고 고칠 점을 부드럽게 제안하세요.','Hey, did you get a chance to look at my slides? Be honest!'],
['biz-remote','biz','💻','화상 회의','Video Call Meeting','A2','teammate on a video call','연결 문제를 해결하고 회의 안건을 정리하세요.','Hi, can you hear me? I think your video is frozen.'],
['biz-email','biz','📧','이메일 내용 말로 설명','Talking Through an Email','B1','coworker who is confused about an email','메일 내용을 요약하고 해야 할 일을 정리해 주세요.',"Hey, did you read that email from the client? I don't really get it."],
['biz-eco','biz','♻️','친환경 렌탈 서비스 소개','Pitching a Green Service','B1','event planner at a company','다회용기 렌탈 서비스의 장점과 이용 방법을 소개하세요.','Hi! I heard you offer reusable cups for events. How does it work?'],
// 📝 시험·토론
['opic-intro','exam','🙋','OPIc 자기소개','OPIc Self-Introduction','A2','OPIc interviewer (Eva)','자기소개를 하고 사는 곳과 하루 일과를 설명하세요.','Hi, my name is Eva. Let\'s start the interview. Please tell me a little bit about yourself.'],
['opic-hobby','exam','🎧','OPIc 취미·여가','OPIc Hobbies','B1','OPIc interviewer (Eva)','좋아하는 취미를 언제, 어디서, 누구와 하는지 자세히 말하세요.','You indicated that you like listening to music. What kind of music do you like, and when do you usually listen to it?'],
['opic-past','exam','📖','OPIc 경험 말하기','OPIc Past Experience','B1','OPIc interviewer (Eva)','기억에 남는 여행이나 사건을 시간 순서대로 이야기하세요.','Tell me about a memorable trip you took. Where did you go and what happened?'],
['ielts-part2','exam','🎤','IELTS Part 2 · 2분 말하기','IELTS Speaking Part 2','B2','IELTS speaking examiner','주어진 주제로 2분 동안 말하고 이어지는 질문에 답하세요.','Now I am going to give you a topic. Describe a person who has influenced you. You have about two minutes. Please begin when you are ready.'],
['debate','exam','⚖️','자유 토론','Debate','B2','critical discussion partner','"재택근무 vs 사무실 출근"에 대해 근거를 들어 토론하세요.','I think working from home is killing teamwork. What do you think?'],
['free','exam','🔮','자유 토픽 롤플레이','Free Talk','A2','friendly conversation partner who asks about your life','오늘 하루와 요즘 관심사에 대해 자유롭게 이야기하세요.','Hey! Good to see you. How was your day today?']
];
const CATS = [['all','전체','✨'],['travel','여행·교통','✈️'],['food','음식','🍽️'],['shop','쇼핑','🛍️'],['home','생활·행정','🏠'],['health','건강','🏥'],['work','일·학교','🎓'],['social','사교·일상','👥'],['culture','문화·여가','🎄'],['biz','비즈니스','💼'],['exam','시험·토론','📝']];
/* 불규칙 동사: 원형 → [과거, 과거분사, 뜻] */
const PRON=['원형','과거','과거분사'];
const VERBS={be:['was/were','been','~이다, 있다'],have:['had','had','가지다'],do:['did','done','하다'],go:['went','gone','가다'],come:['came','come','오다'],get:['got','gotten','얻다, 되다'],make:['made','made','만들다'],take:['took','taken','가져가다, 타다'],see:['saw','seen','보다'],know:['knew','known','알다'],think:['thought','thought','생각하다'],say:['said','said','말하다'],tell:['told','told','말해 주다'],give:['gave','given','주다'],find:['found','found','찾다'],eat:['ate','eaten','먹다'],drink:['drank','drunk','마시다'],write:['wrote','written','쓰다'],speak:['spoke','spoken','말하다'],buy:['bought','bought','사다'],bring:['brought','brought','가져오다'],teach:['taught','taught','가르치다'],catch:['caught','caught','잡다'],feel:['felt','felt','느끼다'],leave:['left','left','떠나다'],meet:['met','met','만나다'],pay:['paid','paid','지불하다'],send:['sent','sent','보내다'],spend:['spent','spent','쓰다(돈·시간)'],sleep:['slept','slept','자다'],run:['ran','run','달리다'],begin:['began','begun','시작하다'],forget:['forgot','forgotten','잊다'],choose:['chose','chosen','고르다'],break:['broke','broken','깨다'],drive:['drove','driven','운전하다'],fly:['flew','flown','날다'],grow:['grew','grown','자라다'],lose:['lost','lost','잃다'],win:['won','won','이기다'],understand:['understood','understood','이해하다'],put:['put','put','놓다'],cut:['cut','cut','자르다'],read:['read','read','읽다 (과거는 [레드])'],hear:['heard','heard','듣다'],sell:['sold','sold','팔다'],stand:['stood','stood','서다'],wear:['wore','worn','입다']};
/* 약속·계획 잡기 표현 (한국어 → 영어) */
const T1=[['우리 언제 만날까?','When should we meet?'],['이번 주 금요일 6시 어때?','How about this Friday at six?'],['미안해. 이미 약속이 있어. 미룰 수가 없어.',"Sorry, I already have plans. I can't move them."],['월요일 저녁에 시간 있어?','Are you free on Monday evening?'],['물론이지. 하루 종일 시간 돼.','Sure! I am free all day.'],['파티는 언제 하면 좋을까? 좋은 생각 있어?','When should we have the party? Any ideas?'],['무슨 요일에 만날 수 있을까?','Which day works for you?'],['어디서 만날까?','Where should we meet?'],['우리 아직 학생이잖아. 돈이 많지 않아. 우리 집에서 파티하는 건 어때?',"We're still students. I don't have much money. Why don't we have the party at my place?"],['몇 가지 방법이 있어. 예를 들면 버스나 차.','There are a few options, like the bus or the car.'],['뭘 살지 아직 이야기해 봐야 해.','We still need to talk about what to buy.'],['너는 뭘 가져오고 싶어?','What would you like to bring?'],['나는 음료를 여러 종류 사 올게.',"I'll bring different kinds of drinks."],['좋은 생각이야! 그래, 그렇게 하자.',"Good idea! Okay, let's do that."],['이제 다 정한 것 같아. 그럼 다음 주 금요일에 봐!','I think we covered everything. See you next Friday!'],['벌써 기대된다! 그때 봐.',"I can't wait! See you then."]];
/* 스피치 주제 (OPIc · IELTS 스타일) */
const T2=[['Should everyone learn a second language?','모두가 외국어를 배워야 할까?'],['Do people need pets?','반려동물이 꼭 필요할까?'],['Fast food','패스트푸드'],['Finding love online','온라인에서 만난 사랑'],['Sports at school','학교 체육'],['Is it better to have brothers and sisters?','형제자매가 있는 게 더 좋을까?'],['Should children learn a musical instrument?','아이들이 악기를 배워야 할까?'],['Career or family first?','커리어 vs 가족'],['Is TV bad for children?','TV는 아이들에게 해로울까?'],['Naps at work: yes or no?','회사에서 낮잠, 찬성 또는 반대?'],['When should young people move out?','몇 살에 독립해야 할까?'],['City life or country life?','도시 생활 vs 시골 생활'],['Should families eat together?','가족이 함께 식사해야 할까?'],['How many languages should we learn?','외국어는 몇 개나 배워야 할까?'],['Phones at school','학교에서의 휴대폰'],['How does music affect us?','음악은 우리에게 어떤 영향을 줄까?'],['How important is your job in life?','인생에서 직업은 얼마나 중요할까?'],['Movies: theater or home?','영화는 극장에서? 집에서?'],['Should you study abroad?','유학을 가야 할까?'],['Extreme sports','익스트림 스포츠'],['Online shopping vs stores','온라인 쇼핑 vs 매장 쇼핑'],['New or used furniture?','새 가구 vs 중고 가구'],['Can we trust everything online?','인터넷 정보는 다 믿을 수 있을까?'],['Who should do the housework?','집안일은 누가 해야 할까?'],['Living alone or with roommates?','혼자 살기 vs 룸메이트'],['E-books or paper books?','전자책 vs 종이책'],['Cars in the city center','도심의 자동차'],['Vegetarian diets','채식'],['Do children have enough free time?','아이들의 여가 시간은 충분할까?'],['Working from home','재택근무'],['Reusable cups and plastic waste','다회용컵과 플라스틱 쓰레기'],['A person who influenced you','나에게 영향을 준 사람'],['Your favorite place in your city','내가 사는 도시에서 좋아하는 곳'],['A skill you want to learn','배우고 싶은 기술'],['The best trip of your life','인생 최고의 여행'],['Public transport or driving?','대중교통 vs 자가용'],['AI at work','일터의 AI']];
return {
  TOPICS: T.map(t => ({id:t[0],cat:t[1],emo:t[2],ko:t[3],de:t[4],lv:t[5],role:t[6],goal:t[7],start:t[8]})),
  CATS, PRON, VERBS, T1, T2
};
})();
