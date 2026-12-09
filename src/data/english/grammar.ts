import type {Topic,Question,Level} from '../../types';
import {englishGrammarTopics as legacyTopics} from '../englishGrammar';
import {grammarQuestions as legacyQuestions} from '../englishQuestions';
export const englishGrammarTopics:Topic[]=[...legacyTopics];
export const englishGrammarQuestions:Question[]=legacyQuestions.map(q=>({...q,quizKind:'example' as const,modes:q.modes?Object.fromEntries(Object.entries(q.modes).map(([key,value])=>[key,{...value}])):undefined}));
export const englishGrammarConceptQuestions:Question[]=[];
const grammarRef={title:'British Council · English grammar reference',url:'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference'};
const advancedRef={title:'British Council · C1 grammar',url:'https://learnenglish.britishcouncil.org/free-resources/grammar/c1'};
function addGrammar(id:string,title:string,level:Level,summary:string,explanation:string[],raw:string){englishGrammarTopics.push({id:`en-grammar-${id}`,subject:'english',section:'영어문법',group:({1:'기초 문장',2:'시제와 표현',3:'문장 확장',4:'고급 구조'} as const)[level],title,level,kind:'grammar',summary,explanation,examples:raw.trim().split('\n').map(r=>{const[text,translation]=r.split('~');return{text,translation};}),sources:[level===4?advancedRef:grammarRef],practice:'예문에서 핵심 구조를 표시하고, 두 문장을 자신의 상황에 맞게 고쳐 써 보세요.'});}
addGrammar('verb-patterns','문장 형식과 동사가 요구하는 자리',1,'동사마다 필요한 목적어·보어의 자리를 확인한다.',[
'동사에는 뒤에 꼭 필요한 정보가 다릅니다. Birds sing처럼 동사만으로 끝나는 문장도 있고, I like music처럼 무엇을 좋아하는지 목적어가 필요한 문장도 있습니다. She is kind의 kind는 그녀를 설명하는 보어입니다.',
'give는 주는 사람·받는 사람·물건을 나타낼 수 있습니다. I gave Mina a book 또는 I gave a book to Mina라고 합니다. 하지만 모든 동사가 두 구조를 허용하지 않습니다. explain은 explain the rule to me로 씁니다.',
'make·find·consider 같은 동사는 목적어 뒤에 그 목적어의 상태를 설명하는 보어를 둘 수 있습니다. We found the room empty에서 empty는 room의 상태입니다. 형식 번호보다 동사의 뜻과 필요한 정보를 먼저 확인하세요.'
],`
Birds sing.~새가 노래한다. 목적어가 필요하지 않다.
The baby slept peacefully.~아기가 평화롭게 잤다. peacefully는 선택적인 설명이다.
Mina became a teacher.~미나는 선생님이 되었다. teacher가 미나를 설명한다.
The soup smells good.~수프에서 좋은 냄새가 난다. good은 수프의 성질이다.
I enjoy music.~나는 음악을 즐긴다. music은 목적어이다.
She gave me a ticket.~그녀는 나에게 표를 주었다.
She gave a ticket to me.~그녀는 표를 나에게 주었다.
Please explain the rule to me.~규칙을 내게 설명해 주세요. explain me the rule로 쓰지 않는다.
We found the room empty.~우리는 방이 비어 있음을 알았다.
They elected Mina captain.~그들은 미나를 주장으로 선출했다.
`);
addGrammar('noun-phrase','명사구와 수식어의 순서',2,'명사의 앞뒤에 붙는 설명을 묶어 한 덩어리로 읽는다.',[
'명사구는 명사를 중심으로 만든 큰 덩어리입니다. those two old houses에서 those는 어떤 것인지, two는 수량, old는 성질을 더하고 houses가 중심 명사입니다. 문장에서 이 전체가 주어나 목적어 역할을 합니다.',
'형용사를 여러 개 쓸 때에는 보통 의견·크기·나이·모양·색·출신·재료·용도에 가까운 순서로 배열합니다. 다만 실제 영어는 강조와 고정 결합에 따라 달라지므로 긴 형용사 목록을 억지로 붙이기보다 자연스러운 짧은 표현을 익히세요.',
'전치사구·관계절·분사구는 명사 뒤에서 설명을 보탤 수 있습니다. the book on the desk에서 on the desk는 book을 꾸밉니다. 긴 명사구도 중심 명사를 찾으면 주어와 동사의 수 일치를 쉽게 판단할 수 있습니다.'
],`
Those two old houses are empty.~저 두 오래된 집은 비어 있다.
She bought a beautiful small bag.~그녀는 예쁜 작은 가방을 샀다.
He wore a long blue coat.~그는 긴 파란 외투를 입었다.
We need a large wooden table.~우리는 큰 나무 탁자가 필요하다.
This red sports car is expensive.~이 빨간 스포츠카는 비싸다.
The book on the desk is mine.~책상 위의 책은 내 것이다.
The woman near the window is a doctor.~창문 근처의 여성은 의사이다.
Students interested in music can join.~음악에 관심 있는 학생은 가입할 수 있다.
The plan that we discussed needs work.~우리가 논의한 계획은 보완이 필요하다.
The list of new books is ready.~새 책 목록이 준비되었다. 중심 명사는 list이다.
`);
addGrammar('determiners','지시·수량·분배 한정사',2,'어느 것인지와 얼마나 되는지를 명사 앞에서 정한다.',[
'한정사는 명사 앞에서 대상을 정해 줍니다. this·that은 단수, these·those는 복수와 쓰고, 가까운 것과 멀거나 이미 언급한 것을 구별합니다. my·the·this처럼 같은 중심 한정사 역할의 말을 보통 겹쳐 쓰지 않습니다.',
'each는 하나하나를 따로 보며, every는 전체 구성원을 두루 봅니다. 둘 다 뒤에 단수 가산명사를 쓰는 것이 기본입니다. either는 둘 중 어느 하나, neither는 둘 다 아니라는 뜻입니다.',
'some은 긍정문에, any는 의문·부정문에 자주 쓰이지만 단순한 공식은 아닙니다. 권유나 긍정 답을 기대하는 질문에는 some이 자연스럽고, Any student can join에서는 어느 학생이든이라는 뜻입니다.'
],`
This chair is mine.~이 의자는 내 것이다.
Those chairs are reserved.~저 의자들은 예약되어 있다.
Each player received a card.~각 선수는 카드를 받았다.
Every room has a window.~모든 방에는 창문이 있다.
Either route is fine.~두 경로 중 어느 쪽도 괜찮다.
Neither answer is correct.~두 답 모두 맞지 않는다.
Would you like some tea?~차를 좀 마시겠어요? 권유에는 some을 쓴다.
Do you have any questions?~질문이 있나요?
Any student can join the club.~어느 학생이든 동아리에 가입할 수 있다.
Both teams played well.~두 팀 모두 잘했다.
`);
addGrammar('indefinite-pronouns','부정대명사와 서로·각자의 표현',2,'특정하지 않은 사람·사물과 상호 관계를 나타낸다.',[
'someone·anyone·everyone·no one은 사람, something·anything·everything·nothing은 사물을 가리킵니다. 보통 단수 동사와 결합합니다. Everyone is ready가 그 예입니다.',
'이 대명사를 형용사로 꾸밀 때에는 형용사를 뒤에 놓습니다. something useful, nothing special처럼 씁니다. 성별을 특정하지 않는 someone을 뒤에서 받을 때 단수 they를 쓸 수 있습니다.',
'each other·one another는 서로에게 한 행동을, themselves는 각자가 자신에게 한 행동이나 직접 했다는 뜻을 나타냅니다. They helped each other와 They helped themselves는 다릅니다.'
],`
Someone is waiting outside.~누군가 밖에서 기다린다.
Everyone has a seat.~모두 자리가 있다.
No one knows the answer.~아무도 답을 모른다.
Did anyone call?~누가 전화했니?
I need something useful.~나는 유용한 무언가가 필요하다.
There is nothing special today.~오늘 특별한 것은 없다.
If someone calls, ask them to leave a message.~누가 전화하면 메시지를 남겨 달라고 해라.
The players encouraged each other.~선수들은 서로를 격려했다.
They introduced themselves.~그들은 각자 자신을 소개했다.
We can learn from one another.~우리는 서로에게 배울 수 있다.
`);
addGrammar('frequency-position','빈도부사와 부사의 위치',2,'always·often·never를 동사 구조에 맞춰 놓는다.',[
'always·usually·often·sometimes·rarely·never는 얼마나 자주 일어나는지 나타냅니다. 기본 위치는 일반동사 앞, be동사 뒤입니다. I often walk와 She is often late를 비교하세요.',
'조동사나 완료 조동사가 있으면 첫 조동사 뒤에 놓는 경우가 많습니다. I have never seen it, You should always check처럼 씁니다. always가 현재진행과 함께 쓰이면 잦은 행동에 대한 짜증이나 인상을 나타낼 수 있습니다.',
'sometimes·usually 같은 부사는 문두에도 올 수 있습니다. 장소·시간·방식 부사는 초점에 따라 위치가 달라집니다. only는 어느 말 앞에 두는지에 따라 의미가 바뀌므로 무엇을 제한하는지 확인하세요.'
],`
I usually walk to school.~나는 보통 걸어서 등교한다.
She is often early.~그녀는 자주 일찍 온다.
We rarely eat out.~우리는 외식을 거의 하지 않는다.
He has never visited Jeju.~그는 제주에 가 본 적이 없다.
You should always check the date.~날짜를 항상 확인해야 한다.
Sometimes I read before breakfast.~가끔 나는 아침 식사 전에 읽는다.
They are always leaving the door open.~그들은 늘 문을 열어 둔다. 반복에 대한 불만을 줄 수 있다.
I only lent her the book.~나는 그녀에게 책을 빌려주기만 했다.
I lent only her the book.~나는 오직 그녀에게만 책을 빌려주었다.
She spoke clearly during the meeting.~그녀는 회의 중 명확하게 말했다.
`);
addGrammar('tags-echo','부가의문문과 동의 응답',3,'짧은 질문과 조동사 응답으로 상대의 확인을 구한다.',[
'부가의문문은 평서문 뒤에 짧은 질문을 붙이는 표현입니다. 보통 긍정문에는 부정 꼬리, 부정문에는 긍정 꼬리를 붙입니다. You are ready, aren’t you?처럼 원문의 조동사와 주어를 맞춥니다.',
'일반동사만 있으면 do·does·did를 씁니다. never·nothing처럼 이미 부정 의미가 있으면 긍정 꼬리를 붙입니다. I am의 꼬리는 표준 회화에서 aren’t I?, Let’s의 꼬리는 shall we?가 일반적입니다.',
'So do I는 나도 그렇다, Neither do I는 나도 그렇지 않다입니다. 어떤 조동사를 쓸지는 앞 문장에 맞춥니다. I can swim에는 So can I, I have finished에는 So have I라고 합니다.'
],`
You are ready, aren't you?~준비됐지?
She isn't here, is she?~그녀는 여기 없지?
He plays football, doesn't he?~그는 축구하지?
They arrived early, didn't they?~그들은 일찍 왔지?
You have never met her, have you?~그녀를 만난 적 없지?
I am next, aren't I?~다음은 나지?
Let's start, shall we?~시작할까?
I like music. So do I.~나는 음악을 좋아해. 나도 그래.
I cannot drive. Neither can I.~나는 운전 못 해. 나도 못 해.
She has finished. So have we.~그녀는 끝냈어. 우리도 끝냈어.
`);
addGrammar('exclamations','감탄문과 정도 강조',2,'what·how로 놀라운 성질이나 정도를 드러낸다.',[
'what 감탄문은 명사구를 강조합니다. What a beautiful day!는 얼마나 아름다운 날인가라는 뜻입니다. 단수 가산명사이면 a·an이 필요하지만 복수나 불가산명사에는 붙이지 않습니다.',
'how 감탄문은 형용사나 부사를 강조합니다. How beautiful the sky is!, How quickly she runs!처럼 씁니다. 감탄문은 질문과 달리 뒤에 주어+동사 어순을 유지합니다.',
'so는 형용사·부사, such는 명사구 앞에 쓰는 것이 기본입니다. so useful과 such a useful tool을 비교하세요. very는 단순히 매우, too는 기준을 넘어서 지나치게라는 뜻이므로 같지 않습니다.'
],`
What a beautiful day!~정말 아름다운 날이구나!
What an interesting book!~정말 흥미로운 책이구나!
What lovely flowers!~정말 예쁜 꽃들이구나!
What useful information!~정말 유용한 정보이구나!
How bright the stars are!~별들이 정말 밝구나!
How quickly she runs!~그녀는 정말 빨리 달리는구나!
This tool is so useful.~이 도구는 정말 유용하다.
It is such a useful tool.~이것은 정말 유용한 도구이다.
The tea is very hot.~차가 매우 뜨겁다.
The tea is too hot to drink.~차가 너무 뜨거워 마실 수 없다.
`);
addGrammar('used-to-patterns','used to·would와 과거의 습관',3,'과거의 습관과 현재의 익숙함을 구별한다.',[
'used to+동사원형은 과거에 했지만 지금은 달라진 습관이나 상태를 말합니다. I used to live here는 예전에 여기 살았다는 뜻입니다. 부정과 질문은 보통 didn’t use to, Did you use to로 씁니다.',
'would+동사원형도 과거의 반복 행동을 회상할 때 쓸 수 있지만 과거의 시간 배경이 필요합니다. 상태를 단순히 회상하는 I used to own a bicycle을 보통 would own으로 바꾸지 않습니다.',
'be used to+명사·-ing는 익숙하다, get used to는 익숙해지다는 뜻입니다. 여기서 to는 전치사입니다. used to get up과 am used to getting up은 겉모양이 비슷하지만 구조와 뜻이 다릅니다.'
],`
I used to live near the sea.~나는 예전에 바다 근처에 살았다.
She used to play tennis.~그녀는 예전에 테니스를 치곤 했다.
There used to be a library here.~예전에 여기에 도서관이 있었다.
I did not use to drink coffee.~나는 예전에는 커피를 마시지 않았다.
Did you use to walk to school?~예전에는 걸어서 등교했니?
When we were children, we would visit every summer.~어릴 때 우리는 여름마다 방문하곤 했다.
He would tell us stories after dinner.~그는 저녁 후 이야기를 해 주곤 했다.
I am used to getting up early.~나는 일찍 일어나는 데 익숙하다.
She is getting used to the new schedule.~그녀는 새 일정에 익숙해지고 있다.
We used to own two cars.~우리는 예전에 차 두 대를 갖고 있었다.
`);
addGrammar('time-clauses','시간절과 완료 시점: when·until·by the time',3,'일이 진행되는 끝과 그때까지의 완료를 구분한다.',[
'when·before·after·until·as soon as는 시간 관계를 연결합니다. 미래를 나타내는 시간절에서는 보통 현재형이나 현재완료를 씁니다. I’ll leave after I finish처럼 말합니다.',
'until은 그때까지 이어지는 행동의 끝을, by는 그때까지 완료되는 마감을 나타냅니다. Wait until five는 다섯 시까지 기다리라는 뜻, Finish by five는 다섯 시까지 끝내라는 뜻입니다.',
'by the time은 기준 시점이 되었을 때를 뜻하고 완료형과 자주 어울립니다. 한편 I don’t know when he will arrive처럼 when절이 시간 부사절이 아닌 의문 내용의 명사절이면 will을 쓸 수 있습니다.'
],`
I will call when I arrive.~도착하면 전화하겠다.
We will start after everyone has arrived.~모두 도착한 뒤 시작하겠다.
Wait here until I return.~내가 돌아올 때까지 여기서 기다려라.
Finish the form by Friday.~금요일까지 양식을 완성해라.
She had left by the time we arrived.~우리가 도착했을 때 그녀는 이미 떠났다.
By the time you return, I will have finished.~네가 돌아올 때에는 내가 끝냈을 것이다.
As soon as it stops raining, we will leave.~비가 그치자마자 떠날 것이다.
Before you leave, check the windows.~떠나기 전에 창문을 확인해라.
I do not know when he will arrive.~나는 그가 언제 도착할지 모른다. 의문 내용을 나타내는 명사절이다.
We have lived here since we got married.~우리는 결혼한 이후 여기서 살고 있다.
`);
addGrammar('purpose-result','목적과 결과: so that·so…that·such…that',3,'하려는 의도와 실제 생긴 결과를 구별한다.',[
'목적은 to부정사나 so that절로 나타낼 수 있습니다. I spoke slowly so that everyone could understand는 모두 이해하도록 천천히 말했다는 뜻입니다. 목적절에는 can·could 같은 조동사가 자주 나옵니다.',
'so+형용사·부사+that은 너무 그러해서 어떤 결과가 생겼음을 나타냅니다. so tired that I fell asleep는 매우 피곤해서 잠들었다는 뜻입니다. such+명사구+that도 같은 결과 관계를 만들 수 있습니다.',
'too…to는 정도가 지나쳐 하기 어렵다는 뜻, enough…to는 하기에 충분하다는 뜻입니다. enough는 형용사 뒤, 명사 앞에 옵니다. old enough, enough time처럼 자리를 구별하세요.'
],`
I spoke slowly so that everyone could understand.~모두 이해하도록 천천히 말했다.
We left early in order to avoid traffic.~교통 체증을 피하려고 일찍 떠났다.
She wrote it down so that she would not forget.~잊지 않으려고 적어 두었다.
I was so tired that I fell asleep.~매우 피곤해서 잠들었다.
He ran so quickly that I could not follow.~그가 너무 빨리 달려 나는 따라갈 수 없었다.
It was such a useful book that I read it twice.~매우 유용한 책이라 두 번 읽었다.
There were so many people that we waited outside.~사람이 너무 많아서 우리는 밖에서 기다렸다.
The box is too heavy to lift.~상자가 너무 무거워 들기 어렵다.
She is old enough to travel alone.~그녀는 혼자 여행할 만큼 나이가 들었다.
We have enough time to finish.~끝낼 시간이 충분하다.
`);
addGrammar('phrasal-prepositional','구동사와 동사·전치사의 결합',3,'분리 가능한 구동사와 전치사 목적어의 자리를 구별한다.',[
'구동사는 동사에 작은 말이 붙어 새 의미를 만드는 표현입니다. turn off는 끄다, look up은 찾아보다입니다. 전치사 동사 look at·listen to는 뒤의 전치사와 목적어가 긴밀하게 붙습니다.',
'분리 가능한 구동사는 명사 목적어를 가운데나 뒤에 둘 수 있습니다. turn off the light와 turn the light off가 모두 가능합니다. 그러나 대명사는 보통 가운데에 놓아 turn it off라고 합니다.',
'look after처럼 분리되지 않는 표현도 있습니다. look after her이지 look her after가 아닙니다. 구동사는 뜻만 외우지 말고 분리 가능 여부와 목적어가 필요한지까지 짧은 예문으로 익히세요.'
],`
Turn off the light.~불을 꺼라.
Turn the light off.~불을 꺼라. 명사 목적어는 중간에도 놓을 수 있다.
Turn it off.~그것을 꺼라. 대명사는 중간에 놓는다.
Look up the word.~단어를 찾아라.
Look it up in a dictionary.~그것을 사전에서 찾아라.
She looks after her brother.~그녀는 남동생을 돌본다.
Listen to the speaker.~발표자의 말을 들어라.
We depend on public transport.~우리는 대중교통에 의존한다.
He came up with a good idea.~그는 좋은 생각을 떠올렸다.
The car broke down.~차가 고장 났다. 이 뜻에서는 목적어가 필요 없다.
`);
addGrammar('infinitive-time-voice','부정사의 완료·진행·수동',4,'to부정사에도 시간의 선후와 능동·수동을 더한다.',[
'기본 to do가 항상 미래인 것은 아닙니다. I am happy to see you에서는 현재 만남이 기쁩니다. 앞선 일을 나타내려면 to have+과거분사를 사용합니다. He seems to have left는 이미 떠난 것 같다는 뜻입니다.',
'진행은 to be+-ing, 수동은 to be+과거분사, 앞선 수동은 to have been+과거분사입니다. 긴 형태도 완료(have)·진행(be -ing)·수동(be -ed)의 의미를 하나씩 읽으면 됩니다.',
'be said·be believed 뒤에 이런 부정사가 자주 쓰입니다. 주장하는 내용과 확정 사실을 구분하세요. He is said to have won은 이겼다고 전해진다는 뜻이지 글쓴이가 직접 확인했다는 뜻은 아닙니다.'
],`
He seems to know the answer.~그는 답을 아는 것 같다.
He seems to have left already.~그는 이미 떠난 것 같다.
She appears to be working.~그녀는 일하는 중인 것 같다.
The package needs to be delivered today.~소포는 오늘 배달되어야 한다.
The bridge is believed to have been repaired.~그 다리는 수리된 것으로 여겨진다.
I am glad to have met you.~너를 만나게 되어 기쁘다. 만남이 앞선 일이다.
She hoped to have finished by Friday.~그녀는 금요일까지 끝내기를 바랐다.
He is said to be living abroad.~그는 해외에 사는 중이라고 전해진다.
I would like to be informed of changes.~나는 변경 사항을 통보받고 싶다.
The team is expected to have completed the work by noon.~팀은 정오까지 작업을 완료했을 것으로 예상된다.
`);
addGrammar('gerund-time-voice','동명사의 완료·수동과 의미상 주어',4,'-ing절의 행동 주체와 앞선 시간·수동 관계를 표시한다.',[
'동명사가 앞선 행동임을 분명히 하려면 having+과거분사를 쓸 수 있습니다. She denied having taken it은 그 전에 그것을 가져갔다는 것을 부인했다는 뜻입니다. 시간 관계가 분명하면 기본 -ing로도 표현할 수 있습니다.',
'수동 동명사는 being+과거분사, 완료 수동은 having been+과거분사입니다. being watched는 관찰되는 것, having been warned는 이미 경고받았던 일입니다.',
'동명사 절의 행동 주체는 my·his 같은 소유격이나 me·him 같은 목적격으로 나타낼 수 있습니다. I appreciate your helping me가 격식 있는 예입니다. 실제 사용에서는 I appreciate you helping me도 쓰며 문체 차이를 고려합니다.'
],`
She denied taking the file.~그녀는 파일을 가져간 것을 부인했다.
She denied having taken the file.~그녀는 앞서 파일을 가져간 일을 부인했다.
He dislikes being interrupted.~그는 방해받는 것을 싫어한다.
I remember being taught that rule.~나는 그 규칙을 배웠던 기억이 있다.
She mentioned having been warned.~그녀는 이미 경고받았던 일을 언급했다.
Thank you for helping me.~도와줘서 고마워.
I appreciate your helping me.~도와주셔서 감사합니다. your가 helping의 행동 주체이다.
Do you mind my opening the window?~제가 창문을 열어도 될까요?
His arriving late caused a problem.~그가 늦게 도착한 일이 문제를 일으켰다.
She was proud of having completed the course.~그녀는 과정을 마친 일을 자랑스러워했다.
`);
addGrammar('apposition-that','동격절 that과 관계절·what의 구별',4,'명사의 내용을 설명하는 절과 명사를 꾸미는 절을 구분한다.',[
'the idea that we should wait에서 that절은 idea가 무엇인지 그 내용을 말합니다. 이런 내용절을 학교 문법에서는 동격절이라고 부릅니다. that 뒤의 절은 주어·목적어 등 필요한 자리가 채워져 있습니다.',
'the idea that she suggested에서는 that이 suggested의 목적어 자리를 대신합니다. 이때는 관계절입니다. that 뒤에서 무엇인가 빠져 있는지 확인하면 두 구조를 구별하는 데 도움이 됩니다.',
'what은 the thing that처럼 대상을 포함할 수 있어 앞에 같은 선행 명사를 다시 두지 않습니다. I know what she wants와 I know that she wants help는 구조가 다릅니다. 모든 명사 뒤에 내용절을 자유롭게 붙일 수 있는 것도 아닙니다.'
],`
The fact that she came surprised me.~그녀가 왔다는 사실이 나를 놀라게 했다.
The news that the school would reopen spread quickly.~학교가 다시 열린다는 소식이 빨리 퍼졌다.
We discussed the possibility that it might rain.~우리는 비가 올 가능성을 논의했다.
The idea that we should wait seems sensible.~기다려야 한다는 생각이 합리적으로 보인다.
The idea that she suggested was sensible.~그녀가 제안한 생각은 합리적이었다. that은 suggested의 목적어이다.
I know that she wants help.~나는 그녀가 도움을 원한다는 사실을 안다.
I know what she wants.~나는 그녀가 원하는 것을 안다.
What matters is the evidence.~중요한 것은 증거이다.
The claim that he made needs evidence.~그가 한 주장에는 증거가 필요하다. 관계절이다.
The claim that he won needs evidence.~그가 이겼다는 주장에는 증거가 필요하다. 내용절이다.
`);
addGrammar('free-relatives','복합관계사 whoever·whatever·whichever',4,'누구든·무엇이든 또는 무엇을 하더라도의 뜻을 만든다.',[
'whoever·whatever·whichever는 대상을 포함한 관계절을 이끌 수 있습니다. Whoever arrives first can open the door는 먼저 오는 누구든 문을 열 수 있다는 뜻입니다. 이 전체 절이 주어 역할을 합니다.',
'같은 표현이 양보의 부사절을 이끌기도 합니다. Whatever happens, stay calm은 무슨 일이 일어나더라도 침착하라는 뜻입니다. 이때 no matter what으로 바꿀 수 있습니다.',
'명사 역할을 하는 절은 항상 no matter로 바꿀 수 있는 것이 아닙니다. Take whatever you need에서 whatever절은 take의 목적어입니다. whichever는 주어진 선택지 안에서 어느 것이든이라는 느낌을 줍니다.'
],`
Whoever arrives first can start.~먼저 오는 누구든 시작할 수 있다.
Take whatever you need.~필요한 것은 무엇이든 가져가라.
Choose whichever seat you prefer.~원하는 좌석 어느 것이든 골라라.
I will support whoever leads the team.~팀을 이끄는 누구든 지지하겠다.
Whatever happens, stay calm.~무슨 일이 있어도 침착해라.
Whoever calls, do not share the code.~누가 전화해도 암호를 알려주지 마라.
Whichever route we take, we will arrive by noon.~어느 경로를 택해도 정오까지 도착할 것이다.
You can sit wherever you like.~원하는 어디에나 앉을 수 있다.
However hard I tried, I could not open it.~아무리 노력해도 그것을 열 수 없었다.
Whenever you need help, call me.~도움이 필요할 때마다 전화해라.
`);
addGrammar('mandative','요구·제안의 that절과 가정법 현재',4,'요구·제안 뒤에서 주어와 무관하게 동사원형을 쓸 수 있다.',[
'suggest·recommend·insist·demand처럼 요구나 제안을 나타내는 동사 뒤의 that절에서는 원형을 사용할 수 있습니다. I recommend that she arrive early에서 she 다음에도 arrive입니다. 이를 요구·제안 가정법이라고 합니다.',
'be동사는 be를 그대로 쓰고, 부정은 not을 원형 앞에 놓습니다. It is essential that he be present, They asked that we not leave가 예입니다. 영국 영어에서는 should+원형도 흔합니다.',
'suggest가 시사하다, insist가 사실이라고 주장하다라는 뜻이면 이 특별한 구조를 무조건 적용하지 않습니다. The evidence suggests that he is right에서는 사실 판단이므로 is를 씁니다. 단어만 보고 원형을 고르지 말고 의미를 읽으세요.'
],`
I recommend that she arrive early.~나는 그녀가 일찍 도착할 것을 권한다.
They demanded that the door be opened.~그들은 문을 열라고 요구했다.
It is essential that every player be ready.~모든 선수가 준비되어야 한다.
She suggested that we take a break.~그녀는 쉬자고 제안했다.
The doctor advised that he rest.~의사는 그가 쉬도록 권했다.
We requested that the form not be shared.~우리는 양식을 공유하지 말아 달라고 요청했다.
They insisted that she should attend.~그들은 그녀가 참석해야 한다고 요구했다.
It is important that the data remain private.~자료가 비공개로 유지되는 것이 중요하다.
The evidence suggests that he is right.~증거는 그가 옳음을 시사한다. 제안이 아닌 사실 판단이다.
He insisted that he was innocent.~그는 무죄라고 주장했다. 사실 주장이다.
`);
addGrammar('unreal-past-preference','would rather·it is time 뒤의 과거형',4,'현재의 바람이나 상대가 할 일을 과거형으로 표현한다.',[
'would rather+원형은 주어 자신이 차라리 하고 싶다는 뜻입니다. I would rather stay는 내가 남고 싶다는 말입니다. 다른 사람이 하기를 바랄 때는 would rather+사람+과거형을 사용할 수 있습니다.',
'I would rather you stayed는 과거에 머물렀다는 말이 아니라 지금 또는 미래에 네가 머물기를 바란다는 뜻입니다. 과거에 이미 한 일을 달리 바랄 때는 had+과거분사를 씁니다.',
'It is time+주어+과거형은 이제 할 때가 됐다는 뜻입니다. 실제 과거를 말하는 것이 아닙니다. It is time to leave처럼 to부정사로도 말할 수 있습니다. 형태가 과거라고 곧바로 어제로 해석하지 마세요.'
],`
I would rather stay home.~나는 차라리 집에 있고 싶다.
She would rather walk than drive.~그녀는 운전보다 걷기를 원한다.
I would rather you stayed here.~나는 네가 여기 머물기를 바란다.
We would rather he did not call tonight.~우리는 그가 오늘 밤 전화하지 않았으면 한다.
I would rather you had told me earlier.~더 일찍 말해 주었으면 좋았을 텐데.
It is time we left.~이제 우리가 떠날 때이다.
It is time for us to leave.~이제 우리가 떠날 때이다.
It is time you took a break.~이제 네가 쉴 때이다.
I would prefer to wait.~나는 기다리는 편을 선호한다.
Would you rather read or listen?~읽는 것과 듣는 것 중 무엇을 원하니?
`);
addGrammar('modal-necessity','의무·불필요·허락의 미세한 차이',4,'must not·need not·did not need to·need not have를 구분한다.',[
'must not은 금지이고 need not·do not have to는 필요가 없다는 뜻입니다. You need not come은 와도 되지만 꼭 올 필요는 없다는 말입니다. 금지와 선택을 혼동하면 의사소통이 크게 달라집니다.',
'did not need to do는 과거에 할 필요가 없었다는 뜻이며 실제로 했는지는 문맥에 따라 달라질 수 있습니다. need not have done은 실제로 했지만 불필요했다는 뜻을 분명히 합니다.',
'had to는 과거의 의무, must have done은 과거에 대한 강한 추론입니다. be allowed to는 허락, be supposed to는 예정·규칙·기대를 나타냅니다. 번역이 비슷해도 정보의 종류가 다릅니다.'
],`
You must not enter this room.~이 방에 들어가면 안 된다.
You need not bring lunch.~점심을 가져올 필요가 없다.
You do not have to pay today.~오늘 지불할 필요는 없다.
I did not need to buy a ticket, so I did not.~표를 살 필요가 없어서 사지 않았다.
I need not have bought a ticket; admission was free.~입장이 무료였는데 괜히 표를 샀다.
We had to leave early yesterday.~우리는 어제 일찍 떠나야 했다.
They must have left early.~그들은 일찍 떠났음이 틀림없다.
Visitors are allowed to take photos.~방문객은 사진을 찍어도 된다.
We are supposed to meet at nine.~우리는 아홉 시에 만나기로 되어 있다.
You ought to check the details.~세부 내용을 확인하는 것이 좋겠다.
`);
addGrammar('hedging','완곡한 추정과 학술적 신중함',4,'주장의 확실성을 may·seem·tend to 등으로 정확히 조절한다.',[
'모든 주장을 단정적으로 말할 필요는 없습니다. may·might·could는 가능성, seem·appear는 보이는 인상, tend to는 일반적 경향을 표현합니다. 이는 단순히 약하게 말하는 것이 아니라 증거가 허용하는 강도를 맞추는 방식입니다.',
'The data suggest that…는 자료가 그런 해석을 뒷받침한다는 뜻이지 확증했다는 뜻은 아닙니다. be likely to와 probably는 가능성이 높다는 판단입니다. 확률값을 제시하지 않으면 정확한 수치로 환산하지 않습니다.',
'겸손한 표현을 많이 붙이면 무조건 좋은 문장이 되는 것은 아닙니다. 관찰한 사실과 해석을 구별하고, 어떤 집단·조건에서의 주장인지 함께 쓰면 더 명확합니다. all·always 같은 전칭 표현에는 특히 강한 근거가 필요합니다.'
],`
This method may improve recall.~이 방법은 회상을 개선할 수 있다.
The result might reflect a sampling problem.~결과는 표본 문제를 반영할지도 모른다.
A different explanation could be possible.~다른 설명도 가능할 수 있다.
The players seem to be tired.~선수들이 피곤해 보인다.
The effect appears to be small.~효과가 작아 보인다.
Beginners tend to need more time.~초보자는 시간이 더 필요한 경향이 있다.
The change is likely to reduce costs.~그 변화는 비용을 줄일 가능성이 높다.
The data suggest that the groups differ.~자료는 집단 간 차이를 시사한다.
This is probably the main reason.~이것이 아마 주된 이유일 것이다.
In this sample, older students read faster.~이 표본에서는 나이가 많은 학생이 더 빨리 읽었다. 적용 범위를 한정한다.
`);
addGrammar('cohesion-reference','대용어·지시어와 문장 사이의 연결',4,'it·this·one·so가 가리키는 대상을 분명하게 유지한다.',[
'문장들이 연결될 때 같은 단어를 매번 반복하는 대신 it·they·this·that·one을 씁니다. it은 보통 이미 특정한 같은 대상을, one은 같은 종류의 다른 하나를 대신합니다. I lost my pen, so I bought one에서 새 펜은 같은 물건이 아닙니다.',
'This·that이 앞 문장 전체를 가리킬 수 있지만 여러 후보가 있으면 모호합니다. The test was delayed. This caused confusion에서 this는 시험 지연을 가리킵니다. 필요하면 this delay처럼 명사를 덧붙이세요.',
'so·not은 앞의 명제 내용을 대신할 수 있습니다. I think so, I hope not이 그 예입니다. 문장을 고칠 때 모든 대명사의 선행 대상을 손가락으로 짚어 보세요. 독자가 찾기 어려우면 명사를 반복하는 편이 낫습니다.'
],`
I bought a book. It is about architecture.~책을 샀다. 그 책은 건축에 관한 것이다.
I lost my pen, so I bought one.~펜을 잃어 새 펜 하나를 샀다.
These shoes are old; I need new ones.~이 신발은 낡아서 새 신발이 필요하다.
The test was delayed. This caused confusion.~시험이 늦어졌고 이 일이 혼란을 일으켰다.
This delay affected all classes.~이 지연은 모든 수업에 영향을 주었다.
Will she come? I think so.~그녀가 올까? 그럴 것 같아.
Will it rain? I hope not.~비가 올까? 그렇지 않길 바라.
Mina showed Jisu her notebook.~미나가 지수에게 그녀의 공책을 보여주었다. her의 대상은 문맥을 확인해야 한다.
Mina showed Jisu Mina's notebook.~미나가 지수에게 미나의 공책을 보여주었다. 반복을 통해 소유자를 명확히 한다.
Some students chose music; others chose art.~일부 학생은 음악을, 다른 학생들은 미술을 골랐다.
`);
const invalidReasons:Record<string,string>=Object.fromEntries(`
She happy.|동사가 없습니다. She is happy처럼 be동사 is가 필요합니다.
They is students.|복수 주어 they에는 is가 아니라 are가 필요합니다.
He runs quickness.|quickness는 명사입니다. 달리는 방식을 꾸미려면 부사 quickly를 씁니다.
I is ready.|I와 결합하는 현재 be동사는 am입니다.
They am tired.|They와 결합하는 현재 be동사는 are입니다.
She are a coach.|She와 결합하는 현재 be동사는 is입니다.
She study every day.|3인칭 단수 현재 주어 she에는 studies가 필요합니다.
He do not play tennis.|3인칭 단수 현재의 부정은 does not+원형입니다.
Does she likes music?|does가 수·시제를 표시하므로 본동사는 like 원형이어야 합니다.
I need two informations.|information은 이 뜻에서 불가산명사입니다. two pieces of information이라고 합니다.
There are many water in the cup.|water는 불가산명사이므로 many water가 아니라 much water, There is를 씁니다.
She gave me an advice.|advice에는 부정관사 an을 직접 붙이지 않습니다. a piece of advice라고 합니다.
She ate a apple.|apple은 모음 소리로 시작하므로 an apple입니다.
He waited for a hour.|hour는 h를 발음하지 않아 an hour입니다.
She works at an university.|university는 /j/라는 자음 소리로 시작하므로 a university입니다.
Me saw her.|주어 자리에는 목적격 me가 아니라 I를 씁니다.
This bag is my.|my 뒤에는 명사가 필요합니다. 단독으로는 소유대명사 mine을 씁니다.
She hurt himself.|she가 자신을 다치게 했다면 herself가 필요합니다.
She drives careful.|행동 drive의 방식을 설명하려면 부사 carefully가 필요합니다.
The soup tastes wellly.|wellly라는 표준 형태는 없습니다. 맛의 상태에는 good 같은 형용사를 씁니다.
He is a carefully driver.|명사 driver를 꾸미려면 부사 carefully가 아니라 형용사 careful입니다.
She do not drive.|she의 단순현재 부정은 does not drive입니다.
They did not went.|did not 뒤에는 과거형 went가 아니라 원형 go입니다.
He not is ready.|be동사 부정은 is not 순서입니다.
Where does she lives?|does 뒤에는 원형 live가 필요합니다.
Did he went home?|Did가 과거를 표시하므로 go 원형을 씁니다.
Are you like music?|일반동사 like의 단순현재 질문은 Do you like music?입니다.
Let's to start.|Let's 뒤에는 to 없이 동사원형 start를 씁니다.
Do not to touch it.|부정 명령은 Do not+동사원형 touch입니다.
There is two chairs.|뒤의 명사가 복수이므로 There are two chairs입니다.
She is cook dinner.|진행형이라면 is cooking, 습관이라면 cooks가 필요합니다.
They are play outside.|are 뒤에 진행형의 -ing를 붙여 are playing으로 만듭니다.
He am reading.|He와 결합하는 be동사는 is입니다.
Did you went there?|Did 뒤에는 원형 go입니다.
She did not saw it.|did not 뒤에는 원형 see입니다.
We was tired.|복수 주어 we의 과거 be동사는 were입니다.
I were reading.|실제 과거진행 평서문에서 I에는 was가 필요합니다.
They was waiting.|복수 주어 they에는 were가 필요합니다.
She was cook dinner.|과거진행은 was cooking처럼 -ing 형태가 필요합니다.
She will comes tomorrow.|will 뒤에는 원형 come입니다.
I am going visit her.|계획의 be going to+원형에서 to가 빠졌습니다.
They will to help.|조동사 will 뒤에는 to 없이 help를 씁니다.
I have saw that film.|have 뒤에 과거분사 seen이 필요합니다. saw는 단순과거형입니다.
She has went home.|현재완료는 has gone입니다. went는 과거분사가 아닙니다.
We has finished.|We에는 has가 아니라 have를 씁니다.
She has been run for an hour.|활동의 현재완료진행은 has been running입니다.
They have been wait.|현재완료진행의 마지막 동사는 waiting입니다.
He have been studying.|He에는 has been studying이 맞습니다.
She had went home.|과거완료는 had gone입니다.
I had saw it before.|had 뒤에는 과거분사 seen입니다.
They had been wait for hours.|과거완료진행은 had been waiting입니다.
I will have finish by Friday.|미래완료는 will have finished입니다.
She will be travel tomorrow.|미래진행은 will be traveling입니다.
They will has completed it.|will 뒤 조동사 have는 원형이어야 합니다.
She can swims.|can 뒤에는 원형 swim을 씁니다.
You must to leave.|must 뒤에는 to 없이 leave를 씁니다.
He should studies.|should 뒤에는 원형 study를 씁니다.
She must have went home.|조동사 완료형은 must have gone입니다.
I should have check it.|have 뒤에는 과거분사 checked가 필요합니다.
He might has missed it.|might 뒤에는 원형 have를 씁니다.
The room is clean every day by staff.|by staff가 청소 행위자를 나타내므로 수동태 is cleaned가 필요합니다.
The bridge was build in 1990.|수동태는 was built입니다. build는 원형입니다.
The report will sent tomorrow.|미래 수동태는 will be sent이며 be가 빠졌습니다.
I want learn Korean.|want 뒤에 행동을 목적어로 두려면 to learn을 씁니다.
She decided staying yesterday.|decide는 이 문형에서 to stay를 취합니다.
They asked me wait.|ask+사람+to부정사이므로 to wait가 필요합니다.
I enjoy to cooking.|enjoy 뒤에는 cooking을 바로 씁니다. to를 넣지 않습니다.
She avoided to answer.|avoid는 이 문형에서 answering을 취합니다.
Thank you for help me.|전치사 for 뒤에는 helping me라는 동명사절이 필요합니다.
The breaked window is open.|break의 과거분사는 broken입니다. breaked가 아닙니다.
I saw a sleep baby.|자는 아기는 a sleeping baby입니다. 원형 sleep은 여기서 수식어가 아닙니다.
She is interest in science.|상태 형용사 interested가 필요합니다. interest는 명사·동사입니다.
This is more better.|better 자체가 비교급이므로 more를 겹치지 않습니다.
She is tallest than I am.|than으로 둘을 비교하므로 taller가 필요합니다.
It is the most tallest tower.|tallest 자체가 최상급이므로 most를 겹치지 않습니다.
We arrived to home.|집에 도착했다는 표현은 arrived home입니다. home 앞에 to를 붙이지 않습니다.
He is interested on music.|관심 대상은 interested in으로 연결합니다.
She listened the news to.|listen to the news처럼 to를 목적어 앞에 놓습니다.
Because of it rained, we stayed.|it rained는 절이므로 because를 쓰거나 because of the rain으로 바꿉니다.
Although it was cold, but we went out.|일반적인 표준 문장에서는 although와 but을 이 방식으로 중복 연결하지 않습니다.
Despite she was tired, she worked.|despite 뒤에는 명사구·동명사절이 필요합니다. although she was tired로 바꿀 수 있습니다.
The book that I bought it is good.|관계대명사 that이 bought의 목적어를 맡으므로 it을 중복하지 않습니다.
The girl which sits there is Mina.|사람 girl을 받는 주격 관계대명사는 who 또는 제한절의 that입니다.
The man whose he is a chef came.|whose는 소유 관계를 나타내므로 뒤에 명사가 필요합니다. 주격 관계절이라면 who is a chef입니다.
Mina, that lives nearby, called.|쉼표로 구분된 계속적 관계절에는 that 대신 who를 씁니다.
My aunt, lives in Jeju, is a writer.|추가 관계절을 만들려면 who lives in Jeju가 필요합니다.
This is the park which we met.|만난 장소를 나타내려면 where we met 또는 at which we met입니다.
I know where does he live.|간접의문문은 where he lives라는 평서문 어순입니다.
Can you tell me when does it start?|문장 속 질문 내용은 when it starts라는 평서문 어순입니다.
She asked where was I.|간접의문문은 where I was입니다.
If it rain, we will stay.|현재형의 주어 it에 맞춰 rains를 씁니다.
Unless you not hurry, you will miss the bus.|unless 자체가 부정 조건을 나타내며 여기서는 Unless you hurry가 의도한 구조입니다. you not hurry도 동사 구조가 불완전합니다.
If you will study hard, you will improves.|일반적인 미래 조건은 If you study hard이고 will 뒤에는 원형 improve입니다.
If I had knew, I would have called.|had 뒤에는 과거분사 known을 씁니다.
If she had come, we would have went.|would have 뒤에는 과거분사 gone입니다.
If I were you, I would waits.|would 뒤에는 원형 wait입니다.
I wish I have knew.|현재의 아쉬움이면 I wish I knew, 과거의 아쉬움이면 I wish I had known입니다.
If I had slept well, I would feels better.|would 뒤에는 원형 feel을 씁니다.
I wish she would speaks quietly.|would 뒤에는 원형 speak입니다.
She said me that she was tired.|사람에게 전하는 구조는 said to me 또는 told me입니다.
He told that he was ready to me.|tell은 보통 told me that he was ready처럼 사람 목적어를 바로 뒤에 둡니다.
She asked where did I live.|간접 질문은 where I lived로 씁니다.
The list of names are long.|주어의 중심은 단수 list이므로 is입니다.
Everyone have a ticket.|Everyone은 단수 동사 has와 결합합니다.
Each student receive a card.|Each student는 단수 주어이므로 receives입니다.
They made me to wait.|능동태 make+목적어 뒤에는 to 없이 wait가 옵니다.
She let me to choose.|let+목적어 뒤에는 to 없이 choose가 옵니다.
I had my bike repair yesterday.|수리를 맡겨 받은 대상 bike 뒤에는 과거분사 repaired가 필요합니다.
Walking home, the rain started.|분사구문과 주절의 주어가 어긋납니다. 걸어간 사람을 I 등으로 주절에 명시해야 합니다.
Having finish dinner, we left.|완료 분사구문은 Having finished입니다.
Written in English, I read the book.|영어로 쓰인 대상은 I가 아니라 book입니다. 주절을 the book…으로 바꾸거나 완전한 절로 씁니다.
Never I have seen that.|문두의 부정어 강조에는 Never have I seen…처럼 도치합니다.
Only then I did understand.|Only then이 앞에 오면 did I understand로 도치합니다.
Rarely he does miss class.|문두의 rarely 뒤는 does he miss로 도치합니다.
She did called me.|강조 did 뒤에는 원형 call입니다.
He does works hard.|강조 does 뒤에는 원형 work입니다.
It was Mina which found the key.|사람 Mina가 뒤 절의 주어이므로 who 또는 that이 맞습니다.
I enjoy reading, writing, and to draw.|enjoy의 목적어로 병렬된 동명사는 reading, writing, and drawing입니다.
She wants to learn and improving.|to learn과 병렬을 맞추어 to improve 또는 improve로 씁니다.
Because I was tired.|because절만으로는 이 과제에서 요구하는 완전한 독립 문장이 되지 않습니다. I rested 같은 주절이 필요합니다.
`.trim().split('\n').map(r=>{const i=r.indexOf('|');return[r.slice(0,i),r.slice(i+1)];}));
function explainOptions(q:Question):Question{
 const topic=englishGrammarTopics.find(t=>t.id===q.topicId);
 const base={...q,quizKind:'example' as const};
 if(!base.modes||!topic)return base;
 for(const [mode,v]of Object.entries(base.modes)){
  v.optionExplanations=v.options.map((option,i)=>{
   if(mode==='form')return `${i===v.answer?'정답 형태':'맞지 않는 형태'}: ${option}. 빈칸에 넣으면 “${v.prompt.replace(/___+/g,option)}”가 됩니다. ${v.explanation}`;
   const invalid=invalidReasons[option];
   if(invalid)return `${mode==='incorrect'?'이 문장이 찾는 오류입니다.':'문법적으로 잘못된 보기입니다.'} ${invalid}`;
   const example=topic.examples?.find(e=>e.text===option);
   return `문법적으로 올바른 문장입니다${mode==='incorrect'?'(따라서 ‘옳지 않은 문장’의 정답은 아닙니다)':''}. ${example?.translation??option} ${topic.summary}`;
  });
 }
 base.optionExplanations=base.modes.form?.optionExplanations;
 return base;
}
for(let i=0;i<englishGrammarQuestions.length;i++)englishGrammarQuestions[i]=explainOptions(englishGrammarQuestions[i]);
const newExampleRows=`
verb-patterns|Please explain me the rule.|She gave to me a ticket.|The soup smells wellly.|Please explain the rule ___ me.|to|at|for|of|explain은 explain something to someone 구조를 씁니다. 받는 사람을 바로 목적어로 앞에 놓는 give 구조와 구별합니다.|explain me the rule 대신 explain the rule to me라고 합니다.|give의 물건 목적어를 먼저 두면 gave a ticket to me입니다. gave me a ticket도 가능합니다.|wellly는 표준 영어의 단어가 아닙니다. 냄새가 좋다는 뜻에는 smells good이라고 합니다.|설명을 듣는 사람 앞에는 to를 씁니다.|explain the rule at me라는 결합으로 설명의 수신자를 나타내지 않습니다.|for me는 ‘나를 위해’라는 수혜 의미가 될 수 있지만, 이 문항의 직접적인 설명 수신자는 to me입니다.|of는 explain의 설명 수신자를 연결하지 않습니다.
noun-phrase|Those two old house are empty.|She bought a bag small beautiful.|The books on the desk is mine.|Those two old ___ are empty.|houses|house|housing|housed|two가 수량을 두 개로 나타내므로 셀 수 있는 중심 명사 house를 복수 houses로 씁니다.|two 다음의 셀 수 있는 명사는 복수형 houses가 필요합니다.|이 명사구에서는 a beautiful small bag처럼 형용사를 명사 앞에 자연스럽게 배열합니다.|주어의 중심 명사가 복수 books이므로 are mine입니다. desk가 수 일치를 결정하지 않습니다.|두 채를 뜻하므로 복수 houses가 맞습니다.|house는 단수형이므로 two와 맞지 않습니다.|housing은 주거·주택 공급이라는 불가산 의미이며 이 문맥의 두 집을 가리키지 않습니다.|housed는 동사 house의 과거·분사형이며 여기의 중심 명사 자리에 맞지 않습니다.
determiners|Each students has a locker.|Every of these bags is heavy.|Both answer is correct.|___ student has a locker.|Each|All|Both|Many|each는 개별 학생을 한 명씩 가리키며 단수 명사 student와 결합합니다.|each 뒤에는 단수 student가 옵니다. each of the students 구조도 가능합니다.|every는 바로 of와 연결하지 않습니다. Every one of these bags 또는 Each of these bags라고 합니다.|both는 둘을 뜻하므로 Both answers are correct라고 합니다.|Each student는 학생 한 명 한 명을 나타내는 단수 표현입니다.|All을 쓰면 복수 students와 are/have에 맞추어야 합니다.|Both는 둘을 가리키므로 복수 students가 필요합니다.|Many는 셀 수 있는 복수 명사 students와 결합합니다.
indefinite-pronouns|Everyone are ready.|Nobody know the answer.|She has anything to eat, so she is not hungry.|Nobody ___ the answer.|knows|know|knowing|to know|nobody는 의미상 사람이 여럿일 수 있어도 문법상 단수로 취급하여 현재형 knows를 씁니다.|everyone은 문법상 단수이므로 Everyone is ready입니다.|nobody를 단수로 취급하므로 Nobody knows입니다.|긍정의 존재를 말하는 이 문맥에서는 She has something to eat가 맞습니다. anything은 보통 부정·질문·자유선택 문맥에 쓰입니다.|nobody에 맞는 3인칭 단수 현재형입니다.|know는 이 단수 주어의 긍정 현재형과 일치하지 않습니다.|knowing만으로는 이 문장의 시제 있는 본동사가 되지 않습니다.|to know는 부정사이므로 이 문장의 본동사 자리를 채우지 못합니다.
frequency-position|She does never eats meat.|He usually is arrive early.|They are often go swimming.|Mina ___ eats meat; she has been a strict vegetarian all her life.|never|often|usually|sometimes|never는 ‘한 번도 ~하지 않다’라는 빈도를 나타냅니다. 평생 엄격한 채식주의자라는 뒷문장과 연결하세요.|조동사 does를 썼다면 뒤에는 원형 eat가 필요합니다. 일반적으로 She never eats meat라고 합니다.|usually는 빈도를 나타내며 He usually arrives early가 맞습니다. is arrive로 두 동사를 연결하지 않습니다.|일반동사 go 앞에 불필요한 are를 두지 않습니다. They often go swimming입니다.|never eats meat는 평생 고기를 먹지 않는다는 문맥과 맞습니다.|often은 자주 먹는다는 뜻이므로 평생 엄격한 채식주의자라는 조건과 맞지 않습니다.|usually는 보통 먹는다는 뜻이므로 이 문맥과 어긋납니다.|sometimes는 때때로 먹는다는 뜻이므로 평생 엄격한 채식을 해 왔다는 조건과 어긋납니다.
tags-echo|He can swim, can't him?|She is a pilot, don't she?|They have finished, hasn't they?|He can swim, ___?|can't he|doesn't he|isn't he|can't him|중립적인 확인용 부가의문문에서는 앞의 조동사 can을 반복하고 긍정문 뒤에 부정형 can't he를 붙입니다.|부가의문문의 주어에는 목적격 him이 아니라 주격 he가 필요합니다.|앞 문장의 be동사를 받아 isn't she로 확인합니다. don't와 she도 수가 맞지 않습니다.|they에 맞추어 haven't they라고 합니다.|can을 반복하고 주격 he를 쓴 확인용 부가의문문입니다.|앞 문장의 조동사가 can이므로 do가 아닌 can을 반복합니다.|앞 문장은 be동사가 아닌 can swim이므로 isn't를 쓰지 않습니다.|him은 목적격입니다. 부가의문문의 주어는 he입니다.
exclamations|How a beautiful painting!|What an wonderful day!|What a beautiful paintings!|___ beautiful paintings!|What|How|What a|How a|복수 명사 paintings를 강조하는 감탄문은 What + 형용사 + 복수명사입니다. 단수용 관사 a를 붙이지 않습니다.|명사를 포함한 감탄에는 What a beautiful painting을 씁니다. How beautiful the painting is도 가능합니다.|wonderful은 자음 소리로 시작하므로 a wonderful day입니다.|복수 paintings 앞에는 단수 관사 a를 쓰지 않습니다.|What beautiful paintings는 복수 명사를 강조하는 올바른 감탄문입니다.|How는 여기처럼 복수 명사구를 바로 뒤에 받지 않습니다. How beautiful these paintings are라고 바꿀 수 있습니다.|a는 단수 관사이므로 복수 paintings와 결합하지 않습니다.|How a beautiful paintings는 감탄문 어순과 단수 관사가 모두 맞지 않습니다.
used-to-patterns|She used to lived here.|I am used to wake up early.|Did he use to worked here?|I am used to ___ early.|waking|wake|woke|have woken|be used to에서 to는 전치사이므로 동사를 붙일 때 동명사 waking을 씁니다. 과거 습관 used to wake와 구별합니다.|과거 습관 used to 뒤에는 원형 live가 옵니다.|익숙함을 나타내는 be used to 뒤에는 waking이라는 동명사를 씁니다.|Did he use to work here처럼 did 뒤의 use와 to 뒤의 work를 원형으로 씁니다.|전치사 to 뒤의 동명사 waking이 알맞습니다.|wake는 원형입니다. 익숙함을 말하는 이 구조는 waking을 요구합니다.|woke는 과거형이므로 전치사 뒤의 동명사 자리에 맞지 않습니다.|have woken은 완료 동사구이며 이 전치사 목적어 자리에 맞지 않습니다.
time-clauses|As soon as he will arrive tomorrow, we will begin.|Before she left, she has locked the door yesterday.|I waited until he arrive yesterday.|When the train ___ tomorrow, we will leave.|arrives|will arrive|arrived|arriving|미래를 가리키는 when 시간절에서는 일반적으로 현재형을 쓰고, 주절에 will을 씁니다.|이 미래 시간절에서는 As soon as he arrives tomorrow라고 합니다. 주절이 미래임을 표시합니다.|끝난 과거 yesterday와 현재완료 has locked를 함께 쓰지 않습니다. she locked 또는 had locked라고 합니다.|yesterday의 과거 사실이므로 until he arrived입니다.|미래 시점을 나타내는 when 시간절에 쓰는 현재형입니다.|여기서는 미래 시간절이므로 보통 will 없이 arrives를 씁니다.|arrived는 과거형이므로 tomorrow의 예정된 미래를 말하는 이 기본 구조와 맞지 않습니다.|arriving만으로는 시간절의 시제 있는 동사가 되지 않습니다.
purpose-result|It was such cold that the lake froze.|There was so many water on the floor.|The box was too heavy that I could not lift it.|He spoke so quietly ___ nobody heard him.|that|for|too|as|so + 형용사·부사 + that절은 정도와 그 결과를 연결합니다. 여기서는 조용하게 말한 결과 아무도 듣지 못했습니다.|명사 없는 형용사 cold 앞에는 so를 씁니다. such a cold day처럼 명사구를 쓰는 구조와 다릅니다.|water는 이 뜻에서 불가산이므로 so much water입니다.|결과절을 붙이면 so heavy that입니다. too heavy to lift라는 부정사 구조도 가능합니다.|so quietly that은 말하는 정도와 결과절을 연결합니다.|for를 이 자리에 넣어 so…for절이라는 결과 구조를 만들지 않습니다.|too는 접속사가 아니므로 nobody heard him이라는 절을 연결하지 못합니다.|so…as는 여기에서 의도한 정도-결과 절의 연결 구조가 아닙니다.
phrasal-prepositional|Please turn off it.|She looks her baby after.|I look forward to see you.|The light is on. Please ___.|turn it off|turn off it|turn it of|turned off it|turn off는 분리 가능한 구동사이며 대명사 목적어 it은 turn과 off 사이에 옵니다.|대명사 목적어 it은 turn it off처럼 동사와 불변사 사이에 놓습니다.|look after는 이 의미에서 분리하지 않으므로 looks after her baby라고 합니다.|look forward to의 to는 전치사이므로 seeing you입니다.|대명사 it을 동사와 off 사이에 둔 올바른 명령문입니다.|대명사 목적어는 turn off 뒤에 두지 않습니다.|off는 불변사이고 of는 전치사입니다. 불을 끄는 구동사는 turn off입니다.|Please 뒤의 명령문에는 원형 turn이 필요하며 대명사 위치도 바꾸어야 합니다.
infinitive-time-voice|She seems to have leave.|The report needs to be checking by an editor.|He is said to has won.|She seems to have ___ already.|left|leave|leaves|leaving|완료 부정사는 to have + 과거분사입니다. 떠난 일이 지금의 판단보다 앞서므로 to have left를 씁니다.|완료 부정사의 have 뒤에는 과거분사 left가 옵니다.|보고서가 점검을 받는 수동 의미이므로 needs to be checked입니다.|to have won처럼 have를 원형으로 쓰고 뒤에 과거분사 won을 둡니다.|leave의 과거분사 left가 완료 부정사를 완성합니다.|leave는 원형이므로 have 뒤의 과거분사 자리에 맞지 않습니다.|leaves는 3인칭 단수 현재형으로 완료 부정사에 쓰지 않습니다.|leaving은 현재분사이며 완료에는 left가 필요합니다.
gerund-time-voice|He denied having took the key.|She dislikes being interrupt.|I appreciate you helped me yesterday.|He denied having ___ the key.|taken|take|took|taking|완료 동명사는 having + 과거분사입니다. 열쇠를 가져간 일이 부인보다 앞서 있었다는 관계를 나타냅니다.|having 뒤에는 take의 과거분사 taken이 옵니다.|방해를 받는 수동 동명사는 being interrupted입니다.|appreciate 뒤에는 동명사 helping 또는 your help 등을 씁니다. I appreciate that you helped me도 가능합니다.|take의 과거분사 taken이 완료 동명사를 완성합니다.|take는 원형으로 having 뒤의 완료 형태에 맞지 않습니다.|took은 단순과거형이고 과거분사는 taken입니다.|taking은 현재분사입니다. 완료 동명사에서는 having taken이라고 합니다.
apposition-that|The fact what he left surprised us.|This is the book what I bought.|What he said it surprised me.|The fact ___ he resigned surprised everyone.|that|what|which|who|fact 뒤의 that절은 그 사실의 내용을 설명하는 동격절입니다. he resigned는 주어와 동사가 갖추어진 완전한 절입니다.|fact의 내용을 설명하는 동격절은 that he left입니다. what은 ‘~하는 것’으로 자체 명사절을 만듭니다.|선행사 book을 꾸미는 목적격 관계사는 that 또는 which이며 생략할 수도 있습니다.|What he said라는 명사절 자체가 주어이므로 중복된 it을 빼야 합니다.|that이 ‘그가 사임했다’는 사실의 내용을 연결합니다.|what은 자체적으로 ‘~하는 것’을 나타내므로 fact 뒤의 내용절 접속사로 쓰지 않습니다.|which는 관계절 안의 명사 자리를 맡지만 he resigned는 이미 완전합니다.|who는 사람을 가리키는 관계사이며 fact의 내용절을 연결하지 않습니다.
free-relatives|Whoever arrive first can choose.|Whatever you chooses is fine.|Whichever route you takes, call me.|___ arrives first can choose a seat.|Whoever|Whomever|Whoever's|Whichever persons|whoever가 절의 주어 역할을 하며 ‘누구든 먼저 도착하는 사람’을 뜻합니다. arrives는 단수에 맞춥니다.|whoever가 주어이면 이 현재형은 arrives입니다.|you에 맞는 동사는 choose이며 chooses가 아닙니다.|you의 동사는 take입니다. takes는 3인칭 단수와 짝지어 씁니다.|whoever가 arrives의 주어이자 명사절 전체의 핵심입니다.|whomever는 목적격이므로 arrives의 주어 자리에 맞지 않습니다.|Whoever's는 소유격 또는 축약형이므로 바로 뒤에 arrives를 이 구조로 붙일 수 없습니다.|persons는 복수인데 arrives는 단수이므로 수가 맞지 않습니다.
mandative|They insisted that he to leave immediately.|It is vital that she to be informed.|We recommend that the form is fill in.|The committee insisted that he ___ present at the meeting the next day. (미국 영어의 요구·제안 가정법 현재 원형 구조)|be|is|was|to be|요구를 나타내는 insist의 that절에서는 원형 be를 사용할 수 있습니다. 영국 영어에서는 should be도 널리 씁니다.|that절의 주어 he 뒤에는 시제 있는 동사 또는 요구의 원형 leave가 필요합니다. to leave만으로 절을 완성할 수 없습니다.|vital 뒤의 요구·필요 의미 that절에서는 she be informed 또는 should be informed라고 합니다.|수동의 원형 구조는 that the form be filled in입니다.|요구의 that절에서 주어와 시제에 관계없이 쓰는 원형 be입니다.|요구를 원형으로 나타내는 이 문항에서는 be가 필요합니다. 사실 주장이나 다른 영어 변종의 직설법 사용과 구별합니다.|과거 사실을 서술하는 was가 아니라 참석을 요구하는 원형 be를 고릅니다.|that절에는 주어와 서술어가 필요하며 to be라는 부정사만 둘 수 없습니다.
unreal-past-preference|I would rather you stays home.|It is time we to leave.|She would rather not to go.|I would rather you ___ here tomorrow. (현재·미래의 바람을 과거형으로 표현)|stayed|stay|staying|to stay|would rather 뒤에 다른 주어 you가 오면 현재·미래의 바람을 과거형 stayed로 표현합니다. 과거 시점이라는 뜻은 아닙니다.|다른 주어를 둔 선호절에서는 you stayed home처럼 과거형을 씁니다.|It is time we left 또는 It is time to leave라고 합니다. we to leave는 완전한 절이 아닙니다.|같은 주어가 직접 행동을 선택할 때에는 would rather not go처럼 동사원형을 씁니다.|과거형 stayed로 내일에 대한 바람을 나타냅니다.|여기서는 다른 주어를 가진 선호절이므로 기본 학습 구조는 stayed입니다.|staying만으로는 you 뒤의 시제 있는 동사가 되지 않습니다.|to stay는 부정사이며 이 절의 본동사 역할을 하지 못합니다.
modal-necessity|You must to wear a helmet.|She doesn't have wear a uniform.|You needn't to bring lunch.|You ___ park here; it is strictly prohibited.|mustn't|don't have to|needn't|don't need to|mustn't는 금지, don't have to·needn't·don't need to는 필요 없음입니다. 금지와 선택 가능을 구별하세요.|조동사 must 뒤에는 to 없는 원형 wear입니다.|일반동사 구조 have to를 유지하여 doesn't have to wear라고 합니다.|조동사 needn't 뒤에는 to 없는 원형 bring입니다.|mustn't가 엄격하게 금지되었다는 조건과 일치합니다.|don't have to는 주차할 필요가 없다는 뜻이며 금지를 나타내지 않습니다.|needn't는 불필요를 뜻합니다. 금지의 의미가 아닙니다.|don't need to도 필요 없음을 말하며 주차가 허용되지 않는다는 뜻이 아닙니다.
hedging|The result may suggests a link.|The findings appears to support the claim.|It is possible that the method works, but it prove nothing.|The result may ___ a link.|suggest|suggests|suggested|suggesting|may 같은 조동사 뒤에는 동사원형을 씁니다. may suggest는 결과가 관계를 암시할 수 있다는 신중한 표현입니다.|조동사 may 뒤에는 원형 suggest를 씁니다.|복수 findings에 맞추어 appear라고 합니다.|단수 it의 현재 동사는 proves입니다. 주장에 대한 신중함과 별도로 수 일치를 지켜야 합니다.|may 뒤의 동사원형 suggest가 맞습니다.|suggests는 3인칭 단수 현재형이며 may 뒤에는 쓰지 않습니다.|suggested는 과거형·분사형이므로 may 뒤의 원형 자리에 맞지 않습니다.|suggesting은 현재분사이며 may 바로 뒤의 본동사 원형 자리를 채우지 못합니다.
cohesion-reference|Mina likes tea, and Joon do too.|I prefer the blue ones. (one blue shirt만을 가리킬 때)|This results show a change.|Mina enjoys jazz, and Joon ___ too.|does|is|has|can|앞 문장의 현재 일반동사 enjoys를 반복하지 않고 does로 대신합니다. Joon은 3인칭 단수입니다.|Joon에 맞는 대용 조동사는 does입니다.|단수 shirt 한 개를 대신하면 the blue one입니다. ones는 복수 사물을 대신합니다.|복수 results를 가리키는 지시어는 These입니다.|현재 일반동사를 3인칭 단수 주어에 맞추어 대신하는 does입니다.|앞의 enjoys는 be동사가 아니므로 is로 대신하지 않습니다.|앞 문장은 현재완료가 아니므로 has로 동사구를 대신할 수 없습니다.|can은 능력·가능이라는 새 의미를 더하며 앞 동사 enjoys를 단순히 대신하지 않습니다.
`.trim().split('\n');
function rotateMode(prompt:string,options:string[],answer:number,explanation:string,reasons:string[],offset:number){const n=offset%options.length;return{prompt,options:[...options.slice(n),...options.slice(0,n)],answer:(answer-n+options.length)%options.length,explanation,optionExplanations:[...reasons.slice(n),...reasons.slice(0,n)]};}
newExampleRows.forEach((row,index)=>{
 const values=row.split('|');if(values.length!==17)throw new Error(`Grammar example row has ${values.length} fields: ${values[0]}`);
 const[id,bad1,bad2,bad3,prompt,a,b,c,d,explanation,r1,r2,r3,ra,rb,rc,rd]=values;
 const topic=englishGrammarTopics.find(t=>t.id===`en-grammar-${id}`);if(!topic?.examples||topic.examples.length<3)throw new Error(`Missing grammar topic ${id}`);
 const good=topic.examples.slice(0,3);
 const wrong=[bad1,bad2,bad3],wrongReasons=[r1,r2,r3];
 const goodReason=(i:number)=>`올바른 문장입니다. ${good[i].translation} ${topic.summary}`;
 const modes={
  incorrect:rotateMode('표준 영어 문법에 맞지 않는 문장을 고르세요.',[bad1,...good.map(e=>e.text)],0,explanation,[r1,...good.map((_,i)=>goodReason(i))],index),
  correct:rotateMode('표준 영어 문법에 맞는 문장을 고르세요.',[good[0].text,...wrong],0,explanation,[goodReason(0),...wrongReasons],index+1),
  form:rotateMode(prompt,[a,b,c,d],0,explanation,[ra,rb,rc,rd],index+2)
 };
 englishGrammarQuestions.push({id:`en-q-grammar-v2-${id}`,subject:'english',section:'영어문법',group:topic.group,level:topic.level,topicId:topic.id,quizKind:'example',provenance:'original',...modes.form,modes});
});
function conceptualMode(topic:Topic,otherTopics:Topic[],variant:number,direction:'term'|'meaning',offset:number){
 const descriptions=(item:Topic)=>variant===0?item.summary:item.explanation[1];
 const clue=(variant===0?topic.summary:topic.explanation[0]).split(topic.title).join('이 문법 개념');
 const options=direction==='term'?[topic.title,...otherTopics.map(t=>t.title)]:[descriptions(topic),...otherTopics.map(descriptions)];
 const prompt=direction==='term'?`다음 설명에 해당하는 문법 개념은 무엇인가요?\n${clue}`:`‘${topic.title}’의 핵심 규칙으로 알맞은 설명을 고르세요.`;
 const explanation=`${topic.title}: ${topic.summary} ${topic.explanation[variant]}`;
 const reasons=[`정답입니다. ${topic.title}의 규칙입니다. ${topic.explanation[variant]}`,...otherTopics.map(t=>`이 보기는 ‘${t.title}’에 관한 내용입니다. ${t.summary} 이 문제에서 묻는 ‘${topic.title}’은 ${topic.summary}`)];
 return rotateMode(prompt,options,0,explanation,reasons,offset);
}
englishGrammarTopics.forEach((topic,index)=>{
 const sameLevel=englishGrammarTopics.filter(t=>t.id!==topic.id&&t.level===topic.level);
 const others=[...sameLevel,...englishGrammarTopics.filter(t=>t.id!==topic.id&&t.level!==topic.level)];
 for(let variant=0;variant<2;variant++){
  const selected=[0,1,2].map(n=>others[(index+variant*3+n)%others.length]);
  const modes={term:conceptualMode(topic,selected,variant,'term',index+variant),meaning:conceptualMode(topic,selected,variant,'meaning',index+variant+1)};
  englishGrammarConceptQuestions.push({id:`en-q-grammar-concept-${topic.id}-${variant+1}`,subject:'english',section:'영어문법',group:topic.group,level:topic.level,topicId:topic.id,quizKind:'concept',provenance:'original',...modes.term,modes});
 }
});
