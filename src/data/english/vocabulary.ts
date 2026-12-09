import type {Topic,Level} from '../../types';
import {englishWordTopics} from '../englishWords';
import {specializedExtra} from './specialized-extra';
export const englishVocabulary:Topic[]=[...englishWordTopics,...specializedExtra];
const reference={title:'Cambridge Dictionary · 뜻·문형·사용역 확인',url:'https://dictionary.cambridge.org/'};
function add(group:string,level:Level,domain:string,raw:string){for(const line of raw.trim().split('\n')){const [title,summary,syn,a,b]=line.split('|');if(!title||!summary||!a||!b)throw new Error('Invalid vocabulary entry: '+line);if(englishVocabulary.some(t=>t.group===group&&t.title.toLowerCase()===title.toLowerCase()))throw new Error('Duplicate vocabulary: '+group+' '+title);const examples=[a,b].map(s=>{const [text,translation]=s.split('~');if(!text||!translation)throw new Error('Missing example: '+title);return {text,translation};});englishVocabulary.push({id:`en-v2-${group}-${title.toLowerCase().replace(/[^a-z0-9]+/g,'-')}`,subject:'english',section:'영단어',group,title,summary,level,kind:'word',tags:[domain],synonyms:syn?syn.split(','):[],explanation:[summary],examples,sources:[reference]});}}
add('기본단어',1,'사람·집·일상',`
family|가족|household|My family eats dinner together.~우리 가족은 함께 저녁을 먹는다.|Her family lives nearby.~그녀의 가족은 근처에 산다.
parent|부모 한 사람|mother,father|A parent must sign this form.~부모 한 분이 이 양식에 서명해야 한다.|Each parent received a letter.~각 학부모가 편지를 받았다.
child|아이|youngster|The child is drawing a tree.~아이가 나무를 그리고 있다.|Every child needs care.~모든 아이는 돌봄이 필요하다.
brother|형제 중 남자|male sibling|My brother plays the guitar.~내 형은 기타를 친다.|Her brother is younger than mine.~그녀의 남동생은 내 남동생보다 어리다.
sister|형제 중 여자|female sibling|My sister studies science.~내 누나는 과학을 공부한다.|I share a room with my sister.~나는 여동생과 방을 함께 쓴다.
grandparent|조부모 한 사람||My grandparent lives in the countryside.~내 조부모님 한 분은 시골에 사신다.|A grandparent came to the school event.~조부모님 한 분이 학교 행사에 오셨다.
cousin|사촌||My cousin visits every summer.~내 사촌은 여름마다 찾아온다.|I played chess with my cousin.~나는 사촌과 체스를 두었다.
neighbor|이웃|neighbour|Our neighbor grows flowers.~우리 이웃은 꽃을 기른다.|I helped a neighbor carry groceries.~나는 이웃이 식료품을 나르도록 도왔다.
friend|친구|companion|A friend lent me this book.~친구가 이 책을 빌려주었다.|We became friends at school.~우리는 학교에서 친구가 되었다.
guest|손님, 초대받은 사람|visitor|The guest arrived early.~손님이 일찍 도착했다.|We prepared tea for our guests.~우리는 손님들에게 줄 차를 준비했다.
stranger|모르는 사람|unknown person|A stranger asked for directions.~모르는 사람이 길을 물었다.|Do not share your password with strangers.~모르는 사람들에게 비밀번호를 알려주지 마라.
adult|성인|grown-up|An adult must accompany the children.~성인이 아이들과 동행해야 한다.|This ticket is for one adult.~이 표는 성인 한 명용이다.
baby|아기|infant|The baby is sleeping.~아기가 자고 있다.|She held the baby gently.~그녀는 아기를 부드럽게 안았다.
teenager|십 대 청소년|teen|The teenager volunteers at a library.~그 청소년은 도서관에서 봉사한다.|Many teenagers enjoy team sports.~많은 청소년은 단체 운동을 즐긴다.
person|사람 한 명|individual|Only one person can enter.~한 사람만 들어갈 수 있다.|She is a patient person.~그녀는 인내심 있는 사람이다.
name|이름||Write your name here.~여기에 이름을 써라.|I forgot the street name.~나는 거리 이름을 잊었다.
age|나이|years of life|What is the minimum age?~최소 나이는 얼마인가요?|Children of every age joined.~모든 나이의 아이들이 참여했다.
birthday|생일||Her birthday is in March.~그녀의 생일은 삼월이다.|We baked a cake for his birthday.~우리는 그의 생일에 케이크를 구웠다.
home|집, 생활하는 곳|residence|I stayed home today.~나는 오늘 집에 있었다.|Our home is near a park.~우리 집은 공원 근처이다.
house|주택, 집 건물|dwelling|Their house has a red roof.~그들의 집은 지붕이 빨갛다.|We painted the house last year.~우리는 작년에 집을 칠했다.
apartment|아파트의 한 주거 공간|flat|She rents a small apartment.~그녀는 작은 아파트에 세 들어 산다.|Our apartment is on the third floor.~우리 아파트는 삼 층에 있다.
room|방, 공간|space|This room gets morning sunlight.~이 방은 아침 햇빛이 든다.|There is room for another chair.~의자 하나를 더 놓을 공간이 있다.
kitchen|주방||The kitchen smells of bread.~주방에서 빵 냄새가 난다.|I left the cups in the kitchen.~나는 컵들을 주방에 두었다.
bathroom|욕실, 화장실|restroom|The bathroom is upstairs.~화장실은 위층에 있다.|Please clean the bathroom floor.~욕실 바닥을 청소해 주세요.
bedroom|침실||My bedroom faces the garden.~내 침실은 정원을 향한다.|Keep shoes outside the bedroom.~침실 밖에 신발을 두어라.
living room|거실|sitting room|We watch films in the living room.~우리는 거실에서 영화를 본다.|The living room has two windows.~거실에는 창문 두 개가 있다.
floor|바닥, 층|ground surface,story|The floor is wet.~바닥이 젖었다.|Our classroom is on the second floor.~우리 교실은 이 층에 있다.
ceiling|천장||A lamp hangs from the ceiling.~등이 천장에 매달려 있다.|The ceiling needs fresh paint.~천장을 새로 칠해야 한다.
wall|벽||A map covers the wall.~지도가 벽을 덮고 있다.|We leaned the bicycle against the wall.~우리는 자전거를 벽에 기대었다.
roof|지붕||Snow covered the roof.~눈이 지붕을 덮었다.|Workers repaired the damaged roof.~작업자들이 손상된 지붕을 고쳤다.
window|창문||Open the window for fresh air.~신선한 공기가 들어오게 창문을 열어라.|Rain tapped against the window.~비가 창문을 두드렸다.
door|문|entrance|Please close the door softly.~문을 살며시 닫아 주세요.|Someone knocked on the door.~누군가 문을 두드렸다.
gate|대문, 출입문|entrance|The school gate opens at eight.~학교 교문은 여덟 시에 열린다.|Wait beside the front gate.~정문 옆에서 기다려라.
stairs|계단|steps|Take the stairs to the library.~계단으로 도서관에 가라.|Be careful on the narrow stairs.~좁은 계단에서 조심해라.
elevator|엘리베이터|lift|The elevator stops on every floor.~엘리베이터는 모든 층에 선다.|We waited for the elevator.~우리는 엘리베이터를 기다렸다.
balcony|발코니||We grow herbs on the balcony.~우리는 발코니에서 허브를 기른다.|The balcony overlooks the street.~발코니에서 거리가 내려다보인다.
garden|정원||Butterflies visit our garden.~나비들이 우리 정원을 찾아온다.|We planted beans in the garden.~우리는 정원에 콩을 심었다.
yard|마당|courtyard|The dog is in the yard.~개가 마당에 있다.|Leaves covered the front yard.~낙엽이 앞마당을 덮었다.
garage|차고||The car is in the garage.~차는 차고에 있다.|We store tools in the garage.~우리는 차고에 도구를 보관한다.
key|열쇠||I found the key under the mat.~나는 매트 아래에서 열쇠를 찾았다.|This key opens the back door.~이 열쇠는 뒷문을 연다.
lock|자물쇠; 잠그다|fastener,secure|The lock is broken.~자물쇠가 고장 났다.|Lock the door before leaving.~떠나기 전에 문을 잠가라.
table|탁자|desk|Put the plates on the table.~접시들을 탁자에 놓아라.|We sat around a wooden table.~우리는 나무 탁자 주위에 앉았다.
chair|의자|seat|Pull up a chair.~의자를 가져와 앉아라.|This chair is comfortable.~이 의자는 편안하다.
desk|책상|worktable|My desk faces the window.~내 책상은 창문을 향한다.|Keep your desk tidy.~책상을 깔끔하게 정리해라.
bed|침대||The cat sleeps on my bed.~고양이는 내 침대에서 잔다.|I made the bed this morning.~나는 오늘 아침 침대를 정리했다.
pillow|베개|cushion|This pillow is too soft.~이 베개는 너무 부드럽다.|She put a pillow behind her back.~그녀는 등 뒤에 베개를 받쳤다.
blanket|담요|cover|Take a blanket; it may get cold.~추워질 수 있으니 담요를 가져가라.|The baby was wrapped in a blanket.~아기는 담요에 싸여 있었다.
sheet|침대 시트, 얇은 한 장||We changed the bed sheet.~우리는 침대 시트를 갈았다.|Take one sheet of paper.~종이를 한 장 가져가라.
sofa|소파|couch|He fell asleep on the sofa.~그는 소파에서 잠들었다.|The sofa seats three people.~그 소파에는 세 명이 앉을 수 있다.
shelf|선반||Put the dictionary on the shelf.~사전을 선반에 놓아라.|The top shelf is empty.~맨 위 선반은 비어 있다.
drawer|서랍||The scissors are in the drawer.~가위는 서랍 안에 있다.|She opened the bottom drawer.~그녀는 맨 아래 서랍을 열었다.
closet|옷장|wardrobe|Hang your coat in the closet.~외투를 옷장에 걸어라.|Our closet needs more shelves.~우리 옷장에는 선반이 더 필요하다.
mirror|거울||Check your collar in the mirror.~거울로 옷깃을 확인해라.|The mirror reflects the garden.~거울에 정원이 비친다.
lamp|등, 램프|light|Turn on the desk lamp.~책상 등을 켜라.|The lamp needs a new bulb.~그 등에는 새 전구가 필요하다.
clock|시계||The clock shows half past three.~시계는 세 시 반을 가리킨다.|Our kitchen clock is slow.~우리 주방 시계는 늦게 간다.
carpet|카펫|rug|We vacuumed the carpet.~우리는 카펫을 진공청소기로 청소했다.|The carpet keeps the floor warm.~카펫은 바닥을 따뜻하게 해 준다.
curtain|커튼|drape|Draw the curtain before sleeping.~자기 전에 커튼을 쳐라.|A breeze moved the curtain.~산들바람이 커튼을 흔들었다.
towel|수건||Dry your hands with a towel.~수건으로 손을 닦아라.|We need a clean towel.~우리는 깨끗한 수건이 필요하다.
soap|비누||Wash your hands with soap.~비누로 손을 씻어라.|This soap has no perfume.~이 비누는 향료가 없다.
toothbrush|칫솔||Replace your toothbrush regularly.~칫솔을 정기적으로 바꿔라.|I packed a toothbrush for the trip.~나는 여행용 칫솔을 챙겼다.
toothpaste|치약||Put toothpaste on the brush.~칫솔에 치약을 짜라.|We have run out of toothpaste.~치약이 다 떨어졌다.
comb|빗; 빗다||Use a comb on your hair.~머리에 빗을 사용해라.|I comb my hair before school.~나는 학교에 가기 전에 머리를 빗는다.
brush|솔, 붓; 솔질하다||Clean the boots with a brush.~솔로 부츠를 닦아라.|Brush your teeth before bed.~자기 전에 이를 닦아라.
bucket|양동이|pail|Fill the bucket with water.~양동이에 물을 채워라.|We carried sand in a bucket.~우리는 양동이로 모래를 날랐다.
broom|빗자루||Use a broom to sweep the floor.~빗자루로 바닥을 쓸어라.|The broom is behind the door.~빗자루는 문 뒤에 있다.
trash|쓰레기|rubbish,garbage|Put the trash in the bin.~쓰레기를 쓰레기통에 넣어라.|We picked up trash along the river.~우리는 강변의 쓰레기를 주웠다.
bin|통, 쓰레기통|container|The recycling bin is outside.~재활용 통은 밖에 있다.|Empty the bin after class.~수업 후에 쓰레기통을 비워라.
basket|바구니||She carried apples in a basket.~그녀는 바구니로 사과를 날랐다.|Put dirty clothes in the basket.~더러운 옷은 바구니에 넣어라.
box|상자|carton|The shoes came in a box.~신발은 상자에 담겨 왔다.|Label each box before moving.~이사 전에 각 상자에 표시해라.
bag|가방, 봉지|sack|My bag is full of books.~내 가방에는 책이 가득하다.|Bring a reusable shopping bag.~재사용할 수 있는 장바구니를 가져가라.
bottle|병||Fill your bottle before hiking.~등산 전에 병에 물을 채워라.|The bottle is made of glass.~그 병은 유리로 만들어졌다.
cup|컵, 잔||She poured tea into a cup.~그녀는 컵에 차를 따랐다.|This cup has a broken handle.~이 컵은 손잡이가 깨졌다.
glass|유리; 유리잔||The window is made of glass.~창문은 유리로 만들어졌다.|He drank a glass of water.~그는 물 한 잔을 마셨다.
plate|접시||Place the bread on a plate.~빵을 접시에 놓아라.|The plate is still hot.~접시가 아직 뜨겁다.
bowl|그릇, 사발||I ate a bowl of soup.~나는 수프 한 그릇을 먹었다.|Mix the eggs in a bowl.~그릇에서 달걀을 섞어라.
spoon|숟가락||Stir the soup with a spoon.~숟가락으로 수프를 저어라.|The child dropped her spoon.~아이가 숟가락을 떨어뜨렸다.
fork|포크||Use a fork for the salad.~샐러드는 포크로 먹어라.|Place the fork beside the plate.~포크를 접시 옆에 놓아라.
knife|칼||Cut the bread with a knife.~칼로 빵을 잘라라.|Keep the knife away from children.~아이들이 칼에 닿지 않게 해라.
chopsticks|젓가락||I can use chopsticks.~나는 젓가락을 쓸 수 있다.|These chopsticks are made of wood.~이 젓가락은 나무로 만들어졌다.
pan|납작한 요리 냄비, 팬||Heat the oil in a pan.~팬에서 기름을 데워라.|The pan has a long handle.~그 팬은 손잡이가 길다.
pot|깊은 냄비, 화분||The pot is full of soup.~냄비에 수프가 가득하다.|We planted basil in a pot.~우리는 화분에 바질을 심었다.
oven|오븐||Put the bread in the oven.~빵을 오븐에 넣어라.|The oven is already hot.~오븐은 이미 뜨겁다.
stove|가스레인지 등 조리용 가열 기구||Turn off the stove.~레인지를 꺼라.|A pot is on the stove.~레인지 위에 냄비가 있다.
refrigerator|냉장고|fridge|Keep the milk in the refrigerator.~우유는 냉장고에 보관해라.|The refrigerator door is open.~냉장고 문이 열려 있다.
freezer|냉동고||Store the fish in the freezer.~생선을 냉동고에 보관해라.|There is ice cream in the freezer.~냉동고에 아이스크림이 있다.
sink|싱크대, 세면대||Wash the dishes in the sink.~싱크대에서 접시를 씻어라.|The sink is blocked.~싱크대가 막혔다.
faucet|수도꼭지|tap|Turn off the faucet after washing.~씻은 뒤 수도꼭지를 잠가라.|The faucet is leaking.~수도꼭지에서 물이 샌다.
shower|샤워, 소나기||I take a shower after practice.~나는 연습 후 샤워한다.|A short shower cooled the street.~짧은 소나기가 거리를 식혔다.
bath|목욕, 욕조||The child is taking a bath.~아이가 목욕하고 있다.|Fill the bath with warm water.~욕조에 따뜻한 물을 채워라.
laundry|세탁물, 세탁||I do the laundry on Sundays.~나는 일요일에 빨래한다.|Hang the laundry outside.~세탁물을 밖에 널어라.
electricity|전기||The storm cut off the electricity.~폭풍 때문에 전기가 끊겼다.|Turn off lights to save electricity.~전기를 아끼려면 불을 꺼라.
battery|배터리, 전지||The phone battery is low.~휴대폰 배터리가 얼마 남지 않았다.|This toy needs a new battery.~이 장난감에는 새 전지가 필요하다.
button|단추, 누름 버튼||Press the green button.~초록색 버튼을 눌러라.|A button came off my coat.~외투의 단추가 떨어졌다.
handle|손잡이; 다루다||Hold the pan by its handle.~손잡이를 잡고 팬을 들어라.|Handle the glass carefully.~유리를 조심해서 다뤄라.
wire|전선, 철사||Do not touch the exposed wire.~노출된 전선을 만지지 마라.|We used wire to support the plant.~우리는 철사로 식물을 받쳤다.
rope|밧줄|cord|Tie the boat with a rope.~밧줄로 배를 묶어라.|The children pulled the rope together.~아이들이 함께 밧줄을 당겼다.
cloth|천||Wipe the table with a damp cloth.~젖은 천으로 탁자를 닦아라.|This cloth is made of cotton.~이 천은 면으로 만들어졌다.
needle|바늘||Thread the needle carefully.~바늘에 조심히 실을 꿰어라.|She repaired the shirt with a needle.~그녀는 바늘로 셔츠를 수선했다.
thread|실||The red thread is on the shelf.~빨간 실은 선반에 있다.|Pull the thread through the needle.~실을 바늘귀로 통과시켜라.
scissors|가위||Use scissors to cut the paper.~종이를 자를 때 가위를 써라.|These scissors are too blunt.~이 가위는 너무 무디다.
`);
add('기본단어',1,'음식·장소·자연',`
breakfast|아침 식사||I eat breakfast at seven.~나는 일곱 시에 아침을 먹는다.|Breakfast is ready.~아침 식사가 준비되었다.
lunch|점심 식사||We brought lunch from home.~우리는 집에서 점심을 가져왔다.|Let's meet after lunch.~점심 후에 만나자.
dinner|저녁 식사, 하루의 주요 식사||She cooked dinner for us.~그녀는 우리에게 저녁을 만들어 주었다.|Dinner starts at six.~저녁 식사는 여섯 시에 시작한다.
meal|식사 한 끼||We shared a simple meal.~우리는 소박한 식사를 함께했다.|This meal contains fresh vegetables.~이 식사에는 신선한 채소가 들어 있다.
snack|간식||Bring a snack for the journey.~여행에 먹을 간식을 가져가라.|Fruit makes a convenient snack.~과일은 먹기 편한 간식이다.
bread|빵||The bread smells wonderful.~빵 냄새가 좋다.|Cut the bread into slices.~빵을 얇게 썰어라.
rice|쌀, 밥||We eat rice with vegetables.~우리는 채소와 밥을 먹는다.|Wash the rice before cooking.~쌀을 짓기 전에 씻어라.
noodle|면 한 가닥; 복수로 면 요리||A noodle fell from my chopsticks.~면 한 가닥이 젓가락에서 떨어졌다.|The noodles are in the soup.~면이 국물에 들어 있다.
potato|감자||Bake the potato until soft.~감자가 부드러워질 때까지 구워라.|We grew potatoes behind the house.~우리는 집 뒤에서 감자를 길렀다.
carrot|당근||Cut the carrot into small pieces.~당근을 작은 조각으로 잘라라.|The rabbit ate a carrot.~토끼가 당근을 먹었다.
onion|양파||Chop the onion for the sauce.~소스용 양파를 다져라.|Cooking the onion makes it sweeter.~양파를 익히면 더 달아진다.
tomato|토마토||The tomato is ripe.~토마토가 익었다.|Add tomatoes to the salad.~샐러드에 토마토를 넣어라.
cucumber|오이||Slice the cucumber thinly.~오이를 얇게 썰어라.|This cucumber tastes fresh.~이 오이는 신선한 맛이 난다.
cabbage|양배추, 배추류||Wash the cabbage leaves.~양배추 잎을 씻어라.|The soup contains cabbage.~수프에는 양배추가 들어 있다.
lettuce|상추, 양상추||Put lettuce in the sandwich.~샌드위치에 상추를 넣어라.|Lettuce grows quickly in spring.~상추는 봄에 빨리 자란다.
garlic|마늘||Crush the garlic with a knife.~칼로 마늘을 으깨라.|The sauce has a strong garlic flavor.~소스에 마늘 맛이 강하다.
pepper|후추, 고추류||Add a little black pepper.~검은 후추를 조금 넣어라.|She sliced a red pepper.~그녀는 빨간 피망을 썰었다.
bean|콩||We planted beans in rows.~우리는 콩을 줄지어 심었다.|This soup contains white beans.~이 수프에는 흰콩이 들어 있다.
pea|완두콩||A pea rolled off the plate.~완두콩 하나가 접시에서 굴러 떨어졌다.|Add peas near the end of cooking.~요리가 끝날 무렵 완두콩을 넣어라.
corn|옥수수||The farmer grows corn.~농부는 옥수수를 기른다.|We ate grilled corn.~우리는 구운 옥수수를 먹었다.
mushroom|버섯||She added mushrooms to the sauce.~그녀는 소스에 버섯을 넣었다.|Do not eat an unknown wild mushroom.~모르는 야생 버섯을 먹지 마라.
apple|사과||I packed an apple for lunch.~나는 점심에 먹을 사과를 챙겼다.|The apple tree has flowers.~사과나무에 꽃이 피었다.
banana|바나나||Peel the banana before eating.~먹기 전에 바나나 껍질을 벗겨라.|A banana is in my bag.~가방에 바나나가 있다.
orange|오렌지; 주황색||She peeled an orange.~그녀는 오렌지 껍질을 벗겼다.|The evening sky turned orange.~저녁 하늘이 주황색으로 변했다.
lemon|레몬||Add lemon juice to the water.~물에 레몬즙을 넣어라.|The lemon tastes sour.~레몬은 신맛이 난다.
grape|포도알||A grape fell onto the floor.~포도알 하나가 바닥에 떨어졌다.|Wash the grapes before serving.~내놓기 전에 포도를 씻어라.
strawberry|딸기||The strawberry is sweet.~딸기가 달다.|We picked strawberries at a farm.~우리는 농장에서 딸기를 땄다.
peach|복숭아||This peach is soft and ripe.~이 복숭아는 부드럽게 익었다.|Remove the stone from the peach.~복숭아에서 씨를 빼라.
pear|배||She cut a pear into quarters.~그녀는 배를 네 조각으로 잘랐다.|The pear tree grows near the gate.~배나무는 대문 근처에서 자란다.
watermelon|수박||We shared a watermelon after lunch.~우리는 점심 후 수박을 나눠 먹었다.|The watermelon is heavy.~수박은 무겁다.
meat|고기||Keep raw meat separate from other food.~생고기는 다른 음식과 분리해라.|This dish contains no meat.~이 요리에는 고기가 없다.
beef|소고기||The stew contains beef.~스튜에 소고기가 들어 있다.|Slice the beef thinly.~소고기를 얇게 썰어라.
pork|돼지고기||Cook the pork thoroughly.~돼지고기를 충분히 익혀라.|We ordered pork with vegetables.~우리는 채소를 곁들인 돼지고기를 주문했다.
chicken|닭, 닭고기||A chicken is walking across the yard.~닭이 마당을 가로질러 걷고 있다.|We had roast chicken for dinner.~우리는 저녁에 구운 닭고기를 먹었다.
fish|물고기, 생선||Fish swim below the bridge.~물고기들이 다리 아래에서 헤엄친다.|We cooked fish for lunch.~우리는 점심으로 생선을 요리했다.
egg|달걀, 알||Crack the egg into a bowl.~달걀을 깨서 그릇에 넣어라.|The bird laid an egg.~새가 알을 낳았다.
milk|우유||Keep milk cold.~우유는 차갑게 보관해라.|She poured milk into her cereal.~그녀는 시리얼에 우유를 부었다.
cheese|치즈||Put cheese on the bread.~빵에 치즈를 올려라.|This cheese has a mild flavor.~이 치즈는 맛이 순하다.
yogurt|요거트||I eat yogurt with fruit.~나는 과일과 요거트를 먹는다.|Choose plain yogurt if you prefer.~원한다면 무가당 요거트를 골라라.
butter|버터||Spread butter on the toast.~토스트에 버터를 발라라.|The butter melted in the pan.~버터가 팬에서 녹았다.
flour|밀가루 등 곡물 가루||Add flour slowly.~가루를 천천히 넣어라.|We used flour to make bread.~우리는 빵을 만들 때 밀가루를 썼다.
sugar|설탕||There is sugar in this drink.~이 음료에는 설탕이 있다.|Pass me the sugar, please.~설탕을 건네주세요.
salt|소금||The soup needs a little salt.~수프에 소금이 조금 필요하다.|Salt dissolves in water.~소금은 물에 녹는다.
oil|기름||Heat the oil gently.~기름을 약하게 데워라.|A little oil keeps the food from sticking.~기름을 조금 넣으면 음식이 달라붙지 않는다.
soup|수프, 국||The soup is hot.~국이 뜨겁다.|We made soup from leftover vegetables.~우리는 남은 채소로 수프를 만들었다.
salad|샐러드||The salad has fresh tomatoes.~샐러드에 신선한 토마토가 있다.|Mix the salad before serving.~내놓기 전에 샐러드를 섞어라.
sauce|소스, 양념장||Serve the sauce on the side.~소스를 따로 내어라.|The sauce tastes slightly sweet.~소스는 조금 달다.
juice|주스, 즙||I squeezed juice from an orange.~나는 오렌지에서 즙을 짰다.|Would you like water or juice?~물과 주스 중 무엇을 마시겠니?
tea|차||We drank tea after dinner.~우리는 저녁 후 차를 마셨다.|Let the tea cool first.~차를 먼저 식혀라.
coffee|커피||She drinks coffee without sugar.~그녀는 설탕 없이 커피를 마신다.|The cafe serves fresh coffee.~그 카페는 신선한 커피를 낸다.
water|물||Plants need water.~식물은 물이 필요하다.|Fill the bottle with water.~병에 물을 채워라.
park|공원; 주차하다||We walked through the park.~우리는 공원을 걸었다.|Park your bicycle here.~여기에 자전거를 세워라.
school|학교||The school has a large library.~그 학교에는 큰 도서관이 있다.|She walks to school.~그녀는 학교에 걸어간다.
library|도서관||Return the book to the library.~책을 도서관에 돌려줘라.|The library is quiet today.~도서관은 오늘 조용하다.
hospital|병원||The hospital is near the station.~병원은 역 근처이다.|We visited our uncle in hospital.~우리는 입원한 삼촌을 방문했다.
clinic|진료소, 의원||The clinic opens at nine.~의원은 아홉 시에 연다.|She made an appointment at the clinic.~그녀는 의원에 예약했다.
pharmacy|약국||There is a pharmacy next door.~옆에 약국이 있다.|Ask the pharmacy about opening hours.~약국에 영업시간을 물어봐라.
market|시장||The market sells fresh fruit.~그 시장은 신선한 과일을 판다.|We visit the market on Saturdays.~우리는 토요일에 시장에 간다.
store|상점; 보관하다|shop|The store closes at eight.~상점은 여덟 시에 닫는다.|Store the rice in a dry place.~쌀을 건조한 곳에 보관해라.
supermarket|슈퍼마켓||We bought groceries at the supermarket.~우리는 슈퍼마켓에서 식료품을 샀다.|The supermarket is across the road.~슈퍼마켓은 길 건너에 있다.
restaurant|음식점||This restaurant serves Korean food.~이 음식점은 한국 음식을 낸다.|We booked a table at the restaurant.~우리는 음식점에 자리를 예약했다.
cafe|카페||The cafe has outdoor tables.~카페에는 야외 탁자가 있다.|We met at a quiet cafe.~우리는 조용한 카페에서 만났다.
station|역, 정거장||The station is ten minutes away.~역은 십 분 거리에 있다.|Meet me outside the station.~역 밖에서 만나자.
airport|공항||We arrived at the airport early.~우리는 공항에 일찍 도착했다.|A bus connects the airport to the city.~버스가 공항과 도심을 연결한다.
bank|은행; 강둑||The bank opens on weekdays.~은행은 평일에 문을 연다.|We sat on the river bank.~우리는 강둑에 앉았다.
post office|우체국||I sent a parcel at the post office.~나는 우체국에서 소포를 보냈다.|The post office is beside the bank.~우체국은 은행 옆에 있다.
museum|박물관, 미술관||The museum displays old tools.~박물관은 옛 도구를 전시한다.|Entry to the museum is free today.~박물관은 오늘 무료입장이다.
theater|극장|theatre|The theater has comfortable seats.~그 극장에는 편안한 좌석이 있다.|We arrived before the theater opened.~우리는 극장이 열기 전에 도착했다.
cinema|영화관||The cinema is showing a documentary.~영화관에서 다큐멘터리를 상영한다.|We went to the cinema on Friday.~우리는 금요일에 영화관에 갔다.
stadium|경기장||The stadium was full of fans.~경기장은 팬들로 가득했다.|The players entered the stadium.~선수들이 경기장으로 들어갔다.
field|들판, 경기장||Cows graze in the field.~소들이 들판에서 풀을 뜯는다.|The football field is muddy.~축구장이 진흙투성이다.
road|도로, 길||The road is narrow.~도로가 좁다.|Look both ways before crossing the road.~도로를 건너기 전에 양쪽을 보아라.
street|거리||Our street has many trees.~우리 거리에는 나무가 많다.|The shop is across the street.~가게는 길 건너에 있다.
sidewalk|보도, 인도|pavement|Walk on the sidewalk.~인도로 걸어라.|Snow covered the sidewalk.~눈이 인도를 덮었다.
bridge|다리||The bridge crosses the river.~다리가 강을 가로지른다.|We stopped near the old bridge.~우리는 오래된 다리 근처에서 멈췄다.
tunnel|터널||The train entered a tunnel.~기차가 터널에 들어갔다.|A tunnel runs beneath the hill.~언덕 아래로 터널이 뻗어 있다.
corner|모퉁이, 구석||Turn left at the corner.~모퉁이에서 왼쪽으로 돌아라.|A small desk stands in the corner.~구석에 작은 책상이 있다.
town|소도시, 마을||The town is near the coast.~그 마을은 해안 근처이다.|We explored the old town.~우리는 구시가지를 둘러보았다.
city|도시||The city has many museums.~그 도시에는 박물관이 많다.|Buses connect different parts of the city.~버스가 도시의 여러 지역을 잇는다.
village|마을|hamlet|The village has one school.~마을에는 학교가 하나 있다.|My grandparents live in a small village.~조부모님은 작은 마을에 사신다.
country|국가; 시골||Which country would you like to visit?~어느 나라를 방문하고 싶니?|They moved from the city to the country.~그들은 도시에서 시골로 이사했다.
island|섬||A ferry takes visitors to the island.~연락선이 방문객을 섬으로 데려간다.|The island has several beaches.~그 섬에는 해변이 여러 개 있다.
beach|해변||We collected shells on the beach.~우리는 해변에서 조개껍데기를 모았다.|Keep the beach clean.~해변을 깨끗하게 유지해라.
ocean|대양, 바다||The ocean looked calm.~바다가 잔잔해 보였다.|Plastic can harm life in the ocean.~플라스틱은 해양 생물에 해를 줄 수 있다.
river|강||The river flows through the city.~강이 도시를 흐른다.|We walked beside the river.~우리는 강 옆을 걸었다.
lake|호수||The lake reflects the mountains.~호수에 산이 비친다.|Birds gather near the lake.~새들이 호수 근처에 모인다.
stream|시내, 작은 하천||A stream flows behind the house.~집 뒤로 시내가 흐른다.|We crossed the shallow stream.~우리는 얕은 시내를 건넜다.
mountain|산||Clouds covered the mountain.~구름이 산을 덮었다.|We climbed a mountain on Sunday.~우리는 일요일에 산을 올랐다.
hill|언덕||The school is on a hill.~학교는 언덕 위에 있다.|We walked down the hill.~우리는 언덕을 내려갔다.
forest|숲|woodland|The forest is home to many birds.~숲에는 많은 새가 산다.|Stay on the path in the forest.~숲에서는 길을 벗어나지 마라.
tree|나무||We planted a tree in spring.~우리는 봄에 나무를 심었다.|The tree provides shade.~나무가 그늘을 제공한다.
leaf|잎||A leaf floated on the water.~잎 하나가 물에 떠 있었다.|The leaves turn yellow in autumn.~잎들은 가을에 노랗게 변한다.
flower|꽃||The flower opens in sunlight.~꽃은 햇빛에서 핀다.|She put flowers in a vase.~그녀는 꽃을 꽃병에 꽂았다.
grass|풀, 잔디||The grass is wet with dew.~풀이 이슬에 젖어 있다.|Do not walk on the new grass.~새로 심은 잔디를 밟지 마라.
seed|씨앗||Plant the seed in moist soil.~씨앗을 촉촉한 흙에 심어라.|Birds ate the scattered seeds.~새들이 흩어진 씨앗을 먹었다.
soil|흙, 토양||The soil is dry.~흙이 말랐다.|Healthy soil helps plants grow.~건강한 토양은 식물의 성장을 돕는다.
rock|바위, 암석||A large rock blocked the path.~큰 바위가 길을 막았다.|We sat on a flat rock.~우리는 평평한 바위에 앉았다.
sand|모래||The children built a castle from sand.~아이들은 모래로 성을 만들었다.|Sand got into my shoes.~신발에 모래가 들어갔다.
sky|하늘||The sky is clear tonight.~오늘 밤 하늘이 맑다.|We watched birds cross the sky.~우리는 새들이 하늘을 가로지르는 것을 보았다.
cloud|구름||A dark cloud covered the sun.~검은 구름이 해를 가렸다.|There are few clouds today.~오늘은 구름이 거의 없다.
`);
add('기본단어',1,'성질·감정·비교',`
happy|행복한, 기쁜|glad,pleased|I am happy to see you.~너를 만나서 기쁘다.|The children look happy.~아이들이 행복해 보인다.
sad|슬픈|unhappy,sorrowful|The ending made me sad.~결말 때문에 슬펐다.|She felt sad after saying goodbye.~그녀는 작별한 뒤 슬펐다.
angry|화난|annoyed,furious|He was angry about the delay.~그는 지연 때문에 화가 났다.|Try not to speak when you are angry.~화났을 때 바로 말하지 않도록 해라.
afraid|두려워하는|scared,frightened|The child is afraid of thunder.~아이는 천둥을 무서워한다.|Do not be afraid to ask.~묻기를 두려워하지 마라.
excited|신난, 기대에 들뜬|thrilled|We are excited about the trip.~우리는 여행을 앞두고 신났다.|She sounded excited on the phone.~그녀는 전화에서 신난 목소리였다.
bored|지루함을 느끼는|uninterested|I felt bored during the long wait.~오래 기다리며 지루했다.|The children were not bored at the museum.~아이들은 박물관에서 지루해하지 않았다.
tired|피곤한|weary|I am tired after practice.~나는 연습 후 피곤하다.|A tired driver should stop and rest.~피곤한 운전자는 멈추고 쉬어야 한다.
hungry|배고픈|starving|Are you hungry yet?~이제 배고프니?|The hungry cat waited by its bowl.~배고픈 고양이가 밥그릇 옆에서 기다렸다.
thirsty|목마른||Running made me thirsty.~달렸더니 목이 말랐다.|Give the thirsty dog some water.~목마른 개에게 물을 주어라.
sick|아픈|ill,unwell|She stayed home because she was sick.~그녀는 아파서 집에 있었다.|I feel sick on boats.~나는 배를 타면 멀미가 난다.
healthy|건강한|well,fit|The plants look healthy.~식물들이 건강해 보인다.|Healthy habits develop over time.~건강한 습관은 시간이 지나며 형성된다.
strong|강한|powerful|A strong wind shook the trees.~강풍이 나무를 흔들었다.|This rope is strong enough.~이 밧줄은 충분히 튼튼하다.
weak|약한|feeble|The radio signal is weak.~라디오 신호가 약하다.|He felt weak after the illness.~그는 병을 앓고 기력이 약해졌다.
brave|용감한|courageous|The brave child spoke up.~용감한 아이가 자기 의견을 말했다.|It was brave of you to admit the mistake.~실수를 인정한 것은 용감한 일이었다.
careful|조심스러운, 주의 깊은|cautious|Be careful with the knife.~칼을 다룰 때 조심해라.|A careful reader checks the evidence.~주의 깊은 독자는 근거를 확인한다.
careless|부주의한|negligent|A careless mistake changed the score.~부주의한 실수가 점수를 바꿨다.|He was careless with the glass.~그는 유리잔을 부주의하게 다뤘다.
kind|친절한|considerate,gentle|It was kind of you to help.~도와주다니 친절하구나.|She gave the child a kind smile.~그녀는 아이에게 다정하게 웃었다.
polite|예의 바른|courteous|He gave a polite reply.~그는 예의 바르게 답했다.|It is polite to thank your host.~초대한 사람에게 감사하는 것은 예의이다.
rude|무례한|impolite|Interrupting everyone is rude.~모두의 말을 끊는 것은 무례하다.|The comment sounded rude.~그 말은 무례하게 들렸다.
honest|정직한|truthful|Give an honest answer.~정직하게 답해라.|She is honest about her mistakes.~그녀는 자신의 실수를 솔직하게 말한다.
patient|참을성 있는|tolerant|Be patient with beginners.~초보자에게 인내심을 가져라.|The patient teacher explained it again.~참을성 있는 선생님이 다시 설명했다.
proud|자랑스러워하는|pleased|I am proud of your effort.~나는 네 노력이 자랑스럽다.|She felt proud after finishing the course.~그녀는 과정을 마치고 뿌듯했다.
shy|수줍은|timid|The shy boy spoke softly.~수줍은 소년은 작은 목소리로 말했다.|I feel shy in large groups.~나는 사람이 많으면 수줍다.
calm|차분한, 잔잔한|peaceful,composed|Stay calm and follow the signs.~침착하게 표지를 따라라.|The sea was calm this morning.~오늘 아침 바다는 잔잔했다.
worried|걱정하는|anxious,concerned|She looked worried about the test.~그녀는 시험을 걱정하는 듯했다.|I am worried about the weather.~나는 날씨가 걱정된다.
surprised|놀란|astonished|We were surprised by the result.~우리는 결과에 놀랐다.|He looked surprised to see me.~그는 나를 보고 놀란 듯했다.
lonely|외로운|isolated|She felt lonely in a new city.~그녀는 새로운 도시에서 외로웠다.|A phone call helped him feel less lonely.~전화 한 통이 그의 외로움을 덜었다.
comfortable|편안한|cozy|These shoes are comfortable.~이 신발은 편안하다.|Choose a comfortable place to sit.~편히 앉을 자리를 골라라.
uncomfortable|불편한|uneasy|The hard chair was uncomfortable.~단단한 의자가 불편했다.|I felt uncomfortable interrupting her.~그녀의 말을 끊기가 불편했다.
busy|바쁜, 붐비는|occupied|The station is busy at eight.~역은 여덟 시에 붐빈다.|I am busy until noon.~나는 정오까지 바쁘다.
free|자유로운, 무료의, 시간 있는|available,unrestricted|Admission is free today.~오늘 입장은 무료이다.|Are you free after class?~수업 후에 시간 있니?
ready|준비된|prepared|Dinner is ready.~저녁 식사가 준비되었다.|Get ready for the next question.~다음 질문을 준비해라.
safe|안전한|secure|Keep the medicine in a safe place.~약을 안전한 곳에 보관해라.|Is this path safe after dark?~이 길은 어두워진 뒤에도 안전하니?
dangerous|위험한|risky,hazardous|The river is dangerous after heavy rain.~폭우 후에는 강이 위험하다.|Do not touch dangerous equipment.~위험한 장비를 만지지 마라.
easy|쉬운|simple|The first question is easy.~첫 문제는 쉽다.|This handle makes the box easy to carry.~이 손잡이로 상자를 쉽게 옮길 수 있다.
difficult|어려운|hard,challenging|The final climb was difficult.~마지막 오르막은 어려웠다.|Ask for help with difficult words.~어려운 단어는 도움을 청해라.
simple|간단한, 단순한|straightforward|Use a simple example.~간단한 예를 들어라.|The recipe has three simple steps.~조리법에는 간단한 세 단계가 있다.
important|중요한|significant,essential|Sleep is important for learning.~수면은 학습에 중요하다.|Underline the important information.~중요한 정보에 밑줄을 그어라.
useful|유용한|helpful|This map is useful.~이 지도는 유용하다.|She gave me useful advice.~그녀는 유용한 조언을 해 주었다.
useless|쓸모없는|ineffective|A broken compass is useless.~고장 난 나침반은 쓸모없다.|These old instructions are useless now.~이 옛 설명서는 이제 쓸모없다.
possible|가능한|feasible|Is another date possible?~다른 날짜가 가능한가요?|We checked every possible route.~우리는 가능한 모든 경로를 확인했다.
impossible|불가능한|unattainable|The locked door made entry impossible.~잠긴 문 때문에 들어갈 수 없었다.|It is impossible to finish in one minute.~일 분 안에 끝내는 것은 불가능하다.
correct|맞는, 정확한|right,accurate|Choose the correct answer.~정답을 골라라.|Is this the correct address?~이 주소가 맞나요?
wrong|틀린, 잘못된|incorrect,mistaken|We took the wrong bus.~우리는 버스를 잘못 탔다.|One number in the list is wrong.~목록의 숫자 하나가 틀렸다.
true|사실인, 참인|accurate|Is the story true?~그 이야기는 사실이니?|Not every claim online is true.~온라인의 모든 주장이 사실인 것은 아니다.
false|거짓인, 사실이 아닌|untrue|The statement is false.~그 진술은 거짓이다.|A false alarm interrupted the class.~오경보가 수업을 중단시켰다.
clear|명확한, 맑은|plain,obvious|The instructions are clear.~지시가 명확하다.|We had a clear view of the mountain.~우리는 산을 선명하게 볼 수 있었다.
quiet|조용한|silent,peaceful|The library is quiet.~도서관은 조용하다.|Choose a quiet room for studying.~공부할 조용한 방을 골라라.
loud|소리가 큰|noisy|The music is too loud.~음악 소리가 너무 크다.|A loud crash woke me.~큰 충돌 소리가 나를 깨웠다.
noisy|시끄러운|loud|The street is noisy at night.~그 거리는 밤에 시끄럽다.|We moved away from the noisy machine.~우리는 시끄러운 기계에서 떨어졌다.
bright|밝은, 영리한|shining,clever|The room is bright in the morning.~방은 아침에 밝다.|She had a bright idea.~그녀에게 기발한 생각이 떠올랐다.
dark|어두운|dim|The tunnel is dark.~터널은 어둡다.|We left before it got dark.~우리는 어두워지기 전에 떠났다.
light|가벼운; 빛|lightweight|This bag is light.~이 가방은 가볍다.|Light entered through the window.~빛이 창문으로 들어왔다.
heavy|무거운|weighty|The suitcase is heavy.~여행 가방이 무겁다.|Heavy rain flooded the road.~폭우가 길을 침수시켰다.
hot|뜨거운, 더운|heated|The pan is hot.~팬이 뜨겁다.|It is too hot to run at noon.~정오에 달리기에는 너무 덥다.
cold|차가운, 추운|chilly|The water is cold.~물이 차갑다.|Wear gloves in cold weather.~추운 날에는 장갑을 껴라.
warm|따뜻한|mild|The soup is still warm.~수프가 아직 따뜻하다.|A warm coat helps in winter.~따뜻한 외투는 겨울에 도움이 된다.
cool|서늘한, 시원한|chilly|The evening air is cool.~저녁 공기가 서늘하다.|Keep the cake in a cool place.~케이크를 서늘한 곳에 두어라.
wet|젖은|damp|My shoes are wet.~내 신발이 젖었다.|Be careful on the wet floor.~젖은 바닥에서 조심해라.
dry|마른, 건조한|arid|The towels are dry.~수건들이 말랐다.|Plants need more water in dry weather.~건조한 날씨에는 식물에 물이 더 필요하다.
soft|부드러운|gentle|The blanket is soft.~담요가 부드럽다.|She spoke in a soft voice.~그녀는 부드러운 목소리로 말했다.
hard|단단한, 어려운; 열심히|firm,difficult|The ground is hard.~땅이 단단하다.|He works hard every day.~그는 매일 열심히 일한다.
smooth|매끄러운|even|The stone feels smooth.~돌이 매끄럽게 느껴진다.|The road becomes smooth after the bridge.~다리를 지나면 길이 매끄러워진다.
rough|거친|uneven|The rough surface hurt my hand.~거친 표면에 손이 아팠다.|The sea was rough that day.~그날 바다는 거칠었다.
sharp|날카로운|pointed|This knife is sharp.~이 칼은 날카롭다.|The road makes a sharp turn.~도로가 급하게 꺾인다.
blunt|무딘, 직설적인|dull,direct|These scissors are blunt.~이 가위는 무디다.|His blunt reply surprised me.~그의 직설적인 답이 나를 놀라게 했다.
spotless|티 없이 깨끗한|immaculate|The kitchen is spotless.~주방은 티 없이 깨끗하다.|She kept her white shirt spotless.~그녀는 흰 셔츠를 말끔하게 유지했다.
dirty|더러운|soiled|Leave dirty shoes outside.~더러운 신발은 밖에 두어라.|The window is dirty.~창문이 더럽다.
fresh|신선한, 새로운|new,recent|We bought fresh fruit.~우리는 신선한 과일을 샀다.|Open the door for fresh air.~신선한 공기가 들어오게 문을 열어라.
stale|신선하지 않은|old,stuffy|The bread is stale.~빵이 오래돼 신선하지 않다.|The room was filled with stale air.~방에는 탁한 공기가 가득했다.
full|가득 찬, 배부른|filled|The bus is full.~버스가 가득 찼다.|I feel full after lunch.~점심을 먹고 배가 부르다.
empty|빈|vacant|The bottle is empty.~병이 비어 있다.|We found an empty classroom.~우리는 빈 교실을 찾았다.
large|큰|big|The school has a large garden.~그 학교에는 큰 정원이 있다.|We need a large box.~우리는 큰 상자가 필요하다.
small|작은|little,tiny|A small bird landed nearby.~작은 새가 근처에 내려앉았다.|The room is small but bright.~방은 작지만 밝다.
tall|키가 큰, 높이 솟은|high|My brother is tall.~내 형은 키가 크다.|A tall tree shades the house.~높은 나무가 집에 그늘을 만든다.
short|짧은, 키가 작은|brief|We took a short break.~우리는 잠깐 쉬었다.|The ladder is too short.~사다리가 너무 짧다.
long|긴|lengthy|The film is three hours long.~그 영화는 세 시간 길이다.|We waited in a long line.~우리는 긴 줄에서 기다렸다.
wide|폭이 넓은|broad|The river is wide here.~여기서 강의 폭은 넓다.|Open the window wide.~창문을 활짝 열어라.
narrow|폭이 좁은|tight|The path is narrow.~길이 좁다.|A narrow shelf holds the cups.~좁은 선반에 컵들이 놓여 있다.
thick|두꺼운|dense|Wear thick socks.~두꺼운 양말을 신어라.|Thick fog covered the road.~짙은 안개가 길을 덮었다.
thin|얇은, 가는|slim|Cut the bread into thin slices.~빵을 얇게 썰어라.|A thin layer of ice formed.~얇은 얼음층이 생겼다.
deep|깊은|profound|The lake is deep.~호수가 깊다.|Dig a deep hole for the tree.~나무를 심을 깊은 구덩이를 파라.
shallow|얕은|superficial|The water is shallow near the shore.~물가 근처는 수심이 얕다.|We crossed a shallow stream.~우리는 얕은 시내를 건넜다.
fast|빠른; 빠르게|quick,rapid|A fast train connects the cities.~빠른 기차가 두 도시를 잇는다.|Do not drive too fast.~너무 빨리 운전하지 마라.
slow|느린; 천천히 하다|gradual|The elevator is slow.~엘리베이터가 느리다.|Slow down near the school.~학교 근처에서 속도를 줄여라.
early|이른; 일찍|ahead of time|We caught an early train.~우리는 이른 기차를 탔다.|She arrived early.~그녀는 일찍 도착했다.
late|늦은; 늦게|delayed|The bus is late.~버스가 늦는다.|We stayed up late.~우리는 늦게까지 깨어 있었다.
new|새로운|recent,novel|I bought a new notebook.~나는 새 공책을 샀다.|We learned a new word.~우리는 새 단어를 배웠다.
old|오래된, 나이 든|aged,ancient|This is an old photograph.~이것은 오래된 사진이다.|How old is your dog?~네 개는 몇 살이니?
young|어린, 젊은|youthful|The young tree needs support.~어린 나무는 지지대가 필요하다.|Young children learn through play.~어린아이들은 놀이로 배운다.
modern|현대의, 현대적인|contemporary|The museum has a modern entrance.~박물관에는 현대식 입구가 있다.|We study modern history.~우리는 현대사를 공부한다.
ancient|고대의, 아주 오래된|old,historic|We saw ancient ruins.~우리는 고대 유적을 보았다.|The book describes an ancient city.~그 책은 고대 도시를 설명한다.
cheap|값이 싼|inexpensive|The tickets are cheap today.~오늘 표는 싸다.|We found a cheap cafe.~우리는 저렴한 카페를 찾았다.
expensive|비싼|costly|The hotel is expensive.~그 호텔은 비싸다.|Repairing the roof was expensive.~지붕 수리는 비쌌다.
rich|부유한, 풍부한|wealthy,abundant|The soil is rich in nutrients.~토양에 영양분이 풍부하다.|The city has a rich history.~그 도시에는 풍부한 역사가 있다.
poor|가난한, 질이 낮은|needy,inadequate|Poor lighting made reading difficult.~나쁜 조명 때문에 읽기 어려웠다.|The charity supports poor families.~그 단체는 가난한 가족을 돕는다.
famous|유명한|well-known|The town is famous for pottery.~그 마을은 도자기로 유명하다.|A famous pianist visited our school.~유명한 피아니스트가 학교를 방문했다.
common|흔한, 공통의|usual,shared|This is a common mistake.~이것은 흔한 실수이다.|We share a common goal.~우리는 공통 목표가 있다.
rare|드문|uncommon|We saw a rare bird.~우리는 드문 새를 봤다.|Snow is rare in this region.~이 지역에서는 눈이 드물다.
different|다른|distinct|We tried a different route.~우리는 다른 길을 시도했다.|People learn in different ways.~사람들은 다양한 방식으로 배운다.
`);
add('기본단어',1,'행동·몸·옷·날씨',`
act|행동하다, 연기하다|behave,perform|We must act quickly.~우리는 빨리 행동해야 한다.|She will act in the school play.~그녀는 학교 연극에서 연기할 것이다.
agree|동의하다|consent|I agree with your idea.~나는 네 생각에 동의한다.|We agreed to meet at six.~우리는 여섯 시에 만나기로 했다.
appear|나타나다, ~처럼 보이다|emerge,seem|Stars appear after sunset.~해가 지면 별이 나타난다.|She appears to be tired.~그녀는 피곤해 보인다.
apply|지원하다, 바르다, 적용하다|use,put on|Apply the cream gently.~크림을 부드럽게 발라라.|You can apply for the course online.~온라인으로 그 과정에 지원할 수 있다.
argue|논쟁하다, 논거를 대다|debate,dispute|Do not argue over small things.~작은 일로 다투지 마라.|She argued that the plan was unfair.~그녀는 그 계획이 불공정하다고 주장했다.
attend|참석하다|go to,be present at|I will attend the meeting.~나는 회의에 참석할 것이다.|She attends school nearby.~그녀는 근처 학교에 다닌다.
belong|속하다, ~의 것이다||This book belongs to Mina.~이 책은 미나의 것이다.|I feel that I belong here.~나는 여기에 소속되어 있다고 느낀다.
breathe|숨 쉬다|inhale,exhale|Breathe slowly and relax.~천천히 숨 쉬며 긴장을 풀어라.|Fish breathe using gills.~물고기는 아가미로 숨을 쉰다.
call|전화하다, 부르다|phone,name|Call me when you arrive.~도착하면 전화해라.|They call their dog Max.~그들은 개를 맥스라고 부른다.
climb|오르다|ascend|We climbed the hill.~우리는 언덕을 올랐다.|Do not climb that damaged ladder.~그 손상된 사다리를 오르지 마라.
complain|불평하다|protest|He complained about the noise.~그는 소음에 불평했다.|Customers can complain by email.~고객들은 이메일로 불만을 제기할 수 있다.
connect|연결하다|link,join|Connect the cable to the screen.~선을 화면에 연결해라.|The bridge connects two villages.~다리가 두 마을을 잇는다.
consider|고려하다|think about|Consider all the choices.~모든 선택지를 고려해라.|We are considering moving.~우리는 이사를 고려하고 있다.
cost|값이 나가다; 비용||The ticket costs ten dollars.~표는 십 달러이다.|What is the total cost?~총비용은 얼마인가요?
count|세다|number|Count the chairs before class.~수업 전에 의자 수를 세어라.|The child can count to twenty.~아이는 이십까지 셀 수 있다.
cover|덮다, 다루다|conceal,include|Cover the food with a lid.~뚜껑으로 음식을 덮어라.|This chapter covers basic grammar.~이 장은 기초 문법을 다룬다.
cross|건너다|go across|Cross the road at the lights.~신호등에서 길을 건너라.|We crossed the river by boat.~우리는 배로 강을 건넜다.
cry|울다, 외치다|weep,shout|The baby began to cry.~아기가 울기 시작했다.|She cried for help.~그녀는 도와달라고 외쳤다.
cut|자르다|slice,trim|Cut the paper in half.~종이를 반으로 잘라라.|She cut her hair short.~그녀는 머리를 짧게 잘랐다.
dance|춤추다||They danced after dinner.~그들은 저녁 식사 후 춤췄다.|I want to learn to dance.~나는 춤을 배우고 싶다.
deliver|배달하다, 전달하다|bring,distribute|They deliver bread every morning.~그들은 아침마다 빵을 배달한다.|She delivered a short speech.~그녀는 짧은 연설을 했다.
disagree|동의하지 않다|differ|I disagree with that claim.~나는 그 주장에 동의하지 않는다.|We can disagree politely.~우리는 예의 있게 의견을 달리할 수 있다.
divide|나누다|split,separate|Divide the cake into four pieces.~케이크를 네 조각으로 나눠라.|Divide twelve by three.~십이를 삼으로 나누어라.
drop|떨어뜨리다, 떨어지다|let fall,fall|Do not drop the glass.~유리잔을 떨어뜨리지 마라.|The temperature will drop tonight.~오늘 밤 기온이 내려갈 것이다.
encourage|격려하다, 권장하다|support,motivate|The coach encouraged every player.~코치는 모든 선수를 격려했다.|We encourage students to ask questions.~우리는 학생들에게 질문하도록 권한다.
enter|들어가다, 참가하다|go in,join|Enter through the front door.~정문으로 들어가라.|She entered a writing contest.~그녀는 글쓰기 대회에 참가했다.
expect|예상하다, 기대하다|anticipate|We expect rain tomorrow.~우리는 내일 비가 올 것으로 예상한다.|I did not expect to see you.~너를 만날 줄은 몰랐다.
fail|실패하다, 하지 못하다|be unsuccessful|The first attempt failed.~첫 시도는 실패했다.|He failed to notice the sign.~그는 표지판을 알아보지 못했다.
feed|먹이를 주다|nourish|Feed the cat before leaving.~떠나기 전에 고양이에게 먹이를 주어라.|Do not feed the wild animals.~야생동물에게 먹이를 주지 마라.
fight|싸우다|battle,struggle|The brothers stopped fighting.~형제들이 싸움을 멈췄다.|Firefighters fought the fire all night.~소방관들은 밤새 불과 싸웠다.
fit|크기가 맞다, 들어맞다|suit|These shoes fit well.~이 신발은 잘 맞는다.|The box will not fit through the door.~상자가 문을 통과할 크기가 아니다.
fix|고치다, 고정하다|repair,fasten|Can you fix this clock?~이 시계를 고칠 수 있니?|Fix the shelf firmly to the wall.~선반을 벽에 단단히 고정해라.
fly|날다, 비행하다||Birds fly south in autumn.~새들은 가을에 남쪽으로 날아간다.|We will fly to Jeju.~우리는 제주로 비행기를 타고 갈 것이다.
guess|추측하다|estimate,suppose|Can you guess my age?~내 나이를 맞혀 보겠니?|I guessed the answer from the clue.~나는 단서로 답을 추측했다.
hide|숨기다, 숨다|conceal|Hide the gift in the closet.~선물을 옷장에 숨겨라.|The cat hid under the bed.~고양이가 침대 아래에 숨었다.
hit|치다, 맞히다|strike|The ball hit the wall.~공이 벽에 맞았다.|She hit the target twice.~그녀는 과녁을 두 번 맞혔다.
hurry|서두르다|rush|Hurry or we will be late.~서둘러라. 그렇지 않으면 늦는다.|There is no need to hurry.~서두를 필요가 없다.
hurt|아프게 하다, 다치다|injure,ache|My knee hurts.~무릎이 아프다.|His words hurt her feelings.~그의 말이 그녀의 마음을 아프게 했다.
imagine|상상하다|picture,envision|Imagine a city without cars.~자동차 없는 도시를 상상해라.|I cannot imagine living underwater.~나는 물속에서 사는 것을 상상할 수 없다.
introduce|소개하다, 도입하다|present|Let me introduce my friend.~내 친구를 소개할게.|The teacher introduced a new game.~선생님이 새 게임을 도입했다.
jump|뛰어오르다|leap|The child jumped over a puddle.~아이가 물웅덩이를 뛰어넘었다.|Do not jump from that wall.~그 담에서 뛰어내리지 마라.
kick|발로 차다||Kick the ball gently.~공을 살짝 차라.|He kicked the door by accident.~그는 실수로 문을 찼다.
laugh|웃다|chuckle|The joke made us laugh.~농담이 우리를 웃게 했다.|Do not laugh at someone's mistake.~남의 실수를 비웃지 마라.
lie|눕다; 거짓말하다|recline,tell an untruth|Lie down and rest.~누워서 쉬어라.|Please do not lie to me.~내게 거짓말하지 마라.
lift|들어 올리다|raise|Lift the box with both hands.~상자를 두 손으로 들어라.|The fog began to lift.~안개가 걷히기 시작했다.
marry|결혼하다||They plan to marry next year.~그들은 내년에 결혼할 계획이다.|She married her childhood friend.~그녀는 어린 시절 친구와 결혼했다.
miss|놓치다, 그리워하다||We missed the last bus.~우리는 막차를 놓쳤다.|I miss my old school.~나는 예전 학교가 그립다.
offer|제안하다, 제공하다|propose,provide|He offered to carry my bag.~그는 내 가방을 들어주겠다고 했다.|The school offers music lessons.~그 학교는 음악 수업을 제공한다.
order|주문하다; 순서|request,sequence|We ordered soup and bread.~우리는 수프와 빵을 주문했다.|Put the numbers in order.~숫자를 순서대로 놓아라.
own|소유하다; 자신의|possess|Do you own a bicycle?~자전거를 갖고 있니?|She built her own desk.~그녀는 자기 책상을 직접 만들었다.
shirt|셔츠||He wore a white shirt.~그는 흰 셔츠를 입었다.|This shirt needs washing.~이 셔츠는 빨아야 한다.
coat|외투||Hang your coat by the door.~외투를 문 옆에 걸어라.|A thick coat kept me warm.~두꺼운 외투가 나를 따뜻하게 했다.
jacket|재킷||Take a jacket for the evening.~저녁에 입을 재킷을 가져가라.|My jacket has four pockets.~내 재킷에는 주머니 네 개가 있다.
sweater|스웨터|jumper|This sweater is made of wool.~이 스웨터는 양모로 만들어졌다.|I wore a sweater over my shirt.~나는 셔츠 위에 스웨터를 입었다.
sock|양말||One sock is missing.~양말 한 짝이 없다.|Wear clean socks after practice.~연습 후에 깨끗한 양말을 신어라.
shoe|신발||My left shoe is wet.~왼쪽 신발이 젖었다.|Leave your shoes by the door.~신발을 문 옆에 두어라.
hat|모자||Wear a hat in strong sunshine.~햇볕이 강할 때 모자를 써라.|The wind blew off his hat.~바람에 그의 모자가 벗겨졌다.
cap|챙 달린 모자; 뚜껑||He wears a cap during training.~그는 훈련할 때 모자를 쓴다.|Put the cap back on the bottle.~병뚜껑을 다시 닫아라.
glove|장갑||I lost a glove on the bus.~나는 버스에서 장갑 한 짝을 잃었다.|Wear gloves when handling hot pans.~뜨거운 팬을 다룰 때 장갑을 껴라.
scarf|목도리, 스카프||Wrap a scarf around your neck.~목에 목도리를 둘러라.|Her scarf is blue.~그녀의 스카프는 파란색이다.
pants|바지, 미국식 표현|trousers|These pants are too long.~이 바지는 너무 길다.|He wore dark pants to work.~그는 출근할 때 짙은색 바지를 입었다.
dress|원피스; 옷을 입다||She wore a yellow dress.~그녀는 노란 원피스를 입었다.|Dress warmly today.~오늘은 따뜻하게 입어라.
tie|넥타이; 묶다||He wore a blue tie.~그는 파란 넥타이를 맸다.|Tie your shoes before running.~달리기 전에 신발 끈을 묶어라.
skirt|치마||The skirt has two pockets.~그 치마에는 주머니 두 개가 있다.|She bought a long skirt.~그녀는 긴 치마를 샀다.
belt|허리띠||This belt is too loose.~이 허리띠는 너무 헐겁다.|Fasten your seat belt.~안전띠를 매라.
suit|정장; 어울리다||He wore a suit to the interview.~그는 면접에 정장을 입었다.|This color suits you.~이 색은 너에게 어울린다.
pocket|주머니||Keep your ticket in your pocket.~표를 주머니에 넣어 두어라.|My phone is in the coat pocket.~휴대폰은 외투 주머니에 있다.
uniform|제복, 유니폼||The players wore new uniforms.~선수들은 새 유니폼을 입었다.|Our school uniform is navy blue.~우리 교복은 남색이다.
boot|부츠||My boots are muddy.~내 부츠는 진흙투성이다.|Wear boots on the wet trail.~젖은 산길에서는 부츠를 신어라.
umbrella|우산||Bring an umbrella today.~오늘은 우산을 가져가라.|We shared one umbrella.~우리는 우산 하나를 함께 썼다.
head|머리||Wear a helmet to protect your head.~머리를 보호하도록 헬멧을 써라.|She nodded her head.~그녀는 고개를 끄덕였다.
hair|머리카락||His hair is still wet.~그의 머리가 아직 젖었다.|Tie back your hair before cooking.~요리하기 전에 머리를 뒤로 묶어라.
face|얼굴; 마주하다||Wash your face with water.~물로 얼굴을 씻어라.|The house faces south.~그 집은 남쪽을 향한다.
eye|눈||Close your eyes for a moment.~잠시 눈을 감아라.|The dust irritated my eye.~먼지가 내 눈을 자극했다.
ear|귀||Cover your ears in loud noise.~소음이 클 때 귀를 가려라.|She whispered in my ear.~그녀는 내 귀에 속삭였다.
nose|코||My nose is cold.~내 코가 차갑다.|The dog has a keen nose.~그 개는 후각이 예민하다.
mouth|입||Open your mouth gently.~입을 살짝 벌려라.|Do not speak with your mouth full.~입에 음식이 있을 때 말하지 마라.
tooth|치아 한 개||The child lost a tooth.~아이가 이 하나가 빠졌다.|Brush your teeth twice a day.~하루에 두 번 이를 닦아라.
hand|손; 건네다||Raise your hand to ask.~질문하려면 손을 들어라.|Hand me the towel, please.~수건을 건네주세요.
arm|팔||She carried the bag under her arm.~그녀는 가방을 겨드랑이에 끼었다.|Stretch your arms gently.~팔을 부드럽게 뻗어라.
leg|다리||My legs feel tired.~다리가 피곤하다.|The chair has a broken leg.~의자 다리 하나가 부러졌다.
foot|발||I hurt my left foot.~나는 왼발을 다쳤다.|We traveled on foot.~우리는 걸어서 이동했다.
finger|손가락||Point with one finger.~손가락 하나로 가리켜라.|She wears a ring on her finger.~그녀는 손가락에 반지를 끼고 있다.
knee|무릎||Bend your knees slightly.~무릎을 조금 굽혀라.|He fell onto one knee.~그는 한쪽 무릎으로 넘어졌다.
back|등; 뒤쪽||Keep your back comfortable.~등을 편안하게 유지해라.|The garden is at the back of the house.~정원은 집 뒤에 있다.
neck|목||The scarf keeps my neck warm.~목도리가 목을 따뜻하게 한다.|He turned his neck slowly.~그는 목을 천천히 돌렸다.
shoulder|어깨||She carried a bag on her shoulder.~그녀는 어깨에 가방을 멨다.|Relax your shoulders.~어깨에 힘을 빼라.
stomach|위, 배||My stomach feels full.~배가 부르다.|The stomach helps digest food.~위는 음식 소화를 돕는다.
heart|심장; 마음||The heart pumps blood.~심장은 혈액을 내보낸다.|Her kindness touched my heart.~그녀의 친절이 내 마음을 울렸다.
brain|뇌||The brain processes information.~뇌는 정보를 처리한다.|Sleep helps the brain recover.~수면은 뇌의 회복을 돕는다.
weather|날씨||The weather changes quickly here.~이곳은 날씨가 빨리 바뀐다.|Check the weather before hiking.~등산 전에 날씨를 확인해라.
rain|비; 비가 오다||Heavy rain filled the stream.~폭우가 시내를 채웠다.|It may rain tomorrow.~내일 비가 올 수 있다.
snow|눈; 눈이 오다||Snow covered the mountain.~눈이 산을 덮었다.|It rarely snows here.~이곳에는 눈이 드물게 온다.
wind|바람||The wind shook the window.~바람이 창문을 흔들었다.|A cool wind blew from the sea.~시원한 바람이 바다에서 불었다.
sun|태양, 햇볕||The sun rose above the hill.~태양이 언덕 위로 떠올랐다.|Do not stare at the sun.~태양을 똑바로 보지 마라.
moon|달||The moon was bright last night.~어젯밤 달이 밝았다.|We watched the moon through a telescope.~우리는 망원경으로 달을 보았다.
star|별||One bright star appeared.~밝은 별 하나가 나타났다.|We counted stars on the beach.~우리는 해변에서 별을 세었다.
season|계절, 특정 활동의 시기||Spring is my favorite season.~봄은 내가 가장 좋아하는 계절이다.|The football season starts soon.~축구 시즌이 곧 시작된다.
summer|여름||We swim outdoors in summer.~우리는 여름에 야외에서 수영한다.|Summer days are long.~여름에는 낮이 길다.
winter|겨울||The lake freezes in winter.~호수는 겨울에 언다.|We need warm clothes for winter.~겨울에는 따뜻한 옷이 필요하다.
`);
add('토익단어',2,'사무·회의·문서',`
administration|행정, 관리 부서|management|The administration approved the change.~관리 부서가 변경을 승인했다.|She works in office administration.~그녀는 사무 행정 업무를 한다.
administrator|관리자, 행정 담당자|manager|Contact the administrator for access.~접근 권한은 관리자에게 문의해라.|The administrator updated the records.~관리자가 기록을 갱신했다.
assistant|보조 담당자, 조수|aide|My assistant will arrange the call.~내 조수가 통화 일정을 잡을 것이다.|The assistant checked the guest list.~보조 담당자가 손님 명단을 확인했다.
assignment|배정 업무, 과제|task|Your next assignment starts Monday.~다음 배정 업무는 월요일에 시작한다.|She completed the assignment early.~그녀는 배정된 일을 일찍 마쳤다.
authorization|허가, 권한 부여|permission|Written authorization is required.~서면 허가가 필요하다.|He lacks authorization to sign.~그는 서명할 권한이 없다.
board|이사회; 게시판|committee|The board meets monthly.~이사회는 매달 회의한다.|Post the notice on the board.~공지문을 게시판에 붙여라.
brochure|안내 책자|leaflet|The brochure lists all services.~안내 책자에 모든 서비스가 나와 있다.|Pick up a brochure at reception.~접수대에서 안내 책자를 가져가라.
business|사업, 업무|commerce|The business opened in June.~그 사업장은 유월에 문을 열었다.|I am traveling on business.~나는 업무로 여행 중이다.
calendar|달력, 일정표|schedule|Add the meeting to your calendar.~일정표에 회의를 넣어라.|The shared calendar shows room bookings.~공용 일정표에 회의실 예약이 표시된다.
certificate|증명서, 수료증|credential|Each participant received a certificate.~참가자마다 수료증을 받았다.|Attach a copy of the certificate.~증명서 사본을 첨부해라.
circulation|배포, 유통, 발행 부수|distribution|The memo is for internal circulation.~그 메모는 내부 배포용이다.|The magazine has a large circulation.~그 잡지는 발행 부수가 많다.
committee|위원회|panel|The committee reviewed the proposal.~위원회가 제안서를 검토했다.|A committee will select the winner.~위원회가 수상자를 선정할 것이다.
communication|의사소통, 통신|contact|Clear communication prevents errors.~명확한 의사소통은 오류를 예방한다.|Email is our main form of communication.~이메일이 우리의 주요 소통 방식이다.
correspondence|서신, 연락 문서|letters|Please file all client correspondence.~고객과 주고받은 서신을 정리해라.|She handles international correspondence.~그녀는 해외 서신 업무를 맡는다.
courier|택배 운송인, 급송 업체|messenger|A courier collected the documents.~배송 기사가 서류를 수거했다.|Send the contract by courier.~계약서를 급송으로 보내라.
directory|명부, 안내 목록|listing|The directory contains staff numbers.~명부에는 직원 전화번호가 있다.|Check the building directory downstairs.~아래층 건물 안내 목록을 확인해라.
draft|초안|preliminary version|Please review the first draft.~첫 초안을 검토해 주세요.|The draft needs a clearer introduction.~초안의 서론을 더 명확히 해야 한다.
enclosure|동봉물, 둘러싸인 공간|attachment|The letter mentions two enclosures.~편지에는 동봉물 두 개가 언급된다.|Check the enclosure before mailing.~발송 전에 동봉물을 확인해라.
extension|내선 번호, 연장|additional time|Dial extension 204 for sales.~영업부는 내선 204번을 눌러라.|We requested an extension of the deadline.~우리는 마감 기한 연장을 요청했다.
filing|서류 정리, 공식 제출|record keeping|The filing system needs updating.~서류 정리 체계를 갱신해야 한다.|Electronic filing saves storage space.~전자 문서 제출은 보관 공간을 줄인다.
folder|서류철, 파일 폴더||Put the receipts in this folder.~영수증을 이 서류철에 넣어라.|Create a separate folder for invoices.~청구서용 폴더를 따로 만들어라.
form|양식|document|Complete the application form.~지원 양식을 작성해라.|This form requires your signature.~이 양식에는 서명이 필요하다.
guideline|지침|recommendation|Follow the safety guidelines.~안전 지침을 따라라.|The guideline explains how to submit claims.~지침은 청구 제출법을 설명한다.
headquarters|본사, 본부|main office|The headquarters is in Seoul.~본사는 서울에 있다.|We sent the report to headquarters.~우리는 보고서를 본사에 보냈다.
identification|신분 확인, 신분증|ID|Bring photo identification.~사진이 있는 신분증을 가져와라.|Identification is required at the entrance.~입구에서 신분 확인이 필요하다.
inquiry|문의, 조사|question,enquiry|We received an inquiry about prices.~우리는 가격 문의를 받았다.|Send your inquiry to customer service.~문의는 고객지원팀에 보내라.
instruction|지시, 사용 설명|direction|Read the instructions before assembly.~조립 전에 설명을 읽어라.|The supervisor gave clear instructions.~감독자가 명확한 지시를 내렸다.
manual|설명서; 수동의|handbook|The manual explains each button.~설명서에 각 버튼이 설명되어 있다.|This model has a manual control.~이 모델에는 수동 조절 장치가 있다.
memo|업무 메모, 회람|memorandum|The memo announces new office hours.~메모에 새 근무 시간이 공지되어 있다.|Please read the memo before Friday.~금요일 전에 메모를 읽어라.
minutes|회의록||She recorded the meeting minutes.~그녀는 회의록을 작성했다.|The minutes were approved yesterday.~회의록은 어제 승인되었다.
notification|통지, 알림|notice|You will receive a shipping notification.~배송 알림을 받게 됩니다.|Enable email notifications for updates.~변경 사항 이메일 알림을 켜라.
organization|조직, 단체, 정리|institution,arrangement|The organization supports local schools.~그 단체는 지역 학교를 지원한다.|Good organization makes the office efficient.~정리를 잘하면 사무실이 효율적으로 운영된다.
overview|개요|summary|The presentation begins with an overview.~발표는 개요로 시작한다.|Give us a brief overview of sales.~매출 현황을 간단히 설명해 주세요.
participant|참가자|attendee|Each participant needs a badge.~참가자마다 배지가 필요하다.|The participant list is attached.~참가자 명단이 첨부되어 있다.
permission|허락|consent|Ask permission before using the room.~방을 쓰기 전에 허락을 받아라.|We have permission to publish the photos.~우리는 사진을 게시할 허락을 받았다.
presentation|발표|talk|Her presentation lasted twenty minutes.~그녀의 발표는 이십 분간 이어졌다.|The presentation includes three charts.~발표에 도표 세 개가 포함된다.
priority|우선순위|precedence|Safety is our highest priority.~안전이 우리의 최우선이다.|Give priority to urgent requests.~긴급 요청을 우선 처리해라.
record|기록; 기록하다|file,log|Keep a record of every payment.~모든 지급 내역을 기록해라.|We record customer feedback weekly.~우리는 고객 의견을 매주 기록한다.
reference|참고, 추천인|source,recommendation|Keep this guide for future reference.~나중에 참고하도록 안내서를 보관해라.|Please provide two professional references.~직장 관련 추천인 두 명을 제시해라.
reminder|알림, 상기시키는 것|prompt|We sent a reminder about the deadline.~우리는 마감일 알림을 보냈다.|Set a reminder for the call.~통화 알림을 설정해라.
request|요청; 요청하다|appeal,ask for|Your request has been approved.~요청이 승인되었다.|Please request a receipt.~영수증을 요청해라.
requirement|요건, 요구 사항|condition|Experience is a basic requirement.~경험이 기본 요건이다.|The design meets every requirement.~설계는 모든 요구 사항을 충족한다.
response|응답|reply|We received a prompt response.~우리는 빠른 답을 받았다.|Thank you for your response.~응답해 주셔서 감사합니다.
revision|수정, 개정|amendment|The final revision is attached.~최종 수정본이 첨부되어 있다.|The schedule needs minor revisions.~일정을 조금 수정해야 한다.
signature|서명||Your signature is required here.~여기에 서명이 필요하다.|The document has an electronic signature.~문서에는 전자 서명이 있다.
statement|진술, 명세서|declaration,account|Check your monthly bank statement.~월별 은행 거래 명세서를 확인해라.|The company released a statement.~회사가 성명을 발표했다.
summary|요약|outline|Write a short summary of the meeting.~회의를 짧게 요약해라.|The summary highlights key changes.~요약문은 핵심 변경 사항을 강조한다.
survey|설문, 조사|questionnaire|Please complete our customer survey.~고객 설문에 응해 주세요.|The survey measured employee satisfaction.~설문은 직원 만족도를 측정했다.
update|최신 정보; 갱신하다|revision|Send me an update tomorrow.~내일 최신 상황을 알려줘라.|Please update your contact details.~연락처를 갱신해라.
attendance|출석, 참석|presence|Attendance is recorded electronically.~출석은 전자 방식으로 기록된다.|Workshop attendance exceeded expectations.~워크숍 참석자가 예상을 넘었다.
briefing|업무 설명, 사전 안내|orientation|The safety briefing starts at eight.~안전 안내는 여덟 시에 시작한다.|All guides attended the briefing.~모든 안내원이 사전 설명에 참석했다.
ceremony|의식, 기념식|formal event|The opening ceremony is on Monday.~개관식은 월요일이다.|Guests gathered after the ceremony.~행사 후 손님들이 모였다.
discussion|논의, 토론|conversation|We need further discussion.~우리는 추가 논의가 필요하다.|The discussion focused on transport.~토론은 교통에 집중되었다.
event|행사, 사건|occasion|The event is open to the public.~그 행사는 일반인에게 열려 있다.|We postponed the outdoor event.~우리는 야외 행사를 연기했다.
exhibition|전시회|display|The exhibition features local artists.~전시회는 지역 작가들을 소개한다.|The exhibition ends this Sunday.~전시회는 이번 일요일에 끝난다.
forum|토론회, 의견 교환의 장|discussion meeting|The forum addresses city planning.~토론회는 도시 계획을 다룬다.|Register online for the forum.~토론회에 온라인으로 등록해라.
gathering|모임|meeting|The annual gathering attracts former staff.~연례 모임에는 전 직원들이 온다.|It was a small informal gathering.~작고 편안한 모임이었다.
invitation|초대, 초대장||An invitation was sent by email.~초대장이 이메일로 발송되었다.|Please respond to the invitation.~초대에 응답해 주세요.
lecture|강연, 강의|talk|The lecture covers renewable energy.~강연은 재생에너지를 다룬다.|Seats for the lecture are limited.~강연 좌석은 한정되어 있다.
location|위치, 장소|site|The new location is near a station.~새 장소는 역 근처이다.|Confirm the delivery location.~배송 위치를 확인해라.
moderator|토론 진행자|facilitator|The moderator introduced each speaker.~진행자가 각 발표자를 소개했다.|The moderator invited questions.~진행자가 질문을 받았다.
orientation|신입 안내 교육|induction|New staff attend orientation on Monday.~신입 직원은 월요일에 안내 교육을 받는다.|The orientation includes a building tour.~교육에는 건물 견학이 포함된다.
panel|토론자 집단, 위원단|committee|A panel will discuss the results.~토론자들이 결과를 논의할 것이다.|The panel selected three finalists.~심사위원단이 결선 진출자 세 명을 골랐다.
registration|등록|enrollment|Registration closes on Friday.~등록은 금요일에 마감된다.|Your registration includes lunch.~등록에는 점심이 포함된다.
seating|좌석 배치, 좌석|seats|The seating plan is on the door.~좌석 배치도가 문에 있다.|Additional seating is available upstairs.~위층에 추가 좌석이 있다.
session|한 차례의 회의·수업|meeting,period|The morning session starts at ten.~오전 회기는 열 시에 시작한다.|Choose one afternoon session.~오후 강좌 하나를 골라라.
seminar|세미나, 연구 토론회|workshop|The seminar is free for members.~세미나는 회원에게 무료이다.|She led a seminar on leadership.~그녀는 리더십 세미나를 진행했다.
speaker|연사, 스피커|presenter|The speaker answered every question.~연사가 모든 질문에 답했다.|Check the speakers before the presentation.~발표 전에 스피커를 점검해라.
speech|연설, 말하기|address|The mayor gave a short speech.~시장이 짧은 연설을 했다.|Her speech emphasized cooperation.~그녀의 연설은 협력을 강조했다.
venue|행사장|location|The venue can hold three hundred people.~행사장은 삼백 명을 수용할 수 있다.|We changed the venue due to rain.~우리는 비 때문에 행사장을 바꿨다.
workshop|실습 중심 강좌, 작업장|training session|The workshop teaches basic photography.~워크숍은 기초 사진술을 가르친다.|Tools are stored in the workshop.~도구는 작업장에 보관된다.
audience|청중|listeners|The audience asked thoughtful questions.~청중이 깊이 있는 질문을 했다.|This talk is intended for a general audience.~이 강연은 일반 청중을 대상으로 한다.
announcement|발표, 공지|notice|Listen for the next announcement.~다음 안내 방송을 들어라.|The announcement confirms the opening date.~공지에 개장 날짜가 확정되어 있다.
bulletin|공보, 짧은 공지|notice|The bulletin lists upcoming events.~소식지에 예정된 행사들이 실려 있다.|Read the safety bulletin.~안전 공지를 읽어라.
collaboration|협력, 공동 작업|cooperation|The project requires close collaboration.~사업에는 긴밀한 협력이 필요하다.|Our collaboration began last spring.~우리의 협력은 지난봄에 시작되었다.
commitment|약속, 헌신|dedication,pledge|The role requires a weekly time commitment.~그 역할에는 매주 시간을 내야 한다.|The team showed strong commitment.~팀은 강한 헌신을 보였다.
consensus|합의, 의견 일치|agreement|The committee reached a consensus.~위원회는 합의에 도달했다.|There is no consensus on the date.~날짜에 대한 합의가 없다.
consultation|상담, 자문|discussion|Book a consultation with our designer.~디자이너와 상담을 예약해라.|The decision followed public consultation.~결정은 공공 의견 수렴 후 내려졌다.
convention|대회, 대규모 회의; 관례|conference,custom|The convention attracts travel agents.~그 대회에는 여행업 관계자들이 모인다.|Follow the usual naming convention.~일반적인 이름 표기 관례를 따라라.
decision|결정|choice|The final decision rests with the manager.~최종 결정권은 관리자에게 있다.|We need a decision by noon.~정오까지 결정이 필요하다.
delegation|대표단, 권한 위임|representatives|A delegation visited the factory.~대표단이 공장을 방문했다.|Effective delegation frees up management time.~효과적인 권한 위임은 관리자의 시간을 확보한다.
demonstration|시연, 입증|display|A live demonstration follows the talk.~강연 뒤에 현장 시연이 이어진다.|The demonstration shows how the device works.~시연은 장치의 작동법을 보여준다.
explanation|설명|clarification|The manual offers a clear explanation.~설명서가 명확한 설명을 제공한다.|Customers deserve an explanation for the delay.~고객은 지연 이유를 설명받아야 한다.
interruption|방해, 중단|disruption|We apologize for the interruption.~중단에 대해 사과드립니다.|There will be a brief service interruption.~서비스가 잠시 중단될 예정이다.
introduction|소개, 도입|presentation|The session begins with a short introduction.~회기는 짧은 소개로 시작한다.|The introduction explains the report's purpose.~서론은 보고서의 목적을 설명한다.
participation|참여|involvement|Participation is voluntary.~참여는 자율적이다.|We welcome participation from all departments.~우리는 모든 부서의 참여를 환영한다.
preparation|준비|planning|Careful preparation prevents delays.~철저한 준비는 지연을 막는다.|Food preparation begins at six.~음식 준비는 여섯 시에 시작된다.
recommendation|추천, 권고|suggestion|The committee made three recommendations.~위원회는 세 가지 권고를 했다.|I chose the hotel on her recommendation.~나는 그녀의 추천으로 호텔을 골랐다.
remark|발언, 짧은 언급|comment|He made a brief remark about sales.~그는 매출에 관해 짧게 언급했다.|Her closing remarks thanked the staff.~그녀는 맺음말에서 직원들에게 감사했다.
representation|대표 활동, 표현|depiction|Every department needs representation.~각 부서의 대표 참여가 필요하다.|The chart is a visual representation of sales.~차트는 매출을 시각적으로 표현한 것이다.
resolution|해결, 결의안|settlement|We are working toward a resolution.~우리는 해결을 위해 노력 중이다.|The board passed the resolution.~이사회가 결의안을 통과시켰다.
responsibility|책임, 담당 업무|duty|Scheduling is my responsibility.~일정 조정은 내 담당이다.|The role includes several responsibilities.~그 역할에는 여러 담당 업무가 있다.
review|검토, 평가|assessment|The proposal is under review.~제안서는 검토 중이다.|Please review the attached contract.~첨부 계약서를 검토해 주세요.
selection|선택, 선발; 구비 품목|choice|The selection process takes two weeks.~선발 절차는 이 주 걸린다.|The store offers a wide selection of lamps.~가게는 다양한 램프를 갖추고 있다.
submission|제출, 제출물|entry|The submission deadline is tomorrow.~제출 마감은 내일이다.|We received fifty submissions.~우리는 제출물 오십 개를 받았다.
suggestion|제안|proposal|Do you have a suggestion for the venue?~행사장에 관한 제안이 있나요?|Her suggestion saved us time.~그녀의 제안이 시간을 절약해 주었다.
translation|번역|rendering|The brochure needs a Korean translation.~안내 책자에 한국어 번역이 필요하다.|Check the translation for errors.~번역에 오류가 있는지 확인해라.
volunteer|자원봉사자; 자원하다||Each volunteer received training.~봉사자마다 교육을 받았다.|She volunteered to organize the event.~그녀는 행사 준비를 자원했다.
welcome|환영하다; 환영|greet|We welcome suggestions from staff.~우리는 직원들의 제안을 환영한다.|The visitors received a warm welcome.~방문객들은 따뜻한 환영을 받았다.
`);
add('토익단어',2,'인사·출장·숙박',`
employer|고용주||The employer provides health insurance.~고용주는 건강보험을 제공한다.|Contact your previous employer for a reference.~추천서는 이전 고용주에게 요청해라.
employment|고용, 취업|work|The agency helps people find employment.~그 기관은 취업을 돕는다.|Employment begins on the first of May.~근무는 오월 일일부터 시작된다.
recruitment|채용, 모집|hiring|Recruitment takes place every spring.~채용은 봄마다 진행된다.|The recruitment team reviewed the applications.~채용팀이 지원서를 검토했다.
candidate|후보자, 지원자|applicant|The candidate has management experience.~지원자는 관리 경험이 있다.|We interviewed three candidates.~우리는 지원자 세 명을 면접했다.
application|지원서, 신청; 적용||Submit your application online.~지원서를 온라인으로 제출해라.|The application requires two references.~지원서에 추천인 두 명이 필요하다.
résumé|이력서|CV|Attach your résumé to the message.~메시지에 이력서를 첨부해라.|Her résumé lists several languages.~그녀의 이력서에는 여러 언어 능력이 적혀 있다.
interview|면접, 인터뷰||The interview is scheduled for Tuesday.~면접은 화요일로 예정되어 있다.|We will interview the final candidate tomorrow.~우리는 내일 마지막 지원자를 면접한다.
position|직위, 자리|post,role|The position involves frequent travel.~그 직위는 출장이 잦다.|She applied for a management position.~그녀는 관리직에 지원했다.
opening|빈 일자리, 개점|vacancy|There is an opening in accounting.~회계부에 빈자리가 있다.|The store opening attracted many customers.~상점 개점에 고객이 많이 왔다.
career|직업 경력|profession|She began her career in banking.~그녀는 은행업에서 경력을 시작했다.|The course supports career development.~그 과정은 경력 개발을 지원한다.
profession|전문 직업|occupation|Teaching is a demanding profession.~교직은 많은 노력을 요구하는 직업이다.|What attracted you to this profession?~무엇 때문에 이 직업에 관심을 가졌나요?
occupation|직업|job,profession|Please state your current occupation.~현재 직업을 적어 주세요.|The survey compares different occupations.~설문은 여러 직업을 비교한다.
experience|경험|background|Previous experience is preferred.~이전 경험이 있으면 우대한다.|She has experience with large projects.~그녀는 대규모 사업 경험이 있다.
expertise|전문 지식, 전문성|specialized knowledge|We need expertise in software design.~소프트웨어 설계 전문성이 필요하다.|His expertise improved the process.~그의 전문성이 공정을 개선했다.
skill|기술, 능력|ability|Communication is an essential skill.~소통은 필수 능력이다.|The workshop develops practical skills.~워크숍은 실무 능력을 길러 준다.
training|교육, 훈련|instruction|Training is provided on site.~교육은 현장에서 제공된다.|All employees complete safety training.~모든 직원은 안전 교육을 이수한다.
internship|인턴십|work placement|The internship lasts three months.~인턴십은 석 달간 진행된다.|She learned bookkeeping during her internship.~그녀는 인턴십에서 장부 정리를 배웠다.
probation|수습 기간|trial period|The probation period lasts six months.~수습 기간은 여섯 달이다.|New employees receive feedback during probation.~신입 직원은 수습 기간에 평가를 받는다.
promotion|승진, 홍보 행사|advancement|He received a promotion in June.~그는 유월에 승진했다.|The store runs a weekend promotion.~가게는 주말 판촉 행사를 한다.
transfer|이동, 전근; 옮기다||She requested a transfer to Seoul.~그녀는 서울로 전근을 요청했다.|Transfer the file to the shared folder.~파일을 공용 폴더로 옮겨라.
resignation|사직|departure|The manager announced her resignation.~관리자가 사직을 발표했다.|Please submit a resignation letter.~사직서를 제출해라.
retirement|은퇴, 퇴직||The company held a retirement party.~회사는 퇴직 기념 파티를 열었다.|He is planning for retirement.~그는 은퇴를 준비하고 있다.
replacement|대체 인력, 교체품|substitute|We are looking for a replacement.~우리는 대체 인력을 찾고 있다.|A replacement part arrived today.~교체 부품이 오늘 도착했다.
staff|직원 전체|personnel|Our staff speak several languages.~직원들은 여러 언어를 한다.|Additional staff are needed this weekend.~이번 주말에 추가 인력이 필요하다.
personnel|인사, 직원들|staff|The personnel department handles recruitment.~인사부가 채용을 맡는다.|Only authorized personnel may enter.~허가된 직원만 들어갈 수 있다.
workforce|전체 노동 인력|employees|The workforce has doubled.~직원 수가 두 배가 되었다.|We provide training for the workforce.~우리는 직원들에게 교육을 제공한다.
teamwork|협동 작업|cooperation|Good teamwork reduced delays.~좋은 협동이 지연을 줄였다.|The exercise encourages teamwork.~그 활동은 협동을 장려한다.
leadership|지도력|guidance|She showed strong leadership.~그녀는 강한 지도력을 보였다.|The course focuses on leadership skills.~그 과정은 지도력에 초점을 둔다.
performance|성과, 수행|results|The review measures job performance.~평가는 업무 성과를 측정한다.|Performance improved after training.~교육 후 성과가 개선되었다.
evaluation|평가|assessment|An evaluation follows the trial period.~수습 기간 뒤에 평가가 따른다.|The evaluation includes customer feedback.~평가에는 고객 의견이 포함된다.
productivity|생산성|efficiency|Better tools improved productivity.~좋은 도구가 생산성을 높였다.|The report measures weekly productivity.~보고서는 주간 생산성을 측정한다.
salary|봉급, 연봉|pay|The salary is paid monthly.~급여는 매달 지급된다.|We discussed the starting salary.~우리는 초봉을 논의했다.
wage|임금|pay|The hourly wage has increased.~시급이 올랐다.|Workers receive wages every Friday.~직원들은 금요일마다 임금을 받는다.
bonus|상여금, 추가 혜택|extra payment|Employees received an annual bonus.~직원들은 연간 상여금을 받았다.|A free breakfast is an added bonus.~무료 아침은 추가 혜택이다.
commission|판매 수수료|fee|Sales staff earn commission.~판매 직원은 판매 수수료를 받는다.|The agency charges a small commission.~대행사는 소액 수수료를 받는다.
compensation|보수, 보상|payment|The package includes competitive compensation.~조건에는 경쟁력 있는 보수가 포함된다.|Passengers received compensation for the delay.~승객들은 지연 보상을 받았다.
payroll|급여 지급 명부·업무||Payroll is processed on Thursday.~급여 처리는 목요일에 이뤄진다.|The company added ten people to its payroll.~회사는 직원 열 명을 새로 고용했다.
pension|연금|retirement income|The company offers a pension plan.~회사는 연금 제도를 제공한다.|She began receiving her pension last year.~그녀는 작년부터 연금을 받았다.
leave|휴가; 떠나다|time off|She is on parental leave.~그녀는 육아휴직 중이다.|Please leave a contact number.~연락처를 남겨 주세요.
overtime|초과 근무||Overtime requires prior approval.~초과 근무에는 사전 승인이 필요하다.|We worked overtime to finish the order.~우리는 주문을 마치려고 초과 근무했다.
shift|교대 근무 시간|work period|My shift starts at six.~내 근무조는 여섯 시에 시작한다.|We need someone for the night shift.~야간 근무자가 필요하다.
absence|부재, 결근||Please report any absence.~결근하게 되면 알려라.|In her absence, I will lead the meeting.~그녀가 없으면 내가 회의를 진행한다.
flexibility|유연성||The role offers flexibility in working hours.~그 직무는 근무 시간이 유연하다.|We appreciate your flexibility.~융통성을 보여주셔서 감사합니다.
beneficiary|수혜자|recipient|Name a beneficiary on the form.~양식에 수혜자를 지정해라.|Employees are the main beneficiaries of the program.~직원이 그 프로그램의 주된 수혜자이다.
collegial|동료 간 협조적인|cooperative|We value a collegial atmosphere.~우리는 협조적인 분위기를 중시한다.|Her collegial approach improved meetings.~그녀의 협력적 태도가 회의를 개선했다.
commute|통근하다; 통근||I commute by train.~나는 기차로 출근한다.|The new office shortened my commute.~새 사무실로 통근 시간이 줄었다.
transportation|교통, 운송|transport|Public transportation is convenient here.~이곳은 대중교통이 편리하다.|Transportation costs are included.~교통비가 포함되어 있다.
vehicle|차량||The company provides a delivery vehicle.~회사는 배송 차량을 제공한다.|Park your vehicle in the marked area.~표시된 구역에 차를 세워라.
parking|주차||Free parking is available behind the hotel.~호텔 뒤에 무료 주차장이 있다.|Parking fees are not reimbursed.~주차료는 상환되지 않는다.
traffic|교통량, 통행||Traffic is heavy this morning.~오늘 아침 교통량이 많다.|The road is closed to traffic.~도로의 차량 통행이 차단되었다.
route|경로, 노선|path|The bus route has changed.~버스 노선이 바뀌었다.|Choose the fastest route to the airport.~공항까지 가장 빠른 경로를 골라라.
fare|교통 요금||The fare includes one checked bag.~요금에는 위탁 수하물 하나가 포함된다.|Pay the exact fare on the bus.~버스에서 정확한 요금을 내어라.
passenger|승객|traveler|Passengers should arrive early.~승객은 일찍 도착해야 한다.|The train carries five hundred passengers.~그 기차는 오백 명을 실어 나른다.
departure|출발|leaving|Departure is scheduled for six.~출발은 여섯 시로 예정되어 있다.|Check the departure board.~출발 안내판을 확인해라.
arrival|도착||Please confirm your arrival time.~도착 시간을 확인해 주세요.|The arrival hall is downstairs.~입국장은 아래층에 있다.
boarding|탑승||Boarding begins in twenty minutes.~탑승은 이십 분 뒤 시작된다.|Show your boarding pass at the gate.~탑승구에서 탑승권을 보여라.
gate|탑승구, 출입문||Our flight leaves from Gate Twelve.~우리 비행기는 십이 번 탑승구에서 출발한다.|The gate closes at seven.~출입문은 일곱 시에 닫힌다.
terminal|공항 터미널, 단말기||The shuttle connects the two terminals.~셔틀이 두 터미널을 잇는다.|Use the payment terminal at the counter.~계산대의 결제 단말기를 써라.
connection|연결, 환승편||We have a tight connection in Tokyo.~도쿄에서 환승 시간이 빠듯하다.|The hotel offers a fast internet connection.~호텔은 빠른 인터넷 연결을 제공한다.
layover|경유지 체류|stopover|We have a two-hour layover.~우리는 환승 대기 시간이 두 시간이다.|The layover allows time for lunch.~경유 중 점심 먹을 시간이 있다.
luggage|여행 짐|baggage|Keep your luggage with you.~짐을 항상 가지고 있어라.|The hotel can store your luggage.~호텔에서 짐을 보관할 수 있다.
baggage|수하물|luggage|Collect your baggage downstairs.~아래층에서 수하물을 찾아라.|The baggage allowance is twenty kilograms.~허용 수하물은 이십 킬로그램이다.
suitcase|여행용 가방||My suitcase has wheels.~내 여행 가방에는 바퀴가 있다.|Label your suitcase clearly.~가방에 이름표를 분명히 붙여라.
passport|여권||Your passport must be valid.~여권이 유효해야 한다.|Keep a copy of your passport.~여권 사본을 보관해라.
visa|입국 사증||Check whether you need a visa.~비자가 필요한지 확인해라.|The visa application takes two weeks.~비자 신청에는 이 주가 걸린다.
customs|세관||Declare the goods at customs.~세관에서 물품을 신고해라.|Customs officers checked the package.~세관 직원이 소포를 확인했다.
immigration|출입국 관리, 이민||Proceed to immigration after landing.~착륙 후 입국 심사대로 가라.|The immigration queue was short.~입국 심사 줄이 짧았다.
destination|목적지||Our final destination is Busan.~최종 목적지는 부산이다.|Please enter your destination.~목적지를 입력해라.
accommodation|숙박 시설|lodging|Accommodation is included in the package.~패키지에는 숙박이 포함된다.|Book accommodation near the venue.~행사장 근처에 숙소를 예약해라.
lodging|숙박, 숙소|accommodation|The fee covers lodging and meals.~요금은 숙식비를 포함한다.|We found affordable lodging.~우리는 저렴한 숙소를 찾았다.
booking|예약|reservation|Your booking is confirmed.~예약이 확정되었다.|Manage your booking online.~예약을 온라인으로 관리해라.
reception|접수처, 환영 행사|front desk|Ask reception for an extra towel.~접수처에 수건을 더 요청해라.|A reception follows the ceremony.~의식 후 환영 행사가 이어진다.
receptionist|접수 담당자||The receptionist gave me a room key.~접수 직원이 객실 열쇠를 주었다.|Our receptionist speaks English and Korean.~접수 직원은 영어와 한국어를 한다.
lobby|로비||Meet the guide in the lobby.~로비에서 안내원을 만나라.|The lobby has free wireless internet.~로비에는 무료 무선 인터넷이 있다.
concierge|호텔의 안내·편의 담당자||The concierge booked our tickets.~호텔 안내원이 표를 예약해 주었다.|Ask the concierge about local restaurants.~안내원에게 지역 식당을 물어봐라.
porter|짐 운반 직원||The porter carried our bags.~짐 운반 직원이 가방을 옮겼다.|A porter is waiting by the entrance.~짐 운반 직원이 입구에서 기다린다.
housekeeping|객실 청소 업무||Housekeeping will bring fresh towels.~청소 담당자가 새 수건을 가져올 것이다.|Please call housekeeping for assistance.~도움은 객실 관리팀에 전화해라.
occupancy|객실 점유, 입주||Hotel occupancy is high in summer.~여름에는 객실 점유율이 높다.|The room allows double occupancy.~그 객실은 두 명이 쓸 수 있다.
suite|스위트룸, 방 묶음||The suite includes a sitting room.~스위트룸에는 거실이 포함된다.|We upgraded to a suite.~우리는 스위트룸으로 등급을 올렸다.
amenity|편의 시설·용품||The hotel offers several amenities.~호텔은 여러 편의 시설을 제공한다.|A swimming pool is a popular amenity.~수영장은 인기 있는 편의 시설이다.
complimentary|무료로 제공되는|free of charge|Breakfast is complimentary.~아침 식사는 무료 제공이다.|Guests receive complimentary newspapers.~투숙객은 신문을 무료로 받는다.
check-in|탑승·숙박 등록||Check-in begins at three.~체크인은 세 시부터이다.|Online check-in saves time.~온라인 탑승 수속은 시간을 절약한다.
check-out|퇴실 수속||Check-out is at eleven.~퇴실 시간은 열한 시이다.|Late check-out may involve a fee.~늦은 퇴실에는 요금이 붙을 수 있다.
upgrade|등급 향상; 업그레이드하다||We received a room upgrade.~우리는 객실 등급을 올려 받았다.|You can upgrade your seat online.~온라인으로 좌석 등급을 올릴 수 있다.
rental|임대, 대여||The rental includes insurance.~대여 요금에는 보험이 포함된다.|Car rental desks are downstairs.~렌터카 데스크는 아래층에 있다.
lease|임대 계약; 임대하다||The lease expires in September.~임대 계약은 구월에 끝난다.|We lease office space downtown.~우리는 도심 사무실을 임차한다.
insurance|보험||Travel insurance is recommended.~여행 보험이 권장된다.|The insurance covers lost luggage.~보험은 수하물 분실을 보장한다.
coverage|보장 범위, 보도||Check your insurance coverage.~보험 보장 범위를 확인해라.|The event received local news coverage.~행사가 지역 뉴스에 보도되었다.
claim|청구; 주장||Submit a claim for damaged luggage.~손상된 수하물에 보상을 청구해라.|The claim requires supporting documents.~청구에는 증빙 서류가 필요하다.
assistance|도움|help|Call this number for assistance.~도움이 필요하면 이 번호로 전화해라.|Airport staff provided assistance.~공항 직원이 도움을 주었다.
emergency|비상사태||Use this exit in an emergency.~비상시에 이 출구를 써라.|Emergency contacts are listed here.~긴급 연락처가 여기에 있다.
evacuation|대피||The evacuation route is marked.~대피 경로가 표시되어 있다.|Staff practiced an evacuation.~직원들은 대피 훈련을 했다.
security|보안, 경비||Security checks may take time.~보안 검사에는 시간이 걸릴 수 있다.|Report lost badges to security.~분실 배지는 경비실에 알려라.
screening|보안 검사, 선별 검사||Baggage screening is mandatory.~수하물 검사는 의무적이다.|Candidates undergo an initial screening.~지원자는 초기 심사를 거친다.
inspection|점검, 검사||The room passed the safety inspection.~객실은 안전 검사를 통과했다.|An inspection is scheduled for Friday.~검사는 금요일로 예정되어 있다.
accessibility|접근성||The renovation improves accessibility.~보수 공사는 접근성을 개선한다.|Ask about wheelchair accessibility.~휠체어 접근 가능 여부를 물어봐라.
ramp|경사로||A ramp leads to the entrance.~경사로가 입구로 이어진다.|Keep the ramp clear.~경사로에 장애물을 두지 마라.
elevator|승강기|lift|Take the elevator to the fifth floor.~엘리베이터로 오 층에 가라.|The elevator is under maintenance.~엘리베이터는 정비 중이다.
escalator|에스컬레이터||Use the escalator on your left.~왼쪽 에스컬레이터를 써라.|Hold the handrail on the escalator.~에스컬레이터에서 난간을 잡아라.
shuttle|정기 왕복 운송편||A shuttle runs every thirty minutes.~셔틀이 삼십 분마다 운행한다.|The hotel shuttle is complimentary.~호텔 셔틀은 무료이다.
`);
add('토익단어',2,'재무·구매·물류',`
account|계좌, 거래처, 장부||Open a savings account.~저축 계좌를 개설해라.|She manages our largest account.~그녀는 최대 거래처를 관리한다.
balance|잔액, 균형||Check your account balance.~계좌 잔액을 확인해라.|The invoice shows the remaining balance.~청구서에 남은 잔액이 표시된다.
transaction|거래||Each transaction is recorded.~거래마다 기록된다.|The transaction was completed online.~그 거래는 온라인으로 완료되었다.
payment|지급, 결제||Payment is due within thirty days.~대금은 삼십 일 안에 내야 한다.|We accept electronic payment.~전자 결제가 가능하다.
installment|분할 납부금||You can pay in monthly installments.~매달 나누어 낼 수 있다.|The final installment is due in May.~마지막 분할금 납기는 오월이다.
interest|이자; 관심||The account earns interest.~그 계좌에는 이자가 붙는다.|Thank you for your interest in our products.~제품에 관심을 보여주셔서 감사합니다.
loan|대출, 대여||The bank approved the loan.~은행이 대출을 승인했다.|The equipment is on loan.~그 장비는 대여 중이다.
credit|신용, 외상, 계정에 더하는 금액||We can offer credit to regular clients.~단골 고객에게 외상을 제공할 수 있다.|The refund will appear as a credit.~환불은 계정에 더해진 금액으로 표시될 것이다.
debt|빚, 채무||The company reduced its debt.~회사는 빚을 줄였다.|Repay the debt before it grows.~빚이 늘기 전에 갚아라.
mortgage|부동산 담보 대출||They applied for a mortgage.~그들은 주택 담보 대출을 신청했다.|The mortgage payment is monthly.~담보 대출금은 매달 상환한다.
asset|자산, 유용한 자질||The building is a company asset.~건물은 회사 자산이다.|Her language skills are an asset.~그녀의 언어 능력은 강점이다.
liability|부채, 법적 책임||The balance sheet lists liabilities.~재무상태표에 부채가 나열된다.|The contract limits our liability.~계약은 우리의 책임 범위를 제한한다.
equity|자기자본, 지분||The founders hold most of the equity.~창업자들이 지분 대부분을 보유한다.|Equity equals assets minus liabilities.~자기자본은 자산에서 부채를 뺀 것이다.
capital|자본||The business needs more capital.~그 사업에는 자본이 더 필요하다.|They raised capital from investors.~그들은 투자자로부터 자본을 조달했다.
investment|투자||The new machinery is a major investment.~새 기계는 큰 투자이다.|The report describes planned investments.~보고서는 계획된 투자를 설명한다.
investor|투자자||Investors asked about the strategy.~투자자들이 전략을 물었다.|The company attracted a new investor.~회사가 새 투자자를 유치했다.
profit|이익||Profit rose despite lower sales.~매출이 줄었지만 이익은 늘었다.|The store made a small profit.~가게는 소액의 이익을 냈다.
loss|손실, 분실||The firm reported a quarterly loss.~회사는 분기 손실을 발표했다.|Report the loss of your badge.~배지 분실을 신고해라.
margin|차이, 이익률, 여백||The profit margin improved.~이익률이 개선되었다.|Leave a wide margin on the page.~페이지에 넓은 여백을 남겨라.
turnover|매출액, 직원 교체율||Annual turnover exceeded expectations.~연간 매출액이 예상을 넘었다.|High staff turnover increases training costs.~높은 이직률은 교육비를 늘린다.
tax|세금||The price includes tax.~가격에는 세금이 포함된다.|Keep records for tax purposes.~세무 목적으로 기록을 보관해라.
deduction|공제, 차감||The statement shows a tax deduction.~명세서에 세금 공제가 표시된다.|A deduction was made for the deposit.~보증금이 차감되었다.
exemption|면제||The organization qualifies for an exemption.~그 단체는 면제 자격이 있다.|Apply for the fee exemption online.~요금 면제를 온라인으로 신청해라.
subsidy|보조금||The project received a government subsidy.~그 사업은 정부 보조금을 받았다.|The subsidy lowers transport costs.~보조금은 운송비를 낮춘다.
grant|지원금; 주다||The school received a research grant.~학교는 연구 지원금을 받았다.|The manager granted extra time.~관리자는 시간을 더 주었다.
funding|자금 지원||Funding was approved yesterday.~자금 지원이 어제 승인되었다.|The program depends on public funding.~그 프로그램은 공공 자금에 의존한다.
fund|기금; 자금을 대다||The fund supports local artists.~기금은 지역 예술가를 지원한다.|The company will fund the training.~회사가 교육비를 댈 것이다.
donation|기부금, 기증품||Your donation supports the library.~기부금은 도서관을 지원한다.|We collected donations at the event.~우리는 행사에서 기부금을 모았다.
contribution|기여, 기여금||We appreciate your contribution.~여러분의 기여에 감사드립니다.|Employee contributions support the fund.~직원 기여금이 기금을 지원한다.
dividend|배당금||The board declared a dividend.~이사회가 배당을 선언했다.|Shareholders received the dividend in June.~주주들은 유월에 배당금을 받았다.
currency|통화, 화폐||Which currency do you accept?~어떤 통화를 받나요?|Currency values can change.~통화 가치는 변할 수 있다.
exchange|교환, 환전||The exchange rate is displayed.~환율이 표시되어 있다.|You may exchange the item within a week.~일주일 안에 물품을 교환할 수 있다.
rate|비율, 요율, 요금||The hourly rate is listed here.~시간당 요금이 여기에 있다.|The hotel offers a weekend rate.~호텔은 주말 요금을 제공한다.
fee|수수료, 요금||There is a small registration fee.~소액의 등록비가 있다.|The fee includes materials.~요금에는 재료가 포함된다.
penalty|벌금, 불이익||Late payments incur a penalty.~늦게 내면 가산금이 붙는다.|Cancel early to avoid a penalty.~위약금을 피하려면 일찍 취소해라.
fine|벌금; 좋은||A parking fine was issued.~주차 위반 벌금이 부과되었다.|Pay the fine within two weeks.~이 주 안에 벌금을 내어라.
quotation|견적서, 인용||Request a written quotation.~서면 견적을 요청해라.|The quotation is valid for thirty days.~견적은 삼십 일간 유효하다.
quote|견적을 제시하다; 인용하다||Can you quote a price for installation?~설치 비용을 견적 낼 수 있나요?|The article quotes the director.~기사는 이사의 말을 인용한다.
audit|감사, 정밀 조사||The annual audit starts next month.~연례 감사는 다음 달에 시작한다.|Auditors will audit our accounts.~감사인들이 회계를 검사할 것이다.
accounting|회계||She studied accounting at college.~그녀는 대학에서 회계를 공부했다.|Send the receipts to accounting.~영수증을 회계부로 보내라.
bookkeeping|장부 기록 업무||The course teaches basic bookkeeping.~강좌는 기초 장부 기록법을 가르친다.|Accurate bookkeeping helps prevent errors.~정확한 장부 기록은 오류를 예방한다.
ledger|회계 원장||Enter the payment in the ledger.~지급액을 원장에 기입해라.|The ledger matches the bank records.~원장과 은행 기록이 일치한다.
forecast|예측, 전망||The sales forecast is optimistic.~매출 전망은 낙관적이다.|We forecast higher demand in July.~우리는 칠월 수요 증가를 예상한다.
projection|추정 전망치||The projection assumes stable prices.~전망치는 가격 안정을 가정한다.|Revise the revenue projection.~매출 전망치를 수정해라.
expenditure|지출|spending|Capital expenditure increased this year.~올해 자본 지출이 늘었다.|The report tracks monthly expenditure.~보고서는 월별 지출을 추적한다.
savings|저축액, 절감액||The changes produced substantial savings.~변경으로 상당한 절감이 생겼다.|She keeps her savings in a separate account.~그녀는 저축액을 별도 계좌에 둔다.
allowance|수당, 허용량||Staff receive a travel allowance.~직원들은 출장 수당을 받는다.|The luggage allowance is clearly stated.~수하물 허용량이 명시되어 있다.
allocation|배분, 배정액||The budget allocation has changed.~예산 배정이 바뀌었다.|Each team received an equal allocation.~각 팀은 같은 몫을 받았다.
premium|보험료; 고급의||The insurance premium is paid annually.~보험료는 매년 낸다.|Premium seats cost more.~고급 좌석은 더 비싸다.
subscription|구독, 정기 이용 계약||Renew your subscription online.~구독을 온라인으로 갱신해라.|The subscription includes weekly updates.~구독에는 주간 소식이 포함된다.
renewal|갱신||The renewal notice arrived today.~갱신 안내가 오늘 왔다.|Membership renewal is optional.~회원 자격 갱신은 선택이다.
procurement|조달, 구매 업무|purchasing|The procurement team compares suppliers.~조달팀은 공급업체를 비교한다.|Procurement costs have fallen.~조달 비용이 줄었다.
inventory|재고, 재고 목록||Check inventory before ordering.~주문 전에 재고를 확인해라.|We conduct an inventory count monthly.~우리는 매달 재고를 센다.
stock|재고, 주식||The item is back in stock.~그 물품이 다시 입고되었다.|We keep extra stock in the warehouse.~우리는 여분 재고를 창고에 둔다.
warehouse|창고||The warehouse is near the port.~창고는 항구 근처이다.|Deliveries arrive at the warehouse daily.~물품은 창고에 매일 도착한다.
storage|보관, 저장 공간||This room provides extra storage.~이 방은 추가 보관 공간을 제공한다.|Storage fees apply after one week.~일주일 후에는 보관료가 붙는다.
distribution|유통, 분배||Distribution begins tomorrow.~배포는 내일 시작된다.|The company operates a distribution center.~회사는 물류 센터를 운영한다.
dispatch|발송; 발송하다||Dispatch is scheduled for Friday.~발송은 금요일로 예정되어 있다.|We will dispatch your order today.~오늘 주문품을 발송하겠습니다.
consignment|위탁 발송 물품||The consignment contains twenty boxes.~그 화물은 상자 스무 개이다.|We signed for the consignment.~우리는 화물을 받고 서명했다.
freight|화물, 화물 운송||Freight charges are included.~화물 운송비가 포함되어 있다.|Most freight travels by rail.~대부분의 화물은 철도로 이동한다.
cargo|적재 화물||The ship carries refrigerated cargo.~배가 냉장 화물을 운반한다.|Cargo must be secured.~화물은 단단히 고정해야 한다.
load|적재량, 짐; 싣다||The truck carries a heavy load.~트럭은 무거운 짐을 싣고 있다.|Load the boxes carefully.~상자를 조심히 실어라.
loading|적재 작업||Loading will finish at noon.~적재는 정오에 끝날 것이다.|Keep the loading area clear.~적재 구역을 비워라.
unloading|하역, 짐 내리기||Unloading takes about an hour.~하역은 한 시간쯤 걸린다.|Staff wear helmets during unloading.~직원들은 하역 중 헬멧을 쓴다.
packaging|포장, 포장재||The packaging is recyclable.~포장재는 재활용할 수 있다.|Better packaging reduced damage.~좋은 포장이 손상을 줄였다.
parcel|소포|package|Your parcel arrived this morning.~소포가 오늘 아침 도착했다.|Weigh the parcel before mailing.~발송 전에 소포 무게를 재라.
package|포장 물품, 묶음 상품||The package includes three services.~그 묶음 상품에는 서비스 세 개가 있다.|Please inspect the package on arrival.~도착하면 포장 물품을 확인해라.
label|라벨, 표지||Attach the label to the box.~상자에 라벨을 붙여라.|The label shows the delivery address.~라벨에는 배송 주소가 있다.
barcode|바코드||Scan the barcode at checkout.~계산할 때 바코드를 읽어라.|The barcode identifies each item.~바코드는 각 물품을 식별한다.
container|용기, 대형 운송 상자||Use a sealed container.~밀폐 용기를 써라.|The container arrived at the port.~컨테이너가 항구에 도착했다.
pallet|운송용 받침대||Place the boxes on a pallet.~상자들을 운반용 받침대에 놓아라.|The forklift moved the pallet.~지게차가 받침대를 옮겼다.
quantity|수량||Check the quantity against the order.~주문서와 수량을 대조해라.|Prices vary by quantity.~가격은 수량에 따라 다르다.
batch|일괄 처리분, 한 생산 묶음||The first batch passed inspection.~첫 생산분이 검사를 통과했다.|We process applications in batches.~우리는 신청서를 묶어서 처리한다.
bulk|대량, 큰 부피||Buying in bulk lowers costs.~대량 구매는 비용을 줄인다.|Bulk orders qualify for a discount.~대량 주문은 할인 대상이다.
sample|견본, 표본||We will send a free sample.~무료 견본을 보내겠습니다.|Inspect a sample from each batch.~생산 묶음마다 표본을 점검해라.
specification|명세, 규격||The specifications are attached.~규격서가 첨부되어 있다.|The product meets the required specifications.~제품은 요구 규격을 충족한다.
standard|기준, 표준||The device meets safety standards.~장치는 안전 기준을 충족한다.|We use a standard form.~우리는 표준 양식을 쓴다.
quality|품질||Quality is checked before shipping.~발송 전에 품질을 확인한다.|The new supplier offers consistent quality.~새 공급자는 일정한 품질을 제공한다.
defect|결함||We found a minor defect.~우리는 작은 결함을 찾았다.|Report any manufacturing defect.~제조 결함이 있으면 알려라.
damage|손상; 손상시키다||Check for damage before signing.~서명 전에 손상을 확인해라.|Water can damage the equipment.~물은 장비를 손상시킬 수 있다.
breakdown|고장, 세부 내역||A breakdown delayed production.~고장이 생산을 지연시켰다.|Send a breakdown of the costs.~비용 세부 내역을 보내라.
repair|수리; 수리하다||The repair will take two days.~수리는 이틀 걸린다.|We repair most models.~우리는 대부분 모델을 수리한다.
service|서비스, 정비||The service is available daily.~서비스는 매일 이용 가능하다.|The vehicle needs a service.~차량은 정비가 필요하다.
servicing|정기 정비||Regular servicing extends machine life.~정기 정비는 기계 수명을 늘린다.|Servicing is included for one year.~일 년간 정비가 포함된다.
installation|설치||Installation takes two hours.~설치는 두 시간 걸린다.|The installation fee is separate.~설치비는 별도이다.
assembly|조립, 모임||Assembly instructions are inside.~조립 설명은 안에 있다.|The parts are ready for assembly.~부품은 조립 준비가 되었다.
production|생산||Production begins next week.~생산은 다음 주에 시작된다.|The factory increased production.~공장이 생산량을 늘렸다.
manufacturing|제조업, 제조 과정||Manufacturing costs have risen.~제조 비용이 올랐다.|The city has a strong manufacturing sector.~그 도시는 제조업이 발달했다.
output|생산량, 출력||Daily output reached a record.~일일 생산량이 최고를 기록했다.|Check the printer output.~프린터 출력물을 확인해라.
input|투입, 입력, 의견||We welcome your input.~여러분의 의견을 환영한다.|Incorrect input caused the error.~잘못된 입력이 오류를 일으켰다.
supply|공급, 비축량||Supply remains stable.~공급은 안정적이다.|We supply equipment to schools.~우리는 학교에 장비를 공급한다.
demand|수요, 요구||Demand rises in summer.~수요는 여름에 증가한다.|The task demands careful attention.~그 업무는 세심한 주의를 요구한다.
shortage|부족||A staff shortage delayed service.~인력 부족이 서비스를 지연시켰다.|We face a shortage of parts.~우리는 부품 부족을 겪는다.
surplus|잉여, 남는 것||The store donated surplus food.~가게는 남는 식품을 기부했다.|The budget ended with a surplus.~예산 집행 결과 흑자가 남았다.
disruption|차질, 중단||The strike caused transport disruption.~파업이 교통 차질을 일으켰다.|We aim to minimize disruption.~우리는 차질을 최소화하려 한다.
backlog|밀린 업무·주문||The team cleared the backlog.~팀이 밀린 업무를 처리했다.|A backlog of orders remains.~밀린 주문이 남아 있다.
efficiency|효율||New software improved efficiency.~새 소프트웨어가 효율을 높였다.|The audit examines energy efficiency.~감사는 에너지 효율을 살핀다.
testing|시험, 검사||Testing begins after assembly.~조립 후 검사를 시작한다.|The product is still undergoing testing.~제품은 아직 검사 중이다.
measure|조치; 측정하다||We introduced a cost-saving measure.~우리는 비용 절감 조치를 도입했다.|Measure the doorway before delivery.~배송 전에 출입구를 재라.
measurement|측정, 치수||Take accurate measurements.~정확하게 치수를 재라.|The measurements are in centimeters.~치수 단위는 센티미터이다.
waste|낭비, 폐기물||The new process reduces waste.~새 공정은 폐기물을 줄인다.|Do not waste office supplies.~사무용품을 낭비하지 마라.
`);
add('토익단어',2,'업무 동사·성질·조건',`
accurate|정확한|precise|Please provide accurate figures.~정확한 수치를 제공해 주세요.|The inventory records are accurate.~재고 기록은 정확하다.
additional|추가의|extra|Additional fees may apply.~추가 요금이 있을 수 있다.|We need additional staff.~우리는 인력이 더 필요하다.
adequate|충분한, 적절한|sufficient|The room has adequate lighting.~방은 조명이 충분하다.|Allow adequate time for delivery.~배송에 충분한 시간을 두어라.
affordable|가격을 감당할 만한|reasonably priced|We offer affordable accommodation.~우리는 저렴한 숙박을 제공한다.|The plan makes training affordable.~그 계획은 감당할 수 있는 교육비를 만든다.
alternative|대안의; 대안|other option|An alternative route is available.~다른 경로를 이용할 수 있다.|We need a cheaper alternative.~더 저렴한 대안이 필요하다.
applicable|적용되는|relevant|The discount is applicable to members.~할인은 회원에게 적용된다.|Review all applicable regulations.~적용되는 모든 규정을 검토해라.
appropriate|적절한|suitable|Wear appropriate clothing.~적절한 복장을 해라.|Choose the appropriate form.~알맞은 양식을 골라라.
automatic|자동의|automated|The doors are automatic.~문은 자동이다.|Automatic renewal can be disabled.~자동 갱신은 끌 수 있다.
aware|알고 있는|informed|Staff are aware of the change.~직원들은 변경을 알고 있다.|Be aware of possible delays.~지연될 수 있음을 알아두어라.
capable|능력이 있는|competent|She is capable of managing the project.~그녀는 사업을 관리할 능력이 있다.|The machine is capable of faster output.~기계는 더 빠르게 생산할 수 있다.
competitive|경쟁력 있는, 경쟁적인||We offer competitive prices.~우리는 경쟁력 있는 가격을 제공한다.|The application process is competitive.~지원 절차는 경쟁이 치열하다.
confidential|기밀의|private|This information is confidential.~이 정보는 기밀이다.|Store confidential files securely.~기밀 파일을 안전하게 보관해라.
considerable|상당한|substantial|The change saved considerable time.~변경으로 상당한 시간이 절약되었다.|She has considerable experience.~그녀는 상당한 경험이 있다.
consistent|일관된|steady|We aim for consistent quality.~우리는 일정한 품질을 목표로 한다.|The figures are consistent with our records.~수치가 우리 기록과 일치한다.
consecutive|연속된|successive|Sales rose for three consecutive months.~매출이 석 달 연속 올랐다.|Take two consecutive days off.~연속으로 이틀 쉬어라.
corporate|회사의, 법인의||The hotel offers corporate rates.~호텔은 기업 고객 요금을 제공한다.|Read the corporate travel policy.~회사 출장 규정을 읽어라.
current|현재의|present|Please confirm your current address.~현재 주소를 확인해 주세요.|The current contract ends in June.~현재 계약은 유월에 끝난다.
customized|맞춤형의|tailored|We provide customized training.~우리는 맞춤 교육을 제공한다.|The furniture is customized for the office.~가구는 사무실에 맞춰 제작된다.
domestic|국내의|national|Domestic flights use Terminal One.~국내선은 일 터미널을 쓴다.|Domestic demand increased.~국내 수요가 증가했다.
effective|효과적인, 효력이 있는||The new policy is effective immediately.~새 정책은 즉시 효력이 있다.|Training is an effective solution.~교육은 효과적인 해결책이다.
efficient|효율적인|productive|The new printer is more efficient.~새 프린터는 더 효율적이다.|We need an efficient filing system.~효율적인 서류 정리 체계가 필요하다.
electronic|전자의||Electronic signatures are accepted.~전자 서명이 허용된다.|Keep an electronic copy.~전자 사본을 보관해라.
entire|전체의|whole|The entire building was inspected.~건물 전체를 검사했다.|Read the entire agreement.~계약서 전체를 읽어라.
equivalent|동등한|equal|Equivalent experience may be accepted.~동등한 경험도 인정될 수 있다.|We offer an equivalent replacement.~우리는 동등한 교체품을 제공한다.
exclusive|독점적인, 전용의||Members receive exclusive offers.~회원은 전용 혜택을 받는다.|The contract grants exclusive rights.~계약은 독점 권리를 부여한다.
existing|기존의|current|Existing customers receive a discount.~기존 고객은 할인을 받는다.|We will expand the existing warehouse.~우리는 기존 창고를 확장한다.
external|외부의|outside|An external consultant reviewed the plan.~외부 자문가가 계획을 검토했다.|Use an external drive for backup.~백업에 외장 드라이브를 써라.
familiar|익숙한|well-known|Are you familiar with this software?~이 소프트웨어에 익숙한가요?|The layout looks familiar.~배치가 익숙해 보인다.
financial|재정의, 금융의||The financial report is ready.~재무 보고서가 준비되었다.|Seek qualified financial advice.~자격 있는 사람의 재무 조언을 구해라.
flexible|유연한|adaptable|Working hours are flexible.~근무 시간은 유연하다.|We need a flexible schedule.~유연한 일정이 필요하다.
former|이전의|previous|A former colleague recommended her.~이전 동료가 그녀를 추천했다.|The former office is now a cafe.~옛 사무실은 이제 카페이다.
frequent|잦은|regular|Frequent travelers receive benefits.~자주 여행하는 고객은 혜택을 받는다.|Frequent checks prevent problems.~잦은 점검이 문제를 예방한다.
immediate|즉각적인|prompt|The issue requires immediate attention.~문제는 즉시 처리해야 한다.|Payment is due upon immediate delivery.~즉시 인도할 때 대금을 내야 한다.
improved|개선된|enhanced|The model has improved battery life.~그 모델은 배터리 수명이 개선되었다.|Customers noticed the improved service.~고객들이 개선된 서비스를 알아봤다.
inadequate|불충분한|insufficient|The storage space is inadequate.~보관 공간이 부족하다.|Inadequate instructions caused confusion.~불충분한 설명이 혼란을 일으켰다.
inconvenient|불편한|unsuitable|The meeting time is inconvenient.~회의 시간이 불편하다.|The detour is inconvenient but necessary.~우회는 불편하지만 필요하다.
individual|개별의; 개인|separate|Each employee receives individual feedback.~직원마다 개별 평가를 받는다.|Individual tickets cost more.~개별 표가 더 비싸다.
initial|첫 번째의, 초기의|first|The initial consultation is free.~첫 상담은 무료이다.|Our initial estimate was too low.~초기 견적이 너무 낮았다.
internal|내부의||This report is for internal use.~이 보고서는 내부용이다.|An internal review is underway.~내부 검토가 진행 중이다.
limited|제한된|restricted|Seating is limited.~좌석은 한정되어 있다.|The offer is available for a limited time.~혜택은 한정 기간 제공된다.
local|지역의|nearby|We use local suppliers.~우리는 지역 공급업체를 이용한다.|The hotel provides local maps.~호텔은 지역 지도를 제공한다.
minimum|최소의; 최솟값||A minimum order is required.~최소 주문량이 필요하다.|Keep delays to a minimum.~지연을 최소로 줄여라.
multiple|여러 개의|several|The software supports multiple users.~소프트웨어는 여러 사용자를 지원한다.|We received multiple applications.~우리는 여러 지원서를 받았다.
necessary|필요한|essential|These documents are necessary for registration.~등록에는 요구 서류가 필요하다.|Is a reservation necessary?~예약이 필요한가요?
optional|선택적인|voluntary|The afternoon tour is optional.~오후 견학은 선택이다.|Breakfast is an optional extra.~아침 식사는 선택 추가 항목이다.
original|원본의; 원래의||Keep the original receipt.~영수증 원본을 보관해라.|The original date has changed.~원래 날짜가 바뀌었다.
overdue|기한이 지난|late|The payment is overdue.~대금 납부 기한이 지났다.|Please return overdue books.~기한이 지난 책을 반납해라.
permanent|영구적인, 정규의|lasting|She accepted a permanent position.~그녀는 정규직을 받아들였다.|The change is permanent.~변경은 영구적이다.
previous|이전의|earlier|Include details of previous employment.~이전 직장 내용을 포함해라.|The previous version had an error.~이전 버전에는 오류가 있었다.
prior|사전의, 이전의|previous|Prior approval is required.~사전 승인이 필요하다.|Please arrive prior to nine.~아홉 시 전에 도착해라.
adjust|조정하다|modify|Adjust the seat height.~좌석 높이를 조절해라.|We adjusted the schedule.~우리는 일정을 조정했다.
advise|조언하다, 알려주다|recommend,inform|Please advise us of any changes.~변경 사항을 알려 주세요.|The consultant advised waiting.~자문가는 기다리라고 권했다.
afford|비용·시간을 감당하다||We cannot afford another delay.~우리는 더 지체할 여유가 없다.|The budget allows us to afford new equipment.~예산으로 새 장비를 살 수 있다.
analyze|분석하다|examine|Analyze the customer survey.~고객 설문을 분석해라.|We analyzed monthly spending.~우리는 월별 지출을 분석했다.
announce|발표하다|declare|They will announce the results tomorrow.~그들은 내일 결과를 발표한다.|The company announced a new service.~회사가 새 서비스를 발표했다.
anticipate|예상하다|expect|We anticipate strong demand.~우리는 높은 수요를 예상한다.|Anticipate possible delays.~지연 가능성을 예상해라.
approve|승인하다|authorize|The manager approved the purchase.~관리자가 구매를 승인했다.|All expenses must be approved.~모든 지출은 승인받아야 한다.
arrange|준비하다, 배치하다|organize|Arrange transport for the guests.~손님의 교통편을 마련해라.|We arranged the chairs in rows.~우리는 의자를 줄지어 배치했다.
assign|배정하다|allocate|The supervisor assigned each task.~감독자가 업무를 배정했다.|Assign a password to each account.~계정마다 비밀번호를 지정해라.
assist|돕다|help|Staff will assist with registration.~직원이 등록을 도울 것이다.|Can you assist the new employee?~신입 직원을 도와줄 수 있나요?
attend|참석하다|participate in|All managers must attend.~모든 관리자가 참석해야 한다.|She attended a training session.~그녀는 교육에 참석했다.
calculate|계산하다|compute|Calculate the total before ordering.~주문 전에 총액을 계산해라.|The system calculates tax automatically.~시스템이 세금을 자동 계산한다.
clarify|명확히 하다|explain|Please clarify the delivery terms.~배송 조건을 명확히 해 주세요.|The diagram clarifies the process.~도표가 과정을 명확하게 한다.
combine|결합하다|merge|Combine the two orders.~두 주문을 합쳐라.|The role combines sales and training.~그 역할은 영업과 교육을 겸한다.
compare|비교하다|contrast|Compare prices from three suppliers.~세 공급업체의 가격을 비교해라.|We compared this year's results.~우리는 올해 결과를 비교했다.
complete|완료하다|finish|Complete the form before arrival.~도착 전에 양식을 완성해라.|The repairs were completed yesterday.~수리는 어제 끝났다.
contact|연락하다|reach|Contact us for more information.~추가 정보는 문의해 주세요.|We contacted the delivery company.~우리는 배송 회사에 연락했다.
convert|전환하다|change|Convert the file to PDF.~파일을 PDF로 변환해라.|The warehouse was converted into offices.~창고가 사무실로 바뀌었다.
correct|수정하다; 정확한|fix,accurate|Please correct the spelling.~철자를 수정해라.|Confirm that the address is correct.~주소가 맞는지 확인해라.
decrease|감소하다, 줄이다|reduce|Energy use decreased last month.~지난달 에너지 사용이 줄었다.|The change may decrease costs.~변경은 비용을 줄일 수 있다.
determine|결정하다, 알아내다|decide,establish|We must determine the cause.~원인을 알아내야 한다.|Demand will determine production levels.~수요가 생산량을 결정한다.
distribute|배포하다|hand out|Distribute the agenda to everyone.~모두에게 회의 안건을 배포해라.|We distribute products nationwide.~우리는 전국에 제품을 유통한다.
duplicate|복제하다; 중복된|copy|Do not duplicate this request.~이 요청을 중복하지 마라.|Keep a duplicate copy.~복사본을 보관해라.
eliminate|제거하다|remove|The new system eliminates paperwork.~새 시스템은 종이 업무를 없앤다.|We eliminated unnecessary steps.~우리는 불필요한 단계를 없앴다.
encourage|장려하다|promote|We encourage early registration.~우리는 조기 등록을 권한다.|The manager encouraged staff feedback.~관리자가 직원 의견을 장려했다.
establish|설립하다, 확립하다|set up|They established the firm in 2008.~그들은 2008년에 회사를 세웠다.|Establish clear priorities.~명확한 우선순위를 세워라.
evaluate|평가하다|assess|Evaluate the proposal carefully.~제안서를 신중히 평가해라.|We evaluate suppliers annually.~우리는 공급업체를 매년 평가한다.
expedite|신속히 처리하다|speed up|We will expedite your order.~주문을 신속히 처리하겠습니다.|Complete details help expedite approval.~완전한 정보는 승인을 빠르게 한다.
forward|전달하다|send on|Forward the message to accounting.~메시지를 회계부에 전달해라.|Your mail will be forwarded.~우편물이 전달될 것이다.
gather|모으다|collect|Gather the required documents.~필요한 서류를 모아라.|Staff gathered in the lobby.~직원들이 로비에 모였다.
handle|처리하다|manage|She handles customer complaints.~그녀는 고객 불만을 처리한다.|Handle the fragile package carefully.~깨지기 쉬운 소포를 조심히 다뤄라.
identify|확인하다, 식별하다|recognize|Identify the damaged parts.~손상된 부품을 식별해라.|We identified the source of the error.~우리는 오류의 원인을 찾았다.
increase|늘다, 늘리다|raise|Sales increased in June.~유월에 매출이 늘었다.|We plan to increase production.~우리는 생산량을 늘릴 계획이다.
inform|알리다|notify|Inform staff of the new hours.~새 근무 시간을 직원에게 알려라.|We were informed of the delay.~우리는 지연 소식을 받았다.
maintain|유지하다|preserve|Maintain accurate records.~정확한 기록을 유지해라.|The building is well maintained.~건물은 잘 관리된다.
manage|관리하다, 해내다|oversee|She manages two departments.~그녀는 두 부서를 관리한다.|We managed to finish on time.~우리는 제시간에 끝냈다.
monitor|계속 관찰하다|track|Monitor the shipment online.~온라인으로 배송을 확인해라.|We monitor stock levels daily.~우리는 재고를 매일 점검한다.
organize|조직하다, 정리하다|arrange|Organize the files by date.~날짜별로 파일을 정리해라.|She organized the annual dinner.~그녀가 연례 만찬을 준비했다.
perform|수행하다|carry out|Only trained staff may perform repairs.~교육받은 직원만 수리할 수 있다.|The machine performs well.~기계가 잘 작동한다.
process|처리하다; 절차||We process refunds within five days.~우리는 오 일 안에 환불을 처리한다.|The application process is online.~신청 절차는 온라인이다.
provide|제공하다|supply|We provide free delivery.~우리는 무료 배송을 제공한다.|Please provide a contact number.~연락처를 제공해 주세요.
recommend|추천하다|suggest|We recommend booking early.~우리는 조기 예약을 권한다.|Can you recommend a reliable supplier?~믿을 만한 공급업체를 추천할 수 있나요?
reduce|줄이다|decrease|The new lights reduce energy use.~새 조명은 에너지 사용을 줄인다.|We reduced the delivery charge.~우리는 배송료를 낮췄다.
refer|참조하다, 소개하다|consult,direct|Refer to page ten.~십 쪽을 참조해라.|We referred the client to a specialist.~우리는 고객을 전문가에게 연결했다.
replace|교체하다|substitute|Replace the damaged cable.~손상된 선을 교체해라.|She will replace the retiring manager.~그녀가 퇴직 관리자의 후임이 된다.
retain|보관하다, 유지하다|keep|Retain the receipt for your records.~기록용으로 영수증을 보관해라.|The company hopes to retain skilled staff.~회사는 숙련 인력을 유지하기 바란다.
revise|수정하다|amend|Revise the schedule before sending it.~보내기 전에 일정을 수정해라.|We revised our cost estimate.~우리는 비용 추정치를 수정했다.
select|선택하다|choose|Select your preferred date.~선호하는 날짜를 골라라.|The committee selected a new supplier.~위원회가 새 공급업체를 골랐다.
reimburse|비용을 상환하다|repay|We reimburse travel expenses.~우리는 출장비를 상환한다.|The company reimbursed me for the taxi.~회사는 내 택시비를 돌려주었다.
`);
add('숙어',2,'구동사·기본 결합',`
account for|설명하다, 비중을 차지하다|explain,constitute|How do you account for the difference?~그 차이를 어떻게 설명하니?|Online sales account for half our revenue.~온라인 판매가 매출 절반을 차지한다.
act on|~에 따라 행동하다||We acted on her advice.~우리는 그녀의 조언대로 행동했다.|The office must act on the complaint.~사무실은 불만에 대해 조치해야 한다.
add up|합계가 되다, 앞뒤가 맞다||The numbers do not add up.~숫자가 맞지 않는다.|Small costs add up quickly.~작은 비용들이 금세 쌓인다.
agree on|~에 관해 합의하다||We agreed on a date.~우리는 날짜에 합의했다.|The teams cannot agree on the rules.~두 팀은 규칙에 합의하지 못한다.
aim at|~을 목표로 삼다||The course aims at improving writing.~그 강좌는 글쓰기 향상을 목표로 한다.|Aim at the center of the target.~과녁 중앙을 겨냥해라.
ask for|~을 요청하다|request|Ask for help if needed.~필요하면 도움을 청해라.|She asked for a receipt.~그녀는 영수증을 요청했다.
back up|지원하다, 백업하다||Back up your files weekly.~파일을 매주 백업해라.|The evidence backs up her claim.~증거가 그녀의 주장을 뒷받침한다.
be about to|막 ~하려고 하다||I am about to leave.~나는 막 떠나려 한다.|The game was about to begin.~경기가 막 시작하려던 참이었다.
be absent from|~에 결석하다, 없다||He was absent from class.~그는 수업에 결석했다.|Her name is absent from the list.~명단에 그녀의 이름이 없다.
be accustomed to|~에 익숙하다|be used to|She is accustomed to working early.~그녀는 일찍 일하는 데 익숙하다.|We are accustomed to the noise.~우리는 소음에 익숙하다.
be based on|~에 근거하다||The film is based on a novel.~영화는 소설에 바탕을 둔다.|Our decision is based on evidence.~결정은 증거에 근거한다.
be capable of|~할 능력이 있다||She is capable of leading the team.~그녀는 팀을 이끌 능력이 있다.|This camera is capable of recording at night.~이 카메라는 야간 촬영이 가능하다.
be concerned about|~을 걱정하다||We are concerned about safety.~우리는 안전이 걱정된다.|He is concerned about his exam.~그는 시험을 걱정한다.
be different from|~와 다르다||My answer is different from yours.~내 답은 네 답과 다르다.|The reality was different from our plan.~현실은 계획과 달랐다.
be familiar with|~을 잘 알고 있다||Are you familiar with this area?~이 지역을 잘 아나요?|She is familiar with the software.~그녀는 소프트웨어에 익숙하다.
be good at|~을 잘하다||He is good at explaining ideas.~그는 생각을 설명하는 데 능하다.|I am good at chess.~나는 체스를 잘 둔다.
be likely to|~할 가능성이 높다||The train is likely to be late.~기차가 늦을 가능성이 높다.|Prices are likely to rise.~가격이 오를 가능성이 높다.
be satisfied with|~에 만족하다||We are satisfied with the result.~우리는 결과에 만족한다.|Are you satisfied with the service?~서비스에 만족하나요?
be similar to|~와 비슷하다||This design is similar to ours.~이 디자인은 우리 것과 비슷하다.|Her experience is similar to mine.~그녀의 경험은 내 것과 비슷하다.
be willing to|기꺼이 ~하다||I am willing to try again.~나는 기꺼이 다시 시도하겠다.|They are willing to change the date.~그들은 날짜를 바꿀 의향이 있다.
bear in mind|명심하다|remember|Bear in mind that seats are limited.~좌석이 한정된 점을 기억해라.|We should bear this risk in mind.~우리는 이 위험을 염두에 두어야 한다.
blow up|폭발하다, 부풀리다||The balloon blew up in his hands.~풍선이 그의 손에서 터졌다.|We blew up balloons for the party.~우리는 파티용 풍선을 불었다.
break in|침입하다; 끼어들다||Someone tried to break in.~누군가 침입하려 했다.|Please do not break in while she speaks.~그녀가 말할 때 끼어들지 마라.
break into|~에 침입하다||Thieves broke into the office.~도둑들이 사무실에 침입했다.|We heard someone trying to break into the car.~우리는 누군가 차에 침입하려는 소리를 들었다.
break up|헤어지다, 나누다||The band broke up last year.~밴드는 작년에 해체되었다.|Break up the work into smaller tasks.~일을 작은 과제로 나눠라.
bring about|일으키다, 초래하다|cause|The invention brought about major changes.~발명은 큰 변화를 일으켰다.|Good habits can bring about lasting improvement.~좋은 습관은 지속적인 개선을 가져올 수 있다.
bring back|돌려주다, 기억나게 하다||Please bring back the keys.~열쇠를 돌려줘라.|The song brings back memories.~그 노래는 추억을 떠올리게 한다.
bring in|도입하다, 들여오다||We brought in an expert.~우리는 전문가를 불렀다.|The new policy brings in stricter checks.~새 정책은 더 엄격한 검사를 도입한다.
bring out|드러내다, 출시하다||The exercise brings out each student's strengths.~활동은 학생들의 장점을 드러낸다.|They will bring out a new edition.~그들은 새 판을 출시할 것이다.
bring together|한데 모으다||The project brings together local artists.~사업은 지역 예술가들을 모은다.|Football can bring people together.~축구는 사람들을 하나로 모을 수 있다.
call back|다시 전화하다||Could you call back later?~나중에 다시 전화할래요?|She called me back after lunch.~그녀는 점심 후 다시 전화했다.
call for|요구하다, 필요로 하다||This task calls for patience.~이 일은 인내가 필요하다.|The report calls for further research.~보고서는 추가 연구를 요구한다.
call on|방문하다, ~에게 요청하다||We called on our aunt.~우리는 이모를 방문했다.|The teacher called on Mina to answer.~선생님은 미나에게 답하라고 했다.
care about|~을 중요하게 여기다||I care about your opinion.~나는 네 의견을 중요하게 여긴다.|The club cares about player development.~구단은 선수 성장을 중시한다.
care for|돌보다, 좋아하다||She cares for her grandfather.~그녀는 할아버지를 돌본다.|I do not care for very sweet drinks.~나는 매우 단 음료를 좋아하지 않는다.
carry around|들고 다니다||I carry around a small notebook.~나는 작은 공책을 가지고 다닌다.|Do not carry around too much cash.~현금을 너무 많이 지니고 다니지 마라.
check in|체크인하다, 도착을 알리다||We checked in at the hotel.~우리는 호텔에 체크인했다.|Check in with your teacher tomorrow.~내일 선생님께 상황을 알려라.
check out|확인해 보다, 퇴실하다||Check out the new library.~새 도서관을 가 보아라.|We must check out by eleven.~우리는 열한 시까지 퇴실해야 한다.
cheer up|기운을 내다, 격려하다||The message cheered me up.~메시지가 내 기분을 좋게 했다.|Cheer up; you can try again.~기운 내. 다시 할 수 있어.
clean up|청소하다, 정리하다||Clean up after the activity.~활동 후 정리해라.|Volunteers cleaned up the beach.~봉사자들이 해변을 청소했다.
come along|함께 오다, 진전되다||Would you like to come along?~함께 올래?|The project is coming along well.~사업이 잘 진전되고 있다.
come back|돌아오다||Come back before sunset.~해 지기 전에 돌아와라.|My confidence came back gradually.~자신감이 점차 돌아왔다.
come from|~에서 오다, 유래하다||She comes from Busan.~그녀는 부산 출신이다.|This word comes from Latin.~이 단어는 라틴어에서 유래한다.
come in|들어오다||Please come in and sit down.~들어와 앉으세요.|More results came in this morning.~추가 결과가 오늘 아침 들어왔다.
come out|나오다, 출간되다||The sun came out after lunch.~점심 후 해가 나왔다.|Her new book comes out in May.~그녀의 새 책은 오월에 나온다.
come over|잠깐 방문하다||Come over for dinner.~저녁 먹으러 와라.|My cousin came over yesterday.~사촌이 어제 놀러 왔다.
come true|실현되다||Her dream came true.~그녀의 꿈이 이뤄졌다.|Not every prediction comes true.~모든 예측이 실현되는 것은 아니다.
count on|믿고 의지하다|rely on|You can count on me.~나를 믿어도 된다.|We cannot count on good weather.~좋은 날씨를 장담할 수 없다.
cut off|차단하다, 끊다||The storm cut off electricity.~폭풍이 전기를 끊었다.|Do not cut people off while they speak.~사람들의 말을 중간에 끊지 마라.
cut out|잘라내다, 끊다||Cut out the shape carefully.~모양을 조심히 오려라.|The engine suddenly cut out.~엔진이 갑자기 꺼졌다.
do away with|없애다|abolish|The system does away with paper tickets.~시스템은 종이 표를 없앤다.|We should do away with unnecessary rules.~불필요한 규칙은 없애야 한다.
do without|~없이 지내다||We can do without a car here.~이곳에서는 차 없이 살 수 있다.|I cannot do without my glasses.~나는 안경 없이는 지낼 수 없다.
dress up|차려입다, 변장하다||We dressed up for the ceremony.~우리는 행사에 맞춰 차려입었다.|The children dressed up as animals.~아이들이 동물로 분장했다.
drop by|잠깐 들르다||Drop by after class.~수업 후 잠깐 들러라.|I dropped by the office.~나는 사무실에 잠깐 들렀다.
drop off|내려주다, 줄다, 잠들다||Can you drop me off at the station?~역에 내려줄 수 있니?|Attendance dropped off in winter.~참석률은 겨울에 줄었다.
end up|결국 ~하게 되다||We ended up walking home.~우리는 결국 집까지 걸었다.|The keys ended up in my pocket.~열쇠는 결국 내 주머니에 있었다.
fall apart|산산이 부서지다, 무너지다||The old chair fell apart.~낡은 의자가 부서졌다.|Our plan fell apart after the cancellation.~취소 후 우리의 계획은 무너졌다.
fall behind|뒤처지다||I fell behind in mathematics.~나는 수학에서 뒤처졌다.|Do not let your work fall behind.~일이 밀리지 않게 해라.
fall for|속다, 좋아하게 되다||Do not fall for that false advertisement.~그 거짓 광고에 속지 마라.|She fell for the city on her first visit.~그녀는 처음 방문하자 그 도시에 반했다.
fall off|떨어지다, 감소하다||A button fell off my coat.~외투 단추가 떨어졌다.|Sales fell off after the holiday.~휴일 후 매출이 줄었다.
fill out|서식을 작성하다||Fill out this form.~이 양식을 작성해라.|She filled out the application online.~그녀는 지원서를 온라인으로 작성했다.
fill up|가득 채우다||Fill up the bottle before leaving.~떠나기 전에 병을 채워라.|The hall filled up quickly.~홀이 금세 가득 찼다.
find fault with|~의 흠을 잡다||He always finds fault with my work.~그는 늘 내 일의 흠을 잡는다.|Try to help instead of finding fault with others.~남의 흠을 잡기보다 도우려 해라.
focus on|~에 집중하다||Focus on one task at a time.~한 번에 한 일에 집중해라.|The lesson focuses on listening.~수업은 듣기에 집중한다.
get across|전달하여 이해시키다||She got her point across clearly.~그녀는 요점을 분명히 전달했다.|A diagram helps get the idea across.~도표는 생각을 이해시키는 데 도움이 된다.
get away|벗어나다, 휴가를 가다||We hope to get away this weekend.~우리는 주말에 잠시 떠나고 싶다.|The bird got away through the window.~새가 창문으로 빠져나갔다.
get back|돌아오다, 되찾다||When did you get back?~언제 돌아왔니?|I finally got my notebook back.~나는 마침내 공책을 돌려받았다.
get in|들어가다, 도착하다||What time does your train get in?~네 기차는 몇 시에 도착하니?|We could not get in without a key.~열쇠 없이 들어갈 수 없었다.
get off|내리다||Get off at the next stop.~다음 정류장에서 내려라.|She got off the train in Seoul.~그녀는 서울에서 기차를 내렸다.
get on|타다, 잘 지내다||Get on the bus here.~여기서 버스에 타라.|How are you getting on at school?~학교생활은 어떠니?
get out of|빠져나오다, 피하다||Get out of the car carefully.~차에서 조심히 내려라.|He tried to get out of doing the dishes.~그는 설거지를 피하려 했다.
get over|회복하다, 극복하다||She got over the illness.~그녀는 병에서 회복했다.|It took time to get over the disappointment.~실망을 극복하는 데 시간이 걸렸다.
get through|끝내다, 통과하다, 연락되다||I got through the report before noon.~나는 정오 전에 보고서를 끝냈다.|We could not get through on the phone.~전화 연결이 되지 않았다.
get together|모이다||Let's get together on Friday.~금요일에 모이자.|Our family gets together every summer.~우리 가족은 여름마다 모인다.
give back|돌려주다||Give back the book tomorrow.~내일 책을 돌려줘라.|The program gives back to the community.~프로그램은 지역사회에 환원한다.
give in|양보하다, 굴복하다||She refused to give in.~그녀는 굴복하지 않았다.|We finally gave in to their request.~우리는 결국 그들의 요구에 양보했다.
give out|나눠 주다, 떨어지다||The teacher gave out worksheets.~선생님이 학습지를 나눠 주었다.|Our water supply gave out.~우리 물이 다 떨어졌다.
go ahead|진행하다, 먼저 하다||Go ahead with your plan.~계획을 진행해라.|May I sit here? Go ahead.~여기 앉아도 되나요? 그러세요.
go away|떠나다, 사라지다||The pain did not go away.~통증이 사라지지 않았다.|They went away for the weekend.~그들은 주말에 여행을 갔다.
go back|돌아가다||We went back to the hotel.~우리는 호텔로 돌아갔다.|Let's go back to the first question.~첫 질문으로 돌아가자.
go on|계속하다, 일어나다||Please go on with your story.~이야기를 계속해 주세요.|What is going on outside?~밖에서 무슨 일이 일어나니?
go out|외출하다, 불이 꺼지다||We went out for lunch.~우리는 점심 먹으러 나갔다.|The lights went out suddenly.~불이 갑자기 꺼졌다.
go through|겪다, 살펴보다||She went through a difficult year.~그녀는 어려운 한 해를 보냈다.|Go through the list carefully.~목록을 주의 깊게 살펴라.
go up|올라가다||Prices went up this month.~이번 달에 가격이 올랐다.|We went up the stairs.~우리는 계단을 올라갔다.
hand out|나눠 주다|distribute|Hand out the maps to visitors.~방문객들에게 지도를 나눠 줘라.|She handed out water after the race.~그녀는 경주 후 물을 나눠 주었다.
hang on|잠시 기다리다, 매달리다||Hang on; I am almost ready.~잠깐만. 거의 준비됐어.|Hang on to the rope.~밧줄을 꽉 잡아라.
hang out|시간을 보내며 어울리다||We hang out at the park.~우리는 공원에서 어울린다.|She enjoys hanging out with friends.~그녀는 친구들과 시간을 보내기 좋아한다.
hang up|전화를 끊다, 걸어 두다||Do not hang up yet.~아직 전화를 끊지 마라.|Hang up your coat.~외투를 걸어라.
help out|일손을 돕다||Can you help out this weekend?~이번 주말에 도울 수 있니?|Neighbors helped out after the flood.~홍수 후 이웃들이 도움을 주었다.
hold back|억제하다, 뒤에 남다||She held back her tears.~그녀는 눈물을 참았다.|Do not let fear hold you back.~두려움 때문에 주저하지 마라.
hold on|기다리다, 꽉 잡다||Hold on for a moment.~잠깐 기다려라.|Hold on to the rail.~난간을 꽉 잡아라.
hold up|지연시키다, 들어 올리다||Traffic held us up.~교통 때문에 우리는 지체되었다.|Hold up your card.~카드를 들어 올려라.
join in|활동에 함께하다||Everyone can join in.~모두 참여할 수 있다.|She joined in the discussion.~그녀는 토론에 참여했다.
keep away from|~에 가까이 가지 않다||Keep away from the edge.~가장자리에서 떨어져 있어라.|Keep children away from the stove.~아이들이 레인지에 가까이 가지 못하게 해라.
keep on|계속 ~하다||Keep on practicing.~계속 연습해라.|The rain kept on falling.~비가 계속 내렸다.
leave behind|뒤에 두고 오다||I left my umbrella behind.~나는 우산을 두고 왔다.|The storm left damage behind.~폭풍은 피해를 남겼다.
leave out|빼다, 생략하다||Do not leave out any names.~이름을 빠뜨리지 마라.|You can leave out the final paragraph.~마지막 문단은 생략해도 된다.
live on|~을 먹고살다, ~로 생활하다||They live on a small income.~그들은 적은 수입으로 산다.|The animal lives on insects.~그 동물은 곤충을 먹고 산다.
look back on|~을 돌아보다||I look back on that trip fondly.~나는 그 여행을 좋게 회상한다.|We looked back on our mistakes.~우리는 실수를 되돌아보았다.
look for|~을 찾다||I am looking for my keys.~나는 열쇠를 찾고 있다.|We are looking for a quiet cafe.~우리는 조용한 카페를 찾는다.
`);
add('숙어',3,'응용 구동사·논리 연결',`
look out|조심하다||Look out! A bicycle is coming.~조심해! 자전거가 온다.|Look out for icy patches.~얼어 있는 부분을 조심해라.
look up to|존경하다|admire|Young players look up to her.~어린 선수들은 그녀를 존경한다.|I have always looked up to my grandfather.~나는 늘 할아버지를 존경했다.
make fun of|놀리다, 조롱하다|mock|Do not make fun of his accent.~그의 억양을 놀리지 마라.|They made fun of my old shoes.~그들은 내 낡은 신발을 놀렸다.
make sense|말이 되다, 이해되다||Your explanation makes sense.~네 설명은 이해된다.|The numbers do not make sense.~수치가 말이 되지 않는다.
make use of|활용하다|use|Make use of the library.~도서관을 활용해라.|We made use of the extra time.~우리는 남은 시간을 활용했다.
mix up|혼동하다, 뒤섞다|confuse|I mixed up the two names.~나는 두 이름을 혼동했다.|Do not mix up the files.~파일을 뒤섞지 마라.
move on|다음으로 넘어가다||Let's move on to the next topic.~다음 주제로 넘어가자.|She learned from the mistake and moved on.~그녀는 실수에서 배우고 앞으로 나아갔다.
pass away|세상을 떠나다|die|Her grandfather passed away last year.~그녀의 할아버지는 작년에 돌아가셨다.|The writer passed away peacefully.~그 작가는 평온하게 세상을 떠났다.
pass by|지나가다||A bus passed by the window.~창밖으로 버스가 지나갔다.|We passed by the old stadium.~우리는 옛 경기장을 지나갔다.
pass on|전달하다, 물려주다||Please pass on the message.~메시지를 전달해 주세요.|She passed on her skills to younger artists.~그녀는 기술을 젊은 예술가들에게 전했다.
pay back|갚다||I will pay you back tomorrow.~내일 돈을 갚을게.|They paid back the loan early.~그들은 대출금을 일찍 갚았다.
put aside|따로 두다, 모아 두다||Put aside some money each month.~매달 돈을 조금 모아라.|Let's put aside our disagreement for now.~우선 의견 차이는 접어 두자.
put away|제자리에 치우다||Put away your books.~책을 제자리에 치워라.|She put away the dishes after dinner.~그녀는 저녁 후 그릇을 치웠다.
put back|원래 자리에 돌려놓다||Put back the chair when finished.~끝나면 의자를 원래 자리에 놓아라.|I put the book back on the shelf.~나는 책을 선반에 다시 놓았다.
put down|내려놓다, 적다||Put down the heavy box.~무거운 상자를 내려놓아라.|Put down your name on the list.~명단에 이름을 적어라.
put forward|제안하다|propose|She put forward a new idea.~그녀는 새 생각을 제안했다.|The committee put forward two options.~위원회는 선택지 두 개를 제안했다.
put out|불을 끄다, 내놓다||Firefighters put out the fire.~소방관들이 불을 껐다.|Put out the bins tonight.~오늘 밤 쓰레기통을 내놓아라.
put together|조립하다, 종합하다||We put together the new desk.~우리는 새 책상을 조립했다.|She put together a detailed report.~그녀는 상세 보고서를 작성했다.
put up|세우다, 게시하다||They put up a tent.~그들은 텐트를 세웠다.|Put up the notice near the entrance.~공지문을 입구 근처에 붙여라.
reach out|연락하다, 도움을 주려 하다||Reach out if you need help.~도움이 필요하면 연락해라.|The club reached out to local schools.~구단은 지역 학교에 연락했다.
refer to|참조하다, 언급하다||Refer to the map on page ten.~십 쪽의 지도를 참조해라.|The word refers to a type of bird.~그 단어는 새의 한 종류를 가리킨다.
rule out|제외하다, 가능성을 배제하다||We cannot rule out rain.~비 가능성을 배제할 수 없다.|The test ruled out one explanation.~검사는 한 설명을 배제했다.
run across|우연히 발견하다||I ran across an old letter.~나는 옛 편지를 우연히 찾았다.|We ran across a useful article.~우리는 유용한 기사를 우연히 발견했다.
run away|달아나다||The dog ran away from the noise.~개는 소음을 피해 달아났다.|Do not run away from the problem.~문제를 피하지 마라.
run over|차로 치다, 빠르게 검토하다||A cyclist nearly ran over the ball.~자전거가 공을 거의 밟을 뻔했다.|Let's run over the plan once more.~계획을 한 번 더 빠르게 검토하자.
set aside|따로 확보하다||Set aside ten minutes for review.~복습용 십 분을 확보해라.|We set aside money for repairs.~우리는 수리비를 따로 마련했다.
set off|출발하다, 작동시키다||We set off before sunrise.~우리는 해 뜨기 전에 출발했다.|Smoke set off the alarm.~연기가 경보를 작동시켰다.
set out|출발하다, 명확히 제시하다||They set out early.~그들은 일찍 출발했다.|The document sets out the rules.~문서는 규칙을 명확히 제시한다.
settle down|안정을 찾다, 집중하기 시작하다||The children settled down after lunch.~아이들은 점심 후 차분해졌다.|She settled down to study.~그녀는 공부에 집중하기 시작했다.
show off|자랑하다, 과시하다||He likes to show off his new bike.~그는 새 자전거를 자랑하기 좋아한다.|You do not need to show off.~과시할 필요는 없다.
shut down|닫다, 가동을 중단하다||Shut down the computer safely.~컴퓨터를 안전하게 종료해라.|The factory shut down for repairs.~공장은 수리 때문에 가동을 멈췄다.
slow down|속도를 줄이다||Slow down near the crossing.~횡단보도 근처에서 속도를 줄여라.|The pace of work slowed down.~업무 속도가 느려졌다.
sort out|정리하다, 해결하다||Sort out the files by date.~날짜별로 파일을 정리해라.|We need to sort out the schedule.~일정을 정리해야 한다.
speak up|큰 소리로 말하다, 의견을 내다||Please speak up so everyone can hear.~모두 들리도록 크게 말해라.|She spoke up about the unfair rule.~그녀는 불공정한 규칙에 의견을 냈다.
stand by|곁을 지키다, 대기하다||I will stand by you.~나는 네 곁을 지키겠다.|An ambulance was standing by.~구급차가 대기하고 있었다.
stand for|나타내다, 지지하다||What does this letter stand for?~이 글자는 무엇을 나타내니?|Our team stands for fair play.~우리 팀은 공정한 경기를 지지한다.
stand out|눈에 띄다||Her clear writing stands out.~그녀의 명료한 글이 돋보인다.|The red door stands out against the wall.~빨간 문이 벽에서 눈에 띈다.
stand up|일어서다||Stand up slowly.~천천히 일어나라.|Everyone stood up when she entered.~그녀가 들어오자 모두 일어났다.
stay up|늦게까지 깨어 있다||Do not stay up too late.~너무 늦게까지 깨어 있지 마라.|We stayed up to watch the match.~우리는 경기를 보려고 깨어 있었다.
stick to|고수하다, 계속 지키다||Stick to the main point.~핵심을 벗어나지 마라.|She sticks to her daily routine.~그녀는 일상을 꾸준히 지킨다.
sum up|요약하다||Sum up the article in three sentences.~기사를 세 문장으로 요약해라.|He summed up the discussion.~그는 토론을 요약했다.
switch off|전원을 끄다||Switch off the lights before leaving.~떠나기 전에 불을 꺼라.|She switched off her phone during class.~그녀는 수업 중 휴대폰을 껐다.
switch on|전원을 켜다||Switch on the heater.~난방기를 켜라.|The lamps switch on automatically.~등은 자동으로 켜진다.
take advantage of|활용하다, 부당하게 이용하다||Take advantage of the free workshop.~무료 강좌를 활용해라.|Do not take advantage of someone's kindness.~남의 친절을 악용하지 마라.
take apart|분해하다||He took apart the old clock.~그는 옛 시계를 분해했다.|Do not take apart the battery.~배터리를 분해하지 마라.
take away|가져가다, 제거하다||Take away the empty plates.~빈 접시를 치워라.|The noise took away my concentration.~소음이 집중을 방해했다.
take back|반품하다, 말을 취소하다||I took back the damaged lamp.~나는 손상된 램프를 반품했다.|I take back what I said.~내 말을 취소한다.
take down|받아 적다, 내려놓다||Take down the address.~주소를 적어라.|We took down the decorations.~우리는 장식을 떼어냈다.
take in|받아들여 이해하다, 들이다||There is a lot to take in.~이해해야 할 것이 많다.|They took in a stray cat.~그들은 길고양이를 집에 들였다.
take into account|고려하다||Take into account the travel time.~이동 시간도 고려해라.|The plan takes weather into account.~계획은 날씨를 고려한다.
take over|인계받다, 장악하다||She will take over the project.~그녀가 사업을 인계받을 것이다.|A new manager took over last week.~새 관리자가 지난주 부임했다.
take up|시작하다, 차지하다||I took up swimming last year.~나는 작년에 수영을 시작했다.|This desk takes up too much space.~이 책상은 공간을 너무 많이 차지한다.
talk over|상의하다||Talk over the plan with your team.~팀과 계획을 상의해라.|We talked over the problem after class.~우리는 수업 후 문제를 상의했다.
think over|곰곰이 생각하다||Think over the offer before replying.~답하기 전에 제안을 생각해라.|I need time to think it over.~곰곰이 생각할 시간이 필요하다.
throw away|버리다||Do not throw away the receipt.~영수증을 버리지 마라.|We threw away the broken box.~우리는 깨진 상자를 버렸다.
try on|시험 삼아 입어보다||May I try on this coat?~이 외투를 입어 봐도 될까요?|She tried on three pairs of shoes.~그녀는 신발 세 켤레를 신어 봤다.
try out|시험해 보다||Try out the new keyboard.~새 키보드를 시험해 봐라.|We tried out a different formation.~우리는 다른 포메이션을 시험했다.
turn around|돌아서다, 개선되다||Turn around and look behind you.~돌아서 뒤를 봐라.|The team's results turned around.~팀의 성적이 좋아지기 시작했다.
turn into|~로 변하다||The rain turned into snow.~비가 눈으로 바뀌었다.|They turned the garage into a studio.~그들은 차고를 작업실로 바꾸었다.
turn off|끄다||Turn off the tap.~수도꼭지를 잠가라.|I turned off notifications while studying.~나는 공부하며 알림을 껐다.
turn on|켜다||Turn on the lamp.~등을 켜라.|The heating turns on at six.~난방은 여섯 시에 켜진다.
use up|다 써 버리다||We used up the paper.~우리는 종이를 다 썼다.|Do not use up all your energy at the start.~시작할 때 힘을 다 쓰지 마라.
wake up|잠에서 깨다, 깨우다||I wake up at seven.~나는 일곱 시에 일어난다.|The noise woke me up.~소음이 나를 깨웠다.
warm up|몸을 풀다, 데우다||Warm up before exercise.~운동 전에 몸을 풀어라.|The room warmed up slowly.~방이 천천히 따뜻해졌다.
watch out|조심하다||Watch out for traffic.~차량을 조심해라.|Watch out! The floor is wet.~조심해! 바닥이 젖었어.
wear out|닳게 하다, 지치게 하다||These shoes are worn out.~이 신발은 닳았다.|The long trip wore me out.~긴 여행 때문에 지쳤다.
work on|~을 작업하다, 개선하다||I am working on an essay.~나는 글을 쓰고 있다.|She works on her first touch daily.~그녀는 매일 첫 터치를 연습한다.
write down|적어 두다||Write down the new words.~새 단어를 적어라.|I wrote down the address.~나는 주소를 적었다.
above all|무엇보다도||Above all, listen carefully.~무엇보다도 주의 깊게 들어라.|We value honesty above all.~우리는 무엇보다 정직을 중시한다.
all in all|전반적으로|overall|All in all, the trip went well.~전반적으로 여행은 잘됐다.|It was, all in all, a useful lesson.~전반적으로 유용한 수업이었다.
as a matter of fact|사실은|in fact|As a matter of fact, I know her.~사실 나는 그녀를 안다.|The test was easy, as a matter of fact.~사실 시험은 쉬웠다.
as far as|~하는 한, ~까지||As far as I know, the shop is open.~내가 아는 한 가게는 열려 있다.|We walked as far as the river.~우리는 강까지 걸었다.
as if|마치 ~인 것처럼||He talks as if he knows everything.~그는 모든 것을 아는 듯 말한다.|It looks as if it will rain.~비가 올 것 같다.
as usual|평소처럼||The bus arrived late, as usual.~버스는 평소처럼 늦게 왔다.|She studied after dinner as usual.~그녀는 평소처럼 저녁 후 공부했다.
at a glance|한눈에||The chart shows progress at a glance.~차트는 진도를 한눈에 보여준다.|I recognized her at a glance.~나는 한눈에 그녀를 알아봤다.
at the same time|동시에, 한편으로||We arrived at the same time.~우리는 동시에 도착했다.|The work is difficult and, at the same time, rewarding.~일은 어렵지만 동시에 보람 있다.
by accident|우연히, 실수로||I broke the cup by accident.~나는 실수로 컵을 깼다.|We found the shop by accident.~우리는 우연히 가게를 찾았다.
by chance|우연히||We met by chance at the station.~우리는 역에서 우연히 만났다.|I discovered the article by chance.~나는 우연히 기사를 발견했다.
by hand|손으로, 직접||She wrote the labels by hand.~그녀는 라벨을 손으로 썼다.|Wash the sweater by hand.~스웨터는 손으로 빨아라.
by mistake|실수로||I took your bag by mistake.~실수로 네 가방을 가져갔다.|The message was sent by mistake.~메시지가 실수로 발송되었다.
by oneself|혼자서||Living by oneself can be peaceful.~혼자 사는 것은 평온할 수 있다.|I sometimes study by myself.~나는 가끔 혼자 공부한다.
for a while|잠시, 한동안||Wait here for a while.~잠시 여기서 기다려라.|We talked for a while.~우리는 한동안 이야기했다.
for the sake of|~을 위해서||Keep records for the sake of clarity.~명확성을 위해 기록을 남겨라.|She rested for the sake of her health.~그녀는 건강을 위해 쉬었다.
in common|공통으로||The two games have something in common.~두 경기는 공통점이 있다.|We have little in common.~우리는 공통점이 거의 없다.
in detail|상세히||Explain the process in detail.~과정을 자세히 설명해라.|We discussed the plan in detail.~우리는 계획을 상세히 논의했다.
in general|일반적으로||In general, the results were positive.~대체로 결과는 긍정적이었다.|I like science in general.~나는 과학 전반을 좋아한다.
in particular|특히||I enjoy history, ancient history in particular.~나는 역사 중 특히 고대사를 좋아한다.|Is there a topic you want in particular?~특별히 원하는 주제가 있니?
in return|보답으로||She helped me, and I cooked in return.~그녀가 도왔고 나는 보답으로 요리했다.|They asked for nothing in return.~그들은 대가를 바라지 않았다.
in the long run|장기적으로||Practice pays off in the long run.~연습은 장기적으로 결실을 맺는다.|This choice may save money in the long run.~이 선택은 장기적으로 돈을 아낄 수 있다.
in the meantime|그동안, 그러는 사이||The bus is late. In the meantime, let's sit.~버스가 늦으니 그동안 앉아 있자.|We waited; in the meantime, it began to snow.~기다리는 사이 눈이 오기 시작했다.
in vain|헛되이||We searched in vain for the key.~우리는 열쇠를 찾았지만 허사였다.|Her effort was not in vain.~그녀의 노력은 헛되지 않았다.
no matter|~에 상관없이||No matter what happens, stay calm.~무슨 일이 있어도 침착해라.|Keep learning no matter how old you are.~나이에 상관없이 계속 배워라.
on average|평균적으로||We read twenty pages on average.~우리는 평균 이십 쪽을 읽는다.|The journey takes an hour on average.~이동은 평균 한 시간 걸린다.
on the other hand|다른 한편으로는||The hotel is cheap; on the other hand, it is far away.~호텔은 싸지만 다른 한편으로 멀다.|The plan is simple. On the other hand, it takes time.~계획은 간단하다. 한편 시간은 걸린다.
out of date|시대에 뒤진, 최신이 아닌||This timetable is out of date.~이 시간표는 오래됐다.|Some information may be out of date.~일부 정보는 최신이 아닐 수 있다.
over and over|몇 번이고 반복해서||Read the sentence over and over.~문장을 반복해서 읽어라.|He practiced the pass over and over.~그는 패스를 반복해서 연습했다.
rather than|~보다는||I chose tea rather than coffee.~나는 커피보다 차를 골랐다.|Explain the reason rather than guessing.~추측하기보다 이유를 설명해라.
regardless of|~에 관계없이||Everyone may join regardless of age.~나이에 관계없이 모두 참여할 수 있다.|The event continues regardless of the weather.~행사는 날씨와 관계없이 진행된다.
to some extent|어느 정도||I agree to some extent.~나는 어느 정도 동의한다.|The result depends on luck to some extent.~결과는 어느 정도 운에 달려 있다.
with regard to|~에 관하여||I have a question with regard to the schedule.~일정에 관해 질문이 있다.|With regard to costs, we need more detail.~비용에 관해서는 더 자세한 정보가 필요하다.
`);
