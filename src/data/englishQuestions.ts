import type {Question,Media} from '../types';
import {englishGrammarTopics} from './englishGrammar';
function rotated(options:string[],answer:number,n:number){const v=n%options.length;return {options:[...options.slice(v),...options.slice(0,v)],answer:(answer-v+options.length)%options.length};}
const grammarItems=`
parts|She happy.|They is students.|He runs quickness.|She is a ___ driver.|careful|carefully|care|carefulness|명사 driver를 꾸미는 형용사는 careful입니다. 문장은 주어와 동사를 갖추어야 하며 품사와 자리를 함께 확인합니다.
be|I is ready.|They am tired.|She are a coach.|I ___ a student.|am|is|are|be|I에는 am, he·she·it에는 is, you·we·they에는 are를 씁니다. 주어와 be동사를 짝지어 읽으세요.
present|She study every day.|He do not play tennis.|Does she likes music?|She ___ history every morning.|studies|study|studying|to study|단순현재의 3인칭 단수 주어 she에는 studies를 씁니다. does가 있으면 본동사는 원형으로 바뀝니다.
nouns|I need two informations.|There are many water in the cup.|She gave me an advice.|I need ___ advice.|some|an|many|two|advice는 기본 뜻에서 불가산명사이므로 some advice라고 합니다. 셀 때에는 a piece of advice를 씁니다.
articles|She ate a apple.|He waited for a hour.|She works at an university.|He waited for ___ hour.|an|a|these|many|hour의 h는 발음하지 않아 모음 소리로 시작하므로 an입니다. 관사는 철자보다 소리를 따릅니다.
pronouns|Me saw her.|This bag is my.|She hurt himself.|This notebook is ___.|mine|my|me|I|뒤에 명사가 없으므로 소유대명사 mine을 씁니다. my는 my notebook처럼 명사 앞에 옵니다.
adjectives|She drives careful.|The soup tastes wellly.|He is a carefully driver.|She drives ___.|carefully|careful|carefulness|care|drive라는 행동의 방식을 설명하는 부사는 carefully입니다. 형용사는 사람이나 사물의 성질을 설명합니다.
negative|She do not drive.|They did not went.|He not is ready.|They did not ___ on time.|arrive|arrived|arrives|arriving|did not 다음에는 동사원형 arrive를 씁니다. 시제 정보는 did가 이미 표시합니다.
questions|Where does she lives?|Did he went home?|Are you like music?|Where ___ she live?|does|is|has|are|일반동사의 단순현재 질문이므로 does가 필요합니다. 뒤의 본동사 live는 원형입니다.
imperative|Let's to start.|Do not to touch it.|There is two chairs.|___ careful when you cross the road.|Be|Is|Are|Being|명령문은 주어를 생략하고 동사원형으로 시작합니다. 상태를 조심하라고 할 때는 Be careful입니다.
progressive|She is cook dinner.|They are play outside.|He am reading.|She is ___ dinner now.|cooking|cook|cooks|to cook|현재진행은 be동사와 -ing 형태를 묶습니다. she is cooking이 완전한 동사구입니다.
past|Did you went there?|She did not saw it.|We was tired.|Yesterday she ___ a new notebook.|bought|buy|buys|buying|끝난 과거 시점 yesterday에는 buy의 과거형 bought를 씁니다. did가 있는 질문·부정에서는 원형입니다.
past-continuous|I were reading.|They was waiting.|She was cook dinner.|They ___ waiting when I arrived.|were|was|is|be|과거진행은 was·were+-ing이며 복수 주어 they에는 were가 맞습니다.
future|She will comes tomorrow.|I am going visit her.|They will to help.|I will call you when I ___.|arrive|will arrive|arriving|to arrive|미래의 시간을 나타내는 when절에서는 보통 현재형을 씁니다. 주절의 will과 구별하세요.
present-perfect|I have saw that film.|She has went home.|We has finished.|She has ___ her keys.|lost|lose|losing|loses|현재완료는 have·has+과거분사입니다. lose의 과거분사는 lost입니다.
perfect-continuous|She has been run for an hour.|They have been wait.|He have been studying.|I have been ___ for two hours.|studying|study|studied|studies|현재완료진행은 have·has been+-ing입니다. 지속된 활동을 강조합니다.
past-perfect|She had went home.|I had saw it before.|They had been wait for hours.|The bus had ___ before I arrived.|left|leave|leaving|leaves|과거완료는 had+과거분사이며 leave의 과거분사는 left입니다.
future-perfect|I will have finish by Friday.|She will be travel tomorrow.|They will has completed it.|By Friday, I will have ___ the report.|finished|finish|finishing|finishes|미래완료는 will have+과거분사로 미래 기준 시점까지의 완료를 나타냅니다.
modals|She can swims.|You must to leave.|He should studies.|She can ___ very well.|swim|swims|swimming|to swim|핵심 조동사 can 뒤에는 동사원형을 씁니다. 주어가 she여도 -s를 붙이지 않습니다.
modal-perfect|She must have went home.|I should have check it.|He might has missed it.|I should have ___ the time.|checked|check|checking|checks|should have+과거분사는 과거에 해야 했던 일에 대한 아쉬움이나 판단을 표현합니다.
passive|The room is clean every day by staff.|The bridge was build in 1990.|The report will sent tomorrow.|The bridge was ___ in 1990.|built|build|building|builds|수동태는 be+과거분사입니다. build의 과거분사는 built입니다.
infinitive|I want learn Korean.|She decided staying yesterday.|They asked me wait.|I want ___ Korean.|to learn|learning|learned|learns|want 뒤에서 하고 싶은 행동을 나타낼 때 보통 to부정사를 씁니다.
gerund|I enjoy to cooking.|She avoided to answer.|Thank you for help me.|I enjoy ___ at home.|cooking|to cook|cook|cooked|enjoy 뒤에서 즐기는 활동은 -ing 형태의 동명사로 나타냅니다.
participles|The breaked window is open.|I saw a sleep baby.|She is interest in science.|I am ___ in science.|interested|interesting|interest|interests|감정을 느끼는 사람에는 interested를 씁니다. interesting은 흥미를 일으키는 대상에 씁니다.
comparison|This is more better.|She is tallest than I am.|It is the most tallest tower.|This road is ___ than that one.|shorter|shortest|short|more shortest|둘을 비교하는 than 앞에는 비교급 shorter가 필요합니다. 비교 표시를 중복하지 않습니다.
prepositions|We arrived to home.|He is interested on music.|She listened the news to.|The meeting starts ___ nine o'clock.|at|on|in|to|구체적 시각에는 at을 씁니다. 요일·날짜에는 on, 달·연도에는 in이 기본입니다.
conjunctions|Because of it rained, we stayed.|Although it was cold, but we went out.|Despite she was tired, she worked.|We stayed inside because ___ the rain.|of|that|to|for|뒤가 절이 아닌 명사구 the rain이므로 because of를 씁니다. because 뒤에는 주어+동사 절이 옵니다.
relative-pronouns|The book that I bought it is good.|The girl which sits there is Mina.|The man whose he is a chef came.|The girl ___ sits there is Mina.|who|whom|whose|where|사람을 받으면서 관계절의 주어 역할을 하는 who가 맞습니다. whom은 목적격입니다.
relative-extra|Mina, that lives nearby, called.|My aunt, lives in Jeju, is a writer.|This is the park which we met.|Mina, ___ lives nearby, called me.|who|that|whom|whose|쉼표로 구분한 계속적 관계절에서는 that을 쓰지 않습니다. lives의 주어가 필요하므로 who입니다.
noun-clauses|I know where does he live.|Can you tell me when does it start?|She asked where was I.|Do you know where he ___?|lives|does lives|living|live|간접의문문은 의문사+주어+동사 어순입니다. he에 맞는 현재형 lives를 씁니다.
real-conditionals|If it rain, we will stay.|Unless you not hurry, you will miss the bus.|If you will study hard, you will improves.|If it ___ tomorrow, we will stay inside.|rains|will rains|raining|to rain|실제 가능한 미래 조건의 if절은 보통 현재형을 씁니다. it에 맞춰 rains가 됩니다.
unreal-conditionals|If I had knew, I would have called.|If she had come, we would have went.|If I were you, I would waits.|If I had known, I would have ___.|called|call|calling|calls|과거에 달랐을 결과를 말하는 would have 뒤에는 과거분사가 옵니다.
wish-mixed|I wish I have knew.|If I had slept well, I would feels better.|I wish she would speaks quietly.|I wish I ___ the answer now.|knew|had know|knowing|knows|현재와 다른 상황을 바랄 때 wish 뒤에서 과거형을 씁니다. now를 보아 현재의 아쉬움임을 알 수 있습니다.
reported|She said me that she was tired.|He told that he was ready to me.|She asked where did I live.|She ___ me that she was tired.|told|said|spoke|talked|사람 목적어 me 바로 뒤에 내용을 전하므로 told가 맞습니다. said라면 said to me라고 해야 합니다.
agreement|The list of names are long.|Everyone have a ticket.|Each student receive a card.|The list of names ___ on the desk.|is|are|be|were|주어의 중심 명사는 단수 list입니다. of names에 영향을 받아 복수 동사를 쓰지 않습니다.
causative|They made me to wait.|She let me to choose.|I had my bike repair yesterday.|The coach made us ___.|run|to run|running|ran|능동태의 make+목적어 뒤에는 동사원형입니다. 수동태 was made에서는 to가 다시 나타납니다.
participle-clauses|Walking home, the rain started.|Having finish dinner, we left.|Written in English, I read the book.|___ dinner, we went for a walk.|Having finished|Having finish|Have finished|Had finishing|주절보다 먼저 끝난 능동 행동은 Having+과거분사로 압축할 수 있습니다. 두 행동의 주어는 we로 같습니다.
inversion|Never I have seen that.|Only then I did understand.|Rarely he does miss class.|Never ___ I seen such a view.|have|do|did|am|문장 앞의 never가 완료 동사구를 강조하므로 have와 주어를 도치합니다. seen과 결합하는 조동사는 have입니다.
emphasis-ellipsis|She did called me.|He does works hard.|It was Mina which found the key.|She did ___ me yesterday.|call|called|calling|calls|강조의 did 뒤에는 본동사의 원형 call이 옵니다. 과거 정보는 did에 있습니다.
parallel|I enjoy reading, writing, and to draw.|She wants to learn and improving.|Because I was tired.|I enjoy reading, writing, and ___.|drawing|to draw|drawn|draws|and로 같은 역할을 나열하므로 동명사 reading·writing과 같은 drawing을 씁니다.
`.trim().split('\n');
export const grammarQuestions:Question[]=grammarItems.map((line,i)=>{const [key,bad,bad2,bad3,prompt,correct,d1,d2,d3,explanation]=line.split('|');const topic=englishGrammarTopics.find(t=>t.id===`en-grammar-${key}`)!;const good=topic.examples!.slice(0,3).map(e=>e.text);const form={prompt,explanation,...rotated([correct,d1,d2,d3],0,i)};return {id:`en-q-grammar-${key}`,subject:'english',section:'영어문법',group:topic.group,level:topic.level,topicId:topic.id,...form,modes:{incorrect:{prompt:`「${topic.title}」 문법적으로 옳지 않은 문장을 고르세요.`,...rotated([bad,...good],0,i+1),explanation:`${bad} — 잘못된 문장입니다. ${explanation}`},correct:{prompt:`「${topic.title}」 문법적으로 옳은 문장을 고르세요.`,...rotated([good[0],bad,bad2,bad3],0,i+2),explanation:`${good[0]} — 올바른 문장입니다. ${explanation}`},form}};});

