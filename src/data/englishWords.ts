import type { Topic, Level } from '../types';
const dictionary = {title:'Cambridge Dictionary · 뜻과 용법 확인',url:'https://dictionary.cambridge.org/'};
function words(group:string,level:Level,raw:string):Topic[]{return raw.trim().split('\n').map((line,i)=>{const [title,summary,syn,e1,e2]=line.split('|');const examples=[e1,e2].map(x=>{const [text,translation]=x.split('~');return {text,translation};});return {id:`en-word-${group}-${i+1}`,subject:'english',section:'영단어',group,title,level,kind:'word',summary,synonyms:syn?syn.split(','):[],explanation:[`${title}: ${summary}. 먼저 예문 속 상황과 함께 뜻을 익히세요.`,syn?`비슷한 표현: ${syn.split(',').join(', ')}. 문맥·말투·문장 구조가 다를 수 있어 모든 자리에서 서로 바꿀 수 있는 것은 아닙니다.`:'같은 단어라도 문맥에 따라 뜻이 달라질 수 있습니다. 아래 예문은 이 카드의 대표 뜻을 연습합니다.'],examples,sources:[dictionary],practice:'예문을 소리 내어 읽고, 주어나 장소를 바꾸어 나만의 문장 두 개를 만드세요.'};});}
export const englishWordTopics:Topic[]=[
...words('기본단어',1,`
accept|받아들이다, 수락하다|receive,agree to|I accept your apology.~네 사과를 받아들일게.|She did not accept the invitation.~그녀는 초대를 수락하지 않았다.
add|더하다, 추가하다|include,put in|Add some milk to the soup.~수프에 우유를 조금 넣어라.|We can add another chair.~의자를 하나 더 놓을 수 있다.
allow|허락하다|permit,let|They allow visitors after lunch.~그들은 점심 후에 방문객을 허용한다.|My parents allow me to cook alone.~부모님은 내가 혼자 요리하도록 허락하신다.
answer|대답하다; 대답|reply,respond|Please answer the question.~질문에 답해 주세요.|I know the answer now.~이제 답을 알겠다.
arrive|도착하다|reach,get to|We arrive at school before nine.~우리는 아홉 시 전에 학교에 도착한다.|The bus will arrive soon.~버스가 곧 도착할 것이다.
ask|묻다, 요청하다|inquire,request|Ask your teacher for help.~선생님께 도움을 요청해라.|May I ask a question?~질문해도 될까요?
avoid|피하다|evade,stay away from|Avoid this road at night.~밤에는 이 길을 피하세요.|I avoid drinking coffee late.~나는 늦은 시간에 커피 마시기를 피한다.
begin|시작하다|start,commence|The lesson will begin at ten.~수업은 열 시에 시작할 것이다.|Begin with an easy question.~쉬운 질문부터 시작하자.
believe|믿다|trust,think|I believe your story.~나는 네 이야기를 믿는다.|We believe that practice helps.~우리는 연습이 도움이 된다고 믿는다.
borrow|빌려 쓰다|take on loan|Can I borrow your pen?~펜을 빌려도 될까?|I borrow books from the library.~나는 도서관에서 책을 빌린다.
break|깨뜨리다, 고장 내다|damage,shatter|Do not break the glass.~유리잔을 깨뜨리지 마라.|A fall can break a bone.~넘어지면 뼈가 부러질 수 있다.
bring|가져오다|carry,fetch|Bring your notebook tomorrow.~내일 공책을 가져와라.|Can you bring me some water?~물을 좀 가져다줄래?
build|짓다, 만들다|construct,create|Birds build nests in trees.~새들은 나무에 둥지를 만든다.|We will build a small bridge.~우리는 작은 다리를 지을 것이다.
buy|사다|purchase,get|I need to buy a ticket.~나는 표를 사야 한다.|We buy fresh bread every morning.~우리는 아침마다 신선한 빵을 산다.
change|바꾸다; 변화|alter,modify|You can change your answer.~답을 바꿔도 된다.|The weather can change quickly.~날씨는 빠르게 변할 수 있다.
choose|고르다|select,pick|Choose one of these books.~이 책들 중 하나를 골라라.|I choose fruit for dessert.~나는 후식으로 과일을 고른다.
clean|깨끗한; 청소하다|tidy,wash|The kitchen is clean.~주방이 깨끗하다.|Please clean your shoes.~신발을 닦아 주세요.
close|닫다|shut|Close the door quietly.~문을 조용히 닫아라.|The shops close at eight.~상점들은 여덟 시에 문을 닫는다.
collect|모으다, 수집하다|gather,assemble|We collect leaves for the project.~우리는 과제를 위해 잎을 모은다.|She likes to collect old coins.~그녀는 옛 동전을 수집하기 좋아한다.
compare|비교하다|contrast,examine together|Compare the two pictures.~두 그림을 비교해라.|I compare prices before buying shoes.~나는 신발을 사기 전에 가격을 비교한다.
continue|계속하다|carry on,proceed|Please continue your story.~이야기를 계속해 주세요.|The rain may continue tonight.~오늘 밤에도 비가 계속될 수 있다.
cook|요리하다|prepare food|I cook dinner on Sundays.~나는 일요일에 저녁을 요리한다.|Cook the rice for twenty minutes.~쌀을 이십 분 동안 익혀라.
create|만들어 내다|produce,make|We can create a new game.~우리는 새로운 게임을 만들 수 있다.|The artist will create a large painting.~그 화가는 큰 그림을 제작할 것이다.
decide|결정하다|determine,choose|We must decide before Friday.~우리는 금요일 전에 결정해야 한다.|I will decide after reading the report.~나는 보고서를 읽은 뒤 결정할 것이다.
describe|설명하다, 묘사하다|portray,explain|Describe your room in English.~네 방을 영어로 묘사해라.|Can you describe the missing bag?~잃어버린 가방을 설명해 주시겠어요?
discover|발견하다|find,uncover|Children discover new things every day.~아이들은 매일 새로운 것을 발견한다.|We may discover a better route.~우리는 더 좋은 경로를 발견할 수 있다.
draw|그리다|sketch,depict|Draw a circle on the page.~종이에 원을 그려라.|She can draw animals very well.~그녀는 동물을 아주 잘 그린다.
drink|마시다; 음료|sip,beverage|Drink some water after running.~달린 뒤 물을 좀 마셔라.|This drink contains no sugar.~이 음료에는 설탕이 없다.
earn|벌다, 얻다|make,gain|He works to earn money.~그는 돈을 벌기 위해 일한다.|You can earn trust by keeping promises.~약속을 지켜 신뢰를 얻을 수 있다.
eat|먹다|consume,have|We eat lunch together.~우리는 점심을 함께 먹는다.|Do you eat breakfast every day?~너는 매일 아침을 먹니?
enjoy|즐기다|like,take pleasure in|I enjoy reading at night.~나는 밤에 독서를 즐긴다.|Enjoy your time with your family.~가족과 즐거운 시간을 보내세요.
explain|알기 쉽게 설명하다|clarify,describe|Please explain the rule again.~규칙을 다시 설명해 주세요.|The diagram can explain the process.~그 도표는 과정을 설명할 수 있다.
fall|떨어지다, 넘어지다|drop,tumble|Leaves fall in autumn.~가을에는 잎이 떨어진다.|Hold the rail so you do not fall.~넘어지지 않도록 난간을 잡아라.
feel|느끼다|sense,experience|I feel tired after the game.~나는 경기 후에 피곤하다.|Do you feel the wind?~바람이 느껴지니?
find|찾다, 발견하다|locate,discover|I cannot find my keys.~열쇠를 찾을 수 없다.|We need to find a quiet place.~우리는 조용한 장소를 찾아야 한다.
finish|끝내다|complete,end|Finish your work before dinner.~저녁 전에 일을 끝내라.|The match will finish soon.~경기가 곧 끝날 것이다.
follow|따라가다, 따르다|obey,come after|Follow me to the station.~역까지 나를 따라와라.|Please follow the instructions.~설명에 따라 주세요.
forget|잊다|fail to remember|Do not forget your umbrella.~우산을 잊지 마라.|I sometimes forget people's names.~나는 가끔 사람들의 이름을 잊는다.
give|주다|offer,provide|Give each child a pencil.~아이마다 연필을 한 자루씩 줘라.|Can you give me a hand?~나를 좀 도와줄 수 있니?
grow|자라다, 기르다|develop,increase|Plants grow toward the light.~식물은 빛을 향해 자란다.|We grow tomatoes in the garden.~우리는 정원에서 토마토를 기른다.
happen|일어나다, 발생하다|occur,take place|Accidents can happen anywhere.~사고는 어디서든 일어날 수 있다.|What will happen next?~다음에는 무슨 일이 일어날까?
help|돕다; 도움|assist,support|Please help me carry this box.~이 상자를 옮기도록 도와주세요.|Your help made a difference.~네 도움이 큰 보탬이 되었다.
hold|잡다, 들다|grasp,keep|Hold the cup with both hands.~컵을 두 손으로 잡아라.|Can you hold my bag for a minute?~잠시 내 가방을 들어줄래?
hope|바라다; 희망|wish,aspiration|I hope you feel better soon.~네가 곧 나아지기를 바란다.|There is still hope for the team.~그 팀에는 아직 희망이 있다.
improve|나아지다, 개선하다|enhance,develop|Practice can improve your writing.~연습은 글쓰기를 향상시킬 수 있다.|My sleep began to improve.~내 수면이 나아지기 시작했다.
include|포함하다|contain,involve|The price does not include lunch.~그 가격에는 점심이 포함되지 않는다.|Please include your name.~이름을 포함해 주세요.
invite|초대하다|ask over,request the presence of|We will invite our neighbors.~우리는 이웃을 초대할 것이다.|May I invite a friend?~친구를 초대해도 될까요?
join|합류하다, 가입하다|participate in,enter|Would you like to join our club?~우리 동아리에 가입하고 싶니?|Join us for dinner.~우리와 함께 저녁을 먹자.
keep|유지하다, 보관하다|retain,save|Keep the receipt in your bag.~영수증을 가방에 보관해라.|Keep your eyes on the ball.~공에서 눈을 떼지 마라.
know|알다|understand,be aware of|Do you know her name?~그녀의 이름을 아니?|I know how to swim.~나는 수영할 줄 안다.
learn|배우다|study,master|I want to learn Spanish.~나는 스페인어를 배우고 싶다.|We learn from our mistakes.~우리는 실수에서 배운다.
leave|떠나다, 남기다|depart,exit|We leave home at seven.~우리는 일곱 시에 집을 떠난다.|Leave a message after the tone.~신호음 뒤에 메시지를 남기세요.
lend|빌려주다|loan|Can you lend me your ruler?~자를 빌려줄 수 있니?|Banks lend money to businesses.~은행은 기업에 돈을 빌려준다.
listen|귀 기울여 듣다|pay attention,hear out|Listen to the coach carefully.~코치의 말을 주의 깊게 들어라.|I listen to music on the bus.~나는 버스에서 음악을 듣는다.
live|살다|reside,dwell|They live near the river.~그들은 강 근처에 산다.|Many animals live in this forest.~많은 동물이 이 숲에 산다.
look|보다, 바라보다|watch,glance|Look at the stars.~별들을 봐라.|You look happy today.~너는 오늘 행복해 보인다.
lose|잃다, 지다|misplace,be defeated|Do not lose your ticket.~표를 잃어버리지 마라.|Even strong teams can lose.~강한 팀도 질 수 있다.
make|만들다|create,produce|Let's make a plan.~계획을 세우자.|She can make bread at home.~그녀는 집에서 빵을 만들 수 있다.
meet|만나다|encounter,get together|We can meet at the library.~우리는 도서관에서 만날 수 있다.|I hope to meet your sister.~나는 네 여동생을 만나고 싶다.
move|움직이다, 옮기다|shift,relocate|Move the chair closer.~의자를 더 가까이 옮겨라.|We will move to Seoul next year.~우리는 내년에 서울로 이사할 것이다.
need|필요하다; 필요|require,want|I need more time.~나는 시간이 더 필요하다.|There is a need for clean water.~깨끗한 물이 필요하다.
notice|알아차리다; 안내문|observe,spot|Did you notice the new sign?~새 표지판을 알아봤니?|Please read the notice on the door.~문에 붙은 안내문을 읽어 주세요.
open|열다; 열린|unlock,accessible|Open the window a little.~창문을 조금 열어라.|The library is open today.~도서관은 오늘 문을 연다.
pay|지불하다|settle,compensate|Can I pay by card?~카드로 결제해도 될까요?|We pay rent every month.~우리는 매달 월세를 낸다.
plan|계획하다; 계획|arrange,intend|We plan to visit the museum.~우리는 박물관을 방문할 계획이다.|This plan needs more time.~이 계획에는 시간이 더 필요하다.
play|놀다, 경기하다, 연주하다|perform,take part|Children play in the park.~아이들이 공원에서 논다.|Can you play the piano?~피아노를 칠 줄 아니?
prepare|준비하다|get ready,arrange|Prepare your bag tonight.~오늘 밤 가방을 준비해라.|I prepare lunch for my family.~나는 가족의 점심을 준비한다.
protect|보호하다|defend,safeguard|A helmet can protect your head.~헬멧은 머리를 보호할 수 있다.|We must protect the forest.~우리는 숲을 보호해야 한다.
read|읽다|study,peruse|Read the label first.~라벨을 먼저 읽어라.|I read a chapter every evening.~나는 저녁마다 한 장을 읽는다.
receive|받다|get,obtain|You will receive an email tomorrow.~내일 이메일을 받을 것입니다.|We receive many visitors in summer.~우리는 여름에 많은 방문객을 맞는다.
remember|기억하다|recall,keep in mind|Remember to lock the door.~문을 잠그는 것을 잊지 마라.|I remember our first match.~나는 우리의 첫 경기를 기억한다.
repair|고치다|fix,mend|Can you repair this bicycle?~이 자전거를 고칠 수 있나요?|They repair old computers.~그들은 오래된 컴퓨터를 수리한다.
return|돌아오다, 돌려주다|come back,give back|Please return the book tomorrow.~내일 책을 돌려주세요.|We will return before sunset.~우리는 해 지기 전에 돌아올 것이다.
save|저장하다, 절약하다|store,conserve|Save the file before closing it.~파일을 닫기 전에 저장해라.|A short shower can save water.~짧은 샤워는 물을 절약할 수 있다.
search|찾아보다, 수색하다|look for,seek|We search for answers together.~우리는 함께 답을 찾는다.|Search the cupboard for a clean cup.~찬장에서 깨끗한 컵을 찾아라.
seem|~인 것 같다|appear,look|You seem tired today.~너는 오늘 피곤해 보인다.|The task may seem difficult at first.~그 과제는 처음에는 어려워 보일 수 있다.
sell|팔다|trade,market|They sell vegetables at the market.~그들은 시장에서 채소를 판다.|I want to sell my old desk.~나는 오래된 책상을 팔고 싶다.
send|보내다|dispatch,forward|Send me the address.~주소를 보내줘.|We send postcards to our friends.~우리는 친구들에게 엽서를 보낸다.
share|나누다, 공유하다|divide,distribute|Let's share this cake.~이 케이크를 나누자.|You can share your ideas here.~여기서 생각을 나눌 수 있다.
show|보여주다|display,demonstrate|Show me your drawing.~네 그림을 보여줘.|The map will show the route.~그 지도는 경로를 보여줄 것이다.
sit|앉다|take a seat|Please sit near the window.~창가에 앉아 주세요.|We sit on the grass at lunch.~우리는 점심에 잔디에 앉는다.
sleep|자다|rest,slumber|I sleep for eight hours.~나는 여덟 시간 잔다.|The baby can sleep through the noise.~아기는 소음 속에서도 잘 수 있다.
speak|말하다|talk,communicate|Please speak more slowly.~더 천천히 말해 주세요.|She can speak three languages.~그녀는 세 가지 언어를 할 수 있다.
spend|쓰다, 보내다|use,devote|I spend an hour reading.~나는 독서에 한 시간을 쓴다.|Do not spend all your money.~돈을 전부 쓰지 마라.
stand|서다|rise,be upright|Please stand behind the line.~선 뒤에 서 주세요.|A tall tree stands near the gate.~높은 나무가 문 근처에 서 있다.
stay|머무르다|remain,lodge|Stay here until I return.~내가 돌아올 때까지 여기에 있어라.|We stay with our aunt in winter.~우리는 겨울에 이모 댁에 머문다.
stop|멈추다|halt,cease|Stop at the red light.~빨간불에 멈춰라.|The rain will stop soon.~비가 곧 그칠 것이다.
study|공부하다, 연구하다|learn,examine|I study history on Mondays.~나는 월요일에 역사를 공부한다.|Scientists study how birds travel.~과학자들은 새의 이동을 연구한다.
suggest|제안하다|recommend,propose|I suggest taking the train.~나는 기차 타기를 제안한다.|Can you suggest a good book?~좋은 책을 추천해 줄 수 있니?
take|가져가다, 취하다|carry,accept|Take an umbrella with you.~우산을 가져가라.|We take the bus to school.~우리는 버스를 타고 학교에 간다.
teach|가르치다|instruct,educate|My uncle can teach me chess.~삼촌은 내게 체스를 가르쳐 줄 수 있다.|They teach science at the college.~그들은 대학에서 과학을 가르친다.
tell|말해 주다|inform,relate|Tell me what happened.~무슨 일이 있었는지 말해줘.|Please tell the truth.~사실을 말해 주세요.
think|생각하다|consider,reflect|Think before you answer.~답하기 전에 생각해라.|I think this road is shorter.~나는 이 길이 더 짧다고 생각한다.
try|시도하다, 노력하다|attempt,endeavor|Try a different method.~다른 방법을 시도해라.|I try to exercise every day.~나는 매일 운동하려고 노력한다.
understand|이해하다|comprehend,grasp|I understand the main idea.~나는 핵심 생각을 이해한다.|Do you understand these directions?~이 길 안내를 이해하겠니?
use|사용하다|employ,utilize|Use a spoon for the soup.~수프에는 숟가락을 사용해라.|Can I use your phone?~전화기를 써도 될까요?
visit|방문하다|call on,go to|We visit our grandparents on Sundays.~우리는 일요일에 조부모님을 방문한다.|I want to visit the science museum.~나는 과학 박물관에 가고 싶다.
wait|기다리다|stay,await|Wait here for five minutes.~여기서 오 분 동안 기다려라.|We wait for the bus together.~우리는 함께 버스를 기다린다.
walk|걷다|stroll,go on foot|I walk to school every day.~나는 매일 학교까지 걸어간다.|Let's walk along the river.~강을 따라 걷자.
write|쓰다|compose,record|Write your name at the top.~맨 위에 이름을 써라.|I write a short diary every night.~나는 매일 밤 짧은 일기를 쓴다.
`),
...words('토익단어',2,`
agenda|회의 안건, 의제|schedule,program|The first item on the agenda is staffing.~첫 번째 회의 안건은 인력 배치이다.|Please send the agenda before noon.~정오 전에 회의 안건을 보내 주세요.
appointment|예약, 약속|booking,arrangement|I have a dental appointment at three.~나는 세 시에 치과 예약이 있다.|Could we move the appointment to Friday?~약속을 금요일로 옮길 수 있을까요?
applicant|지원자|candidate|Each applicant must submit a résumé.~각 지원자는 이력서를 제출해야 한다.|The applicant has five years of experience.~그 지원자는 오 년의 경력이 있다.
approval|승인|authorization,consent|We need written approval for the purchase.~구매에 서면 승인이 필요하다.|The plan is awaiting approval.~그 계획은 승인을 기다리고 있다.
arrangement|준비, 합의, 배치|plan,organization|Travel arrangements are complete.~출장 준비가 끝났다.|We reached an arrangement with the supplier.~우리는 공급업체와 합의했다.
attendee|참석자|participant,guest|Every attendee received a name tag.~모든 참석자가 이름표를 받았다.|The hall can hold two hundred attendees.~그 홀은 참석자 이백 명을 수용할 수 있다.
available|이용 가능한, 시간이 있는|accessible,free|A meeting room is available upstairs.~위층에 이용 가능한 회의실이 있다.|Are you available on Tuesday?~화요일에 시간 있으세요?
benefit|혜택, 이익|advantage,perk|Health insurance is an employee benefit.~건강 보험은 직원 복지 혜택이다.|This change will benefit our customers.~이 변화는 고객에게 이익이 될 것이다.
budget|예산|spending plan|The project is within budget.~그 사업은 예산 범위 안에 있다.|We need a budget for new equipment.~새 장비를 위한 예산이 필요하다.
branch|지점, 분점|office,division|Our new branch opens in May.~우리의 새 지점이 오월에 문을 연다.|Please contact the nearest branch.~가장 가까운 지점에 연락하세요.
charge|요금; 청구하다|fee,bill|There is no delivery charge.~배송료는 없다.|They charge ten dollars for parking.~그들은 주차료로 십 달러를 받는다.
client|고객, 의뢰인|customer,customer organization|The client requested a smaller design.~고객이 더 작은 디자인을 요청했다.|We meet each client before starting work.~우리는 일을 시작하기 전에 각 의뢰인을 만난다.
colleague|직장 동료|coworker,associate|My colleague will lead the tour.~내 동료가 견학을 이끌 것이다.|I discussed the report with a colleague.~나는 동료와 보고서를 논의했다.
complaint|불만, 항의|grievance,objection|The manager handled the complaint politely.~관리자는 불만을 정중하게 처리했다.|Please send your complaint in writing.~불만을 서면으로 보내 주세요.
confirmation|확인, 확정 통보|verification,acknowledgment|You will receive a confirmation email.~확인 이메일을 받게 됩니다.|We are waiting for confirmation of the date.~우리는 날짜 확정을 기다리고 있다.
contract|계약, 계약서|agreement,deal|Read the contract before signing.~서명하기 전에 계약서를 읽으세요.|The contract expires in June.~계약은 유월에 만료된다.
convenient|편리한|handy,suitable|The hotel is convenient for the station.~그 호텔은 역을 이용하기 편리하다.|Let me know a convenient time.~편한 시간을 알려 주세요.
deadline|마감일|due date,time limit|The application deadline is Monday.~지원 마감일은 월요일이다.|We completed the task before the deadline.~우리는 마감 전에 과제를 끝냈다.
delivery|배달, 배송|shipment,distribution|Delivery takes three business days.~배송에는 영업일 기준 사흘이 걸린다.|Please check the delivery address.~배송 주소를 확인해 주세요.
department|부서|division,section|She works in the sales department.~그녀는 영업부에서 일한다.|Each department will submit a report.~각 부서는 보고서를 제출할 것이다.
deposit|보증금, 예치금; 예금하다|down payment,payment|A small deposit is required to reserve the room.~방을 예약하려면 소액의 보증금이 필요하다.|I deposit my salary in this account.~나는 이 계좌에 급여를 넣는다.
discount|할인|reduction,price cut|Members receive a ten percent discount.~회원은 십 퍼센트 할인을 받는다.|Does the discount apply to this item?~이 상품에도 할인이 적용되나요?
document|문서; 기록하다|record,paper|Please attach the document to your email.~이메일에 문서를 첨부해 주세요.|We document every safety inspection.~우리는 모든 안전 점검을 기록한다.
employee|직원|worker,staff member|Every employee must wear a badge.~모든 직원은 배지를 착용해야 한다.|The company hired a new employee.~회사는 새 직원을 고용했다.
equipment|장비|apparatus,gear|The laboratory needs new equipment.~실험실에는 새 장비가 필요하다.|Check the equipment before use.~사용 전에 장비를 점검해라.
estimate|견적, 추정; 추산하다|quotation,assessment|Could you provide a written estimate?~서면 견적을 주실 수 있나요?|We estimate that repairs will take two days.~우리는 수리에 이틀이 걸릴 것으로 추정한다.
expense|비용, 지출|cost,expenditure|Travel is our largest expense.~출장은 우리의 가장 큰 지출이다.|Keep receipts for all business expenses.~모든 업무 비용의 영수증을 보관해라.
facility|시설|premises,amenity|The sports facility closes at nine.~체육 시설은 아홉 시에 문을 닫는다.|This facility has accessible entrances.~이 시설에는 접근성이 좋은 출입구가 있다.
feedback|의견, 평가 정보|response,comments|We welcome feedback from customers.~우리는 고객의 의견을 환영한다.|Your feedback helped us improve the service.~당신의 의견은 서비스를 개선하는 데 도움이 되었다.
invoice|청구서, 송장|bill,statement|The invoice is due next Friday.~청구 대금은 다음 금요일까지 내야 한다.|Please include the order number on the invoice.~청구서에 주문 번호를 넣어 주세요.
itinerary|여행 일정표|travel plan,schedule|Your itinerary includes two factory visits.~여행 일정에는 공장 방문 두 번이 포함된다.|I printed the itinerary for the group.~나는 단체를 위해 일정표를 인쇄했다.
maintenance|유지 관리, 보수|upkeep,servicing|The elevator is closed for maintenance.~엘리베이터는 보수 때문에 운행하지 않는다.|Regular maintenance can prevent breakdowns.~정기 정비는 고장을 예방할 수 있다.
manufacturer|제조업체|producer,maker|Contact the manufacturer for replacement parts.~교체 부품은 제조업체에 문의해라.|The manufacturer offers a two-year warranty.~제조업체는 이 년 보증을 제공한다.
merchandise|판매 상품|goods,products|New merchandise arrives every Thursday.~새 상품은 매주 목요일에 들어온다.|Damaged merchandise can be returned.~손상된 상품은 반품할 수 있다.
negotiation|협상|discussion,bargaining|The negotiation lasted three hours.~협상은 세 시간 동안 이어졌다.|Both sides are ready for negotiation.~양측 모두 협상할 준비가 되어 있다.
notice|공고, 통지|announcement,notification|The office posted a notice about repairs.~사무실은 수리 안내문을 게시했다.|Please give two weeks' notice before leaving.~퇴사하기 이 주 전에 알려 주세요.
policy|방침, 정책|rule,guideline|Our return policy is on the website.~반품 규정은 웹사이트에 있다.|The company changed its travel policy.~회사는 출장 방침을 바꾸었다.
procedure|절차|process,method|Follow the emergency procedure.~비상 절차를 따르세요.|The registration procedure is simple.~등록 절차는 간단하다.
proposal|제안, 제안서|suggestion,plan|Please review the proposal by Thursday.~목요일까지 제안서를 검토해 주세요.|Her proposal would reduce waste.~그녀의 제안은 폐기물을 줄일 것이다.
qualification|자격, 자격 요건|credential,requirement|Experience is an important qualification.~경험은 중요한 자격 요건이다.|List your qualifications on the form.~양식에 자격 사항을 적어라.
receipt|영수증, 수령|proof of purchase,acknowledgment|Keep your receipt for a refund.~환불을 위해 영수증을 보관해라.|Please confirm receipt of this message.~이 메시지를 받았는지 확인해 주세요.
recruit|채용하다, 모집하다|hire,enlist|We plan to recruit two designers.~우리는 디자이너 두 명을 채용할 계획이다.|The team will recruit volunteers.~그 팀은 자원봉사자를 모집할 것이다.
refund|환불; 환불하다|repayment,reimburse|You can request a full refund.~전액 환불을 요청할 수 있다.|We will refund the delivery fee.~우리는 배송비를 환불할 것이다.
regulation|규정, 규제|rule,requirement|The regulation applies to all vehicles.~그 규정은 모든 차량에 적용된다.|Please review the safety regulations.~안전 규정을 검토해 주세요.
reimbursement|비용 상환|repayment,compensation|Submit receipts for reimbursement.~비용 상환을 위해 영수증을 제출해라.|Reimbursement may take ten days.~비용을 돌려받는 데 열흘이 걸릴 수 있다.
reservation|예약|booking|I would like to change my reservation.~예약을 변경하고 싶습니다.|A reservation is required for dinner.~저녁 식사에는 예약이 필요하다.
revenue|수익금, 매출|income,sales income|Ticket sales provide most of our revenue.~표 판매가 수익금의 대부분을 차지한다.|Annual revenue increased last year.~지난해 연간 매출이 증가했다.
schedule|일정; 일정을 잡다|timetable,agenda|The schedule has changed.~일정이 바뀌었다.|We will schedule an interview next week.~우리는 다음 주에 면접 일정을 잡을 것이다.
shipment|배송 물품, 선적|consignment,delivery|The shipment arrived this morning.~배송 물품이 오늘 아침에 도착했다.|Please track the shipment online.~온라인으로 배송을 추적하세요.
supplier|공급업체|provider,vendor|We need a reliable supplier of paper.~우리는 신뢰할 수 있는 종이 공급업체가 필요하다.|The supplier confirmed our order.~공급업체가 주문을 확인했다.
vacancy|공석, 빈방|opening,available room|There is a vacancy in the marketing team.~마케팅팀에 공석이 있다.|The hotel has no vacancies tonight.~그 호텔은 오늘 밤 빈방이 없다.
accommodate|수용하다, 편의를 맞추다|hold,fit|The room can accommodate thirty guests.~그 방은 손님 삼십 명을 수용할 수 있다.|We can accommodate your dietary needs.~식사 관련 요구에 맞춰 드릴 수 있다.
achieve|달성하다|accomplish,attain|The team achieved its sales target.~그 팀은 매출 목표를 달성했다.|Clear goals help us achieve better results.~명확한 목표는 더 좋은 결과를 내는 데 도움이 된다.
advertise|광고하다|promote,publicize|We advertise in local newspapers.~우리는 지역 신문에 광고한다.|The store will advertise its winter sale.~그 가게는 겨울 할인 행사를 광고할 것이다.
annual|연간의, 매년의|yearly|The annual meeting is in April.~연례 회의는 사월에 열린다.|Our annual report is ready.~연간 보고서가 준비되었다.
apply|지원하다, 적용하다|request,put into effect|You can apply for the job online.~온라인으로 그 일자리에 지원할 수 있다.|The discount does not apply to books.~그 할인은 책에는 적용되지 않는다.
attach|첨부하다, 붙이다|enclose,fasten|Attach a photo to your application.~지원서에 사진을 첨부해라.|Please attach the label to the box.~상자에 라벨을 붙여 주세요.
authorize|허가하다, 권한을 주다|approve,permit|Only a manager can authorize a refund.~관리자만 환불을 승인할 수 있다.|We authorize staff to make small purchases.~우리는 직원에게 소액 구매 권한을 준다.
cancel|취소하다|call off,withdraw|We must cancel the outdoor event.~우리는 야외 행사를 취소해야 한다.|You may cancel within twenty-four hours.~이십사 시간 안에 취소할 수 있습니다.
capacity|수용 능력, 최대 용량|volume,capability|The theater has a capacity of five hundred.~그 극장은 오백 명을 수용한다.|The factory is operating at full capacity.~공장은 최대 생산 능력으로 가동 중이다.
certify|인증하다, 증명하다|verify,attest|An inspector must certify the equipment.~검사관이 장비를 인증해야 한다.|This letter certifies that she completed training.~이 편지는 그녀의 교육 이수를 증명한다.
comply|준수하다|obey,conform|All drivers must comply with the rules.~모든 운전자는 규칙을 준수해야 한다.|The design complies with safety standards.~그 설계는 안전 기준을 준수한다.
conduct|수행하다, 실시하다|carry out,perform|We conduct customer surveys twice a year.~우리는 일 년에 두 번 고객 설문을 실시한다.|An expert will conduct the inspection.~전문가가 점검을 수행할 것이다.
conference|회의, 학술대회|convention,meeting|The conference begins on Wednesday.~그 학회는 수요일에 시작한다.|She spoke at a technology conference.~그녀는 기술 회의에서 연설했다.
confirm|확인하다, 확정하다|verify,affirm|Please confirm your attendance.~참석 여부를 확인해 주세요.|The airline confirmed the departure time.~항공사는 출발 시간을 확정했다.
consent|동의; 동의하다|permission,agreement|Written consent is required.~서면 동의가 필요하다.|The owner did not consent to the changes.~소유주는 변경에 동의하지 않았다.
consult|상의하다, 자문하다|ask,seek advice|Consult your supervisor before booking.~예약하기 전에 상사와 상의해라.|We consult specialists on safety issues.~우리는 안전 문제에 관해 전문가에게 자문한다.
contribute|기여하다, 기부하다|add,donate|Everyone can contribute ideas.~모두가 의견을 보탤 수 있다.|The company contributes to local charities.~그 회사는 지역 자선단체에 기부한다.
coordinate|조정하다, 협력하여 진행하다|organize,arrange|She will coordinate the training program.~그녀가 교육 프로그램을 조정할 것이다.|We coordinate deliveries with the warehouse.~우리는 창고와 배송을 조율한다.
defective|결함이 있는|faulty,flawed|The customer returned a defective lamp.~고객이 결함 있는 램프를 반품했다.|Defective parts must be replaced.~결함 있는 부품은 교체해야 한다.
delay|지연; 지연시키다|postponement,hold up|There is a delay on the railway.~철도에 지연이 있다.|Heavy snow may delay the shipment.~폭설이 배송을 지연시킬 수 있다.
demonstrate|보여주다, 시연하다|show,illustrate|The trainer will demonstrate the software.~강사가 소프트웨어를 시연할 것이다.|These results demonstrate steady progress.~이 결과는 꾸준한 진전을 보여준다.
designate|지정하다|assign,appoint|Please designate a team representative.~팀 대표를 지정해 주세요.|The area is designated for deliveries.~그 구역은 배송용으로 지정되어 있다.
eligible|자격이 있는|qualified,entitled|You may be eligible for a discount.~할인 자격이 있을 수 있습니다.|Only members are eligible to vote.~회원만 투표할 자격이 있다.
ensure|확실히 하다, 보장하다|make sure,guarantee|Check the address to ensure accurate delivery.~정확한 배송을 위해 주소를 확인해라.|Training helps ensure safe operation.~교육은 안전한 운영을 보장하는 데 도움이 된다.
enroll|등록하다|register,sign up|You can enroll in the course today.~오늘 그 강좌에 등록할 수 있다.|Twenty employees enrolled in the workshop.~직원 스무 명이 워크숍에 등록했다.
exceed|초과하다|surpass,go beyond|Do not exceed the weight limit.~무게 제한을 초과하지 마라.|Sales exceeded our expectations.~매출이 우리의 예상을 뛰어넘었다.
expand|확장하다|extend,enlarge|We plan to expand the warehouse.~우리는 창고를 확장할 계획이다.|The business expanded into new markets.~그 기업은 새로운 시장으로 진출했다.
expire|만료되다|run out,lapse|Your membership expires next month.~회원 자격은 다음 달에 만료된다.|Check when the coupon expires.~쿠폰이 언제 만료되는지 확인해라.
guarantee|보증; 보장하다|warranty,assure|The product comes with a guarantee.~그 제품에는 보증이 딸려 있다.|We cannot guarantee same-day delivery.~당일 배송은 보장할 수 없다.
implement|시행하다|put into practice,execute|We will implement the policy in July.~우리는 칠월에 그 정책을 시행할 것이다.|The team implemented a new booking system.~그 팀은 새 예약 시스템을 도입했다.
inspect|검사하다, 점검하다|examine,check|Inspect the package for damage.~택배가 손상되었는지 점검해라.|Technicians inspect the machines weekly.~기술자들은 매주 기계를 점검한다.
install|설치하다|set up,fit|A technician will install the printer.~기술자가 프린터를 설치할 것이다.|We installed brighter lights.~우리는 더 밝은 조명을 설치했다.
mandatory|의무적인, 필수의|compulsory,required|Safety training is mandatory.~안전 교육은 의무적이다.|Attendance is mandatory for new employees.~신입 직원은 반드시 참석해야 한다.
notify|통지하다|inform,advise|Please notify us of any changes.~변경 사항이 있으면 알려 주세요.|We will notify applicants by email.~우리는 지원자에게 이메일로 통지할 것이다.
obtain|얻다, 취득하다|acquire,get|You must obtain a permit first.~먼저 허가증을 받아야 한다.|We obtained approval yesterday.~우리는 어제 승인을 받았다.
operate|작동하다, 운영하다|run,function|The service operates seven days a week.~그 서비스는 주 칠 일 운영된다.|Only trained staff may operate the machine.~교육받은 직원만 기계를 조작할 수 있다.
participate|참여하다|take part,join|All staff may participate in the survey.~모든 직원이 설문에 참여할 수 있다.|She participated in the discussion.~그녀는 토론에 참여했다.
postpone|연기하다|put off,defer|We postponed the meeting until Monday.~우리는 회의를 월요일로 미루었다.|The organizers may postpone the race.~주최 측이 경주를 연기할 수 있다.
purchase|구매; 구매하다|buy,acquisition|A receipt is required as proof of purchase.~구매 증빙으로 영수증이 필요하다.|We purchased new office chairs.~우리는 새 사무용 의자를 샀다.
relocate|이전하다, 이사하다|move,transfer|The company will relocate in August.~회사는 팔월에 이전할 것이다.|We relocated the reception desk.~우리는 접수대를 옮겼다.
renew|갱신하다|extend,restore|You can renew your membership online.~온라인으로 회원 자격을 갱신할 수 있다.|Please renew the contract before it expires.~만료 전에 계약을 갱신해 주세요.
renovation|보수 공사, 개조|refurbishment,remodeling|The lobby is closed for renovation.~로비는 보수 공사로 닫혀 있다.|Renovation work will begin next week.~개조 공사는 다음 주에 시작된다.
representative|대표자, 담당자|agent,delegate|A sales representative will call you.~영업 담당자가 전화할 것입니다.|Each team elected a representative.~각 팀은 대표자를 선출했다.
require|요구하다, 필요로 하다|need,demand|This position requires experience.~이 직책은 경험이 필요하다.|Visitors are required to sign in.~방문객은 방문 기록을 남겨야 한다.
resolve|해결하다|settle,solve|We hope to resolve the issue today.~우리는 오늘 문제를 해결하기 바란다.|The technician resolved the network problem.~기술자가 네트워크 문제를 해결했다.
resume|재개하다|restart,continue|The service will resume at noon.~서비스는 정오에 재개된다.|We resumed work after the break.~우리는 휴식 후에 일을 재개했다.
submit|제출하다|hand in,present|Submit your application by Friday.~금요일까지 지원서를 제출해라.|She submitted the final report.~그녀는 최종 보고서를 제출했다.
supervisor|감독자, 상사|manager,overseer|Ask your supervisor for approval.~상사에게 승인을 요청해라.|The supervisor checked the schedule.~관리자가 일정을 확인했다.
verify|확인하다, 검증하다|confirm,check|Please verify your email address.~이메일 주소를 확인해 주세요.|We verified the figures in the report.~우리는 보고서의 수치를 검증했다.
warranty|제품 보증|guarantee,assurance|The warranty covers manufacturing defects.~제품 보증은 제조 결함을 보장한다.|Keep the warranty with your receipt.~보증서를 영수증과 함께 보관해라.
`),
...words('숙어',2,`
according to|~에 따르면|as stated by|According to the map, the lake is nearby.~지도에 따르면 호수는 가까이 있다.|According to Mina, the train is late.~미나에 따르면 기차가 늦고 있다.
after all|결국, 생각해 보면|in the end|We went to the match after all.~우리는 결국 경기에 갔다.|Be patient; he is a beginner after all.~참아 줘라. 그는 초보자이지 않은가.
ahead of|~보다 앞서|in front of,before|Our team is ahead of the others.~우리 팀은 다른 팀들보다 앞서 있다.|We finished ahead of schedule.~우리는 일정보다 일찍 끝냈다.
all at once|갑자기, 동시에|suddenly,simultaneously|All at once, the lights went out.~갑자기 불이 꺼졌다.|Do not speak all at once.~모두 동시에 말하지 마라.
as a result|그 결과|consequently,therefore|It snowed; as a result, schools closed.~눈이 와서 결과적으로 학교가 문을 닫았다.|She practiced daily and improved as a result.~그녀는 매일 연습했고 그 결과 실력이 늘었다.
as long as|~하는 한|provided that|You may stay as long as you are quiet.~조용히 하는 한 머물러도 된다.|I will help as long as I can.~할 수 있는 한 돕겠다.
as soon as|~하자마자|immediately after|Call me as soon as you arrive.~도착하자마자 전화해라.|We left as soon as the rain stopped.~비가 그치자마자 우리는 떠났다.
as well as|~뿐 아니라|in addition to|She plays tennis as well as football.~그녀는 축구뿐 아니라 테니스도 한다.|The price includes lunch as well as transport.~가격에는 교통뿐 아니라 점심도 포함된다.
at first|처음에는|initially|At first, the task seemed difficult.~처음에는 과제가 어려워 보였다.|I did not recognize him at first.~나는 처음에 그를 알아보지 못했다.
at least|적어도|no less than|Read at least ten pages.~적어도 열 쪽을 읽어라.|We need at least two volunteers.~자원봉사자가 최소 두 명 필요하다.
at once|즉시|immediately,right away|Leave the building at once.~즉시 건물에서 나가세요.|I knew the answer at once.~나는 즉시 답을 알았다.
be able to|~할 수 있다|can,be capable of|I will be able to join tomorrow.~나는 내일 참여할 수 있을 것이다.|She was able to solve the problem.~그녀는 그 문제를 해결할 수 있었다.
be afraid of|~을 두려워하다|fear|He is afraid of heights.~그는 높은 곳을 두려워한다.|Do not be afraid of making mistakes.~실수하는 것을 두려워하지 마라.
be aware of|~을 알고 있다|know about|Be aware of the speed limit.~속도 제한을 알고 있어라.|We were not aware of the change.~우리는 그 변경을 몰랐다.
be fond of|~을 좋아하다|like,enjoy|I am fond of quiet walks.~나는 조용히 산책하는 것을 좋아한다.|My aunt is fond of classical music.~이모는 클래식 음악을 좋아한다.
be in charge of|~을 담당하다|manage,oversee|She is in charge of the library.~그녀가 도서관을 담당한다.|Who is in charge of booking tickets?~누가 표 예약을 담당하나요?
be interested in|~에 관심이 있다|take an interest in|I am interested in architecture.~나는 건축에 관심이 있다.|Are you interested in learning chess?~체스를 배우는 데 관심이 있니?
be responsible for|~에 책임이 있다|be accountable for|I am responsible for cleaning this room.~나는 이 방의 청소를 책임진다.|The driver is responsible for passengers' safety.~운전자는 승객의 안전에 책임이 있다.
be supposed to|~하기로 되어 있다|be expected to|We are supposed to meet at nine.~우리는 아홉 시에 만나기로 되어 있다.|You are supposed to wear a helmet.~너는 헬멧을 써야 한다.
be used to|~에 익숙하다|be accustomed to|I am used to getting up early.~나는 일찍 일어나는 데 익숙하다.|She is used to cold weather.~그녀는 추운 날씨에 익숙하다.
break down|고장 나다, 분해하다|stop working,analyze|Our car broke down yesterday.~우리 차는 어제 고장 났다.|Break down the problem into small steps.~문제를 작은 단계로 나누어라.
break out|발생하다, 발발하다|erupt,start suddenly|A fire broke out in the kitchen.~주방에서 불이 났다.|Fighting broke out near the border.~국경 근처에서 싸움이 일어났다.
bring up|화제를 꺼내다, 기르다|mention,raise|Please bring up the issue at the meeting.~회의에서 그 문제를 꺼내 주세요.|Her grandparents brought her up.~조부모님이 그녀를 길렀다.
call off|취소하다|cancel|They called off the match.~그들은 경기를 취소했다.|We may call off the picnic.~우리는 소풍을 취소할 수도 있다.
carry on|계속하다|continue|Carry on with your work.~하던 일을 계속해라.|They carried on despite the rain.~그들은 비에도 계속했다.
carry out|실행하다, 수행하다|perform,conduct|We carried out a small experiment.~우리는 작은 실험을 수행했다.|The team will carry out the plan.~팀이 그 계획을 실행할 것이다.
catch up with|~을 따라잡다|reach,draw level with|Run faster to catch up with us.~우리를 따라잡으려면 더 빨리 달려라.|I need to catch up with my reading.~밀린 독서를 따라잡아야 한다.
come across|우연히 마주치다|encounter,find by chance|I came across an old photo.~나는 옛 사진을 우연히 발견했다.|We came across a small cafe.~우리는 작은 카페를 우연히 찾았다.
come up with|생각해 내다|devise,propose|Can you come up with a title?~제목을 생각해 낼 수 있니?|She came up with a cheaper solution.~그녀는 더 저렴한 해결책을 생각해 냈다.
cut down on|~을 줄이다|reduce|I want to cut down on sugar.~나는 설탕 섭취를 줄이고 싶다.|We cut down on paper use.~우리는 종이 사용을 줄였다.
deal with|다루다, 처리하다|handle,address|This chapter deals with climate.~이 장은 기후를 다룬다.|We must deal with the problem today.~우리는 오늘 그 문제를 처리해야 한다.
depend on|~에 달려 있다, 의지하다|rely on|Plants depend on sunlight.~식물은 햇빛에 의존한다.|The price depends on the size.~가격은 크기에 달려 있다.
due to|~때문에|because of|The road is closed due to snow.~눈 때문에 길이 막혔다.|Her absence was due to illness.~그녀의 결석은 질병 때문이었다.
even if|설령 ~하더라도|whether or not|I will go even if it rains.~비가 오더라도 갈 것이다.|Try again even if you fail.~실패하더라도 다시 시도해라.
figure out|이해하다, 알아내다|solve,understand|I figured out how it works.~나는 작동 방법을 알아냈다.|Can you figure out the answer?~답을 알아낼 수 있니?
fill in|빈칸을 채우다|complete|Fill in your name here.~여기에 이름을 적어라.|Please fill in the missing numbers.~빠진 숫자를 채워 주세요.
find out|알아내다|discover,learn|We found out the train time.~우리는 기차 시간을 알아냈다.|Find out who owns this bag.~이 가방이 누구 것인지 알아봐라.
for example|예를 들면|for instance|Some birds, for example owls, hunt at night.~올빼미 같은 일부 새는 밤에 사냥한다.|Try a local dish, for example bibimbap.~비빔밥 같은 지역 음식을 먹어 봐라.
from time to time|가끔|occasionally,sometimes|I visit that museum from time to time.~나는 가끔 그 박물관을 방문한다.|We all need help from time to time.~우리는 모두 가끔 도움이 필요하다.
get along with|~와 잘 지내다|get on with|I get along with my classmates.~나는 반 친구들과 잘 지낸다.|Do you get along with your neighbors?~이웃들과 잘 지내니?
get rid of|없애다, 버리다|remove,discard|Get rid of broken glass safely.~깨진 유리를 안전하게 치워라.|We need to get rid of this smell.~우리는 이 냄새를 없애야 한다.
get used to|~에 익숙해지다|become accustomed to|You will get used to the noise.~너는 그 소음에 익숙해질 것이다.|I got used to living alone.~나는 혼자 사는 것에 익숙해졌다.
give away|무료로 주다, 비밀을 누설하다|donate,reveal|We gave away our old books.~우리는 오래된 책을 나누어 주었다.|Do not give away the ending.~결말을 알려 주지 마라.
give up|그만두다, 포기하다|quit,abandon|Do not give up after one mistake.~한 번 실수했다고 포기하지 마라.|He gave up smoking last year.~그는 작년에 담배를 끊었다.
go over|검토하다, 복습하다|review,check|Let's go over the instructions.~설명을 검토하자.|I went over my notes before the test.~나는 시험 전에 필기를 복습했다.
grow up|성장하다, 어른이 되다|mature|I grew up near the sea.~나는 바다 근처에서 자랐다.|What do you want to do when you grow up?~너는 커서 무엇을 하고 싶니?
hand in|제출하다|submit|Hand in your paper on Friday.~금요일에 과제물을 제출해라.|She handed in her application yesterday.~그녀는 어제 지원서를 제출했다.
have in common|공통으로 가지다|share|We have a lot in common.~우리는 공통점이 많다.|What do these animals have in common?~이 동물들은 어떤 공통점이 있니?
in addition|게다가, 추가로|also,furthermore|In addition, the course includes a workshop.~게다가 그 강좌는 워크숍도 포함한다.|We need chairs and, in addition, two tables.~의자와 추가로 탁자 두 개가 필요하다.
in advance|미리|beforehand|Book your seat in advance.~좌석을 미리 예약해라.|Thank you in advance for your help.~도움에 미리 감사드립니다.
in case|~할 경우에 대비하여|as a precaution|Take a coat in case it gets cold.~추워질 경우에 대비해 외투를 가져가라.|Save a copy in case the file is lost.~파일 분실에 대비해 사본을 저장해라.
in charge|책임을 맡은|responsible,in control|Who is in charge today?~오늘 누가 책임자인가요?|The manager left Mina in charge.~관리자는 미나에게 책임을 맡겼다.
in fact|사실은|actually,indeed|In fact, the museum is free.~사실 그 박물관은 무료이다.|It looks old; in fact, it is new.~낡아 보이지만 사실은 새것이다.
in front of|~의 앞에|before,ahead of|Wait in front of the bank.~은행 앞에서 기다려라.|Do not stand in front of the screen.~화면 앞에 서지 마라.
in order to|~하기 위해|to,so as to|I woke early in order to study.~나는 공부하기 위해 일찍 일어났다.|We saved money in order to travel.~우리는 여행하기 위해 돈을 모았다.
in spite of|~에도 불구하고|despite|We played in spite of the rain.~우리는 비에도 불구하고 경기했다.|In spite of her age, she runs fast.~그녀는 나이에도 불구하고 빨리 달린다.
instead of|~대신에|rather than|Use oil instead of butter.~버터 대신 기름을 써라.|We walked instead of taking a taxi.~우리는 택시 대신 걸어갔다.
keep in mind|명심하다|remember,bear in mind|Keep in mind that roads may be icy.~길이 얼 수 있다는 점을 명심해라.|Keep this rule in mind.~이 규칙을 기억해라.
keep up with|뒤처지지 않고 따라가다|match,stay level with|It is hard to keep up with him.~그를 따라가는 것은 어렵다.|I read daily to keep up with the news.~나는 소식을 따라가기 위해 매일 읽는다.
lead to|~로 이어지다|result in,cause|Too little sleep can lead to mistakes.~수면 부족은 실수로 이어질 수 있다.|This path leads to the river.~이 길은 강으로 이어진다.
let down|실망시키다|disappoint|I do not want to let you down.~나는 너를 실망시키고 싶지 않다.|The service let us down.~그 서비스는 우리를 실망시켰다.
look after|돌보다|care for|Can you look after my cat?~내 고양이를 돌봐 줄 수 있니?|She looks after the school garden.~그녀는 학교 정원을 돌본다.
look forward to|~을 기대하다|anticipate,eagerly await|I look forward to meeting you.~만나 뵙기를 기대합니다.|We look forward to the holidays.~우리는 휴가를 기대한다.
look into|조사하다|investigate,examine|We will look into the complaint.~우리는 그 불만을 조사할 것이다.|Please look into cheaper options.~더 저렴한 선택지를 검토해 주세요.
look up|찾아보다|consult,search for|Look up the word in a dictionary.~그 단어를 사전에서 찾아라.|I looked up the train schedule.~나는 기차 시간표를 찾아보았다.
make a difference|영향을 주다, 변화를 만들다|matter,have an effect|A kind word can make a difference.~친절한 말 한마디가 변화를 만들 수 있다.|Your support made a difference to me.~네 지지는 내게 큰 힘이 되었다.
make sure|확인하다, 확실히 하다|ensure,check|Make sure the door is locked.~문이 잠겼는지 확인해라.|Make sure you have enough time.~시간이 충분한지 확인해라.
make up|구성하다, 지어내다|form,invent|Women make up half the group.~여성이 그 집단의 절반을 구성한다.|He made up a funny story.~그는 재미있는 이야기를 지어냈다.
no longer|더 이상 ~않다|not anymore|This key no longer works.~이 열쇠는 더 이상 작동하지 않는다.|We no longer use that entrance.~우리는 더 이상 그 입구를 사용하지 않는다.
on behalf of|~을 대신하여|representing,for|I spoke on behalf of the team.~나는 팀을 대표하여 말했다.|Thank you on behalf of everyone.~모두를 대신해 감사드립니다.
on purpose|일부러|deliberately,intentionally|I did not break it on purpose.~나는 일부러 그것을 깨뜨리지 않았다.|She left the door open on purpose.~그녀는 일부러 문을 열어 두었다.
on time|정각에, 제시간에|punctually|The bus arrived on time.~버스는 제시간에 도착했다.|Please submit your work on time.~과제를 제시간에 제출해 주세요.
once in a while|이따금|occasionally|We eat out once in a while.~우리는 이따금 외식한다.|I take a long walk once in a while.~나는 가끔 긴 산책을 한다.
out of order|고장 난|not working,broken|The elevator is out of order.~엘리베이터가 고장 났다.|This printer has been out of order since Monday.~이 프린터는 월요일부터 고장 상태이다.
pay attention to|~에 주의를 기울이다|notice,focus on|Pay attention to the instructions.~설명에 주의를 기울여라.|Drivers must pay attention to signs.~운전자는 표지판에 주의해야 한다.
pick up|집어 들다, 태우러 가다|collect,lift|Pick up the paper from the floor.~바닥의 종이를 집어라.|I will pick you up at six.~여섯 시에 너를 데리러 갈게.
point out|지적하다, 알려주다|indicate,mention|She pointed out a mistake.~그녀는 실수를 지적했다.|Please point out the exit on the map.~지도에서 출구를 가리켜 주세요.
put off|미루다|postpone,delay|Do not put off your homework.~숙제를 미루지 마라.|We put off the meeting until Friday.~우리는 회의를 금요일로 미뤘다.
put on|입다, 착용하다|wear,dress in|Put on your coat.~외투를 입어라.|He put on his glasses to read.~그는 읽으려고 안경을 썼다.
put up with|참다|tolerate,endure|I cannot put up with the noise.~나는 그 소음을 참을 수 없다.|She puts up with long journeys.~그녀는 긴 이동 시간을 견딘다.
rely on|~에 의지하다|depend on,trust|You can rely on me.~너는 나를 믿어도 된다.|We rely on buses to get to work.~우리는 출근할 때 버스에 의존한다.
run into|우연히 만나다, 맞닥뜨리다|encounter,meet by chance|I ran into my teacher at the store.~나는 가게에서 선생님을 우연히 만났다.|We ran into a problem with the software.~우리는 소프트웨어 문제에 부딪혔다.
run out of|~을 다 써 버리다|exhaust,use up|We ran out of milk.~우리는 우유가 다 떨어졌다.|The car may run out of fuel.~차의 연료가 바닥날 수 있다.
set up|설치하다, 설립하다|establish,arrange|We set up the tent before dark.~우리는 어두워지기 전에 텐트를 쳤다.|She set up a small company.~그녀는 작은 회사를 설립했다.
show up|나타나다, 도착하다|arrive,appear|He did not show up for practice.~그는 연습에 나타나지 않았다.|Please show up ten minutes early.~십 분 일찍 와 주세요.
so far|지금까지|up to now|So far, we have read three chapters.~지금까지 우리는 세 장을 읽었다.|Everything has gone well so far.~지금까지 모든 일이 잘되었다.
take after|닮다|resemble|She takes after her mother.~그녀는 어머니를 닮았다.|I take after my father in appearance.~나는 외모가 아버지를 닮았다.
take care of|돌보다, 처리하다|look after,handle|Take care of your health.~건강을 돌봐라.|I will take care of the tickets.~내가 표를 맡아 처리할게.
take off|벗다, 이륙하다|remove,depart|Take off your shoes here.~여기서 신발을 벗어라.|The plane takes off at noon.~비행기는 정오에 이륙한다.
take part in|~에 참가하다|participate in|We took part in a local race.~우리는 지역 경주에 참가했다.|Everyone can take part in the discussion.~모두 토론에 참여할 수 있다.
take place|열리다, 일어나다|happen,occur|The concert takes place on Saturday.~콘서트는 토요일에 열린다.|The story takes place in a village.~이야기는 한 마을을 배경으로 한다.
take turns|번갈아 하다|alternate|We take turns washing the dishes.~우리는 번갈아 설거지한다.|Take turns reading the sentences.~번갈아 문장을 읽어라.
thanks to|~덕분에|because of,owing to|Thanks to your help, we finished early.~네 도움 덕분에 우리는 일찍 끝냈다.|The plants survived thanks to the rain.~비 덕분에 식물이 살아남았다.
turn down|거절하다, 소리를 낮추다|reject,lower|She turned down the offer.~그녀는 제안을 거절했다.|Please turn down the music.~음악 소리를 낮춰 주세요.
turn out|결국 ~이 되다, 드러나다|prove,end up|The test turned out to be easy.~그 시험은 알고 보니 쉬웠다.|Everything turned out well.~모든 일이 잘 풀렸다.
turn up|나타나다, 소리를 높이다|appear,increase|My missing key turned up in my bag.~없어진 열쇠가 가방에서 나왔다.|Turn up the radio a little.~라디오 소리를 조금 높여라.
used to|과거에 ~하곤 했다|formerly did|I used to walk to school.~나는 예전에 학교까지 걸어 다녔다.|There used to be a park here.~예전에 여기에 공원이 있었다.
work out|운동하다, 해결하다|exercise,solve|I work out three times a week.~나는 일주일에 세 번 운동한다.|We worked out a new schedule.~우리는 새 일정을 마련했다.
would rather|차라리 ~하고 싶다|prefer to|I would rather stay home.~나는 차라리 집에 있고 싶다.|Would you rather walk or take a bus?~걷는 것과 버스 타는 것 중 무엇이 좋니?
by the way|그런데, 참|incidentally|By the way, where is your brother?~그런데 네 형은 어디 있니?|By the way, the meeting starts at ten.~참, 회의는 열 시에 시작해.
`),
...words('전문단어',3,`
abstract|추상적인; 초록|conceptual,summary|Justice is an abstract concept.~정의는 추상적인 개념이다.|Read the abstract before the full paper.~논문 전체를 읽기 전에 초록을 읽어라.
accelerate|가속하다, 촉진하다|speed up,hasten|The runner began to accelerate.~달리기 선수가 속도를 높이기 시작했다.|Better tools can accelerate research.~더 좋은 도구는 연구를 촉진할 수 있다.
accumulate|축적하다, 쌓이다|collect,build up|Dust can accumulate inside the machine.~먼지가 기계 안에 쌓일 수 있다.|Small savings accumulate over time.~작은 저축이 시간이 지나며 쌓인다.
adapt|적응하다, 맞추어 바꾸다|adjust,modify|Plants adapt to different climates.~식물은 다양한 기후에 적응한다.|We adapted the lesson for younger children.~우리는 어린 아이들에게 맞게 수업을 바꿨다.
adequate|충분한, 적절한|sufficient,enough|The study needs an adequate sample.~그 연구는 충분한 표본이 필요하다.|Make sure the room has adequate light.~방에 충분한 빛이 있는지 확인해라.
aggregate|합계의; 모으다|combined,total|Aggregate demand fell last year.~지난해 총수요가 감소했다.|We aggregate the scores by region.~우리는 지역별로 점수를 합산한다.
allocate|배분하다|assign,distribute|We allocate more time to difficult topics.~우리는 어려운 주제에 시간을 더 배분한다.|The city allocated funds to libraries.~시는 도서관에 자금을 배정했다.
ambiguous|여러 뜻으로 해석되는, 모호한|unclear,equivocal|The instruction is ambiguous.~그 지시는 여러 뜻으로 해석된다.|Avoid ambiguous words in a contract.~계약서에서 모호한 단어를 피하라.
analyze|분석하다|examine,study|We analyze match footage each week.~우리는 매주 경기 영상을 분석한다.|The team analyzed the water samples.~그 팀은 물 표본을 분석했다.
apparent|겉으로 드러난, 명백해 보이는|evident,seeming|The cause was not immediately apparent.~원인은 즉시 드러나지 않았다.|The apparent improvement needs further checking.~겉으로 보이는 개선은 추가 확인이 필요하다.
approach|접근법; 접근하다|method,perspective|We need a different approach to teaching.~우리는 다른 교수 접근법이 필요하다.|Approach the question from several angles.~여러 관점에서 질문에 접근해라.
approximate|대략적인; 근사하다|estimated,rough|The approximate distance is ten kilometers.~대략적인 거리는 십 킬로미터이다.|This model approximates real movement.~이 모형은 실제 움직임을 근사한다.
assess|평가하다|evaluate,judge|We assess progress every month.~우리는 매달 진전을 평가한다.|The researchers assessed the evidence.~연구자들은 증거를 평가했다.
assume|가정하다|suppose,presume|Do not assume that correlation means causation.~상관관계가 인과관계를 뜻한다고 가정하지 마라.|We assume the surface is smooth.~우리는 표면이 매끄럽다고 가정한다.
attribute|특성; ~의 탓으로 돌리다|characteristic,ascribe|Patience is a valuable attribute.~인내는 가치 있는 특성이다.|We cannot attribute the result to luck alone.~그 결과를 운에만 돌릴 수는 없다.
autonomous|자율적인|self-governing,independent|The robot uses an autonomous navigation system.~그 로봇은 자율 주행 체계를 쓴다.|Each unit is partly autonomous.~각 단위는 부분적으로 자율적이다.
bias|편향, 치우침|partiality,distortion|The survey may contain selection bias.~그 설문에는 선택 편향이 있을 수 있다.|We tested the model for bias.~우리는 모형의 편향을 검사했다.
capacity|능력, 수용력|capability,potential|Exercise can improve aerobic capacity.~운동은 유산소 능력을 향상시킬 수 있다.|The reservoir is near its full capacity.~저수지는 최대 용량에 가깝다.
causal|원인과 결과의|cause-and-effect|The study does not prove a causal link.~그 연구는 인과관계를 입증하지 않는다.|We need evidence for a causal explanation.~인과적 설명에는 증거가 필요하다.
coherent|논리적으로 일관된|consistent,logical|Her essay presents a coherent argument.~그녀의 글은 일관된 논증을 제시한다.|The data form a coherent picture.~자료는 일관된 모습을 보여준다.
compatible|양립 가능한, 호환되는|consistent with,suitable|The software is compatible with this device.~그 소프트웨어는 이 기기와 호환된다.|These two explanations may be compatible.~이 두 설명은 양립할 수 있다.
complex|복잡한|complicated,intricate|Climate is a complex system.~기후는 복잡한 체계이다.|The author explains a complex idea clearly.~저자는 복잡한 생각을 명확하게 설명한다.
component|구성 요소|part,element|Each component has a different role.~각 구성 요소는 역할이 다르다.|Memory is an important component of learning.~기억은 학습의 중요한 구성 요소이다.
comprehensive|포괄적인, 종합적인|thorough,extensive|The report provides a comprehensive review.~그 보고서는 종합적인 검토를 제공한다.|We need comprehensive data on attendance.~출석에 대한 포괄적 자료가 필요하다.
concentration|집중; 농도|focus,density|Noise can affect concentration.~소음은 집중력에 영향을 줄 수 있다.|Measure the salt concentration in the solution.~용액의 소금 농도를 측정해라.
concept|개념|idea,notion|The lesson introduces the concept of energy.~수업은 에너지 개념을 소개한다.|This concept applies beyond football.~이 개념은 축구를 넘어 적용된다.
consequence|결과, 영향|result,outcome|Every decision has a consequence.~모든 결정에는 결과가 따른다.|The long-term consequences remain uncertain.~장기적 결과는 여전히 불확실하다.
consistent|일관된|steady,uniform|Use a consistent method of measurement.~일관된 측정 방법을 사용해라.|The findings are consistent with earlier work.~결과는 이전 연구와 일치한다.
constraint|제약 조건|limitation,restriction|Time is our main constraint.~시간이 우리의 주된 제약이다.|The design meets all the constraints.~설계는 모든 제약 조건을 충족한다.
context|맥락, 배경|setting,circumstances|Words gain meaning from context.~단어는 맥락에서 의미를 얻는다.|Consider the historical context of the painting.~그림의 역사적 맥락을 고려해라.
contradict|모순되다, 반박하다|conflict with,oppose|The new evidence contradicts the claim.~새 증거는 그 주장과 모순된다.|These two statements contradict each other.~이 두 진술은 서로 모순된다.
conventional|관습적인, 기존의|traditional,standard|The method challenges conventional thinking.~그 방법은 기존 사고에 도전한다.|Conventional batteries store chemical energy.~일반적인 배터리는 화학 에너지를 저장한다.
correlation|상관관계|association,relationship|The graph shows a positive correlation.~그 그래프는 양의 상관관계를 보여준다.|Correlation alone cannot establish causation.~상관관계만으로 인과관계를 확립할 수 없다.
criterion|판단 기준|standard,benchmark|Cost is not the only criterion.~비용이 유일한 기준은 아니다.|We used accuracy as a selection criterion.~우리는 정확성을 선발 기준으로 사용했다.
crucial|결정적으로 중요한|essential,critical|Rest is crucial for recovery.~휴식은 회복에 매우 중요하다.|One crucial detail was missing.~결정적으로 중요한 세부 사항 하나가 빠졌다.
deduce|연역하다, 추론해 내다|infer,derive|We deduce the result from these premises.~우리는 이 전제들에서 결과를 연역한다.|You can deduce her location from the clues.~단서로 그녀의 위치를 추론할 수 있다.
define|정의하다, 규정하다|specify,describe precisely|Define your terms before debating.~토론 전에 용어를 정의해라.|The boundary defines the study area.~경계가 연구 구역을 규정한다.
derive|유래하다, 도출하다|obtain,originate|Many English words derive from Latin.~많은 영어 단어는 라틴어에서 유래한다.|We derive the formula step by step.~우리는 공식을 단계적으로 도출한다.
discrete|서로 구분되는, 이산적인|separate,distinct|The data contain discrete categories.~자료에는 구분된 범주들이 있다.|A count of players is a discrete variable.~선수 수는 이산 변수이다.
distribution|분포, 분배|spread,allocation|The map shows population distribution.~지도는 인구 분포를 보여준다.|We studied the distribution of test scores.~우리는 시험 점수의 분포를 연구했다.
diverse|다양한|varied,mixed|The team includes diverse backgrounds.~그 팀에는 다양한 배경의 사람들이 있다.|We examined diverse sources of evidence.~우리는 다양한 증거 출처를 검토했다.
dynamic|변화하는, 역동적인|changing,active|A football match is a dynamic situation.~축구 경기는 변화하는 상황이다.|The model describes a dynamic system.~그 모형은 동적 체계를 설명한다.
efficient|효율적인|productive,economical|This engine is more efficient.~이 엔진은 더 효율적이다.|An efficient method saves time and effort.~효율적 방법은 시간과 노력을 아낀다.
emerge|나타나다, 드러나다|appear,arise|A pattern began to emerge.~패턴이 드러나기 시작했다.|New questions emerged during the study.~연구 중에 새 질문들이 생겨났다.
empirical|경험적 증거에 근거한|observational,evidence-based|The claim needs empirical support.~그 주장은 경험적 증거의 뒷받침이 필요하다.|We collected empirical data from matches.~우리는 경기에서 실제 관측 자료를 모았다.
enhance|높이다, 향상시키다|improve,strengthen|Clear labels enhance understanding.~명확한 표시는 이해를 높인다.|Practice can enhance decision-making skills.~연습은 의사 결정 능력을 향상시킬 수 있다.
entropy|엔트로피, 가능한 미시상태와 관련된 상태량|thermodynamic entropy|Entropy is a state function in thermodynamics.~엔트로피는 열역학의 상태 함수이다.|The entropy of an isolated system does not decrease.~고립계의 엔트로피는 감소하지 않는다.
equilibrium|평형, 균형 상태|balance,steady balance|The forces are in equilibrium.~힘들이 평형 상태에 있다.|The market may move toward equilibrium.~시장은 균형을 향해 움직일 수 있다.
evaluate|가치를 평가하다|assess,appraise|We evaluate the program after each term.~우리는 매 학기 프로그램을 평가한다.|Evaluate both the costs and the benefits.~비용과 편익을 모두 평가해라.
evidence|증거, 근거|support,proof|There is not enough evidence for that claim.~그 주장을 뒷받침할 증거가 충분하지 않다.|The experiment provides new evidence.~그 실험은 새 증거를 제공한다.
evolve|진화하다, 점차 변하다|develop,change gradually|Languages evolve over time.~언어는 시간에 따라 변한다.|Species evolve across generations.~종은 세대에 걸쳐 진화한다.
explicit|명시적인, 분명히 표현된|clear,express|The task requires explicit instructions.~그 과제는 명확한 지시가 필요하다.|She made the assumption explicit.~그녀는 가정을 분명히 밝혔다.
feasible|실행 가능한|practical,possible|The plan is technically feasible.~그 계획은 기술적으로 실행 가능하다.|We need a feasible way to collect data.~자료를 모을 실현 가능한 방법이 필요하다.
fluctuate|오르내리다, 변동하다|vary,oscillate|Temperatures fluctuate throughout the day.~기온은 하루 동안 변동한다.|Energy prices can fluctuate sharply.~에너지 가격은 크게 오르내릴 수 있다.
framework|사고나 분석의 틀|structure,model|The theory offers a useful framework.~그 이론은 유용한 분석 틀을 제공한다.|We used the same framework for each case.~우리는 각 사례에 같은 틀을 적용했다.
fundamental|기본적인, 근본적인|basic,essential|This is a fundamental question.~이것은 근본적인 질문이다.|Cells are fundamental units of life.~세포는 생명의 기본 단위이다.
generate|생성하다, 만들어 내다|produce,create|Solar panels generate electricity.~태양광 패널은 전기를 생산한다.|The debate generated new ideas.~토론은 새로운 생각을 낳았다.
hypothesis|검증할 가설|proposed explanation|The experiment tests our hypothesis.~그 실험은 우리의 가설을 검증한다.|A hypothesis must be open to testing.~가설은 검증 가능해야 한다.
implication|함의, 예상되는 영향|consequence,inference|Consider the ethical implications.~윤리적 함의를 고려해라.|The result has important implications for teaching.~그 결과는 교육에 중요한 의미를 지닌다.
implicit|암묵적인, 직접 드러나지 않은|implied,unspoken|The statement contains an implicit assumption.~그 진술에는 암묵적 가정이 있다.|The rule was implicit rather than written.~그 규칙은 문서화되지 않은 암묵적 규칙이었다.
incentive|동기를 주는 유인|motivation,inducement|A discount can be an incentive to buy.~할인은 구매 유인이 될 수 있다.|The policy changes financial incentives.~그 정책은 경제적 유인을 바꾼다.
infer|추론하다|conclude,deduce|We infer meaning from context.~우리는 맥락에서 의미를 추론한다.|You cannot infer intent from one action alone.~행동 하나만으로 의도를 추론할 수는 없다.
inherent|본래 내재한|intrinsic,built-in|Every method has inherent limitations.~모든 방법에는 본래의 한계가 있다.|Risk is inherent in exploration.~탐험에는 위험이 내재한다.
innovation|혁신, 새로운 도입|novelty,improvement|Innovation can change how we learn.~혁신은 학습 방식을 바꿀 수 있다.|The award recognizes practical innovation.~그 상은 실용적 혁신을 인정한다.
integrate|통합하다|combine,unify|We integrate reading with discussion.~우리는 읽기와 토론을 통합한다.|The system integrates several data sources.~그 체계는 여러 자료 출처를 통합한다.
interact|상호작용하다|communicate,influence each other|Players interact constantly during a match.~선수들은 경기 중에 끊임없이 상호작용한다.|These chemicals interact with water.~이 화학 물질들은 물과 상호작용한다.
interpret|해석하다|explain,understand|Different readers may interpret the poem differently.~독자들은 시를 다르게 해석할 수 있다.|Be careful when interpreting a small sample.~작은 표본을 해석할 때 주의해라.
intervention|개입, 중재|action,treatment|The study tested an educational intervention.~그 연구는 교육적 개입을 시험했다.|Early intervention may improve outcomes.~이른 개입은 결과를 개선할 수 있다.
intrinsic|내재적인, 그 자체의|inherent,internal|Intrinsic motivation comes from the activity itself.~내적 동기는 활동 자체에서 생긴다.|The material has intrinsic electrical properties.~그 물질은 고유한 전기적 성질을 지닌다.
justify|정당화하다, 근거를 대다|defend,explain|Can you justify this assumption?~이 가정에 근거를 댈 수 있니?|The evidence does not justify that conclusion.~증거는 그 결론을 정당화하지 못한다.
mechanism|작동 원리, 기제|process,system|We do not yet understand the mechanism.~우리는 아직 작동 원리를 이해하지 못한다.|The lock has a simple mechanism.~그 자물쇠는 간단한 기구를 갖고 있다.
metabolism|물질대사|metabolic processes|Metabolism includes many chemical reactions.~물질대사는 많은 화학 반응을 포함한다.|The study examines energy metabolism.~그 연구는 에너지 대사를 살핀다.
methodology|방법론, 연구 방법 체계|research approach|The paper explains its methodology.~논문은 연구 방법론을 설명한다.|Different questions require different methodologies.~다른 질문에는 다른 방법론이 필요하다.
monitor|지속적으로 관찰하다|track,observe|We monitor temperature every hour.~우리는 매시간 온도를 관찰한다.|The coach monitors players' workload.~코치는 선수들의 훈련량을 점검한다.
objective|객관적인; 목표|impartial,goal|Use objective criteria for comparison.~비교에 객관적 기준을 사용해라.|Our main objective is to reduce errors.~우리의 주요 목표는 오류를 줄이는 것이다.
optimize|주어진 조건에서 최적화하다|improve,maximize efficiency|We optimized the route to save fuel.~우리는 연료를 아끼도록 경로를 최적화했다.|The algorithm optimizes a defined objective.~그 알고리즘은 정해진 목적을 최적화한다.
parameter|매개변수, 모형의 설정값|model quantity,setting|Changing one parameter alters the result.~매개변수 하나를 바꾸면 결과가 달라진다.|The model has three adjustable parameters.~그 모형에는 조정 가능한 매개변수가 세 개 있다.
perspective|관점, 시각|viewpoint,angle|Consider the issue from a child's perspective.~아이의 관점에서 문제를 고려해라.|History offers a broader perspective.~역사는 더 넓은 시각을 제공한다.
phenomenon|현상|occurrence,event|The northern lights are a natural phenomenon.~오로라는 자연 현상이다.|Researchers studied the unusual phenomenon.~연구자들은 그 특이한 현상을 연구했다.
plausible|그럴듯한, 타당해 보이는|credible,reasonable|That is a plausible explanation.~그것은 그럴듯한 설명이다.|A plausible story still needs evidence.~그럴듯한 이야기에도 증거가 필요하다.
potential|잠재적인; 가능성|possible,capacity|We identified a potential problem.~우리는 잠재적 문제를 찾아냈다.|The new method has great potential.~새 방법은 가능성이 크다.
precise|정밀한, 정확한|exact,accurate|Give a precise definition.~정확한 정의를 제시해라.|The experiment requires precise timing.~그 실험은 정밀한 시간 조절이 필요하다.
predict|예측하다|forecast,anticipate|Models cannot predict every event.~모형은 모든 사건을 예측할 수 없다.|We predict higher demand in summer.~우리는 여름에 수요가 더 높을 것으로 예측한다.
predominant|주된, 우세한|main,dominant|Rice is the predominant crop here.~이곳의 주된 작물은 벼이다.|The predominant view changed over time.~지배적 견해는 시간에 따라 바뀌었다.
principle|원리, 원칙|rule,foundation|The device follows a simple principle.~그 장치는 간단한 원리를 따른다.|Fairness is an important ethical principle.~공정성은 중요한 윤리 원칙이다.
probability|확률, 가능성|likelihood,chance|The probability of rain is low.~비가 올 확률은 낮다.|The model estimates the probability of success.~그 모형은 성공 확률을 추정한다.
proportion|비율, 부분|share,ratio|A large proportion of students walk to school.~많은 비율의 학생이 걸어서 등교한다.|Compare the proportions, not just the totals.~합계뿐 아니라 비율을 비교해라.
qualitative|질적인|descriptive,non-numerical|Interviews can provide qualitative data.~면담은 질적 자료를 제공할 수 있다.|The study includes a qualitative analysis.~그 연구에는 질적 분석이 포함된다.
quantitative|양적인, 수치로 나타내는|numerical,measurable|The report presents quantitative evidence.~그 보고서는 수치로 된 증거를 제시한다.|We need a quantitative measure of progress.~우리는 진전의 수량적 측정치가 필요하다.
random|무작위의|chance-based,unpredictable|Choose a random sample from the list.~목록에서 무작위 표본을 골라라.|Random assignment helps balance groups.~무작위 배정은 집단을 비슷하게 만드는 데 도움이 된다.
reliable|신뢰할 만한, 일관된|dependable,trustworthy|Use reliable sources for your essay.~글에 신뢰할 만한 출처를 사용해라.|The measurement should be reliable across trials.~측정은 반복 시행에서 일관되어야 한다.
replicate|복제하다, 재현하다|repeat,reproduce|Other teams tried to replicate the experiment.~다른 팀들이 실험을 재현하려 했다.|We could not replicate the earlier result.~우리는 이전 결과를 재현하지 못했다.
resilient|회복력이 있는|adaptable,robust|A resilient system recovers after disruption.~회복력 있는 체계는 혼란 후에 회복한다.|The community became more resilient.~그 공동체는 회복력이 더 강해졌다.
retain|유지하다, 보유하다|keep,preserve|Regular review helps retain knowledge.~정기 복습은 지식을 유지하는 데 도움이 된다.|This material retains heat well.~이 물질은 열을 잘 보존한다.
significant|중요한; 통계적으로 유의한|important,noteworthy|The change had a significant effect on cost.~그 변화는 비용에 큰 영향을 주었다.|A statistically significant result is not always practically important.~통계적으로 유의한 결과가 실무적으로 항상 중요한 것은 아니다.
simulate|모의실험하다, 모사하다|model,imitate|The program simulates traffic flow.~그 프로그램은 교통 흐름을 모사한다.|We simulate match situations in training.~우리는 훈련에서 경기 상황을 재현한다.
sustainable|지속 가능한|maintainable,long-lasting|The project needs a sustainable budget.~그 사업에는 지속 가능한 예산이 필요하다.|We explored sustainable ways to produce energy.~우리는 지속 가능한 에너지 생산 방식을 탐색했다.
valid|타당한, 유효한|sound,well-founded|A valid argument has a reliable logical form.~타당한 논증은 결론을 보장하는 논리 형식을 갖는다.|Is this a valid measure of learning?~이것은 학습을 타당하게 측정하는 지표인가?
variable|변수; 변하는|factor,changeable|Temperature is the independent variable.~온도가 독립 변수이다.|We measured several variables during the match.~우리는 경기 중 여러 변수를 측정했다.
whereas|~인 반면에|while,in contrast|Some birds migrate, whereas others stay.~일부 새는 이동하는 반면 다른 새는 머문다.|The first method is fast, whereas the second is cheaper.~첫 방법은 빠르고 두 번째는 더 저렴하다.
`)
];
