import type {Topic,Level,Reference} from '../types';
const ref:Reference={title:'British Council · English grammar reference',url:'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference'};
const refs:Record<string,Reference>={basic:ref,word:{title:'Cambridge · Word classes and phrase classes',url:'https://dictionary.cambridge.org/us/grammar/british-grammar/word-classes-and-phrase-'},perfect:{title:'British Council · Present perfect',url:'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-perfect'},relative:{title:'Cambridge · Relative clauses',url:'https://dictionary.cambridge.org/grammar/british-grammar/relative-clauses'},condition:{title:'British Council · Conditionals',url:'https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-zero-first-second?page=0'},reported:{title:'British Council · Reported speech',url:'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/reported-speech'},participle:{title:'British Council · Participle clauses',url:'https://learnenglish.britishcouncil.org/free-resources/grammar/c1/participle-clauses'},advanced:{title:'British Council · C1 grammar',url:'https://learnenglish.britishcouncil.org/free-resources/grammar/c1'},purdue:{title:'Purdue OWL · Grammar',url:'https://owl.purdue.edu/owl/general_writing/grammar/index.html'}};
refs.perfect.url='https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-perfect';
function g(id:string,title:string,level:Level,summary:string,explanation:string[],raw:string,source='basic'):Topic{return {id:`en-grammar-${id}`,subject:'english',section:'영어문법',group:({1:'기초 문장',2:'시제와 표현',3:'문장 확장',4:'고급 구조'} as const)[level],title,level,kind:'grammar',summary,explanation,examples:raw.trim().split('\n').map(x=>{const [text,translation]=x.split('~');return {text,translation};}),sources:[refs[source]],practice:'예문 10개에서 오늘의 문법 부분을 찾아 설명하세요. 이어서 자신의 일상과 축구를 주제로 같은 구조의 문장을 두 개 작성하세요.'};}
export const englishGrammarTopics:Topic[]=[
g('parts','품사와 문장 성분',1,'단어의 종류와 문장 속 역할을 구별한다.',[
'단어는 레고 조각처럼 역할이 있습니다. 명사는 사람·사물·생각의 이름, 동사는 행동이나 상태, 형용사는 명사의 성질, 부사는 행동이나 성질에 정보를 더합니다. 대명사·한정사·전치사·접속사도 문장을 연결하는 중요한 조각입니다.',
'품사는 조각의 종류이고, 주어·목적어·보어는 문장에서 맡은 자리입니다. I read a book에서 I는 주어, read는 동사, a book은 목적어입니다. She is happy에서 happy는 주어를 설명하는 보어입니다.',
'문장을 읽을 때 먼저 누가 또는 무엇이(주어), 무엇을 하거나 어떤 상태인가(동사)를 찾으세요. 한 단어가 늘 같은 품사인 것은 아닙니다. book은 a book에서는 명사, book a room에서는 동사입니다.'
],`
Birds sing.~새들이 노래한다. Birds가 주어, sing이 동사이다.
Mina is kind.~미나는 친절하다. kind는 미나의 성질을 설명한다.
I read books.~나는 책을 읽는다. books는 읽는 대상이다.
He runs quickly.~그는 빨리 달린다. quickly는 달리는 방식을 설명한다.
The red bus stopped.~빨간 버스가 멈췄다. red는 bus를 꾸민다.
We gave him a ticket.~우리는 그에게 표를 줬다. him은 받는 사람이다.
They made the room bright.~그들은 방을 밝게 만들었다. bright는 room의 상태이다.
She sat on the bench.~그녀는 벤치에 앉았다. on은 위치 관계를 표시한다.
I stayed because it rained.~비가 와서 나는 머물렀다. because는 이유를 연결한다.
Please book a room.~방을 예약해 주세요. 여기서 book은 동사이다.
`,'word'),
g('be','be동사와 상태 표현',1,'am·are·is로 누구인지, 어떤 상태인지 말한다.',[
'be동사는 주어와 설명을 이어 주는 다리입니다. I am, you·we·they are, he·she·it is를 기본 짝으로 익힙니다. 뒤에는 직업이나 신분을 나타내는 명사, 상태를 나타내는 형용사, 장소 표현이 올 수 있습니다.',
'부정은 be 뒤에 not을 넣습니다. 질문은 be를 주어 앞으로 옮깁니다. You are ready가 Are you ready?가 됩니다. 영어의 완전한 평서문에는 보통 주어와 동사가 필요하므로 I happy라고 하지 않습니다.',
'과거 상태는 was·were로 나타냅니다. I·he·she·it was, you·we·they were를 씁니다. 일반동사가 이미 있는 단순현재 문장에 be를 덧붙이지 마세요. I play가 맞고 I am play는 틀립니다.'
],`
I am a student.~나는 학생이다.
You are early.~너는 일찍 왔다.
She is a coach.~그녀는 코치이다.
They are at home.~그들은 집에 있다.
The water is cold.~물이 차갑다.
I am not hungry.~나는 배고프지 않다.
He is not here.~그는 여기에 없다.
Are you ready?~준비됐니?
We were tired yesterday.~우리는 어제 피곤했다.
It was sunny this morning.~오늘 아침은 맑았다.
`),
g('present','일반동사와 단순현재',1,'습관·반복·일반적인 사실을 현재형으로 말한다.',[
'단순현재는 지금 눈앞의 동작만 뜻하지 않습니다. 매일 하는 습관, 반복되는 일정, 비교적 변하지 않는 사실에 많이 씁니다. I walk to school은 걸어서 통학한다는 습관입니다.',
'주어가 he·she·it처럼 한 사람이나 한 사물인 3인칭 단수이면 일반동사에 보통 -s를 붙입니다. go는 goes, study는 studies, have는 has처럼 바뀝니다. I·you·we·they에는 원형을 씁니다.',
'부정은 do not 또는 does not 뒤에 동사원형을 놓습니다. 질문은 Do·Does를 앞에 둡니다. Does she plays?가 아니라 Does she play?입니다. 질문과 부정에서 does가 이미 현재·3인칭 단수 정보를 맡기 때문입니다.'
],`
I study every morning.~나는 매일 아침 공부한다.
She studies history.~그녀는 역사를 공부한다.
He plays football on Sundays.~그는 일요일에 축구한다.
The sun rises in the east.~태양은 동쪽에서 뜬다.
We live near the station.~우리는 역 근처에 산다.
The train leaves at six.~기차는 여섯 시에 출발한다.
I do not drink coffee.~나는 커피를 마시지 않는다.
She does not drive.~그녀는 운전하지 않는다.
Do you like music?~너는 음악을 좋아하니?
Does he have a bicycle?~그는 자전거가 있니?
`),
g('nouns','셀 수 있는 명사와 수 표현',1,'셀 수 있는 것과 덩어리로 보는 것을 구분한다.',[
'책 한 권·두 권처럼 개수를 셀 수 있으면 가산명사입니다. 하나일 때는 보통 a book·my book처럼 한정사를 붙이고, 여럿이면 books처럼 복수형을 씁니다. child→children, person→people 같은 불규칙형도 있습니다.',
'water·information·advice는 기본 뜻에서 셀 수 없는 명사입니다. a water나 informations 대신 some water, a piece of information처럼 말합니다. 음료 주문의 two coffees처럼 잔 수나 종류를 뜻하면 셀 수 있게 쓰이기도 합니다.',
'many·few는 복수 가산명사, much·little은 불가산명사와 어울립니다. a few·a little은 조금이라도 있다는 뜻을 주고, few·little은 거의 없다는 뜻을 줍니다. a lot of는 둘 다 쓸 수 있습니다.'
],`
I have two books.~나는 책 두 권이 있다.
A child is waiting.~아이 한 명이 기다리고 있다.
Three children are playing.~아이 세 명이 놀고 있다.
There is some water.~물이 조금 있다.
I need a piece of advice.~나는 조언 하나가 필요하다.
We do not have much time.~우리는 시간이 많지 않다.
How many chairs do we need?~의자가 몇 개 필요하니?
A few students stayed.~학생 몇 명이 남았다.
Few students understood the joke.~농담을 이해한 학생은 거의 없었다.
There is a little milk left.~우유가 조금 남아 있다.
`),
g('articles','관사 a·an·the와 무관사',1,'새로 말하는 하나와 서로 아는 대상을 구분한다.',[
'a·an은 셀 수 있는 단수 명사를 처음 소개하거나 특정하지 않은 하나를 말할 때 씁니다. an은 철자가 아니라 모음 소리 앞에 옵니다. an hour이지만 a university입니다.',
'the는 말하는 사람과 듣는 사람이 어느 대상인지 알아볼 수 있을 때 씁니다. 이미 언급한 것, 주변에서 유일하게 특정되는 것, the sun처럼 일반적으로 하나로 생각하는 대상이 이에 해당합니다.',
'일반적인 복수 명사나 불가산명사는 관사 없이 말할 수 있습니다. Books are useful은 책 일반, The books are useful은 특정한 책들입니다. 고유명사와 관용 표현에는 예외가 많아 문맥과 함께 익혀야 합니다.'
],`
I saw a dog.~나는 개 한 마리를 봤다.
The dog followed me.~그 개가 나를 따라왔다.
She ate an apple.~그녀는 사과 하나를 먹었다.
We waited for an hour.~우리는 한 시간 기다렸다.
He works at a university.~그는 대학에서 일한다.
Please close the door.~그 문을 닫아 주세요.
The moon looks bright.~달이 밝아 보인다.
Books help us learn.~책은 우리가 배우도록 돕는다.
Water is essential for life.~물은 생명에 필수적이다.
The water in this bottle is cold.~이 병의 물은 차갑다.
`),
g('pronouns','대명사·소유·재귀 표현',1,'같은 이름을 반복하지 않고 사람과 소유자를 가리킨다.',[
'대명사는 명사 자리를 대신합니다. 주어 자리에는 I·he·she·we·they, 동사나 전치사의 목적어 자리에는 me·him·her·us·them을 씁니다. She likes him처럼 자리에 맞추어 형태가 달라집니다.',
'my·your·her·our처럼 소유를 나타내는 말 뒤에는 명사가 옵니다. mine·yours·hers·ours는 이미 소유물까지 포함하므로 명사 없이 씁니다. This is my bag과 This bag is mine은 같은 뜻입니다.',
'myself·yourself 같은 재귀대명사는 행동한 사람과 영향을 받는 사람이 같을 때 씁니다. I hurt myself는 내가 나를 다쳤다는 뜻입니다. by myself는 혼자서, I did it myself는 내가 직접 했다는 강조입니다.'
],`
She knows me.~그녀는 나를 안다.
I called him yesterday.~나는 어제 그에게 전화했다.
They invited us.~그들은 우리를 초대했다.
This is my notebook.~이것은 내 공책이다.
That notebook is mine.~그 공책은 내 것이다.
Is this pen yours?~이 펜은 네 것이니?
Our team won.~우리 팀이 이겼다.
He hurt himself.~그는 스스로 다쳤다.
I made it myself.~내가 그것을 직접 만들었다.
She lives by herself.~그녀는 혼자 산다.
`),
g('adjectives','형용사와 부사',1,'무엇이 어떤지와 어떻게 행동하는지를 구별한다.',[
'형용사는 명사를 꾸미거나 주어의 상태를 설명합니다. a careful driver의 careful은 운전자, She is careful의 careful은 그녀의 상태를 설명합니다. 동사 뒤라고 모두 부사가 되는 것은 아닙니다.',
'부사는 동사·형용사·다른 부사·문장 전체에 정보를 더합니다. drive carefully에서 carefully는 운전하는 방식입니다. 형용사에 -ly를 붙이는 경우가 많지만 fast는 형용사와 부사가 같고 good의 부사는 well입니다.',
'look·feel·sound·taste처럼 상태나 인상을 잇는 동사 뒤에는 형용사를 씁니다. The soup tastes good이 그 예입니다. hard는 열심히, hardly는 거의 않다이므로 의미를 구별해야 합니다.'
],`
She is a careful driver.~그녀는 조심성 있는 운전자이다.
She drives carefully.~그녀는 조심히 운전한다.
He speaks slowly.~그는 천천히 말한다.
This is a difficult question.~이것은 어려운 질문이다.
The soup tastes good.~수프 맛이 좋다.
You look happy.~너는 행복해 보인다.
The child runs fast.~그 아이는 빨리 달린다.
He works hard.~그는 열심히 일한다.
I can hardly hear you.~나는 네 말을 거의 들을 수 없다.
She plays the violin very well.~그녀는 바이올린을 아주 잘 연주한다.
`),
g('negative','부정문과 부정 표현',1,'not·no·never로 무엇이 아닌지 정확히 말한다.',[
'be나 조동사가 있으면 뒤에 not을 넣습니다. is not, cannot, will not처럼 씁니다. 일반동사의 단순현재·과거는 do·does·did not과 동사원형을 사용합니다.',
'no는 명사 앞에, not은 주로 동사구나 다른 표현을 부정할 때 씁니다. I have no money와 I do not have any money는 같은 상황을 말합니다. never는 한 번도 않다, hardly는 거의 않다입니다.',
'표준 영어에서는 보통 부정어 두 개를 겹쳐 하나의 부정을 만들지 않습니다. I do not know anything 또는 I know nothing이라고 합니다. not all은 전부 그렇지는 않다이며 none과 뜻이 다릅니다.'
],`
I am not angry.~나는 화나지 않았다.
She cannot swim.~그녀는 수영할 수 없다.
We do not own a car.~우리는 차가 없다.
He does not eat meat.~그는 고기를 먹지 않는다.
They did not arrive on time.~그들은 제시간에 도착하지 않았다.
There is no milk.~우유가 없다.
I never smoke.~나는 담배를 피우지 않는다.
She knows nothing about it.~그녀는 그것에 대해 아무것도 모른다.
I do not need any help.~나는 도움이 전혀 필요하지 않다.
Not all birds can fly.~모든 새가 날 수 있는 것은 아니다.
`),
g('questions','의문문과 의문사',1,'누구·무엇·언제·왜를 바른 어순으로 묻는다.',[
'예·아니요로 답할 질문은 be나 조동사를 주어 앞에 둡니다. 일반동사는 do·does·did를 앞에 둡니다. Are you ready?, Can she come?, Did he call?처럼 만들면 됩니다.',
'정보를 묻는 의문사는 who·what·which·when·where·why·how입니다. 보통 의문사+조동사+주어+동사 순서입니다. Where do you live?에서 어디인지 묻는 말을 맨 앞에 둡니다.',
'의문사 자체가 주어이면 do를 넣지 않는 경우가 보통입니다. Who broke the cup?은 누가 깨뜨렸는지 묻습니다. Who did you call?에서는 you가 주어이고 who는 전화를 받은 대상입니다.'
],`
Are you a student?~너는 학생이니?
Can he drive?~그는 운전할 수 있니?
Do they live here?~그들은 여기 사니?
Did she call you?~그녀가 너에게 전화했니?
Where do you work?~너는 어디에서 일하니?
When does the class start?~수업은 언제 시작하니?
Why are you laughing?~너는 왜 웃고 있니?
How often do you exercise?~너는 얼마나 자주 운동하니?
Who opened the door?~누가 문을 열었니?
Which book did you choose?~어느 책을 골랐니?
`),
g('imperative','명령문·청유문·존재 표현',1,'행동을 요청하고 함께할 일을 제안하며 존재를 말한다.',[
'명령문은 보통 주어 you를 생략하고 동사원형으로 시작합니다. Sit down은 앉으라는 뜻입니다. please를 넣으면 부탁하는 말투가 되고, Don’t+동사원형은 하지 말라는 뜻입니다.',
'Let’s+동사원형은 우리 함께 하자는 제안입니다. Let’s not은 함께 하지 말자는 제안입니다. 상대의 허락을 구할 때는 명령형보다 Could you…? 같은 질문형이 더 부드러운 경우가 많습니다.',
'There is·There are는 어떤 것이 있다고 소개합니다. 뒤의 명사가 단수면 is, 복수면 are가 기본입니다. here·there가 실제 장소를 뜻하는 경우와 존재를 소개하는 there를 구별하세요.'
],`
Open your book.~책을 펴라.
Please wait here.~여기서 기다려 주세요.
Be careful.~조심해라.
Do not touch the glass.~유리를 만지지 마라.
Let's start the lesson.~수업을 시작하자.
Let's not rush.~서두르지 말자.
Could you close the window?~창문을 닫아 주시겠어요?
There is a cat outside.~밖에 고양이 한 마리가 있다.
There are two buses at the stop.~정류장에 버스 두 대가 있다.
Is there any water left?~물이 남아 있니?
`),
g('progressive','현재진행과 상태동사',2,'진행 중인 동작에는 be + -ing를 쓴다.',[
'현재진행은 am·are·is+동사의 -ing 형태입니다. 지금 진행 중인 일이나 요즘 일시적으로 하는 일을 나타냅니다. I am studying now는 지금 공부하는 중이라는 뜻입니다.',
'동사의 철자가 바뀌기도 합니다. make→making, run→running, lie→lying입니다. 부정과 질문은 be동사 규칙을 따릅니다. Are you studying?, I am not studying처럼 만듭니다.',
'know·believe·belong처럼 상태를 나타내는 동사는 보통 진행형으로 쓰지 않습니다. 다만 think는 생각하다라는 활동일 때 진행형이 가능합니다. 확정된 가까운 미래 약속도 현재진행으로 나타낼 수 있습니다.'
],`
I am reading now.~나는 지금 읽고 있다.
She is cooking dinner.~그녀는 저녁을 요리하고 있다.
They are playing outside.~그들은 밖에서 놀고 있다.
We are staying with friends this week.~우리는 이번 주 친구들 집에 머문다.
He is not listening.~그는 듣고 있지 않다.
Are you waiting for me?~나를 기다리고 있니?
I know the answer.~나는 답을 안다. 상태이므로 단순현재를 쓴다.
I am thinking about your idea.~나는 네 생각을 검토하고 있다.
She is meeting her tutor tomorrow.~그녀는 내일 지도교사를 만날 예정이다.
The days are getting longer.~낮이 길어지고 있다.
`),
g('past','단순과거와 불규칙동사',2,'끝난 과거의 사건과 상태를 말한다.',[
'단순과거는 어제·지난주·그때처럼 끝난 시간의 일을 말합니다. 규칙동사는 -ed를 붙이지만 go→went, see→saw, buy→bought처럼 불규칙동사도 많습니다. be는 was·were로 바뀝니다.',
'일반동사의 부정과 질문에는 did를 쓰고 본동사는 원형으로 돌립니다. I did not go와 Did you go?가 맞습니다. Did you went?처럼 과거 표시를 두 번 붙이지 않습니다.',
'과거의 연속 동작은 단순과거로 나열할 수 있습니다. 과거에 계속했던 습관에도 쓸 수 있지만, 지금은 하지 않는다는 대비를 강조하려면 used to를 사용할 수 있습니다.'
],`
I visited the museum yesterday.~나는 어제 박물관을 방문했다.
She went to Busan last week.~그녀는 지난주 부산에 갔다.
We saw a fox near the river.~우리는 강 근처에서 여우를 봤다.
He bought a new notebook.~그는 새 공책을 샀다.
They were tired after the game.~그들은 경기 뒤에 피곤했다.
I did not finish the report.~나는 보고서를 끝내지 못했다.
Did you eat breakfast?~아침을 먹었니?
She opened the door and smiled.~그녀는 문을 열고 미소 지었다.
We played chess every Friday then.~그때 우리는 금요일마다 체스를 했다.
I used to live in Daejeon.~나는 예전에 대전에 살았다.
`),
g('past-continuous','과거진행',2,'과거의 한 시점에 진행 중이던 배경을 말한다.',[
'과거진행은 was·were+-ing입니다. 어제 여덟 시처럼 과거의 특정 순간에 무엇을 하고 있었는지 보여줍니다. 단순과거가 사건을 한 덩어리로 말한다면 과거진행은 그 한가운데를 보여줍니다.',
'긴 배경 행동과 짧은 사건을 함께 말할 때 유용합니다. I was reading when the phone rang에서 읽기는 진행 중인 배경이고 전화벨은 그때 일어난 사건입니다.',
'while로 동시 진행을 연결할 수 있습니다. 다만 while이 있다고 반드시 진행형인 것은 아닙니다. know 같은 상태동사는 과거에도 보통 진행형 대신 단순과거를 씁니다.'
],`
I was studying at eight.~나는 여덟 시에 공부하고 있었다.
She was walking home when it rained.~비가 왔을 때 그녀는 집으로 걷고 있었다.
They were waiting for the bus.~그들은 버스를 기다리고 있었다.
We were talking when the teacher arrived.~선생님이 왔을 때 우리는 이야기하고 있었다.
He was not sleeping.~그는 자고 있지 않았다.
Were you listening to the news?~너는 뉴스를 듣고 있었니?
While I was cooking, she was reading.~내가 요리하는 동안 그녀는 읽고 있었다.
The wind was blowing all evening.~저녁 내내 바람이 불고 있었다.
What were you doing at noon?~정오에 무엇을 하고 있었니?
I knew his name then.~나는 그때 그의 이름을 알았다. know의 상태를 말한다.
`),
g('future','미래 표현 will·be going to',2,'예측·즉석 결정·계획을 구분한다.',[
'영어는 미래를 여러 방법으로 말합니다. will+동사원형은 예측, 약속, 말하는 순간의 결정에 자주 씁니다. I’ll help you는 지금 도와주겠다고 결정하거나 약속하는 말입니다.',
'be going to+동사원형은 이미 정한 계획이나 지금 보이는 증거에 따른 예측에 자주 씁니다. 검은 구름을 보고 비가 올 것 같다면 It is going to rain이라고 할 수 있습니다.',
'확정 약속에는 현재진행, 시간표에는 단순현재도 씁니다. 미래를 말하는 when·if절은 보통 현재형을 씁니다. I’ll call when I arrive가 기본입니다. 모든 will을 무조건 금지하는 규칙으로 넓히지는 마세요.'
],`
I will help you carry it.~내가 그것을 옮기는 것을 도와줄게.
I think it will be warm tomorrow.~내일 따뜻할 것 같다.
We are going to paint the room.~우리는 방을 칠할 계획이다.
Look at those clouds. It is going to rain.~저 구름을 봐. 비가 오겠다.
She is meeting her friend at six.~그녀는 여섯 시에 친구를 만난다.
The train leaves at seven tomorrow.~기차는 내일 일곱 시에 출발한다.
I will call you when I arrive.~도착하면 전화할게.
If it rains, we will stay inside.~비가 오면 실내에 머물 것이다.
Will you be home tonight?~오늘 밤 집에 있을 거니?
I will not forget your advice.~네 조언을 잊지 않겠다.
`),
g('present-perfect','현재완료',2,'과거의 일이 지금과 연결될 때 have + 과거분사를 쓴다.',[
'현재완료는 have·has+과거분사입니다. 과거에 시작해 지금까지 이어지는 상태, 지금까지의 경험, 지금에 영향을 주는 결과를 말할 때 씁니다. 핵심은 과거 사건을 현재와 연결해 본다는 점입니다.',
'for는 지속 기간, since는 시작 시점을 나타냅니다. for three years는 삼 년 동안, since 2020은 2020년부터입니다. ever·never는 경험, already·yet는 완료 여부를 묻거나 말할 때 자주 나옵니다.',
'yesterday·last year처럼 끝난 과거 시점을 직접 붙일 때에는 보통 단순과거를 씁니다. I saw it yesterday가 맞습니다. have been to는 다녀온 경험, have gone to는 갔다가 아직 돌아오지 않은 상황을 나타냅니다.'
],`
I have finished my homework.~나는 숙제를 끝냈다. 지금 완료된 상태이다.
She has lost her keys.~그녀는 열쇠를 잃어버렸다. 지금 열쇠가 없다.
We have lived here for five years.~우리는 여기에서 오 년째 살고 있다.
He has known her since 2020.~그는 2020년부터 그녀를 알고 있다.
Have you ever visited Jeju?~제주에 가 본 적 있니?
I have never seen snow.~나는 눈을 본 적이 없다.
They have already eaten.~그들은 이미 식사했다.
Have you finished yet?~아직 안 끝났니? 완료 여부를 묻는다.
She has been to London twice.~그녀는 런던에 두 번 다녀왔다.
He has gone to the store.~그는 가게에 갔다. 아직 돌아오지 않았다.
`,'perfect'),
g('perfect-continuous','현재완료진행',2,'과거부터 이어진 활동의 지속을 강조한다.',[
'현재완료진행은 have·has been+-ing입니다. 과거부터 지금까지 이어진 행동이나 방금까지 계속되어 흔적이 남은 행동을 강조합니다. 얼마나 오래 했는지 말할 때 특히 유용합니다.',
'I have read three chapters는 읽은 양이나 완료를, I have been reading for an hour는 읽은 시간과 활동을 강조합니다. 두 형태가 모두 가능한 문맥도 있지만 초점은 다릅니다.',
'know·belong 같은 상태동사는 보통 현재완료진행으로 쓰지 않습니다. I have known her for years라고 합니다. 진행형이라고 해서 반드시 지금 이 순간에도 행동 중이라고 단정할 수는 없습니다.'
],`
I have been studying for two hours.~나는 두 시간 동안 공부하고 있다.
She has been running since six.~그녀는 여섯 시부터 달리고 있다.
It has been raining all morning.~아침 내내 비가 내리고 있다.
We have been waiting for you.~우리는 너를 계속 기다리고 있었다.
He has been practicing the piano.~그는 피아노를 계속 연습해 왔다.
Have you been working hard?~계속 열심히 일했니?
My hands are dirty because I have been gardening.~정원 일을 해서 손이 더럽다.
They have been building a new library.~그들은 새 도서관을 짓고 있다.
I have read three chapters today.~나는 오늘 세 장을 읽었다. 완료한 양에 초점을 둔다.
I have known him for ten years.~나는 그를 십 년 동안 알고 있다. 상태동사에는 보통 진행형을 쓰지 않는다.
`,'perfect'),
g('past-perfect','과거완료와 과거완료진행',2,'과거의 기준 시점보다 더 앞선 일을 말한다.',[
'과거완료는 had+과거분사입니다. 과거 사건 둘을 비교할 때, 기준이 되는 과거보다 먼저 끝났거나 이어져 온 일을 표시합니다. 버스가 떠난 뒤 도착했다면 The bus had left when I arrived라고 합니다.',
'before·after가 순서를 이미 분명히 하면 단순과거로도 자연스럽게 표현되는 경우가 있습니다. 무조건 더 옛날 일마다 과거완료를 붙이는 것이 아니라, 과거의 기준 시점과 연결해 쓰는 형태입니다.',
'과거완료진행 had been+-ing는 기준 시점까지 이어진 활동을 강조합니다. had worked는 완료·경험에, had been working은 지속 시간·활동에 초점을 둘 수 있습니다.'
],`
The bus had left when I arrived.~내가 도착했을 때 버스는 이미 떠난 뒤였다.
She had finished dinner before I called.~내가 전화하기 전에 그녀는 저녁을 끝냈다.
I had never seen the sea before that trip.~그 여행 전까지 나는 바다를 본 적이 없었다.
We found the key that we had lost.~우리는 잃어버렸던 열쇠를 찾았다.
He had lived there for years before moving.~그는 이사하기 전에 그곳에서 여러 해 살았다.
Had you met her before the class?~수업 전에 그녀를 만난 적이 있었니?
They had not heard the news.~그들은 그 소식을 아직 듣지 못한 상태였다.
I had been waiting for an hour when she came.~그녀가 왔을 때 나는 한 시간 동안 기다리던 중이었다.
The ground was wet because it had been raining.~비가 내렸기 때문에 땅이 젖어 있었다.
He was tired because he had been running.~그는 달리고 있었기 때문에 피곤했다.
`),
g('future-perfect','미래진행과 미래완료',2,'미래의 진행 장면과 그때까지의 완료를 구별한다.',[
'미래진행은 will be+-ing입니다. 미래의 특정 시점에 진행 중일 일을 말합니다. At nine, I will be studying은 아홉 시에 공부 중일 것이라는 뜻입니다.',
'미래완료는 will have+과거분사입니다. 미래의 기준 시점까지 끝났을 일이나 이어진 기간을 말합니다. by Friday는 금요일까지 완료라는 뜻이지만 until Friday는 금요일까지 계속한다는 뜻입니다.',
'미래완료진행 will have been+-ing는 미래 시점까지 이어진 활동의 기간을 강조합니다. 형태가 길어도 will(미래)·have(앞선 일)·been -ing(지속)을 차례로 묶어 보면 이해하기 쉽습니다.'
],`
I will be studying at nine.~나는 아홉 시에 공부하고 있을 것이다.
She will be traveling this time tomorrow.~그녀는 내일 이맘때 여행 중일 것이다.
We will be waiting at the entrance.~우리는 입구에서 기다리고 있을 것이다.
Will you be using the room tonight?~오늘 밤 그 방을 쓰고 있을 예정인가요?
I will have finished by Friday.~나는 금요일까지 끝냈을 것이다.
The train will have left by then.~그때쯤 기차는 이미 떠났을 것이다.
By June, she will have worked here for a year.~유월이면 그녀는 여기서 일한 지 일 년이 된다.
We will not have completed it by noon.~우리는 정오까지 그것을 완료하지 못할 것이다.
By six, I will have been driving for four hours.~여섯 시면 나는 네 시간째 운전 중일 것이다.
When you arrive, I will have cooked dinner.~네가 도착할 때 나는 저녁을 만들어 놓았을 것이다.
`),
g('modals','조동사: 능력·의무·허락·가능성',2,'can·must·may·should 뒤에는 동사원형을 쓴다.',[
'조동사는 행동에 말하는 사람의 판단을 더합니다. can은 능력이나 가능, may는 허락이나 가능성, must는 강한 의무, should는 조언을 나타낼 수 있습니다. 같은 단어도 상황에 따라 뜻이 달라집니다.',
'핵심 조동사 뒤에는 동사원형을 쓰며 주어가 he여도 -s를 붙이지 않습니다. She can swim이지 She can swims가 아닙니다. 질문은 조동사를 앞으로, 부정은 조동사 뒤에 not을 넣습니다.',
'must not은 금지, do not have to는 필요 없음입니다. 이 둘은 뜻이 정반대에 가까워 주의해야 합니다. 과거의 능력은 could, 특정 상황에서 해낸 것은 was able to가 더 분명한 경우가 많습니다.'
],`
I can swim.~나는 수영할 수 있다.
Can you help me?~나를 도와줄 수 있니?
You may leave early.~일찍 가도 된다.
It might rain tonight.~오늘 밤 비가 올지도 모른다.
You must wear a helmet.~헬멧을 반드시 써야 한다.
You must not park here.~여기에 주차해서는 안 된다.
You do not have to come.~너는 올 필요가 없다.
You should get some rest.~너는 좀 쉬는 것이 좋겠다.
She could read at five.~그녀는 다섯 살 때 읽을 수 있었다.
He was able to open the stuck door.~그는 걸린 문을 결국 열 수 있었다.
`),
g('modal-perfect','추론과 조동사 완료형',3,'과거에 대한 가능성·확신·후회를 표현한다.',[
'조동사+have+과거분사는 과거의 일에 대한 판단을 나타냅니다. must have done은 틀림없이 그랬을 것이라는 강한 추론, may·might have done은 그랬을지도 모른다는 가능성입니다.',
'cannot have done은 그랬을 리 없다는 판단입니다. should have done은 해야 했는데 하지 않았다는 후회나 비판에 자주 씁니다. should not have done은 하지 말았어야 했다는 뜻입니다.',
'could have done은 가능했지만 안 했거나 과거에 그랬을 수도 있다는 뜻으로 쓰여 문맥이 중요합니다. must have done은 과거의 의무가 아닙니다. 과거의 의무는 보통 had to do라고 합니다.'
],`
She must be tired.~그녀는 틀림없이 피곤할 것이다.
He cannot be at home; I saw him at school.~그가 집에 있을 리 없다. 학교에서 봤다.
They must have missed the train.~그들은 기차를 놓쳤음이 틀림없다.
She may have forgotten the meeting.~그녀가 회의를 잊었을지도 모른다.
He might have taken the wrong bus.~그가 잘못된 버스를 탔을지도 모른다.
You cannot have finished already.~벌써 끝냈을 리 없다.
I should have checked the time.~나는 시간을 확인했어야 했다.
We should not have rushed.~우리는 서두르지 말았어야 했다.
I could have helped if you had asked.~네가 요청했더라면 내가 도울 수 있었을 텐데.
I had to leave early yesterday.~나는 어제 일찍 떠나야 했다. 과거의 의무이다.
`),
g('passive','수동태',3,'행동을 받은 대상을 주어로 삼아 초점을 바꾼다.',[
'능동태는 누가 행동했는지를, 수동태는 무엇이 행동을 받았는지를 앞에 둡니다. The chef cooked the meal을 The meal was cooked by the chef로 바꾸면 음식이 주인공이 됩니다.',
'기본 형태는 be+과거분사입니다. 시제는 be를 바꾸어 표시합니다. is made, was made, will be made, has been made처럼 씁니다. 진행 수동은 is being made입니다.',
'행동한 사람이 중요하지 않거나 알려지지 않으면 by절을 생략합니다. 목적어가 없는 arrive 같은 동사는 일반적으로 수동태를 만들지 않습니다. 자동으로 수동태가 더 격식 있거나 좋은 문장인 것은 아닙니다.'
],`
This bridge was built in 1990.~이 다리는 1990년에 지어졌다.
English is spoken in many countries.~영어는 여러 나라에서 사용된다.
The room is cleaned every day.~방은 매일 청소된다.
My bag was stolen.~내 가방을 도둑맞았다.
The report will be sent tomorrow.~보고서는 내일 발송될 것이다.
The door has been repaired.~문이 수리되었다.
The road is being widened.~도로가 확장되고 있다.
The tickets had been sold before noon.~표는 정오 전에 이미 팔렸다.
This form must be signed.~이 양식에는 서명이 필요하다.
The goal was scored by Mina.~그 골은 미나가 넣었다.
`),
g('infinitive','to부정사와 동사원형',3,'to + 동사원형을 명사·수식·목적 표현으로 사용한다.',[
'부정사는 동사를 다른 역할로 쓰는 방법입니다. to read처럼 to+동사원형으로 만들며, 읽는 것이라는 명사 역할, 읽을 책처럼 명사 수식, 읽기 위해서라는 목적 역할을 할 수 있습니다.',
'want·decide·hope 뒤에는 보통 to부정사를 씁니다. tell·ask·want는 목적어+to부정사로 누가 하기를 원하는지도 말할 수 있습니다. I want you to come에서 오는 사람은 you입니다.',
'조동사 뒤에는 to 없이 동사원형을 씁니다. let·make의 능동태 뒤에도 목적어+원형을 씁니다. 목적어가 달라지거나 수동태가 되면 형태가 바뀔 수 있어 문장 구조를 함께 봐야 합니다.'
],`
I want to learn Korean.~나는 한국어를 배우고 싶다.
She decided to stay.~그녀는 남기로 결정했다.
To learn takes time.~배우는 데는 시간이 걸린다.
I have a book to read.~나는 읽을 책이 있다.
He came to help us.~그는 우리를 돕기 위해 왔다.
We saved money to travel.~우리는 여행하려고 돈을 모았다.
I asked her to wait.~나는 그녀에게 기다려 달라고 했다.
They told me not to worry.~그들은 내게 걱정하지 말라고 했다.
It is easy to make a mistake.~실수하는 것은 쉽다.
She can solve the problem.~그녀는 문제를 풀 수 있다. can 뒤에는 to를 쓰지 않는다.
`),
g('gerund','동명사와 -ing·to 선택',3,'동작을 이름처럼 부를 때 -ing를 쓴다.',[
'동명사는 swimming처럼 동작을 명사처럼 쓰는 형태입니다. 문장의 주어·목적어·전치사 뒤에 올 수 있습니다. Swimming is fun에서 수영하는 것이 주어입니다.',
'enjoy·avoid·finish·mind 뒤에는 보통 -ing를, want·decide·plan 뒤에는 보통 to부정사를 씁니다. 전치사 뒤에는 -ing가 기본입니다. look forward to의 to는 전치사이므로 meeting을 씁니다.',
'동사에 따라 의미가 바뀌기도 합니다. stop smoking은 담배 피우는 행동을 그만두다, stop to smoke는 담배를 피우려고 다른 행동을 멈추다입니다. remember doing은 한 일을 기억, remember to do는 해야 할 일을 기억한다는 뜻입니다.'
],`
Reading helps me relax.~독서는 내가 쉬는 데 도움이 된다.
I enjoy cooking.~나는 요리를 즐긴다.
She avoided answering the question.~그녀는 질문에 답하는 것을 피했다.
We finished cleaning the room.~우리는 방 청소를 마쳤다.
Thank you for helping me.~도와줘서 고마워.
I look forward to meeting you.~만나 뵙기를 기대합니다.
He stopped smoking.~그는 담배를 끊었다.
He stopped to drink water.~그는 물을 마시려고 하던 행동을 멈췄다.
I remember locking the door.~나는 문을 잠갔던 일을 기억한다.
Remember to lock the door.~문을 잠그는 것을 잊지 마라.
`),
g('participles','현재분사·과거분사와 감정 형용사',3,'-ing와 과거분사로 명사를 자세히 설명한다.',[
'현재분사 -ing는 주로 능동이나 진행 관계를, 과거분사는 주로 수동이나 완료 관계를 나타내며 명사를 꾸밉니다. a sleeping child는 자는 아이, a broken window는 깨진 창문입니다.',
'분사에 정보가 많이 붙으면 명사 뒤에 놓습니다. the man standing by the door는 문 옆에 서 있는 남자입니다. 동명사와 생김새는 같아도 명사처럼 쓰이면 동명사, 명사를 꾸미면 분사라고 구별합니다.',
'interested·interesting처럼 감정을 나타내는 단어는 감정을 느끼는 쪽에 -ed, 감정을 일으키는 쪽에 -ing가 기본입니다. I am bored와 I am boring은 내가 지루함을 느끼는지, 남을 지루하게 하는지 달라집니다.'
],`
The sleeping baby looks peaceful.~자는 아기는 평온해 보인다.
We repaired the broken window.~우리는 깨진 창문을 수리했다.
I saw a falling leaf.~나는 떨어지는 잎을 봤다.
The written instructions are clear.~글로 된 설명은 명확하다.
The boy wearing a red shirt is my brother.~빨간 셔츠를 입은 소년은 내 동생이다.
The books borrowed yesterday are on the desk.~어제 빌린 책들이 책상 위에 있다.
The film was interesting.~그 영화는 흥미를 일으켰다.
I was interested in the film.~나는 그 영화에 흥미를 느꼈다.
The lesson was confusing.~그 수업은 혼란스러웠다.
The students were confused.~학생들은 혼란을 느꼈다.
`),
g('comparison','비교급·최상급·원급 비교',3,'둘 이상을 같은 기준으로 비교한다.',[
'짧은 형용사는 보통 -er·-est, 긴 형용사는 more·most로 비교합니다. tall→taller→tallest, careful→more careful→most careful입니다. good→better→best처럼 불규칙한 것도 있습니다.',
'둘을 비교할 때는 than, 같은 정도이면 as+형용사·부사+as를 씁니다. not as…as는 덜 그렇다는 뜻입니다. 비교 대상의 종류가 같도록 문장을 써야 공정하고 명확한 비교가 됩니다.',
'최상급은 비교 집단 안에서 가장 그렇다는 뜻으로 보통 the와 함께 씁니다. much·far는 비교급을 강화하고 a little은 작은 차이를 나타냅니다. more better처럼 비교 표시를 두 번 겹치지 않습니다.'
],`
This road is shorter than that one.~이 길은 저 길보다 짧다.
She is more careful than I am.~그녀는 나보다 조심성이 많다.
Today is better than yesterday.~오늘은 어제보다 낫다.
He runs faster than his brother.~그는 형보다 빨리 달린다.
This is the tallest building in town.~이것은 마을에서 가장 높은 건물이다.
It is the most useful tool here.~이것은 여기서 가장 유용한 도구이다.
Mina is as tall as Jisu.~미나는 지수만큼 키가 크다.
This bag is not as heavy as yours.~이 가방은 네 것만큼 무겁지 않다.
The new method is much faster.~새 방법은 훨씬 더 빠르다.
The more you practice, the easier it becomes.~연습할수록 더 쉬워진다.
`),
g('prepositions','전치사: 시간·장소·방향',3,'명사와 다른 말 사이의 관계를 짧게 표시한다.',[
'전치사는 in·on·at·to·from처럼 명사 앞에 와서 시간·장소·방향 등의 관계를 표시합니다. 뒤에는 명사·대명사 목적격·동명사가 옵니다. after lunch, with me, before leaving처럼 씁니다.',
'시간은 at six처럼 시각, on Monday처럼 요일·날짜, in June처럼 달·해·긴 기간으로 묶어 배우면 쉽습니다. 장소는 공간 안 in, 표면 위 on, 지점 at이 기본 이미지이지만 실제 쓰임에는 관용성이 있습니다.',
'for는 기간, since는 시작점, during은 어떤 기간 이름과 함께 씁니다. by는 마감, until은 계속되는 끝 시점을 나타냅니다. arrive at·arrive in·arrive home처럼 동사별 결합도 확인하세요.'
],`
The meeting starts at nine.~회의는 아홉 시에 시작한다.
We play on Saturdays.~우리는 토요일마다 경기한다.
She was born in July.~그녀는 칠월에 태어났다.
The keys are in the drawer.~열쇠는 서랍 안에 있다.
The picture is on the wall.~그림은 벽에 걸려 있다.
Wait at the entrance.~입구에서 기다려라.
We walked from the station to the park.~우리는 역에서 공원으로 걸었다.
I have lived here since May.~나는 오월부터 여기서 살고 있다.
Please finish it by Friday.~금요일까지 끝내 주세요.
We stayed until Friday.~우리는 금요일까지 머물렀다.
`),
g('conjunctions','접속사와 논리 연결',3,'이유·대조·조건·시간을 연결해 긴 문장을 만든다.',[
'and·but·or는 비슷한 수준의 말이나 절을 잇습니다. because·although·if·when은 다른 절에 기대는 절을 만듭니다. because는 이유, although는 양보, if는 조건, when은 시간을 나타냅니다.',
'because·although 뒤에는 주어+동사가 있는 절이 오고, because of·despite 뒤에는 명사나 -ing가 옵니다. because it rained와 because of the rain의 차이를 보세요.',
'영어에서는 보통 Although…, but… 또는 Because…, so…처럼 같은 관계를 두 번 표시하지 않습니다. 문장 앞에 종속절이 오면 보통 쉼표로 경계를 표시합니다. however는 접속부사이므로 두 독립절을 쉼표 하나만으로 잇지 않게 주의합니다.'
],`
I was tired, but I finished.~나는 피곤했지만 끝냈다.
You can walk or take the bus.~걷거나 버스를 탈 수 있다.
She stayed because she was ill.~그녀는 아파서 머물렀다.
We stayed inside because of the rain.~우리는 비 때문에 안에 머물렀다.
Although it was cold, we went out.~추웠지만 우리는 나갔다.
Despite the cold, we went out.~추위에도 불구하고 우리는 나갔다.
If you need help, call me.~도움이 필요하면 전화해라.
Wait until I return.~내가 돌아올 때까지 기다려라.
I read while she cooked.~그녀가 요리하는 동안 나는 읽었다.
It was expensive; however, it lasted for years.~그것은 비쌌지만 여러 해 쓸 수 있었다.
`),
g('relative-pronouns','관계대명사와 명사 꾸미기',3,'who·which·that으로 어느 사람이나 사물인지 설명한다.',[
'관계절은 명사 뒤에 작은 설명문을 붙이는 방법입니다. the girl who plays chess는 체스를 두는 소녀입니다. 사람에는 who, 사물에는 which, 제한적으로 대상을 정하는 절에서는 that도 많이 씁니다.',
'관계대명사는 절 안에서 주어 또는 목적어 역할을 합니다. the book that I bought에서 that은 bought의 목적어입니다. 목적격 관계대명사는 제한적 관계절에서 생략할 수 있지만 주격은 보통 생략할 수 없습니다.',
'whose는 소유 관계를 나타냅니다. 관계절에 대명사를 중복하지 마세요. the book that I bought it이 아니라 the book that I bought입니다. 관계절 속 빈자리를 확인하면 구조가 보입니다.'
],`
The girl who sits there is Mina.~저기 앉은 소녀는 미나이다.
I know a teacher who speaks Arabic.~나는 아랍어를 하는 선생님을 안다.
This is the book that I bought.~이것은 내가 산 책이다.
The bus which stops here goes downtown.~여기에 서는 버스는 시내로 간다.
The film we watched was excellent.~우리가 본 영화는 훌륭했다.
The player who scored is only sixteen.~골을 넣은 선수는 겨우 열여섯 살이다.
I met a boy whose father is a chef.~나는 아버지가 요리사인 소년을 만났다.
The house whose roof is red is ours.~지붕이 빨간 집이 우리 집이다.
Is this the pen that you lost?~이것이 네가 잃어버린 펜이니?
People who listen carefully learn more.~주의 깊게 듣는 사람들이 더 많이 배운다.
`,'relative'),
g('relative-extra','관계부사와 계속적 관계절',3,'장소·시간을 잇거나 이미 아는 대상에 설명을 덧붙인다.',[
'where·when·why는 관계절 속 장소·시간·이유를 잇습니다. the place where we met에서 where는 그곳에서라는 뜻으로, we met이라는 완전한 구조에 장소 정보를 더합니다.',
'이미 특정된 명사에 덧붙이는 설명은 쉼표로 분리합니다. My brother, who lives in Seoul, is a teacher는 서울에 산다는 추가 정보입니다. 쉼표가 없는 절은 어떤 대상인지 한정하는 역할을 합니다.',
'계속적 관계절에서는 that을 쓰거나 관계대명사를 생략하지 않습니다. which가 앞 문장 전체를 받을 수도 있습니다. 문장의 사건 전체와 사물 하나 중 무엇을 받는지 구별하세요.'
],`
This is the park where we met.~여기는 우리가 만난 공원이다.
I remember the day when we won.~나는 우리가 이긴 날을 기억한다.
Tell me the reason why you left.~네가 떠난 이유를 말해줘.
The room where I study is quiet.~내가 공부하는 방은 조용하다.
My aunt, who lives in Jeju, is a writer.~내 이모는 제주에 사는데 작가이다.
This book, which I borrowed, is helpful.~이 책은 내가 빌렸는데 도움이 된다.
Mina, whose brother is a coach, loves football.~미나는 형제가 코치인데 축구를 좋아한다.
We missed the train, which made us late.~우리는 기차를 놓쳤고 그 때문에 늦었다.
The school at which she teaches is nearby.~그녀가 가르치는 학교는 가까이에 있다.
The year when I moved was difficult.~내가 이사한 해는 힘들었다.
`,'relative'),
g('noun-clauses','명사절과 간접의문문',3,'문장 하나를 생각·질문의 내용으로 넣는다.',[
'명사절은 작은 문장 전체가 명사 자리에 들어가는 것입니다. I think that he is right에서 that절은 생각하는 내용입니다. that·whether·if·what 등의 말이 명사절을 이끌 수 있습니다.',
'간접의문문은 다른 문장 속에 넣은 질문 내용입니다. Do you know where he lives?에서 where he lives는 의문사+주어+동사 순서입니다. 직접 질문 Where does he live?의 어순을 그대로 넣지 않습니다.',
'whether·if는 ~인지 아닌지를 뜻합니다. what은 필요한 것처럼 명사를 포함한 의미로 쓸 수 있습니다. that은 연결만 하므로 I know that he came과 I know what he wants의 구조가 다릅니다.'
],`
I think that she is right.~나는 그녀가 옳다고 생각한다.
What you said surprised me.~네가 한 말이 나를 놀라게 했다.
I do not know where he lives.~나는 그가 어디 사는지 모른다.
Can you tell me when the shop opens?~가게가 언제 여는지 말해 주실래요?
She asked whether I was ready.~그녀는 내가 준비됐는지 물었다.
I wonder if it will rain.~비가 올지 궁금하다.
This is what I need.~이것이 내가 필요한 것이다.
How we solve it matters.~우리가 그것을 어떻게 해결하는지가 중요하다.
The problem is that we lack time.~문제는 우리가 시간이 부족하다는 것이다.
Do you know who called?~누가 전화했는지 아니?
`),
g('real-conditionals','일반 조건과 실제 가능 조건',3,'사실 관계와 가능한 미래를 if절로 연결한다.',[
'일반 조건은 규칙적인 결과를 말합니다. If you heat ice, it melts처럼 조건과 결과 모두 현재형을 쓰는 경우가 많습니다. 언제든 그런 조건이면 그런 결과라는 뜻입니다.',
'가능한 미래 조건은 if+현재, will·can·may+원형으로 자주 만듭니다. If it rains, we will stay home은 비가 올 가능성을 열어 둡니다. if절에서 미래를 말해도 보통 현재형을 씁니다.',
'unless는 if not에 가까운 뜻입니다. unless와 not을 기계적으로 겹치면 뜻이 달라집니다. 조건은 예측뿐 아니라 명령이나 조언도 연결할 수 있습니다. If you are tired, rest가 그 예입니다.'
],`
If you heat ice, it melts.~얼음을 가열하면 녹는다.
If plants lack water, they wilt.~식물이 물이 부족하면 시든다.
If I feel tired, I take a break.~나는 피곤하면 쉰다.
If it rains tomorrow, we will stay inside.~내일 비가 오면 우리는 안에 머물 것이다.
If you study regularly, you will improve.~규칙적으로 공부하면 실력이 늘 것이다.
I will help if I have time.~시간이 있으면 돕겠다.
If you finish early, you can leave.~일찍 끝내면 가도 된다.
Unless you hurry, you will miss the bus.~서두르지 않으면 버스를 놓칠 것이다.
If you feel cold, close the window.~추우면 창문을 닫아라.
We will start when everyone arrives.~모두 도착하면 시작하겠다.
`,'condition'),
g('unreal-conditionals','가정법 과거·과거완료',3,'현실과 거리가 있는 현재와 달랐을 과거를 상상한다.',[
'현재나 미래에 실제와 거리가 있거나 가능성이 낮다고 생각하는 상황은 if+과거형, would·could·might+원형으로 표현합니다. If I had more time, I would read more는 지금 시간이 넉넉하지 않다는 배경을 줄 수 있습니다.',
'과거를 달리 상상하면 if+had+과거분사, would·could·might have+과거분사를 씁니다. If I had left earlier, I would have caught the train은 실제로 일찍 떠나지 않아 기차를 놓친 상황을 상상해 바꾸는 말입니다.',
'가정법의 과거형은 항상 과거 시간을 뜻하지 않습니다. 현실과의 거리를 표시하기도 합니다. be는 격식 있는 가정에서 주어와 관계없이 were를 많이 쓰며, 일상에서는 was도 사용됩니다.'
],`
If I had more time, I would read more.~시간이 더 있으면 더 읽을 텐데.
If she knew the answer, she would tell us.~그녀가 답을 알면 우리에게 알려줄 텐데.
If I were you, I would wait.~내가 너라면 기다릴 텐데.
We could walk there if it were closer.~더 가까우면 걸어갈 수 있을 텐데.
If he practiced more, he might improve.~더 연습하면 나아질지도 모른다.
If I had left earlier, I would have caught the bus.~일찍 떠났더라면 버스를 탔을 텐데.
If she had called, I would have answered.~그녀가 전화했더라면 내가 받았을 텐데.
We could have won if we had defended better.~더 잘 수비했더라면 이길 수 있었을 텐데.
If it had not rained, we would have played.~비가 오지 않았더라면 경기했을 텐데.
Had I known, I would have helped.~알았더라면 도왔을 텐데. if를 생략한 도치이다.
`,'condition'),
g('wish-mixed','혼합 가정법과 wish',4,'과거 조건과 현재 결과를 잇고 아쉬움을 표현한다.',[
'혼합 가정법은 조건과 결과의 시간이 다를 때 씁니다. If I had slept well, I would feel better now는 과거에 잘 잤다면 현재 상태가 나았을 것이라는 뜻입니다. 공식보다 각 절이 어느 시간을 가리키는지 먼저 보세요.',
'wish+과거형은 현재 상황이 다르기를 바라는 마음, wish+과거완료는 과거에 대한 아쉬움을 나타냅니다. I wish I knew는 지금 알면 좋겠다는 뜻이고 I wish I had known은 그때 알았더라면 좋았겠다는 뜻입니다.',
'wish+would는 상대의 행동이나 상황이 달라지기를 바랄 때 사용합니다. 실현 가능한 미래 소망은 대개 hope가 자연스럽습니다. I hope you pass는 합격을 바라는 말이지 비현실 가정이 아닙니다.'
],`
If I had slept well, I would feel better now.~잘 잤더라면 지금 기분이 더 좋을 텐데.
If she had taken that job, she would live abroad now.~그 일을 맡았더라면 그녀는 지금 해외에 살 텐데.
If I were more careful, I would not have lost the key.~내가 더 조심스러운 사람이라면 열쇠를 잃지 않았을 텐데.
I wish I knew the answer.~답을 알면 좋겠다.
She wishes she could drive.~그녀는 운전할 수 있으면 좋겠다고 생각한다.
I wish I had listened to you.~네 말을 들었더라면 좋았을 텐데.
We wish we had booked earlier.~우리는 더 일찍 예약했더라면 좋았을 것이라고 생각한다.
I wish it would stop raining.~비가 그치면 좋겠다.
I wish you would speak more quietly.~네가 좀 더 조용히 말해 주면 좋겠다.
I hope you enjoy the course.~나는 네가 그 강좌를 즐기기 바란다.
`,'advanced'),
g('reported','간접화법과 시제 조정',3,'다른 사람의 말을 내 문장 안에서 전한다.',[
'직접화법은 말한 내용을 따옴표로 그대로 보이고, 간접화법은 전달하는 사람의 문장으로 바꿉니다. She said, “I am tired.”를 She said that she was tired로 전할 수 있습니다.',
'과거의 말을 전할 때 현재→과거, will→would처럼 시제를 뒤로 옮기는 경우가 많습니다. 하지만 지금도 사실이거나 현재와 관련된 말이면 현재형을 유지할 수 있습니다. 무조건 시제를 바꾸는 기계적 규칙은 아닙니다.',
'누가 언제 어디에서 전하는지에 맞추어 I·you, today·tomorrow, here를 바꿉니다. tell은 보통 사람 목적어가 필요하고 say는 바로 내용이 올 수 있습니다. 질문은 평서문 어순, 요청은 asked+사람+to원형으로 전합니다.'
],`
She said that she was tired.~그녀는 피곤하다고 말했다.
He told me that he liked music.~그는 내게 음악을 좋아한다고 말했다.
They said they would return soon.~그들은 곧 돌아오겠다고 말했다.
Mina said she had finished the work.~미나는 일을 끝냈다고 말했다.
He said that water freezes at zero degrees Celsius.~그는 물이 섭씨 영 도에서 언다고 말했다. 일반적 사실이다.
She asked where I lived.~그녀는 내가 어디 사는지 물었다.
He asked whether I was ready.~그는 내가 준비됐는지 물었다.
The teacher asked us to listen.~선생님은 우리에게 들으라고 요청했다.
She told me not to wait.~그녀는 내게 기다리지 말라고 했다.
He said he would visit the next day.~그는 다음 날 방문하겠다고 말했다.
`,'reported'),
g('agreement','주어·동사 수 일치',3,'주어의 중심 명사에 맞춰 동사 형태를 고른다.',[
'현재형에서 단수 주어와 복수 주어에 맞는 동사를 고르는 것이 수 일치입니다. The list of names is long에서 주어의 중심은 names가 아니라 list입니다. 수식하는 말에 속지 말고 중심 명사를 찾으세요.',
'everyone·each·every+단수 명사는 보통 단수 동사를 씁니다. a number of+복수명사는 여러 개라는 뜻으로 복수, the number of는 숫자라는 하나의 개념이므로 단수입니다.',
'either A or B처럼 연결하면 가까운 주어에 맞추는 것이 일반적이지만 길고 헷갈리면 문장을 바꾸는 편이 낫습니다. 집합명사는 영국식·미국식과 집단을 보는 관점에 따라 동사가 달라질 수 있어 절대 규칙으로 외우지 마세요.'
],`
The list of names is on the desk.~이름 목록이 책상 위에 있다.
The players on the field are ready.~경기장의 선수들이 준비되었다.
Everyone has a notebook.~모두 공책이 있다.
Each student receives a card.~각 학생은 카드를 받는다.
Every seat is full.~모든 좌석이 차 있다.
A number of students are absent.~여러 학생이 결석했다.
The number of students is increasing.~학생 수가 증가하고 있다.
Neither the teacher nor the students are late.~선생님도 학생들도 늦지 않았다.
Ten kilometers is a long walk.~십 킬로미터는 걸어서 가기 먼 거리이다.
Reading and writing are important skills.~읽기와 쓰기는 중요한 능력이다.
`,'purdue'),
g('causative','사역동사와 지각동사',3,'누가 하게 했는지와 무엇을 보고 들었는지 표현한다.',[
'make·let·have는 다른 사람이 행동하도록 시키거나 허락하는 문장에 쓰입니다. 능동태에서 make·let·have+사람+동사원형이 기본입니다. get은 get+사람+to원형을 씁니다.',
'have+사물+과거분사는 남에게 맡겨 어떤 일을 받는다는 뜻입니다. I had my hair cut은 직접 자른 것이 아니라 잘라 달라고 맡겼다는 뜻입니다. 같은 구조가 원치 않는 일을 당했다는 의미일 때도 있습니다.',
'see·hear·watch+목적어+원형은 동작 전체를, +목적어+-ing는 진행 중인 장면을 보는 초점이 많습니다. make·see 등의 수동태에서는 원형 앞에 to가 다시 나타납니다. She was made to wait가 그 예입니다.'
],`
The coach made us run.~코치는 우리를 달리게 했다.
My parents let me choose.~부모님은 내가 선택하게 해 주셨다.
I had the assistant call him.~나는 조수에게 그에게 전화하게 했다.
She got me to help.~그녀는 내가 돕도록 했다.
I had my bicycle repaired.~나는 자전거를 수리받았다.
He had his wallet stolen.~그는 지갑을 도둑맞았다.
I saw him cross the road.~나는 그가 길을 건너는 동작을 봤다.
I saw him crossing the road.~나는 그가 길을 건너고 있는 장면을 봤다.
We heard someone singing.~우리는 누군가 노래하는 것을 들었다.
They were made to wait outside.~그들은 밖에서 기다리게 되었다.
`),
g('participle-clauses','분사구문과 의미상 주어',4,'공통 주어의 배경 행동을 짧게 연결한다.',[
'분사구문은 시간·이유·조건 같은 배경을 -ing나 과거분사로 압축한 절입니다. Walking home, I saw a fox는 집으로 걸어가다가 여우를 봤다는 뜻입니다. 보통 분사구문과 주절의 행동 주체가 같아야 합니다.',
'능동은 -ing, 수동은 과거분사를 씁니다. Having finished는 주절보다 먼저 끝난 일을 분명히 합니다. 접속사를 생략하면 이유인지 시간인지 모호할 수 있으므로 명료함이 더 중요할 때는 완전한 절을 유지하세요.',
'Walking home, the rain started처럼 쓰면 비가 걸어간 것처럼 연결되어 잘못된 수식이 됩니다. 다른 주어를 명시한 독립분사구문도 있지만 먼저 공통 주어의 기본 구조부터 익히세요. 관용적인 예외 표현도 있습니다.'
],`
Walking home, I saw a fox.~집으로 걸어가다가 나는 여우를 봤다.
Feeling tired, she went to bed.~피곤해서 그녀는 잠자리에 들었다.
Knowing the answer, he raised his hand.~답을 알고 그는 손을 들었다.
Written in simple English, the book is easy to read.~쉬운 영어로 쓰여 그 책은 읽기 쉽다.
Seen from above, the town looks small.~위에서 보면 그 마을은 작아 보인다.
Having finished dinner, we went for a walk.~저녁을 마친 뒤 우리는 산책했다.
Not knowing the road, I asked for help.~길을 몰라서 나는 도움을 청했다.
She sat by the window, reading a book.~그녀는 책을 읽으며 창가에 앉았다.
Given enough time, we can finish.~시간이 충분히 주어지면 우리는 끝낼 수 있다.
The weather being fine, we ate outside.~날씨가 좋아 우리는 밖에서 먹었다. 별도 주어가 있는 독립분사구문이다.
`,'participle'),
g('inversion','도치와 부정어 강조',4,'강조를 위해 조동사와 주어의 순서를 바꾼다.',[
'보통 평서문은 주어가 동사보다 앞에 있습니다. never·rarely·not until 같은 부정적·제한적 표현을 문장 앞에 강조하면 조동사+주어 순서를 쓰는 경우가 있습니다. Never have I seen…은 그런 일을 본 적이 없음을 강하게 강조합니다.',
'조동사가 없으면 do·does·did를 사용합니다. Only then did I understand처럼 씁니다. only가 주어 자체를 꾸미는 Only Mina knows에서는 도치하지 않습니다. 무엇을 앞세웠는지 확인하세요.',
'조건절에서 if를 생략하고 had·were·should를 앞에 둘 수도 있습니다. Had I known은 If I had known과 같습니다. 장소 표현을 앞세우는 일부 문장에는 Here comes the bus 같은 다른 종류의 도치도 있습니다.'
],`
Never have I seen such a view.~나는 그런 경치를 본 적이 없다.
Rarely does he miss a class.~그는 수업을 거의 빠지지 않는다.
Only then did I understand.~그때서야 나는 이해했다.
Not until noon did she arrive.~정오가 되어서야 그녀가 도착했다.
Under no circumstances should you open it.~어떤 경우에도 그것을 열어서는 안 된다.
Hardly had we arrived when it began to rain.~우리가 도착하자마자 비가 내리기 시작했다.
Had I known, I would have called.~알았더라면 전화했을 텐데.
Were I you, I would wait.~내가 너라면 기다릴 텐데.
Should you need help, call me.~도움이 필요하면 전화하세요.
Only Mina knows the answer.~오직 미나만 답을 안다. only가 주어를 꾸며 도치하지 않는다.
`,'advanced'),
g('emphasis-ellipsis','강조구문·생략·대용',4,'중요한 정보를 드러내고 반복되는 말은 줄인다.',[
'It is·was…that… 강조구문은 특정 부분을 앞으로 드러냅니다. It was Mina who found the key는 열쇠를 찾은 사람이 미나임을 강조합니다. What I need is time은 필요한 것이 시간임을 강조합니다.',
'일반동사 앞에 do·does·did를 더해 사실임을 강조할 수 있습니다. I do agree는 정말 동의한다는 말입니다. 이때 본동사는 원형으로 둡니다. did went가 아니라 did go입니다.',
'문맥에서 알 수 있는 말은 생략하거나 do·so·one 같은 말로 대신합니다. I can은 앞에 나온 행동을 반복하지 않는 답입니다. 생략은 문장이 무조건 짧을수록 좋다는 뜻이 아니며, 무엇이 생략됐는지 독자가 알 수 있어야 합니다.'
],`
It was Mina who found the key.~열쇠를 찾은 사람은 바로 미나였다.
It was yesterday that I met her.~내가 그녀를 만난 날은 바로 어제였다.
What I need is a quiet room.~내게 필요한 것은 조용한 방이다.
I do understand your concern.~나는 네 걱정을 정말 이해한다.
She did call you.~그녀는 분명 너에게 전화했다.
He does work hard.~그는 정말 열심히 일한다.
Can you swim? Yes, I can.~수영할 수 있니? 응. swim의 반복을 생략했다.
I like this book, and she does too.~나는 이 책을 좋아하고 그녀도 그렇다.
I need a pen. Do you have one?~펜이 필요해. 하나 있니?
Will it rain? I hope not.~비가 올까? 안 오면 좋겠다.
`,'advanced'),
g('parallel','병렬구조·구두점·문장 명료성',4,'같은 역할은 같은 형태로 묶고 절의 경계를 표시한다.',[
'and·or로 연결한 요소는 문법적 형태를 맞추면 읽기 쉽습니다. reading, writing, and speaking처럼 모두 -ing로 연결합니다. 문장을 늘린 뒤 주어와 동사가 맞는지, 수식어가 무엇을 꾸미는지도 확인하세요.',
'독립절 두 개를 쉼표만으로 잇는 오류를 피합니다. 마침표로 나누거나, 세미콜론을 쓰거나, 쉼표+and·but 같은 접속사로 연결할 수 있습니다. because 같은 종속접속사가 이끄는 절만 홀로 쓰면 보통 불완전한 문장이 됩니다.',
'콜론은 앞의 완전한 문장이 목록이나 설명을 예고할 때 유용합니다. 쉼표는 구조를 돕는 표시이지 숨 쉬는 곳마다 넣는 표시가 아닙니다. 문법적으로 가능한 문장이라도 뜻이 모호하면 짧고 명확하게 다시 쓰세요.'
],`
I enjoy reading, writing, and drawing.~나는 읽기·쓰기·그리기를 즐긴다.
She wants to learn, to practice, and to improve.~그녀는 배우고 연습하고 향상되기를 원한다.
The plan is simple, clear, and practical.~그 계획은 간단하고 명확하고 실용적이다.
We can walk or take a bus.~우리는 걷거나 버스를 탈 수 있다.
I was tired, so I rested.~나는 피곤해서 쉬었다.
The rain stopped; we went outside.~비가 그쳤고 우리는 밖으로 나갔다.
Although I was tired, I kept reading.~나는 피곤했지만 계속 읽었다.
We need three things: paper, pens, and tape.~우리는 종이·펜·테이프 세 가지가 필요하다.
After lunch, the students returned to class.~점심 후 학생들은 교실로 돌아왔다.
The teacher who helped me lives nearby.~나를 도와준 선생님은 근처에 산다. 주어와 동사 사이를 쉼표로 끊지 않는다.
`,'purdue')
];