const libraryPhoto:Media={url:'/media/arts-chair.webp',title:'듣기 연습 사진 1',credit:'jeanbaptisteparis',sourceUrl:'https://commons.wikimedia.org/wiki/File:Villa_Savoye_(8237925975).jpg',license:'CC BY-SA 2.0 · https://creativecommons.org/licenses/by-sa/2.0/ · WebP 변환·화면 비율 크롭'};
const bridgePhoto:Media={url:'/media/arts-palace.webp',title:'듣기 연습 사진 2',credit:'Janine Dupree',sourceUrl:'https://commons.wikimedia.org/wiki/File:Gyeongbokgung_Palace.jpg',license:'CC BY 2.0 · https://creativecommons.org/licenses/by/2.0/ · WebP 변환·화면 비율 크롭'};
export const toeicQuestions:Question[]=[
{id:'en-lc-1a',subject:'english',section:'토익 LC',group:'Part 1',level:2,part:1,prompt:'사진을 가장 잘 설명하는 문장을 고르세요.',image:libraryPhoto,options:['A black lounge chair is positioned near the windows.','Several people are swimming in a pool.','A train is entering a station.','A cook is cutting vegetables.'],answer:0,transcript:'Look at the picture. A. A black lounge chair is positioned near the windows. B. Several people are swimming in a pool. C. A train is entering a station. D. A cook is cutting vegetables.',explanation:'큰 유리창 근처에 검은색 라운지 의자가 놓여 있습니다. is positioned는 놓여 있다는 상태를 설명합니다. 실제로 보이는 대상과 동작을 확인하세요. 이 문항은 독립 제작한 4지선다 연습입니다.'},
{id:'en-lc-1b',subject:'english',section:'토익 LC',group:'Part 1',level:2,part:1,prompt:'사진의 장면에 맞는 설명을 고르세요.',image:bridgePhoto,options:['A road is covered with deep snow.','A traditional building has a tiled roof.','A worker is painting an indoor wall.','Books are being placed on a shelf.'],answer:1,transcript:'Look at the picture. A. A road is covered with deep snow. B. A traditional building has a tiled roof. C. A worker is painting an indoor wall. D. Books are being placed on a shelf.',explanation:'전통 건물의 기와지붕이 보입니다. a tiled roof는 기와나 타일을 얹은 지붕을 뜻합니다. 사진에 없는 작업자나 동작을 덧붙인 보기는 제외합니다.'},
{id:'en-lc-2a',subject:'english',section:'토익 LC',group:'Part 2',level:2,part:2,prompt:'질문을 듣고 가장 자연스러운 응답을 고르세요.',options:['Yes, I have a room.','The report is about sales.','In the room next to the elevator.','It costs fifteen dollars.'],answer:2,transcript:'Where will the staff meeting be held? A. Yes, I have a room. B. The report is about sales. C. In the room next to the elevator. D. It costs fifteen dollars.',explanation:'Where로 회의 장소를 물었으므로 엘리베이터 옆 방이라는 장소 응답이 맞습니다. 실제 TOEIC Part 2는 3개 선택지이지만 이 사이트는 요청한 공통 형식에 맞춘 4개 선택지의 창작 연습입니다.'},
{id:'en-lc-2b',subject:'english',section:'토익 LC',group:'Part 2',level:2,part:2,prompt:'요청을 듣고 가장 알맞은 응답을 고르세요.',options:['It was sent yesterday morning.','The printer is on the third floor.','I have worked here for two years.','Certainly. How many copies do you need?'],answer:3,transcript:'Could you print a few copies of this schedule? A. It was sent yesterday morning. B. The printer is on the third floor. C. I have worked here for two years. D. Certainly. How many copies do you need?',explanation:'일정을 인쇄해 달라는 요청에 수락하면서 필요한 부수를 묻는 응답이 가장 자연스럽습니다. printer라는 같은 단어가 들린다고 위치 설명을 고르면 요청에 답하지 못합니다. 실제 Part 2와 달리 4지선다로 만든 연습입니다.'},
{id:'en-lc-3a',subject:'english',section:'토익 LC',group:'Part 3',level:2,part:3,prompt:'대화를 듣고, 고객이 다음으로 할 일을 고르세요.',options:['Cancel the entire order.','Collect the package at noon.','Call a different supplier.','Pay for faster shipping.'],answer:1,transcript:'Woman: Hello, I ordered some training cones for our football club. Can I collect them today? Man: Yes, your order is ready. We open at ten, but the loading area will be closed until noon. Woman: Then I will come at twelve. Could you keep the package at the front desk? Man: Of course. Question: What will the customer do next?',explanation:'여성은 적재 구역이 정오까지 닫힌다는 말을 듣고 at twelve에 오겠다고 합니다. 따라서 정오에 물품을 찾으러 옵니다. 처음 제시된 개점 시각 ten과 최종 행동 시각 twelve를 구별하세요.'},
{id:'en-lc-3b',subject:'english',section:'토익 LC',group:'Part 3',level:2,part:3,prompt:'대화를 듣고, 발표 장소가 바뀐 이유를 고르세요.',options:['The speaker requested a larger room.','More guests registered than expected.','The projector in the original room is broken.','The building is closing early.'],answer:2,transcript:'Man: Is the marketing presentation still in Room 204? Woman: No, we moved it to Room 310. The projector in Room 204 stopped working this morning. Man: I will update the notice at the entrance. Is the starting time still two o’clock? Woman: Yes, only the room has changed. Question: Why was the presentation moved?',explanation:'원래 방의 projector가 고장 났기 때문에 장소만 바뀌었습니다. 시작 시각은 두 시로 그대로입니다. 장소 변경과 시간 변경을 구별해 들으세요.'},
{id:'en-lc-4a',subject:'english',section:'토익 LC',group:'Part 4',level:2,part:4,prompt:'안내 방송을 듣고, 방문객이 예약해야 하는 활동을 고르세요.',options:['Entering the main exhibition.','Visiting the gift shop.','Using the outdoor garden.','Joining the afternoon workshop.'],answer:3,transcript:'Welcome to the City Science Museum. The main exhibition is open to all ticket holders until five o’clock. Today’s workshop on building a simple electric circuit begins at two. Space is limited, so please reserve a place at the information desk before one. The garden and gift shop are open without reservations. Question: Which activity requires a reservation?',explanation:'전기 회로 만들기 워크숍은 공간이 제한되어 한 시 전에 안내 데스크에서 예약해야 합니다. 전시·정원·기념품점과 워크숍의 조건을 구별하세요.'},
{id:'en-lc-4b',subject:'english',section:'토익 LC',group:'Part 4',level:2,part:4,prompt:'전화 메시지를 듣고, 수신자에게 요청한 일을 고르세요.',options:['Confirm the revised delivery date.','Return a damaged desk.','Visit the warehouse today.','Pay an additional delivery fee.'],answer:0,transcript:'Hello, Ms. Park. This is Daniel from Green Office Furniture. Your desk was scheduled for delivery on Thursday, but our truck needs maintenance. We can deliver it on Friday morning at no extra charge. Please call us by four today to confirm whether the new date works for you. Thank you. Question: What is Ms. Park asked to do?',explanation:'금요일 오전으로 바뀐 배송일이 괜찮은지 오늘 네 시까지 전화로 확인해 달라는 요청입니다. 추가 요금은 없으며 창고 방문이나 반품을 요청하지 않았습니다.'}
];
const grammarExtraItems=`
parts|The child runs ___.|quickly|quickness|a quick|quicken|동사 runs의 방식을 설명하므로 부사 quickly가 맞습니다.
be|The players ___ ready.|are|is|am|be|복수 주어 players에는 are를 씁니다.
present|Does your brother ___ a bicycle?|have|has|having|had|Does가 3인칭 단수 현재 표시를 맡으므로 본동사는 have 원형입니다.
nouns|How ___ chairs do we need?|many|much|little|a little|chairs는 복수 가산명사이므로 개수를 묻는 many가 맞습니다.
articles|She works at ___ university.|a|an|these|many|university는 자음 소리로 시작하므로 a입니다. 철자의 u만 보고 an을 고르지 않습니다.
pronouns|The teacher called ___.|me|I|my|mine|called의 목적어 자리에는 목적격 me를 씁니다.
adjectives|The soup tastes ___.|good|wellly|goodness|betterly|맛이나 인상을 잇는 tastes 뒤에서 음식의 상태를 설명하므로 형용사 good이 맞습니다.
negative|He does not ___ coffee.|drink|drinks|drank|drinking|does not 뒤에는 동사원형 drink가 맞습니다.
questions|___ opened the window?|Who|Whom|Whose|Where|문장에서 행동한 주어를 물으므로 who가 맞습니다. 주어 질문이어서 do를 덧붙이지 않습니다.
imperative|Let's ___ the lesson.|start|to start|starting|starts|Let's 뒤에는 동사원형 start를 씁니다.
progressive|They ___ playing outside now.|are|is|am|be|현재진행은 be+-ing이며 they에는 are를 씁니다.
past|Did you ___ the museum yesterday?|visit|visited|visits|visiting|did가 과거 표시를 맡으므로 visit 원형을 씁니다.
past-continuous|I was ___ when the phone rang.|reading|read|reads|to read|과거진행 was 뒤에는 -ing 형태가 와서 전화가 울릴 때 진행 중이던 행동을 나타냅니다.
future|We are going ___ the room.|to paint|paint|painting|painted|계획을 나타내는 be going to 뒤에는 동사원형이 옵니다. 여기 빈칸은 to paint입니다.
present-perfect|We have lived here ___ five years.|for|since|at|during of|five years는 기간의 길이이므로 for입니다. since는 시작 시점과 연결합니다.
perfect-continuous|She has ___ running since six.|been|be|being|was|현재완료진행은 has been+-ing이며 빈칸에 been이 필요합니다.
past-perfect|I ___ never seen the sea before that trip.|had|has|am|did|과거의 여행보다 앞선 경험을 말하므로 과거완료 had seen이 맞습니다.
future-perfect|This time tomorrow, she will be ___.|traveling|travel|traveled|travels|미래진행 will be 뒤에는 -ing가 옵니다. 미래의 특정 시점에 진행 중인 장면입니다.
modals|You must not ___ here.|park|parks|parking|to park|must not은 금지이며 뒤에는 동사원형 park가 필요합니다.
modal-perfect|She might have ___ the wrong train.|taken|take|taking|takes|조동사 완료형은 might have+과거분사입니다. take의 과거분사는 taken입니다.
passive|The report will ___ tomorrow.|be sent|sent|be send|sending|미래 수동태는 will be+과거분사입니다. send의 과거분사는 sent입니다.
infinitive|The teacher asked us ___ quietly.|to wait|wait|waiting|waited|ask+사람+to부정사로 그 사람이 무엇을 하도록 요청하는지 나타냅니다.
gerund|Thank you for ___ me.|helping|help|to help|helps|전치사 for 뒤에서 행동을 이름처럼 나타내므로 동명사 helping이 맞습니다.
participles|The film was very ___.|interesting|interest|interests|interestingly|영화가 흥미를 일으키므로 interesting이라는 형용사가 맞습니다.
comparison|She is ___ careful than I am.|more|most|muchest|as|careful의 비교급은 more careful입니다. than이 비교 구조를 알려 줍니다.
prepositions|We play football ___ Saturdays.|on|in|at|from of|요일에는 on을 씁니다. Saturdays라는 복수는 토요일마다라는 뜻을 더합니다.
conjunctions|___ it was cold, we went outside.|Although|Despite|Because of|In spite|뒤에 it was cold라는 절이 있으므로 although가 맞습니다. despite 뒤에는 명사구가 필요합니다.
relative-pronouns|I met a boy ___ father is a chef.|whose|who|whom|which|소년과 father 사이의 소유·관계를 나타내므로 whose를 씁니다.
relative-extra|This is the park ___ we met.|where|which|whom|whose|we met이라는 절에 장소 정보를 보충하므로 where가 맞습니다. which를 쓰려면 at which가 필요합니다.
noun-clauses|Can you tell me when the shop ___?|opens|does opens|opening|open|간접의문문은 주어 the shop 다음에 현재형 동사 opens를 놓습니다.
real-conditionals|Unless you ___, you will miss the bus.|hurry|hurries|hurried|hurrying|unless는 ~하지 않으면이라는 조건입니다. you에 맞는 현재형 hurry가 필요합니다.
unreal-conditionals|If I ___ you, I would wait.|were|am|be|had be|현재와 다른 가정을 나타내는 격식 있는 표현 If I were you입니다.
wish-mixed|I wish I had ___ to you yesterday.|listened|listen|listening|listens|yesterday의 과거 일을 아쉬워하므로 wish+had+과거분사입니다.
reported|She asked where I ___.|lived|did lived|living|live did|전달된 질문은 의문문 어순을 쓰지 않습니다. I 다음에 동사 lived를 놓습니다.
agreement|Everyone ___ a notebook.|has|have|having|are have|everyone은 의미상 여러 사람을 가리켜도 문법적으로 단수 동사를 씁니다.
causative|I had my bicycle ___.|repaired|repair|to repair|repairing|남에게 수리를 맡겨 받은 상황이므로 have+사물+과거분사를 씁니다.
participle-clauses|___ tired, she went to bed.|Feeling|Feel|Felt she|Have feel|느끼는 주체가 주절의 she와 같으므로 능동 분사 Feeling으로 이유를 압축합니다.
inversion|Only then ___ I understand.|did|had|was|am|Only then이 문두에 강조되고 동사가 understand 원형이므로 did와 주어를 도치합니다.
emphasis-ellipsis|He does ___ hard.|work|works|worked|working|강조의 does 뒤에는 동사원형 work를 씁니다.
parallel|She wants to learn and ___.|to practice|practicing|practiced|practices|to learn과 병렬을 맞춘 to practice가 자연스럽고 문법적으로 맞습니다.
future|She will ___ tomorrow.|come|comes|coming|to come|will 뒤에는 주어와 관계없이 동사원형 come이 옵니다.
modals|You do not have ___ if you are busy.|to come|coming|came|comes|do not have to는 필요 없음을 나타냅니다. have to의 to를 유지합니다.
wish-mixed|If I had slept well, I would ___ better now.|feel|felt|feels|have feel|과거 조건이 현재 결과에 영향을 주는 혼합 가정법입니다. would+원형 feel이 현재 결과를 나타냅니다.
wish-mixed|I wish you would ___ more quietly.|speak|speaks|speaking|to speak|wish+would는 행동이 달라지기를 바라는 표현이며 would 뒤에는 원형 speak를 씁니다.
participle-clauses|___ in simple English, the book is easy to read.|Written|Writing|Wrote|To writing|책은 쓰는 주체가 아니라 쓰인 대상이므로 수동 의미의 과거분사 Written을 씁니다.
participle-clauses|Not ___ the road, I asked for help.|knowing|know|known|knows|길을 모르는 주체가 I로 같으므로 Not knowing이라는 능동 분사구문을 만듭니다.
inversion|Had I ___, I would have called.|known|knew|know|knowing|if를 생략한 과거완료 조건절로 Had+주어+과거분사 known입니다.
inversion|Rarely ___ he miss a class.|does|is|has|do|문두의 rarely 때문에 does와 he가 도치되었습니다. miss 원형과 결합합니다.
emphasis-ellipsis|It was Mina ___ found the key.|who|whom|whose|where|사람 Mina를 강조하고 뒤 절의 주어 자리를 채우므로 who가 맞습니다.
emphasis-ellipsis|I need a pen. Do you have ___?|one|itself|ones|a|불특정한 펜 하나를 대신하는 one을 씁니다. ones는 복수, a는 뒤에 명사가 필요합니다.
parallel|The plan is simple, clear, and ___.|practical|practically|practice|practicing it|앞의 simple·clear와 같은 형용사 practical을 병렬로 연결합니다.
parallel|I was tired, ___ I rested.|so|because of|despite|although of|두 절을 결과 관계로 잇는 so가 맞습니다. because of와 despite 뒤에는 명사구가 필요합니다.
`.trim().split('\n');
const extraCount:Record<string,number>={};
for(let i=0;i<grammarExtraItems.length;i++){
 const [key,prompt,correct,d1,d2,d3,explanation]=grammarExtraItems[i].split('|');
 const topic=englishGrammarTopics.find(t=>t.id===`en-grammar-${key}`)!;
 const base=grammarItems.find(line=>line.startsWith(key+'|'))!.split('|');
 const count=(extraCount[key]??0)+1;extraCount[key]=count;
 const start=count===1?3:count===2?6:7;
 const good=topic.examples!.slice(start,start+3).map(e=>e.text);
 const bad=base[1+(count%3)];
 const form={prompt,explanation,...rotated([correct,d1,d2,d3],0,i+1)};
 grammarQuestions.push({id:`en-q-grammar-${key}-${count+1}`,subject:'english',section:'영어문법',group:topic.group,level:topic.level,topicId:topic.id,...form,modes:{incorrect:{prompt:`「${topic.title}」 문법적으로 옳지 않은 문장을 고르세요.`,...rotated([bad,...good],0,i+2),explanation:`${bad} — 잘못된 문장입니다. ${topic.explanation.join(' ')}`},correct:{prompt:`「${topic.title}」 문법적으로 옳은 문장을 고르세요.`,...rotated([good[0],base[1],base[2],base[3]],0,i+3),explanation:`${good[0]} — 올바른 문장입니다. ${explanation}`},form}});
}
