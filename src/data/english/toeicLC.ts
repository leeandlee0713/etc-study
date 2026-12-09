import type { Media, Question } from '../../types';
import { additionalArtsMedia } from '../artsImages';

/** Original practice material. These are not official ETS questions or recordings. */
export interface LCQuestion extends Question { optionExplanations: string[] }
type Choice = [string, string, string, string];
type PromptRow = [prompt: string, options: Choice, explanation: string];
type Unit = [id: string, transcript: string, questions: [PromptRow, PromptRow]];
const rotate = (options: string[], by: number) => options.map((_, i) => options[(i + by) % options.length]);
function lc(part: number, id: string, unit: string, prompt: string, options: string[], explanation: string, transcript: string, image?: Media): LCQuestion {
  const offset = Number(id.match(/\d+$/)?.[0] ?? 0) % options.length;
  const arranged = rotate(options, offset);
  return { id, subject: 'english', section: '토익 LC', group: `Part ${part}`, level: 2, part,
    topicId: unit, prompt, options: arranged, answer: (options.length - offset) % options.length,
    explanation, optionExplanations: rotate([explanation, ...lcWrongReasons[part][Number(id.match(/\d+$/)?.[0] ?? 1)-1]], offset), transcript: part === 1 || part === 2
      ? `${transcript}${transcript ? '\n' : ''}${arranged.map((option, i) => `${String.fromCharCode(65 + i)}. ${option}`).join('\n')}`
      : transcript, ...(image ? { image } : {}) };
}
const photos: Record<string, Media> = {
  chair: { url:'/media/arts-chair.webp', title:'창가의 라운지 체어', credit:'jeanbaptisteparis / Wikimedia Commons', sourceUrl:'https://commons.wikimedia.org/wiki/File:Villa_Savoye_(8237925975).jpg', license:'CC BY-SA 2.0 · WebP 변환' },
  palace: { url:'/media/arts-palace.webp', title:'궁궐 건물과 보행로', credit:'Janine Dupree / Wikimedia Commons', sourceUrl:'https://commons.wikimedia.org/wiki/File:Gyeongbokgung_Palace.jpg', license:'CC BY 2.0 · WebP 변환' },
  bauhaus: { url:'/media/arts-bauhaus.webp', title:'유리 외벽과 출입구', credit:'Hjochheim / Wikimedia Commons', sourceUrl:'https://commons.wikimedia.org/wiki/File:Bauhaus_Dessau.jpg', license:'CC BY-SA 3.0 · WebP 변환' },
  falling: { url:'/media/arts-falling.webp', title:'숲속의 집과 폭포', credit:'AaronBarlow / Wikimedia Commons', sourceUrl:'https://commons.wikimedia.org/wiki/File:Fallingwater,_the_classic_view.jpg', license:'CC BY-SA 4.0 · WebP 변환' },
  ando: additionalArtsMedia.ando, aalto: additionalArtsMedia.aalto, hadid: additionalArtsMedia.hadid,
  gaudi: additionalArtsMedia.gaudi, brutalism: additionalArtsMedia.brutalism, romanesque: additionalArtsMedia.romanesque,
};
const photoRows: [string, string, string][] = [
  ['chair','A black lounge chair is positioned near the windows.','검은 긴 의자는 창 안쪽에 놓여 있다.'],
  ['chair','The chair rests on a rectangular support.','의자 아래 사각형 받침이 바닥에 닿아 있다.'],
  ['chair','Sunlight is casting shadows on the tiled floor.','타일 바닥 위에 의자의 그림자와 햇빛이 보인다.'],
  ['chair','A cylindrical cushion is attached near the top of the chair.','의자 머리 쪽의 원통 모양 쿠션을 확인한다.'],
  ['palace','A traditional building has a tiled roof.','기와가 지붕을 덮고 있다.'],
  ['palace','Short posts line the edge of a walkway.','낮은 기둥들이 길 가장자리에 줄지어 있다.'],
  ['palace','A person is standing near the front of the building.','건물 앞쪽에 사람이 있다.'],
  ['palace','Several red columns support the roof overhang.','처마 아래 붉은 기둥이 수직으로 서 있다.'],
  ['bauhaus','Large windows cover much of the building facade.','넓은 외벽에 여러 유리창이 있다.'],
  ['bauhaus','A few steps lead to a red entrance door.','붉은 문 앞에 낮은 계단이 보인다.'],
  ['bauhaus','A strip of grass lies between the building and the pavement.','건물 앞 잔디와 포장로의 위치를 묘사한다.'],
  ['bauhaus','Letters are arranged vertically on an exterior wall.','오른쪽 외벽에 글자가 세로로 배치되어 있다.'],
  ['falling','Water is flowing beneath the projecting terraces.','건물의 돌출된 테라스 아래에서 물이 흐른다.'],
  ['falling','Trees surround a house in a wooded area.','집 주변에 나무가 빽빽이 있다.'],
  ['falling','Several flat terraces extend from the building.','건물 밖으로 수평 테라스가 여러 겹 돌출된다.'],
  ['falling','A stream passes over rocks in front of the house.','집 앞 시냇물이 바위를 지나 흐른다.'],
  ['ando','Rows of benches face the front wall.','긴 의자들이 앞벽을 향해 나란히 놓여 있다.'],
  ['ando','Light enters through a cross-shaped opening.','앞벽의 십자 모양 틈으로 빛이 들어온다.'],
  ['ando','An aisle separates two sections of seating.','중앙 통로 양옆으로 좌석이 나뉜다.'],
  ['ando','The interior walls have an exposed concrete surface.','실내 벽은 콘크리트 표면이 드러나 있다.'],
  ['aalto','Large windows face a grassy area.','큰 창 앞에 잔디밭이 있다.'],
  ['aalto','Trees stand beside a low building.','낮은 건물 옆에 나무들이 서 있다.'],
  ['aalto','Wooden cladding covers part of the upper facade.','상부 외벽 일부에 갈색 목재 마감이 보인다.'],
  ['aalto','Shadows from nearby trees fall across the lawn.','주변 나무의 그림자가 잔디 위에 드리워져 있다.'],
  ['hadid','Trees are reflected in a row of large windows.','큰 창에 나무가 비친다.'],
  ['hadid','A concrete wall rises to an angled point.','콘크리트 벽이 비스듬한 뾰족한 형태로 올라간다.'],
  ['hadid','A bench is positioned beside the paved path.','포장된 길 옆에 벤치가 놓여 있다.'],
  ['hadid','A red building stands beyond the concrete structure.','콘크리트 구조물 너머에 붉은 건물이 서 있다.'],
  ['gaudi','People are gathered along the front of a building.','건물 앞 보도에 사람들이 모여 있다.'],
  ['gaudi','Curved balconies project from the facade.','외벽에서 곡선 발코니가 돌출되어 있다.'],
  ['gaudi','Trees partly obscure the lower portion of the facade.','보도의 나무가 외벽 아래쪽 일부를 가린다.'],
  ['gaudi','A streetlight stands in front of the buildings.','건물 앞쪽에 가로등이 서 있다.'],
  ['brutalism','Several tall residential towers rise above a lower building.','낮은 건물 뒤로 높은 타워 여러 동이 솟아 있다.'],
  ['brutalism','Balconies repeat along the sides of the towers.','타워 측면에 발코니가 층마다 반복된다.'],
  ['brutalism','Rounded roof sections top the lower building.','앞쪽 낮은 건물의 지붕에 둥근 단면이 반복된다.'],
  ['brutalism','Additional buildings are visible in the distance.','타워 사이 먼 곳에 다른 건물들이 보인다.'],
  ['romanesque','Rows of rounded arches decorate the exterior walls.','외벽에 둥근 아치들이 반복된다.'],
  ['romanesque','A narrow window is set within a stone opening.','벽의 석재 테두리 안에 좁은 창이 있다.'],
  ['romanesque','Two stone walls meet at an angle.','서로 다른 방향의 석재 벽이 모서리에서 만난다.'],
  ['romanesque','A drainpipe runs along the outside of the building.','건물 바깥쪽을 따라 배수관이 놓여 있다.'],
];

type ResponseRow = [question: string, responses: [string,string,string], explanation: string];
const responses: ResponseRow[] = [
  ['Where will the staff meeting be held?',['In the room next to the elevator.','The agenda was sent yesterday.','About forty minutes.'],'Where는 장소를 묻는다. 회의실 위치가 답이고 안건 발송 시점과 소요 시간은 답이 아니다.'],
  ['Could you print a few copies of this schedule?',['Certainly. How many copies do you need?','The printer was purchased last year.','The schedule starts at nine.'],'인쇄 부탁을 받아 부수를 확인하는 응답이다. 프린터 구매 시점이나 일정 시작 시각은 요청에 답하지 않는다.'],
  ['When is the proposal due?',['By noon on Thursday.','To the purchasing manager.','The proposal includes three designs.'],'When은 마감 시점을 묻는다. 받는 사람과 제안서 내용은 다른 정보다.'],
  ['Who approved the travel budget?',['Our department director did.','The flight leaves on Tuesday.','The budget is in a blue folder.'],'Who는 승인한 사람을 묻는다. 항공편 일정이나 서류 위치를 고르면 안 된다.'],
  ['How long will the installation take?',['Approximately two hours.','On the second floor.','The technician is experienced.'],'How long은 걸리는 시간을 묻는다. 설치 장소와 기술자의 경력은 답이 아니다.'],
  ['Why was the workshop postponed?',['The instructor became ill.','It will be in the training room.','I attended last month.'],'연기된 이유는 강사의 건강 문제다. 장소나 이전 참석 사실은 이유가 아니다.'],
  ['Would you prefer a printed receipt or an electronic one?',['Please send it to my email.','The total includes tax.','The printer is behind the counter.'],'이메일로 보내 달라는 말은 전자 영수증을 선택하는 자연스러운 응답이다.'],
  ['Is the downtown branch open on Sundays?',['Only until one in the afternoon.','It is near the downtown station.','I opened the package this morning.'],'Only until one은 일요일에는 오후 한 시까지만 영업한다는 응답이다. open의 다른 뜻에 끌리지 말자.'],
  ['Have you submitted your expense report?',['Not yet; I am missing one receipt.','The report has six pages.','The expense limit is quite reasonable.'],'아직 제출하지 않았다는 말 뒤에 빠진 영수증이라는 이유가 이어진다.'],
  ['Could we move the call to three thirty?',['That works for me.','The telephone is on your desk.','I moved to this office in June.'],'통화 시각 변경 제안에 동의한다. 전화기 위치나 이사 경험은 move의 다른 의미다.'],
  ['Which entrance should delivery drivers use?',['The loading entrance on Oak Street.','The order includes ten cartons.','They usually arrive before lunch.'],'Which entrance는 출입구를 묻는다. 물량과 도착 시각은 다른 정보다.'],
  ['How often do we update the inventory?',['At the end of each week.','The inventory file is shared online.','There are twelve storage cabinets.'],'How often은 빈도다. 매주 말이라는 반복 주기가 답이다.'],
  ['Do you know where Ms. Patel is?',['She just stepped into a client meeting.','Her extension is four two six.','We met at a conference last year.'],'지금 있는 곳을 알려주는 간접 응답이다. 전화번호나 처음 만난 시점은 현재 위치가 아니다.'],
  ['Why not ask the design team for a sample?',['Good idea. I will email them now.','The team has four designers.','The sample arrived last Friday.'],'Why not은 여기서 제안이다. 제안을 받아 바로 이메일을 보내겠다고 답한다.'],
  ['You booked the smaller room, did you not?',['Yes, there will only be six of us.','The room is on the fifth floor.','The booking website is easy to use.'],'작은 방 예약 여부를 확인하는 부가의문문이다. 여섯 명뿐이어서 그렇다는 답이 맞는다.'],
  ['May I borrow your charger for a moment?',['Of course. It is in my top drawer.','My phone is almost fully charged.','The electricity bill arrived today.'],'빌려 달라는 부탁에 허락하고 충전기 위치를 알려준다. charge와 관련된 다른 정보만으로는 요청에 답하지 않는다.'],
  ['What should I do with the damaged boxes?',['Set them aside for the supervisor to inspect.','The shipment was fairly large.','The boxes are made of recycled paper.'],'손상된 상자를 어떻게 처리할지 묻는다. 따로 두라는 행동 지시가 답이다.'],
  ['Will the new software work on my laptop?',['Let us check the system requirements.','The laptop case is black.','The software demonstration was yesterday.'],'호환성을 알아보기 위해 시스템 요구 사항을 확인하자는 간접 응답이다.'],
  ['How much is an additional checked bag?',['It depends on the weight.','Your flight boards at gate twelve.','The bag is beside the counter.'],'추가 수하물 요금은 무게에 따라 달라진다는 답이다. 탑승구와 가방 위치는 요금이 아니다.'],
  ['Can you cover the reception desk during my break?',['I can, as soon as I finish this call.','The desk has a wooden surface.','The break room was cleaned earlier.'],'통화를 끝내면 대신 맡겠다는 조건부 수락이다. desk와 break의 표면적 반복을 주의하자.'],
  ['Where can I find the revised logo?',['In the shared design folder.','The client prefers the blue version.','We revised it twice.'],'수정된 로고의 저장 위치를 답한다. 선호 색과 수정 횟수는 위치가 아니다.'],
  ['Should we order more stationery?',['Check the supply cabinet first.','The order form is yellow.','The stationery store opens at ten.'],'주문 필요성을 판단하려고 재고를 먼저 확인하라는 응답이다.'],
  ['When does your current lease expire?',['At the end of August.','The office has a large reception area.','The landlord installed new lights.'],'임대차 계약 만료 시점을 묻는다. 사무실 특징과 집주인의 작업은 답이 아니다.'],
  ['Who is taking notes at the briefing?',['I volunteered to do that.','The briefing lasts twenty minutes.','The notes are usually detailed.'],'필기 담당자를 묻고 내가 자원했다고 답한다.'],
  ['Is there a fee for changing my reservation?',['Not if you change it before tonight.','Your reservation is for two people.','The hotel overlooks the river.'],'오늘 밤 전에는 변경 수수료가 없다는 조건을 답한다.'],
  ['How did you hear about the vacancy?',['A former colleague told me.','The position is full time.','I have five years of experience.'],'채용 공고를 알게 된 경로를 묻는다. 근무 형태나 경력은 다른 정보다.'],
  ['Would you like me to call a taxi?',['No, thank you. My train leaves from nearby.','The taxi fare increased recently.','The station has several platforms.'],'택시를 불러주겠다는 제안을 정중히 거절하고 이유를 덧붙인다.'],
  ['Are the replacement parts in stock?',['I will check with the warehouse.','The machine needs regular servicing.','The supplier changed its logo.'],'재고 여부를 확인하겠다는 자연스러운 응답이다. 지금 모를 때 반드시 yes나 no로 답할 필요는 없다.'],
  ['What time should the caterers arrive?',['An hour before the guests.','We ordered vegetarian sandwiches.','The caterers have a good reputation.'],'음식 업체의 도착 시각은 손님보다 한 시간 전이다. 메뉴와 평판은 시각이 아니다.'],
  ['Did you manage to reach the client?',['Her assistant asked me to call back after lunch.','The client office is easy to reach by bus.','We managed three projects last month.'],'직접 연결되지 못했고 점심 후 다시 전화하라는 안내를 받았다는 간접 응답이다.'],
  ['Which of these two layouts is easier to read?',['The one with the larger headings.','The article will be published online.','I read the draft yesterday.'],'두 배치안 중 큰 제목이 있는 쪽을 고른다. 읽은 시점이나 출판 방식은 비교에 답하지 않는다.'],
  ['Why is the side entrance locked?',['The maintenance team is repairing the steps.','The key is made of metal.','The entrance faces south.'],'계단 보수가 잠금의 이유다. 열쇠 재질과 방향은 원인이 아니다.'],
  ['How many name badges should I prepare?',['Make twenty, plus a few spare ones.','The printer takes a minute per sheet.','The guests will arrive shortly.'],'필요한 수량과 여분을 답한다. 인쇄 속도와 도착 시점은 수량이 아니다.'],
  ['Could you review this contract before I send it?',['Leave it on my desk, and I will read it this afternoon.','The client sent the original yesterday.','We have a meeting next week.'],'계약 검토 요청을 받아 서류를 놓을 곳과 검토 시각을 알려준다.'],
  ['Will everyone need a visitor pass?',['Staff members can use their regular badges.','The reception desk closes at six.','The passes are printed in green.'],'직원은 기존 배지를 쓰므로 모두에게 방문증이 필요한 것은 아니라는 간접 응답이다.'],
  ['Where did you park the rental van?',['In the space behind the loading dock.','The rental agreement ends tomorrow.','It can carry eight passengers.'],'차를 세운 위치를 묻는다. 대여 종료일과 정원은 답이 아니다.'],
  ['Would Friday morning suit you for an interview?',['Could we make it the afternoon instead?','The interview panel has three members.','Your application was received on Monday.'],'금요일 오전 대신 오후를 제안하는 일정 협의 응답이다.'],
  ['Has the revised price list been approved yet?',['Finance is still reviewing it.','The list has three columns.','Our prices include delivery.'],'아직 재무팀 검토 중이므로 승인되지 않았다는 응답이다.'],
  ['What does the warranty cover?',['Parts and labor for twelve months.','The repair shop is across the street.','Keep the receipt in a safe place.'],'보증 범위는 12개월간 부품과 수리 인건비다. 수리점 위치나 영수증 보관 지시는 범위가 아니다.'],
  ['Why not send the draft now?',['Let us correct the figures first.','The draft is saved as a PDF.','I sent the previous version by email.'],'발송 제안에 수치를 먼저 수정하자고 응답한다. 파일 형식과 이전 발송 방식은 제안에 답하지 않는다.'],
];

const conversations: Unit[] = [
  ['cones', 'Woman: I am calling about the training cones for our football club. Are they ready?\nMan: Yes. You can collect them at ten, but the loading area will be closed until noon.\nWoman: Our van needs that area. I will come at noon instead.\nMan: Please ask at the front desk when you arrive.', [['What will the woman probably do at noon?',['Collect an order.','Attend a training session.','Close the loading area.','Return a van.'],'여성은 적재 구역을 이용하려고 정오에 주문품을 찾으러 오겠다고 한다.'],['What does the man ask the woman to do?',['Speak to the front desk staff.','Bring extra training cones.','Pay for parking in advance.','Use a smaller vehicle.'],'마지막 말의 ask at the front desk가 행동 지시다.']]],
  ['projector','Man: Is the presentation still in Room two oh four?\nWoman: No, the projector there is broken. We are moving to Room three ten.\nMan: Does it still start at two?\nWoman: Yes. Could you put a notice on the old room door? I will send an email to the team.',[['Why has the presentation room changed?',['A projector is not working.','More guests have registered.','The speaker will arrive late.','The room is being painted.'],'이동 이유는 원래 방의 프로젝터 고장이다.'],['What will the man probably do next?',['Post a notice on a door.','Repair the projector.','Email the entire team.','Delay the presentation.'],'여성이 남성에게 문에 안내문을 붙여 달라고 했다. 이메일은 여성이 보낸다.']]],
  ['invoice','Woman: The invoice lists forty chairs, but we received only thirty-six.\nMan: Four were shipped separately. They should arrive tomorrow morning.\nWoman: Our opening is tomorrow afternoon, so that should work. Could you send the tracking number?\nMan: Certainly. I will email it within ten minutes.',[['Why is the woman calling?',['To ask about missing items.','To cancel a store opening.','To change a delivery address.','To order additional chairs.'],'청구서는 40개인데 36개만 받았기 때문에 누락된 물건을 확인한다.'],['What will the man send?',['A shipment tracking number.','An invitation to the opening.','A revised floor plan.','A discount voucher.'],'남성은 배송 추적 번호를 이메일로 보내겠다고 했다.']]],
  ['hotel','Man: I booked a double room for three nights, but I now need to stay one more night.\nWoman: We have availability, though you would need to move rooms after the third night.\nMan: That is fine if I can leave my luggage with you during the move.\nWoman: Of course. Reception can store it at no charge.',[['What does the man want to do?',['Extend his hotel stay.','Reserve a meeting room.','Cancel his entire booking.','Arrange an airport pickup.'],'세 밤 예약에 하루를 더 추가하려고 한다.'],['What does the woman offer?',['Free luggage storage.','A free fourth night.','A larger room throughout the stay.','A complimentary airport transfer.'],'방을 바꾸는 동안 무료로 짐을 맡길 수 있다. 무료 숙박은 말하지 않았다.']]],
  ['printproof','Woman: The brochure proof looks good, except the map labels are too small.\nMan: If I enlarge them, we will need to remove one photograph.\nWoman: Remove the lobby photo. Visitors need to read the directions clearly.\nMan: All right. I can send a new proof before four.',[['What concerns the woman?',['The readability of a map.','The cost of printing photographs.','The size of the brochure order.','The accuracy of a staff list.'],'지도 글자가 너무 작다는 가독성 문제다.'],['What change is agreed on?',['Removing a lobby photograph.','Adding a second map.','Changing the brochure language.','Postponing publication for a week.'],'지도 글자를 키울 공간을 만들려고 로비 사진을 빼기로 했다.']]],
  ['interview','Man: Two interviewers are unavailable on Monday. Should we move the candidate interviews?\nWoman: The candidates have already booked travel. Can the missing interviewers join online instead?\nMan: One can. I will ask Julia to replace the other.\nWoman: Good. Please send the updated panel list to reception.',[['Why does the woman oppose rescheduling?',['The candidates have arranged travel.','The meeting rooms are fully booked.','The job opening has been canceled.','The applications arrived too late.'],'지원자들이 이미 이동 일정을 예약했기 때문에 날짜 변경을 피한다.'],['What will the man do?',['Ask a colleague to serve on the panel.','Cancel both interviews.','Book travel for the candidates.','Replace all the interviewers.'],'참석하지 못하는 한 사람을 대신해 Julia에게 면접 위원 참여를 부탁한다.']]],
  ['inventory','Woman: The stock count is scheduled for Friday evening. Could your team finish packing by five?\nMan: We have a large order, but I can move two people from labeling to packing.\nWoman: Thanks. Leave the unopened cartons on shelf C so we can count them first.\nMan: I will let everyone know.',[['What is planned for Friday evening?',['An inventory count.','A customer reception.','A safety inspection.','A staff training session.'],'stock count는 재고 조사다.'],['How will the man help meet the deadline?',['Reassigning two workers.','Canceling the large order.','Renting additional storage.','Starting the count earlier.'],'라벨 작업 인원 두 명을 포장으로 옮겨 마감에 맞추려 한다.']]],
  ['cafe','Man: We have a table for eight under Chen at twelve thirty. Could we sit outdoors?\nWoman: The patio is reserved for an event. I can offer a window table inside.\nMan: That will do. One guest cannot eat dairy products.\nWoman: I will tell the kitchen and mark that on your booking.',[['Why can the group not sit outside?',['The patio has been reserved.','Rain is expected shortly.','The outdoor furniture is being repaired.','The group has too many people.'],'파티오는 다른 행사를 위해 예약되어 있다. 날씨 때문이라는 말은 없다.'],['What additional information does the man provide?',['A guest has a dietary restriction.','The group will arrive late.','Two guests have canceled.','The bill must be divided equally.'],'손님 한 명이 유제품을 먹지 못한다는 식이 제한을 알린다.']]],
  ['software','Woman: The scheduling app keeps showing my old team.\nMan: Were you transferred this week? The system updates overnight, but your manager must approve the change first.\nWoman: She approved it yesterday afternoon.\nMan: Then sign out and sign in again. If that fails, send support a screenshot.',[['What problem is the woman experiencing?',['Her team information is outdated.','She cannot remember her password.','A meeting invitation is missing.','Her laptop battery will not charge.'],'앱에 예전 팀 정보가 계속 표시된다.'],['What is the first action the man recommends?',['Signing in again.','Buying a new subscription.','Calling the former manager.','Reinstalling the operating system.'],'먼저 로그아웃 후 다시 로그인하고, 실패할 경우 화면을 보내라고 한다.']]],
  ['rail','Man: I need to reach Lakeside before eleven. Is the nine twenty train on time?\nWoman: It is delayed by forty minutes. The nine ten express arrives at ten fifteen, but you will need a different ticket.\nMan: I will take that. Can I exchange this ticket here?\nWoman: Yes, and you only pay the fare difference.',[['Why does the man choose the express train?',['To reach his destination on time.','To travel in a larger group.','To avoid paying a fare difference.','To stop at more stations.'],'11시 전 도착하려고 더 빠른 급행을 선택한다.'],['What must the man pay?',['The difference between the fares.','The full price of both tickets.','A luggage storage charge.','A printed-ticket service fee.'],'기존 표를 교환하고 운임 차액만 낸다.']]],
  ['exhibit','Woman: The display panels arrived, but the stand for the largest one is missing.\nMan: Could we borrow a stand from the conference room?\nWoman: That would work. The exhibition opens at six, and we need everything ready by five.\nMan: I will fetch it now and ask Luis to help lift the panel.',[['What is missing?',['A support for a display panel.','A list of exhibition visitors.','A conference room key.','A set of printed labels.'],'가장 큰 전시 패널을 받치는 스탠드가 없다.'],['What will the man ask Luis to help with?',['Lifting a panel.','Printing invitations.','Checking visitor tickets.','Moving the opening time.'],'Luis에게 패널을 들어 올리는 일을 도와 달라고 할 것이다.']]],
  ['cleaning','Man: Our office cleaning contract expires next month. The renewal price is ten percent higher.\nWoman: Before we accept, could you get quotes from two other companies?\nMan: Certainly. Do you want the same three visits per week?\nWoman: Yes, and make sure window cleaning is included.',[['What is the woman requesting?',['Comparisons with other suppliers.','A reduction in cleaning frequency.','An immediate contract renewal.','An office relocation.'],'갱신 전에 다른 두 업체의 견적을 받아 비교하라고 한다.'],['What should the quotes include?',['Window cleaning.','New office furniture.','Daily carpet replacement.','Weekend security services.'],'여성은 창문 청소가 포함되는지 확인해 달라고 했다.']]],
  ['bike','Woman: I brought my bicycle in for a brake adjustment. Is it ready?\nMan: The brakes are fixed, but we found a worn rear tire. We have not replaced it without your approval.\nWoman: How much would that cost?\nMan: Thirty dollars, including installation.\nWoman: Please go ahead. I can collect it tomorrow.',[['What repair has already been completed?',['A brake adjustment.','A rear-tire replacement.','A handlebar replacement.','A chain replacement.'],'브레이크 조정은 끝났고 타이어 교체는 승인을 기다리고 있었다.'],['What does the woman authorize?',['Replacing the rear tire.','Buying a different bicycle.','Canceling the completed repair.','Delivering the bicycle to her office.'],'가격을 들은 뒤 go ahead라고 말해 뒷타이어 교체를 허락한다.']]],
  ['training','Man: Only ten employees have registered for the spreadsheet workshop. We planned for twenty.\nWoman: The deadline email may have gone to the old staff list. Let us resend it and extend registration to Wednesday.\nMan: Should we change the training date?\nWoman: No. The instructor is still available on Friday.',[['What probably caused low registration?',['An outdated mailing list.','A higher course fee.','An unavailable instructor.','A canceled training room.'],'마감 안내가 오래된 직원 명단으로 발송되었을 가능성을 말한다.'],['What will change?',['The registration deadline.','The instructor.','The workshop date.','The subject of the workshop.'],'신청 마감만 수요일까지 연장하며 금요일 수업 날짜는 유지한다.']]],
  ['lease','Woman: We like the office, but there is no storage room. Could we put cabinets along this wall?\nMan: Freestanding cabinets are fine. Anything fixed to the wall needs written permission.\nWoman: Understood. Is electricity included in the rent?\nMan: No, it is billed separately each month.',[['What requires written permission?',['Attaching cabinets to a wall.','Using freestanding cabinets.','Paying rent by bank transfer.','Bringing a laptop into the office.'],'벽에 고정하는 가구는 서면 허락이 필요하다.'],['What does the man say about electricity?',['It is charged separately.','It is included in the rent.','It is paid once a year.','It is temporarily unavailable.'],'전기 요금은 임대료와 별도로 매달 청구된다.']]],
  ['charity','Man: We have enough volunteers for Saturday, but we are short of folding tables.\nWoman: The community center may lend us some. I can call them.\nMan: Great. We need six, and they must be delivered before the sale starts at nine.\nWoman: If delivery is unavailable, I can collect them in my van on Friday.',[['What does the event need?',['Additional tables.','More volunteers.','A different venue.','New price labels.'],'봉사자는 충분하지만 접이식 탁자가 부족하다.'],['What does the woman offer to do if necessary?',['Transport equipment herself.','Cancel the sale.','Recruit six more volunteers.','Open the event an hour later.'],'배송이 안 되면 금요일에 자기 밴으로 탁자를 가져오겠다고 한다.']]],
  ['clientcall','Woman: The client wants a short demonstration before signing the contract.\nMan: I can show the reporting feature, but the mobile version is still being tested.\nWoman: Then demonstrate the desktop version on Tuesday. Be clear that mobile access will be added next month.\nMan: I will prepare a sample account for them.',[['What will the demonstration focus on?',['The desktop version of a product.','A new mobile phone.','The contract payment system.','A finished mobile application.'],'모바일은 시험 중이므로 데스크톱 버전을 시연한다.'],['What will the man prepare?',['A demonstration account.','A revised office lease.','A printed employee directory.','A shipment of phones.'],'고객이 볼 수 있도록 샘플 계정을 준비한다.']]],
  ['lostparcel','Man: Tracking says my parcel was delivered, but it is not at reception.\nWoman: Let me check the delivery note. It says it was left with the security office because reception was closed.\nMan: That explains it. Is the security office in this building?\nWoman: Yes, beside the rear entrance. You will need identification.',[['Where was the parcel left?',['At the security office.','At the neighboring shop.','Inside the delivery van.','At the main reception desk.'],'접수처가 닫혀 있어 보안실에 맡겼다는 배송 기록을 확인한다.'],['What should the man bring?',['Identification.','A prepaid shipping label.','A replacement carton.','A parking permit.'],'보안실에서 물건을 찾으려면 신분증이 필요하다.']]],
  ['menu','Woman: Sales of the lunch special have dropped since we changed the menu board.\nMan: The price is now harder to see. Could we move it next to the photograph?\nWoman: Good idea. Keep the ingredients below it, though. Customers often ask about allergens.\nMan: I will make a revised board before tomorrow lunch service.',[['What change does the man suggest?',['Moving the price on a menu board.','Reducing the portion size.','Removing all ingredient information.','Canceling the lunch special.'],'가격을 사진 옆으로 옮겨 더 잘 보이게 하자는 제안이다.'],['Why does the woman want to retain the ingredients?',['Customers ask about allergens.','The supplier requires larger photographs.','The restaurant is raising prices.','The chef is changing every recipe.'],'손님이 알레르기 유발 성분을 물어보므로 재료 정보를 남긴다.']]],
  ['feedback','Man: The survey shows customers like our delivery speed but find the tracking messages confusing.\nWoman: Let us simplify those messages first. Can you draft three examples by Friday?\nMan: Yes. Should we ask the support team to review them?\nWoman: Definitely. They hear the questions customers ask every day.',[['What do customers find confusing?',['Shipment tracking messages.','Delivery prices.','Product photographs.','The returns address.'],'불만은 배송 속도가 아니라 추적 안내 문구의 이해하기 어려움이다.'],['Why will the support team review the examples?',['They know common customer questions.','They will deliver the parcels.','They designed the original survey software.','They approve the marketing budget.'],'지원팀은 고객이 자주 묻는 질문을 매일 접한다.']]],
];

const talks: Unit[] = [
  ['museum','Welcome to the City Science Museum. The exhibition remains open until five. The circuit-building workshop starts at two and requires a reservation before one. Please reserve at the information desk. The garden and gift shop are open to all visitors without a reservation. Workshop participants should arrive ten minutes early so that we can distribute the equipment.',[['What activity requires a reservation?',['The circuit-building workshop.','A visit to the gift shop.','A walk in the garden.','Viewing the main exhibition.'],'회로 만들기 워크숍만 예약이 필요하다.'],['When should workshop participants arrive?',['At one fifty.','At one o clock.','At two ten.','At five o clock.'],'두 시 시작 10분 전이므로 한 시 50분이다.']]],
  ['deskdelivery','Hello Ms. Park, this is Daniel from Green Office Furniture. Your desk delivery has been moved from Thursday to Friday morning because our truck needs maintenance. There is no additional charge. Please call us by four today to confirm that Friday is suitable. If not, we can arrange Monday afternoon instead. Your order number is G five seven.',[['Why has the delivery date changed?',['A vehicle needs maintenance.','A desk is out of stock.','The customer changed her address.','The order has not been paid for.'],'배송 트럭의 정비 때문에 일정이 바뀌었다.'],['What is Ms. Park asked to do?',['Confirm whether Friday is suitable.','Pay an extra delivery charge.','Collect the desk herself.','Choose a different desk model.'],'오늘 네 시까지 금요일 배송 가능 여부를 회신해야 한다.']]],
  ['officewater','Attention, all staff. Water service on floors three through five will be interrupted tomorrow from ten until noon while a valve is replaced. Restrooms on the ground floor will remain available. Please fill any water bottles before ten. The cafeteria will open as usual, but its coffee machines will not operate during the work. We apologize for the inconvenience.',[['Why will water service be interrupted?',['A valve is being replaced.','A new cafeteria is opening.','The building is closing permanently.','Water quality is being tested.'],'밸브 교체 작업 때문이다.'],['What will remain available?',['Ground-floor restrooms.','Coffee machines throughout the work.','Water on all upper floors.','A new fifth-floor cafeteria.'],'1층 화장실은 계속 사용할 수 있다.']]],
  ['tourbus','Good morning, everyone. Our walking tour begins at the old market at nine thirty. The coach will drop us off nearby, but it cannot wait there because of traffic restrictions. After the tour, meet at the library steps at eleven fifteen. Please bring your ticket; it also gives you free entry to the local history museum this afternoon.',[['Where should the group meet after the tour?',['At the library steps.','Inside the old market.','At the coach parking garage.','In the museum gift shop.'],'투어 후 집결 장소는 도서관 계단이다.'],['What additional benefit does the ticket provide?',['Free museum admission.','A free lunch.','A second coach tour.','A discount on books.'],'그날 오후 지역 역사박물관에 무료 입장할 수 있다.']]],
  ['podcast','This week on Small Business Stories, we visit a neighborhood repair shop that now offers evening appointments. Owner Lena Ortiz introduced the service after customers said they could not leave work during the day. Bookings have doubled, so she plans to hire another technician. Stay with us after the break to hear how she trained her team to manage the new schedule.',[['Why did the business add evening appointments?',['Customers were unavailable during the day.','Its daytime rent increased.','Its technicians preferred shorter shifts.','The shop moved to a different city.'],'직장 때문에 낮에 오지 못하는 고객의 요구를 반영했다.'],['What does the owner plan to do?',['Hire another technician.','Close the repair service.','Reduce the number of bookings.','Stop offering evening appointments.'],'예약이 두 배로 늘어 추가 기술자를 채용할 계획이다.']]],
  ['weather','Here is the afternoon travel update. Heavy rain has closed the river footpath between North Bridge and Mill Street. Cyclists and pedestrians should use Park Avenue instead. Bus services are running normally, but drivers should expect delays near the bridge. The city will inspect the path again at seven this evening and post an update on its website.',[['What route is recommended for pedestrians?',['Park Avenue.','The river footpath.','North Bridge riverbank.','The closed section of Mill Street.'],'폐쇄된 강변 길 대신 Park Avenue를 이용하라고 한다.'],['What will happen at seven?',['The path will be inspected again.','All buses will stop operating.','A new bridge will open.','The website will be taken offline.'],'저녁 일곱 시에 길 상태를 다시 점검한다. 반드시 재개방한다는 말은 없다.']]],
  ['jobfair','Thank you for attending the regional job fair. Employer presentations begin in Hall B at ten. If you registered for a resume review, check the time printed on your badge and arrive at the consultation area five minutes early. Walk-in reviews are available only after two, subject to availability. A list of participating employers is available at the entrance desk.',[['Where are the employer presentations held?',['In Hall B.','At the entrance desk.','In the consultation area.','At the main train station.'],'기업 설명회 장소는 Hall B다.'],['What should registered resume-review participants check?',['The time on their badges.','A list of train departures.','The price of a new ticket.','An employer parking permit.'],'이력서 검토 예약자는 배지에 적힌 시간을 확인해야 한다.']]],
  ['security','Before we begin the laboratory tour, please put on the safety glasses provided at the door. You may take photographs in the exhibition area, but photography is not permitted in the testing rooms. Keep your visitor badge visible throughout the visit. If you need to leave early, tell your guide rather than returning to reception alone.',[['Where is photography permitted?',['In the exhibition area.','In all testing rooms.','At every workstation.','Only inside the laboratory elevator.'],'전시 공간은 촬영 가능하지만 시험실은 금지다.'],['What should visitors do if they leave early?',['Inform their guide.','Return alone to reception.','Leave their badges in a testing room.','Ask another visitor for permission.'],'일찍 나가려면 가이드에게 알려야 한다.']]],
  ['store','For this weekend only, Riverside Home is offering free delivery on orders over two hundred dollars. The offer applies to items in stock and excludes custom-made furniture. Visit our new lighting department for demonstrations every hour from eleven to four. Our design advisers are available without an appointment, although consultations may be limited to twenty minutes during busy periods.',[['Which purchase qualifies for free delivery?',['In-stock items totaling more than two hundred dollars.','Any custom-made item.','Any single lamp regardless of price.','An order placed after the weekend.'],'주말에 재고 상품을 200달러 초과로 주문해야 한다. 맞춤 가구는 제외다.'],['What happens every hour?',['Lighting demonstrations.','Free furniture deliveries to every customer.','Appointments with a building inspector.','Drawings for store memberships.'],'11시부터 4시까지 매시간 조명 시연이 있다.']]],
  ['voicemail','Hi Omar, this is Elise at Northbank Events. The hall has approved your revised seating plan. However, we still need the final guest count by Wednesday at noon so the caterer can order ingredients. Please include any special dietary requirements. I will be away tomorrow, so send the information to our shared events email rather than my personal address.',[['What information is still needed?',['The final number of guests.','A new seating plan.','A copy of the venue license.','The names of all performers.'],'좌석 배치는 승인됐으며 최종 인원과 식이 제한 정보가 필요하다.'],['Where should Omar send the information?',['To the shared events email address.','To the speaker’s personal address.','To the hall security office.','To a printed guest register.'],'담당자가 내일 부재이므로 개인 메일이 아닌 공용 행사 메일로 보내야 한다.']]],
  ['trainingapp','Today I will show you how to submit a leave request in the new staff app. First, choose the dates and select a leave category. Then add a short note if you need to explain the request. Pressing Save creates a draft only. To send the request to your manager, press Submit. You will receive a notification when the manager approves or declines it.',[['What is the talk mainly about?',['Requesting leave through an app.','Changing a staff password.','Approving a travel invoice.','Installing a new phone battery.'],'새 직원 앱으로 휴가를 신청하는 방법을 안내한다.'],['What happens when a user presses Save?',['A draft is created.','The request is automatically approved.','The manager receives a final submission.','The selected dates are deleted.'],'Save는 임시 저장이고 Submit을 눌러야 관리자에게 전달된다.']]],
  ['station','Passengers for the ten forty service to Westhaven should now proceed to platform six. This is a platform change from the one printed on your tickets. The first two carriages are reserved for passengers with seat reservations. Passengers without reservations may use the remaining carriages. Please keep the doors clear while other passengers leave the train.',[['What change is being announced?',['A departure platform.','The destination city.','The price of a ticket.','The departure date.'],'표에 인쇄된 승강장 대신 6번 승강장으로 변경됐다.'],['Who should use the first two carriages?',['Passengers with reserved seats.','All passengers carrying small bags.','Passengers buying tickets on board.','Only passengers leaving at the next stop.'],'앞 두 객차는 좌석 예약 승객 전용이다.']]],
  ['library','The community library will host a repair cafe next Saturday from one to four. Volunteers will help visitors repair small household items, but they cannot work on devices containing gas or on large appliances. Bring any instruction manuals you still have. Participation is free, though replacement parts must be purchased separately. Reserve a twenty-minute appointment through the library website.',[['What should participants bring if available?',['Instruction manuals.','A paid membership certificate.','Large gas appliances.','A volunteer employment contract.'],'가지고 있다면 제품 사용 설명서를 가져오라고 한다.'],['What may participants have to pay for?',['Replacement parts.','General admission.','A library membership.','The twenty-minute appointment.'],'참가와 예약은 무료이지만 교체 부품 비용은 별도다.']]],
  ['award','It is my pleasure to present the annual customer service award to Priya Shah. Priya designed a simple callback system that reduced the time customers spend waiting on hold. She also trained colleagues to use it and gathered feedback for improvements. Priya, please join me on stage. After the presentation, refreshments will be served in the lobby.',[['What did Priya develop?',['A customer callback system.','A new product packaging line.','A staff transport service.','A lobby renovation plan.'],'전화 대기 시간을 줄이는 회신 전화 시스템을 만들었다.'],['What will happen after the presentation?',['Refreshments will be available in the lobby.','The audience will take a written test.','A new branch will open immediately.','All customer calls will stop.'],'시상 뒤 로비에서 다과를 제공한다.']]],
  ['construction','Residents of Cedar Court, please note that balcony inspections begin on Monday. Inspectors will work from outside the building and will not need access to your apartments. Please remove plants and loose furniture from balconies by Sunday evening. If your balcony requires repair, the property office will contact you individually. The main entrance will remain open throughout the inspections.',[['What are residents asked to do?',['Clear loose items from their balconies.','Leave their apartment doors unlocked.','Meet inspectors inside every apartment.','Avoid using the main entrance all week.'],'일요일 저녁까지 화분과 움직일 수 있는 가구를 치우라고 한다.'],['How will residents learn that repairs are needed?',['They will be contacted individually.','They must inspect every apartment themselves.','A notice will be placed on every car.','The main entrance will be permanently closed.'],'수리가 필요한 세대에는 관리 사무소가 개별 연락한다.']]],
  ['shipmentupdate','This is a message for our wholesale customers. Due to a temporary packaging shortage, orders placed after three today will ship on Monday rather than Friday. Product availability has not changed. Customers who need an item urgently may collect it from our warehouse until six on Friday. Please call ahead so that we can prepare the order for collection.',[['What has caused the shipping delay?',['A shortage of packaging materials.','A lack of products in stock.','A warehouse fire.','A change in product prices.'],'상품 재고가 아닌 포장재 부족 때문에 출고가 늦어진다.'],['What option is offered to customers with urgent orders?',['Warehouse collection.','Free delivery from another country.','An automatic product upgrade.','A refund of every previous order.'],'금요일 6시까지 창고에서 직접 찾을 수 있으며 미리 전화해야 한다.']]],
  ['fitness','Welcome to our lunchtime fitness program. This session is a gentle introduction to mobility exercises. No special clothing is required, but please remove any items that restrict movement. Anyone with a recent injury should speak with me before joining. We will finish at twelve forty-five, leaving you fifteen minutes to return to work. Water is available beside the entrance.',[['What kind of activity is being introduced?',['Gentle mobility exercises.','Competitive weightlifting.','Outdoor distance running.','Advanced swimming techniques.'],'점심 시간의 가벼운 가동성 운동 입문이다.'],['Who should speak with the instructor before participating?',['Anyone with a recent injury.','Everyone wearing a staff badge.','Only people who brought water.','Anyone returning to work at one.'],'최근 부상이 있는 사람은 참여 전에 강사와 상의해야 한다.']]],
  ['pressbrief','Our company will open a second repair center next month in Eastport. The new site will handle commercial equipment, while the existing center will continue serving household customers. We expect to hire twelve technicians locally. Applications open on Monday through our careers page. The customer helpline number will remain the same for both locations.',[['What will the new center specialize in?',['Commercial equipment.','Household furniture sales.','International package delivery.','Travel insurance claims.'],'새 센터는 상업용 장비 수리를 맡는다. 가정용 고객은 기존 센터가 담당한다.'],['What will remain unchanged?',['The customer helpline number.','The number of repair locations.','The number of technicians employed.','The location of every service.'],'두 지점이 같은 기존 고객 상담 번호를 사용한다.']]],
  ['audioexhibit','You are now standing in front of the restored printing press. This machine was used by a local newspaper for nearly forty years. The restoration team replaced its damaged belts but preserved the original metal frame. For safety reasons, visitors may not touch the moving parts. A demonstration will begin in five minutes; please stand behind the yellow line.',[['Which part was preserved during restoration?',['The original metal frame.','All the damaged belts.','The newspaper delivery van.','The original electrical wiring.'],'손상된 벨트는 바꾸었지만 금속 프레임은 원래 것을 보존했다.'],['Where should visitors stand during the demonstration?',['Behind the yellow line.','Between the moving parts.','On the printing platform.','Beside the operator inside the barrier.'],'시연 중에는 노란 선 뒤에 서야 한다.']]],
  ['teambrief','Before we finish this briefing, a reminder about the client visit on Friday. Please save your presentation files in the shared folder by Thursday at three so that we can test them on the meeting room computer. Bring a backup copy, but do not rely on downloading files during the session; guest internet access will be limited. Mara will greet the visitors at reception.',[['Why must files be uploaded by Thursday?',['So they can be tested on the meeting room computer.','So the client can cancel the visit.','So employees can apply for internet access.','So the files can be printed as contracts.'],'회의실 컴퓨터에서 사전 작동 시험을 하려는 목적이다.'],['Why should presenters bring backup copies?',['Internet access during the session will be limited.','The meeting room has no computer.','The shared folder will be deleted permanently.','Visitors are required to take every file home.'],'방문자 인터넷 이용에 제한이 있어 현장 다운로드에만 의존하면 안 된다.']]],
];


const photoDistractors: [string,string,string][] = [
  ['The lounge chair is standing outside on the terrace.','The lounge chair has been turned upside down.','The lounge chair is pressed flat against the window.'],
  ['The metal support is lying beside the chair.','The chair is resting directly on its cushions.','The chair is balanced on one leg.'],
  ['The floor tiles are stacked on the seat.','The shadow of the chair falls across the upper windows.','The floor beneath the chair is completely in shadow.'],
  ['The cushion is lying on the tiled floor.','The cushion is attached beneath the foot of the chair.','The cushion is standing upright on the terrace.'],
  ['The roof tiles have been removed from the building.','The tiled roof is resting on the pavement.','The roof has collapsed between the columns.'],
  ['The posts are lying across the walkway.','The posts extend above the building roof.','The posts are grouped against the red columns.'],
  ['A person is sitting on the tiled roof.','A person is standing on the stone pagoda.','A person is holding one of the roof tiles.'],
  ['The red columns are lying on the grass.','The columns have fallen across the steps.','The red columns are stacked beneath the trees.'],
  ['The glass panels are stacked on the grass.','All the window openings are empty of glass.','The windows have collapsed onto the pavement.'],
  ['The red door is lying beside the steps.','The entrance steps are piled against the windows.','The red door is positioned above the roof.'],
  ['The lawn extends across the entrance steps.','The grass is growing inside every window opening.','The pavement has been lifted and stacked on the lawn.'],
  ['The letters are arranged horizontally on the grass.','The letters are lying on the entrance steps.','The letters are attached to the branches of the tree.'],
  ['The terraces are completely submerged in the stream.','Water covers every terrace surface.','The stream flows above the highest terrace.'],
  ['All the trees around the house are lying flat.','The trees are growing through the terraces.','A tree has fallen across the entire roof.'],
  ['The terraces stand upright against the exterior wall.','The terraces have fallen into the stream.','The terraces are completely enclosed by the stone walls.'],
  ['The rocks are stacked on the highest terrace.','The streambed below the waterfall is dry.','The water is still and level above every rock.'],
  ['The benches are stacked against a side wall.','The benches face away from the front wall.','The benches form a circle around the central aisle.'],
  ['The cross-shaped opening is completely dark.','The cross-shaped opening is set into the floor.','The light forms a horizontal line with no vertical opening.'],
  ['The benches block the entire center aisle.','The central aisle runs across the tops of the benches.','All the benches are grouped on one side of the room.'],
  ['The concrete wall panels are stacked on the benches.','The side walls have collapsed into the aisle.','The concrete surfaces are covered by the benches.'],
  ['The windows are lying flat on the grass.','The large windows are open outward toward the lawn.','All of the large windows are fully open.'],
  ['The trees are growing through the roof.','The trees have fallen across every window.','All the trees are lying beside the entrance steps.'],
  ['The wooden cladding is stacked on the lawn.','All the wooden panels have been removed from the facade.','The wooden panels cover every window opening.'],
  ['The tree shadows fall only on the roof.','The entire lawn is shaded with no sunlit areas.','The tree shadows stretch across every upper window.'],
  ['The windows reflect only an empty sky with no trees.','The glass panels are lying flat on the pavement.','All the window openings are completely empty.'],
  ['The pointed concrete wall is lying on the ground.','The upper edge of the concrete wall is horizontal throughout.','The concrete wall is leaning against the red building behind it.'],
  ['The bench is lying on its side in the grass.','The bench is positioned on the concrete roof.','The bench blocks the entire row of windows.'],
  ['The red building stands in front of every concrete wall.','The red building has collapsed across the pavement.','The red building has a flat roof with no slope.'],
  ['The people are seated on the upper balconies.','The people are leaning out of every window.','The people are standing on the highest roof.'],
  ['The balconies are lying on the sidewalk.','The balconies project from the tops of the trees.','The balconies have fallen into a pile beside the entrance.'],
  ['The trees extend from the upper balconies.','A tree has fallen across the entire main entrance.','All the trees in front of the building are lying flat.'],
  ['The streetlight is lying across the sidewalk.','The streetlight is attached to an upper balcony.','The streetlight is positioned on the highest roof.'],
  ['The towers are shorter than the foreground building.','All the towers are lying horizontally on the ground.','The tallest tower is hidden entirely behind the lower roof.'],
  ['The balconies are stacked on the lower building roof.','All the balconies have been removed from the towers.','The balconies extend from the windows of the distant buildings only.'],
  ['The rounded roof sections are standing upright between the towers.','The lower building has no roof sections.','The rounded roof sections are piled on top of the tallest tower.'],
  ['The nearest tower completely hides every distant building.','All the distant buildings are lying on their sides.','The distant buildings stand on the lower building roof.'],
  ['The arches are lying on the ground.','The arches are turned upside down above the windows.','The arches are stacked across the roof surface.'],
  ['The narrow window is leaning against the outside wall.','The window has been placed flat on the roof.','The window opening runs horizontally across the entire wall.'],
  ['The walls lie flat on the ground.','The two walls stand parallel without meeting.','The walls have fallen across the roof.'],
  ['The drainpipe is lying across the roof.','The drainpipe runs horizontally through the narrow window.','The drainpipe is resting on top of the stone arches.'],
];


const lcWrongReasons: Record<number, string[][]> = {
  "1": [
    [
      "의자는 유리창 안쪽에 있다.",
      "의자는 뒤집히지 않고 정상 방향으로 놓여 있다.",
      "의자와 창 사이에는 공간이 있다."
    ],
    [
      "금속 받침은 의자 아래를 지지한다.",
      "쿠션이 아닌 받침 다리가 바닥에 닿아 있다.",
      "받침은 한 다리로만 균형을 잡고 있지 않다."
    ],
    [
      "타일은 좌석 위가 아니라 바닥에 깔려 있다.",
      "의자 그림자는 바닥에 드리워져 있다.",
      "의자 아래에도 햇빛이 닿는 부분이 있다."
    ],
    [
      "쿠션은 바닥이 아니라 의자 머리 부분에 있다.",
      "쿠션은 발 쪽 아래가 아니라 높은 머리 쪽에 있다.",
      "쿠션은 테라스에 따로 세워져 있지 않다."
    ],
    [
      "지붕에는 기와가 그대로 덮여 있다.",
      "지붕은 길바닥이 아니라 건물 위에 있다.",
      "지붕은 무너지지 않고 기둥 위에 놓여 있다."
    ],
    [
      "낮은 기둥은 길에 쓰러져 있지 않고 서 있다.",
      "기둥은 지붕보다 훨씬 낮다.",
      "기둥은 붉은 건물 기둥 옆에 뭉쳐 있지 않고 길을 따라 늘어서 있다."
    ],
    [
      "사람은 지붕 위에 앉아 있지 않다.",
      "사람이 석탑 위에 올라가 있지 않다.",
      "사람이 기와를 들고 있지 않다."
    ],
    [
      "붉은 기둥은 잔디에 쓰러지지 않고 수직으로 서 있다.",
      "기둥은 계단 위로 쓰러져 있지 않다.",
      "기둥은 나무 아래 쌓이지 않고 건물을 지지한다."
    ],
    [
      "유리창은 잔디 위에 쌓이지 않고 외벽에 설치되어 있다.",
      "창틀에는 유리가 남아 있다.",
      "창은 길 위로 무너지지 않았다."
    ],
    [
      "문은 계단 옆 바닥에 놓여 있지 않다.",
      "계단은 창에 쌓이지 않고 출입구로 이어진다.",
      "붉은 문은 지붕 위가 아니라 지상 출입구에 있다."
    ],
    [
      "잔디가 출입구 계단까지 덮고 있지는 않다.",
      "창 내부마다 풀이 자라는 모습은 없다.",
      "포장로는 잔디 위에 쌓이지 않고 길로 남아 있다."
    ],
    [
      "글자는 잔디 위가 아니라 벽에 세로로 놓여 있다.",
      "글자는 계단 위에 떨어져 있지 않다.",
      "글자는 나뭇가지가 아니라 건물 벽에 붙어 있다."
    ],
    [
      "테라스는 물 위에 있고 잠겨 있지 않다.",
      "물은 테라스 아래로 흐르며 모든 테라스를 덮지 않는다.",
      "시냇물은 가장 높은 테라스 위로 흐르지 않는다."
    ],
    [
      "주변 나무들이 모두 쓰러져 있지 않다.",
      "나무가 테라스를 뚫고 자라는 모습은 없다.",
      "지붕 전체를 덮는 쓰러진 나무는 없다."
    ],
    [
      "테라스는 세로로 세워져 있지 않고 수평으로 돌출된다.",
      "테라스가 시냇물에 떨어져 있지 않다.",
      "테라스의 바깥쪽은 돌벽으로 완전히 막혀 있지 않다."
    ],
    [
      "바위는 높은 테라스 위에 쌓여 있지 않다.",
      "폭포 아래 시냇물에 물이 흐른다.",
      "물이 낙차를 따라 떨어져 잔잔하고 평평한 상태가 아니다."
    ],
    [
      "의자들은 벽에 쌓이지 않고 줄지어 있다.",
      "의자들은 앞벽을 향한다.",
      "의자는 원형이 아니라 평행한 줄로 배치된다."
    ],
    [
      "십자 틈으로 밝은 빛이 들어온다.",
      "십자 틈은 바닥이 아니라 앞벽에 있다.",
      "수평 틈과 수직 틈이 모두 보인다."
    ],
    [
      "중앙 통로가 좌석으로 완전히 막히지 않았다.",
      "통로는 좌석 위가 아니라 좌석 사이 바닥에 있다.",
      "통로 양쪽에 의자가 있다."
    ],
    [
      "콘크리트 패널이 의자 위에 쌓인 모습은 없다.",
      "측벽은 통로로 무너지지 않고 서 있다.",
      "벽 표면을 의자가 덮고 있지 않다."
    ],
    [
      "창은 잔디 위에 누워 있지 않고 건물에 설치되어 있다.",
      "큰 창이 잔디 쪽으로 활짝 열려 있지 않다.",
      "큰 창들은 모두 활짝 열린 상태가 아니다."
    ],
    [
      "나무가 지붕을 뚫고 자라는 모습은 없다.",
      "모든 창을 덮는 쓰러진 나무는 없다.",
      "주변 나무들은 땅에 누워 있지 않고 서 있다."
    ],
    [
      "목재는 잔디 위에 쌓이지 않고 외벽에 붙어 있다.",
      "갈색 목재 마감이 외벽에 남아 있다.",
      "목재가 모든 창을 막지 않으며 유리창이 보인다."
    ],
    [
      "그림자는 지붕에만 생기지 않고 잔디에도 생긴다.",
      "잔디에 햇빛이 드는 부분이 보인다.",
      "나무 그림자가 모든 위층 창을 가리고 있지는 않다."
    ],
    [
      "창에 나무의 형상이 비친다.",
      "유리창은 길바닥에 놓이지 않고 벽에 설치되어 있다.",
      "창틀에는 유리가 설치되어 있다."
    ],
    [
      "뾰족한 콘크리트 벽은 땅에 누워 있지 않다.",
      "벽 위쪽 선은 비스듬히 올라간다.",
      "콘크리트 벽이 뒤의 붉은 건물에 기대어 있지 않다."
    ],
    [
      "벤치는 잔디에 옆으로 쓰러지지 않고 놓여 있다.",
      "벤치는 지붕이 아니라 길 옆에 있다.",
      "벤치가 창 전체를 막고 있지 않다."
    ],
    [
      "붉은 건물은 콘크리트 구조물 뒤쪽에 보인다.",
      "붉은 건물은 무너지지 않고 서 있다.",
      "붉은 건물에는 경사진 지붕이 보인다."
    ],
    [
      "사람들은 높은 발코니에 앉아 있지 않다.",
      "모든 창에 사람이 몸을 내밀고 있지 않다.",
      "거리의 사람들은 가장 높은 지붕에 서 있지 않다."
    ],
    [
      "발코니는 보도가 아니라 외벽에 달려 있다.",
      "발코니는 나무가 아니라 건물에서 돌출된다.",
      "발코니가 입구 옆에 무너져 쌓여 있지 않다."
    ],
    [
      "나무는 높은 발코니에서 자라는 것이 아니라 거리 쪽에 있다.",
      "주출입구 전체를 막는 쓰러진 나무는 없다.",
      "거리의 나무들은 서 있다."
    ],
    [
      "가로등은 보도에 쓰러져 있지 않다.",
      "가로등은 높은 발코니에 부착되어 있지 않다.",
      "가로등은 건물 지붕 위가 아니라 앞 거리에 있다."
    ],
    [
      "타워들은 앞의 낮은 건물보다 높다.",
      "타워들은 지면에 누워 있지 않고 수직으로 서 있다.",
      "가장 높은 타워는 지붕에 가려지지 않고 뚜렷이 보인다."
    ],
    [
      "발코니는 낮은 지붕 위에 쌓인 것이 아니라 타워의 층에 달려 있다.",
      "타워에 발코니가 남아 있다.",
      "가까운 타워에도 발코니가 보인다."
    ],
    [
      "둥근 지붕은 타워 사이에 세워진 물체가 아니라 낮은 건물 위에 있다.",
      "낮은 건물에 둥근 지붕 부분이 보인다.",
      "둥근 지붕이 가장 높은 타워 위에 쌓여 있지 않다."
    ],
    [
      "가까운 타워 사이로 먼 건물들이 보인다.",
      "먼 건물들은 옆으로 누워 있지 않다.",
      "먼 건물들은 앞 건물 지붕 위에 세워진 것이 아니다."
    ],
    [
      "아치는 지면에 놓이지 않고 외벽에 있다.",
      "아치의 둥근 부분은 위쪽을 향한다.",
      "아치는 지붕 위에 쌓이지 않고 벽의 일부다."
    ],
    [
      "창은 바깥 벽에 기대어 놓이지 않고 벽 안에 설치되어 있다.",
      "창은 지붕 위에 누워 있지 않다.",
      "창은 좁고 세로 방향이며 외벽 전체를 가로지르지 않는다."
    ],
    [
      "벽은 바닥에 누워 있지 않고 수직으로 서 있다.",
      "두 벽은 모서리에서 만나므로 서로 평행하게 떨어져 있지 않다.",
      "벽은 지붕 위로 무너지지 않았다."
    ],
    [
      "배수관은 지붕 위에 따로 놓이지 않고 외벽을 따라 이어진다.",
      "배수관이 좁은 창을 수평으로 관통하지 않는다.",
      "배수관은 아치 위에 따로 얹혀 있지 않다."
    ]
  ],
  "2": [
    [
      "안건을 보낸 시점은 회의 장소를 알려주지 않는다.",
      "40분은 소요 시간이지 장소가 아니다."
    ],
    [
      "프린터 구입 시점은 복사 요청에 응답하지 않는다.",
      "일정 시작 시각은 필요한 인쇄 부수를 확인하지 않는다."
    ],
    [
      "수신자는 마감 시점이 아니다.",
      "디자인 개수는 제출 기한이 아니다."
    ],
    [
      "비행 시각은 예산을 승인한 사람을 알려주지 않는다.",
      "예산 서류 위치는 승인자를 알려주지 않는다."
    ],
    [
      "2층은 장소이지 소요 시간이 아니다.",
      "경력은 설치에 걸릴 시간을 말해 주지 않는다."
    ],
    [
      "강의실 위치는 연기 원인이 아니다.",
      "지난달 참석 사실은 이번 연기의 이유가 아니다."
    ],
    [
      "세금 포함 여부는 영수증 형태 선택이 아니다.",
      "프린터 위치는 종이와 전자 중 선호를 답하지 않는다."
    ],
    [
      "지점 위치는 일요일 영업 여부와 다르다.",
      "포장을 열었다는 말은 지점 영업시간과 무관하다."
    ],
    [
      "쪽수는 제출 여부가 아니다.",
      "지출 한도에 대한 평가는 제출 여부가 아니다."
    ],
    [
      "전화기 위치는 통화 일정 변경에 답하지 않는다.",
      "사무실 이사는 통화 시각 조정과 무관하다."
    ],
    [
      "상자 수량은 운전자가 이용할 출입구가 아니다.",
      "도착 시각은 출입구 위치가 아니다."
    ],
    [
      "파일 저장 위치는 재고 조사 빈도가 아니다.",
      "보관함 수는 재고 조사 주기가 아니다."
    ],
    [
      "내선 번호만으로 현재 위치를 알 수 없다.",
      "처음 만난 때는 현재 위치를 답하지 않는다."
    ],
    [
      "팀 인원수는 샘플 요청 제안에 답하지 않는다.",
      "지난주 샘플 도착 사실은 새로 요청하자는 제안의 수락이 아니다."
    ],
    [
      "층수는 작은 방을 예약했는지 확인해 주지 않는다.",
      "예약 사이트 평가는 실제 예약 여부를 답하지 않는다."
    ],
    [
      "자신의 배터리 잔량만 말하면 빌려줘도 되는지 알 수 없다.",
      "전기 요금 고지는 충전기 대여와 무관하다."
    ],
    [
      "배송 규모는 손상 상자의 처리 방법이 아니다.",
      "상자 재질은 처리 지시가 아니다."
    ],
    [
      "노트북 가방 색은 소프트웨어 호환성과 무관하다.",
      "시연 시점은 내 노트북의 호환성을 확인하지 않는다."
    ],
    [
      "탑승구는 추가 수하물 요금이 아니다.",
      "가방 위치는 요금을 알려주지 않는다."
    ],
    [
      "책상 재질은 접수 업무를 대신할 수 있는지 답하지 않는다.",
      "휴게실 청소 사실은 대리 근무 요청에 응답하지 않는다."
    ],
    [
      "고객의 색 선호는 수정 로고 파일 위치가 아니다.",
      "수정 횟수는 저장 위치가 아니다."
    ],
    [
      "주문서 색은 추가 주문 필요성을 판단해 주지 않는다.",
      "상점 개점 시각은 재고가 필요한지 답하지 않는다."
    ],
    [
      "사무실 특징은 계약 만료일이 아니다.",
      "조명 설치는 계약 만료 시점이 아니다."
    ],
    [
      "브리핑 길이는 기록 담당자가 아니다.",
      "기록의 상세함은 누가 필기하는지 알려주지 않는다."
    ],
    [
      "예약 인원은 변경 수수료 조건이 아니다.",
      "호텔 전망은 예약 변경 비용과 무관하다."
    ],
    [
      "상근직 여부는 공고를 알게 된 경로가 아니다.",
      "지원자 경력은 공고를 어디서 들었는지 답하지 않는다."
    ],
    [
      "요금 인상 사실만으로 택시 호출 요청을 수락·거절하지 않는다.",
      "승강장 수는 택시가 필요한지 답하지 않는다."
    ],
    [
      "기계의 정비 필요성은 부품 재고 여부가 아니다.",
      "공급업체 로고 변경은 부품 재고와 무관하다."
    ],
    [
      "메뉴 종류는 도착 시각이 아니다.",
      "평판은 음식 업체의 도착 시각이 아니다."
    ],
    [
      "버스로 가기 쉽다는 말은 전화 연락 성공 여부와 다르다.",
      "지난달 프로젝트 관리는 고객과 연락했는지 답하지 않는다."
    ],
    [
      "출판 매체는 두 배치안 중 읽기 쉬운 것을 고르지 않는다.",
      "어제 읽었다는 말은 어느 배치가 나은지 답하지 않는다."
    ],
    [
      "열쇠 재질은 출입구를 잠근 이유가 아니다.",
      "출입구 방향은 잠근 원인이 아니다."
    ],
    [
      "인쇄 속도는 준비해야 할 배지 수량이 아니다.",
      "도착이 임박했다는 말은 수량을 알려주지 않는다."
    ],
    [
      "초안 수신 시점은 검토 부탁에 대한 응답이 아니다.",
      "다음 주 회의만 말하면 발송 전 검토 여부가 불분명하다."
    ],
    [
      "접수처 폐점 시각은 모두 방문증이 필요한지 답하지 않는다.",
      "방문증 색은 발급 대상 조건이 아니다."
    ],
    [
      "대여 종료일은 주차 위치가 아니다.",
      "승차 정원은 주차 장소가 아니다."
    ],
    [
      "면접관 수는 금요일 오전 일정의 가능 여부가 아니다.",
      "지원서 수신일은 면접 시간 조정에 답하지 않는다."
    ],
    [
      "열 개수는 승인 상태가 아니다.",
      "배송비 포함 여부는 승인 완료 여부가 아니다."
    ],
    [
      "수리점 위치는 보증 범위가 아니다.",
      "영수증 보관 지시는 보증되는 항목을 알려주지 않는다."
    ],
    [
      "파일 형식은 지금 발송하자는 제안에 응답하지 않는다.",
      "이전 발송 방식은 지금 보낼 준비가 되었는지 답하지 않는다."
    ]
  ],
  "3": [
    [
      "훈련에 참석한다는 약속이 아니라 장비를 찾으러 온다.",
      "적재 구역은 정오에 다시 이용할 수 있다.",
      "밴을 반납하는 것이 아니라 주문품 수령에 이용한다."
    ],
    [
      "추가 콘을 가져오라는 요청은 없다.",
      "주차 선결제 요청은 없다.",
      "작은 차량 대신 정오에 밴으로 오기로 했다."
    ],
    [
      "참가자 증가가 아닌 프로젝터 고장 때문이다.",
      "발표자의 지각은 언급되지 않는다.",
      "도색 작업은 언급되지 않는다."
    ],
    [
      "남성은 수리 담당이 아니라 안내문을 붙이기로 한다.",
      "팀 이메일은 여성이 보낸다.",
      "시작은 두 시로 유지한다."
    ],
    [
      "개장 취소가 아니라 부족한 의자를 확인한다.",
      "주소 변경 요청은 없다.",
      "새 추가 주문이 아니라 이미 주문한 네 개를 확인한다."
    ],
    [
      "개장 초대장 요청은 없다.",
      "배치도 요청은 없다.",
      "할인권 제공은 언급되지 않는다."
    ],
    [
      "회의실이 아닌 객실 숙박을 연장한다.",
      "전체 취소가 아니라 하루 추가다.",
      "공항 픽업 요청은 없다."
    ],
    [
      "무료인 것은 짐 보관이지 추가 숙박이 아니다.",
      "셋째 밤 이후에는 방을 옮겨야 한다.",
      "공항 이동 제공은 없다."
    ],
    [
      "인쇄비가 아니라 지도 글자 크기가 문제다.",
      "주문 부수는 언급되지 않는다.",
      "직원 명단은 브로슈어 수정 대상이 아니다."
    ],
    [
      "지도를 추가하는 것이 아니라 글자를 키운다.",
      "언어 변경 요청은 없다.",
      "새 시안을 네 시 전에 보내기로 했다."
    ],
    [
      "회의실 예약 문제가 이유가 아니다.",
      "채용은 계속 진행한다.",
      "지원서 지연은 언급되지 않는다."
    ],
    [
      "면접을 취소하지 않고 인력을 조정한다.",
      "지원자들이 이미 여행을 예약했다.",
      "한 명은 온라인 참여하고 다른 한 명만 대신 맡긴다."
    ],
    [
      "고객 행사가 아니라 재고 조사다.",
      "안전 검사와 다르다.",
      "직원 교육 일정이 아니다."
    ],
    [
      "큰 주문을 취소하지 않고 포장 인력을 늘린다.",
      "보관소 임대는 언급되지 않는다.",
      "조사 시간을 앞당기는 제안은 없다."
    ],
    [
      "비 예보가 이유가 아니다.",
      "가구 수리가 아닌 행사 예약 때문이다.",
      "8명 인원 때문에 불가한 것은 아니다."
    ],
    [
      "지각 통보가 아니다.",
      "예약 인원 취소는 없다.",
      "각자 계산 요청은 없다."
    ],
    [
      "비밀번호를 잊은 것이 아니다.",
      "회의 초대장이 아니라 팀 정보가 잘못 표시된다.",
      "배터리 문제는 없다."
    ],
    [
      "새 구독 구매가 필요하다는 말은 없다.",
      "관리자는 이미 승인했다.",
      "운영체제 재설치는 권하지 않았다."
    ],
    [
      "단체 규모를 늘리려는 것이 아니다.",
      "급행으로 바꾸면 차액을 내야 한다.",
      "급행은 목적지 도착을 앞당기려는 선택이다."
    ],
    [
      "기존 표와 새 표를 모두 전액 지불하지 않는다.",
      "짐 보관 요금은 없다.",
      "인쇄 서비스 요금은 없다."
    ],
    [
      "방문객 명단이 부족한 것이 아니다.",
      "회의실 열쇠 문제가 아니다.",
      "라벨이 아닌 스탠드가 없다."
    ],
    [
      "초대장 인쇄가 아니라 패널 운반을 부탁한다.",
      "입장권 검사 요청은 없다.",
      "개막 시각은 여섯 시 그대로다."
    ],
    [
      "방문 횟수는 주 3회로 유지한다.",
      "바로 갱신하지 않고 타사 견적을 먼저 받는다.",
      "사무실 이전은 언급되지 않는다."
    ],
    [
      "가구는 청소 견적 대상이 아니다.",
      "매일 카펫 교체를 요구하지 않는다.",
      "보안 서비스는 요구하지 않는다."
    ],
    [
      "뒷타이어는 아직 교체 전이다.",
      "핸들 교체는 언급되지 않는다.",
      "체인 교체는 언급되지 않는다."
    ],
    [
      "새 자전거 구입이 아니라 부품 교체다.",
      "이미 끝난 브레이크 수리를 취소하지 않는다.",
      "내일 직접 찾겠다고 했다."
    ],
    [
      "수강료 인상은 언급되지 않는다.",
      "강사는 금요일에 가능하다.",
      "교육실 취소는 없다."
    ],
    [
      "강사는 그대로다.",
      "금요일 교육 날짜는 유지한다.",
      "강의 주제는 바꾸지 않는다."
    ],
    [
      "독립형 수납장은 허락 없이 가능하다.",
      "임대료 송금 방식은 언급되지 않는다.",
      "노트북 반입 허가 규정은 없다."
    ],
    [
      "임대료 포함이 아니라 별도다.",
      "매달 청구한다.",
      "전력 중단은 언급되지 않는다."
    ],
    [
      "봉사자는 충분하다고 했다.",
      "장소 변경 요청은 없다.",
      "가격표가 아닌 탁자가 부족하다."
    ],
    [
      "행사는 취소하지 않는다.",
      "부족한 것은 봉사자가 아니라 탁자다.",
      "아홉 시 개막은 유지한다."
    ],
    [
      "신제품 휴대전화 시연이 아니다.",
      "계약 결제 시스템이 아니라 제품 보고 기능을 보여준다.",
      "모바일은 아직 시험 중이다."
    ],
    [
      "사무실 임대차 수정은 없다.",
      "직원 명부 준비는 없다.",
      "휴대전화 배송이 아니라 계정을 준비한다."
    ],
    [
      "옆 가게가 아니라 보안실이다.",
      "차량 안에 남아 있지 않다.",
      "접수처가 닫혀 보안실에 맡겼다."
    ],
    [
      "새 배송 라벨은 필요하지 않다.",
      "교체 상자를 가져오라는 말은 없다.",
      "주차증이 아닌 신분증이 필요하다."
    ],
    [
      "양을 줄이는 제안은 없다.",
      "재료 정보는 남겨 달라고 했다.",
      "점심 메뉴를 취소하지 않는다."
    ],
    [
      "공급업체 사진 요구는 없다.",
      "가격 인상 계획은 없다.",
      "모든 조리법 변경은 없다."
    ],
    [
      "가격이 아닌 추적 메시지가 문제다.",
      "상품 사진은 언급되지 않는다.",
      "반품 주소는 언급되지 않는다."
    ],
    [
      "지원팀이 직접 배송하는 것은 아니다.",
      "설문 소프트웨어를 설계했다는 말은 없다.",
      "예산 승인 역할이 이유가 아니다."
    ]
  ],
  "4": [
    [
      "상점은 예약 없이 이용할 수 있다.",
      "정원은 예약 없이 이용할 수 있다.",
      "일반 전시는 예약 필요 활동으로 지정되지 않았다."
    ],
    [
      "한 시는 예약 마감이지 도착 권장 시각이 아니다.",
      "두 시 십 분은 시작 후다.",
      "다섯 시는 전시 종료 시각이다."
    ],
    [
      "재고 부족이 아닌 차량 정비 때문이다.",
      "주소 변경은 없다.",
      "미납이 지연 이유라는 말은 없다."
    ],
    [
      "추가 요금은 없다.",
      "직접 수령하라고 하지 않는다.",
      "제품 모델 변경 요청은 없다."
    ],
    [
      "카페 신설이 아닌 밸브 교체다.",
      "건물 영구 폐쇄가 아니다.",
      "수질 검사가 작업 사유가 아니다."
    ],
    [
      "커피 기계는 작업 중 멈춘다.",
      "3~5층 물 공급은 중단된다.",
      "새 5층 카페는 언급되지 않는다."
    ],
    [
      "투어 시작은 시장이지만 끝난 뒤 집결은 도서관이다.",
      "버스 주차장 집결이 아니다.",
      "상점이 아닌 도서관 계단이다."
    ],
    [
      "무료 점심 혜택은 없다.",
      "두 번째 버스 투어 혜택은 없다.",
      "도서 할인 혜택은 없다."
    ],
    [
      "임대료 인상 때문이라는 말은 없다.",
      "기술자 근무 선호가 아닌 고객의 시간 제약 때문이다.",
      "도시 이전은 없다."
    ],
    [
      "수리점을 닫는 것이 아니라 인원을 늘린다.",
      "예약을 줄이는 계획은 없다.",
      "저녁 운영을 중단하지 않는다."
    ],
    [
      "강변 길은 폐쇄되었다.",
      "강변 폐쇄 구역을 우회하라는 안내다.",
      "폐쇄 구간이 아닌 Park Avenue를 이용한다."
    ],
    [
      "버스는 정상 운행한다.",
      "새 다리 개통이 아니다.",
      "웹사이트에 점검 결과를 올릴 예정이다."
    ],
    [
      "입구 안내대는 기업 목록을 받는 곳이다.",
      "상담 구역은 이력서 검토 장소다.",
      "기차역 행사가 아니다."
    ],
    [
      "열차 시간표가 아니라 배지의 예약 시간을 확인한다.",
      "추가 표값 확인 요청은 없다.",
      "주차 허가증과 무관하다."
    ],
    [
      "시험실에서는 촬영이 금지된다.",
      "모든 작업대 촬영 허용이 아니다.",
      "엘리베이터만 허용한다는 규정은 없다."
    ],
    [
      "혼자 접수처로 돌아가지 말라고 했다.",
      "배지를 시험실에 두라는 말은 없다.",
      "다른 방문객이 아닌 가이드에게 알린다."
    ],
    [
      "맞춤 가구는 제외다.",
      "가격과 무관한 모든 조명이 아니라 금액 기준이 있다.",
      "이번 주말 행사다."
    ],
    [
      "모든 고객에게 매시간 배송하는 행사가 아니다.",
      "건축 검사자 예약이 아니다.",
      "회원 추첨은 없다."
    ],
    [
      "좌석 배치는 이미 승인됐다.",
      "시설 허가증 요청은 없다.",
      "출연자 명단은 요청하지 않는다."
    ],
    [
      "담당자 개인 메일 대신 공용 메일을 쓰라고 했다.",
      "보안실 제출이 아니다.",
      "종이 방명록 제출이 아니다."
    ],
    [
      "비밀번호 변경 설명이 아니다.",
      "출장 청구 승인 설명이 아니다.",
      "배터리 교체 설명이 아니다."
    ],
    [
      "저장만으로 자동 승인되지 않는다.",
      "Submit을 눌러야 최종 전달된다.",
      "날짜를 삭제하는 버튼이 아니다."
    ],
    [
      "목적지는 Westhaven 그대로다.",
      "표값 변경은 없다.",
      "운행 날짜 변경은 없다."
    ],
    [
      "작은 가방 여부가 아니라 좌석 예약 여부가 기준이다.",
      "차내 구매객 전용이라는 말은 없다.",
      "다음 역 하차객 전용이라는 말은 없다."
    ],
    [
      "유료 회원 증서 요청은 없다.",
      "가스 기기는 수리할 수 없다.",
      "자원봉사 고용계약이 필요하지 않다."
    ],
    [
      "참가비는 무료다.",
      "도서관 회원비를 요구하지 않는다.",
      "20분 예약 자체는 무료다."
    ],
    [
      "포장 생산라인이 아니라 전화 회신 시스템이다.",
      "통근 서비스가 아니다.",
      "로비 공사 계획이 아니다."
    ],
    [
      "필기시험은 없다.",
      "지점 개점 행사가 아니다.",
      "고객 전화를 전면 중단하지 않는다."
    ],
    [
      "검사는 외부에서 하므로 문을 열어 둘 필요가 없다.",
      "집 안에서 검사자를 맞을 필요가 없다.",
      "정문은 계속 열려 있다."
    ],
    [
      "주민이 모든 집을 직접 검사하지 않는다.",
      "자동차 안내문 방식은 언급되지 않는다.",
      "정문 폐쇄가 아니라 개별 연락이다."
    ],
    [
      "상품 재고는 변하지 않았다.",
      "화재는 언급되지 않는다.",
      "가격 변경 때문이 아니다."
    ],
    [
      "국제 무료 배송 제안은 없다.",
      "제품 업그레이드는 없다.",
      "이전 주문 전액 환불은 없다."
    ],
    [
      "중량 경쟁 운동이 아니라 가벼운 입문이다.",
      "야외 장거리 달리기가 아니다.",
      "수영 수업이 아니다."
    ],
    [
      "직원 배지를 찬 모두가 아니라 최근 부상자가 대상이다.",
      "물 가져온 사람만 상담하는 조건은 아니다.",
      "오후 한 시 복귀가 상담 사유는 아니다."
    ],
    [
      "가정용 고객은 기존 센터가 맡는다.",
      "국제 배송 사업이 아니다.",
      "보험 청구 센터가 아니다."
    ],
    [
      "센터는 한 곳 늘어난다.",
      "기술자12명 채용을 계획한다.",
      "서비스 장소가 추가된다."
    ],
    [
      "손상된 벨트는 교체했다.",
      "배달차 복원 이야기가 아니다.",
      "배선 보존은 언급되지 않는다."
    ],
    [
      "움직이는 부품 사이로 들어가면 안 된다.",
      "기계 작업대에 올라서지 않는다.",
      "안전선 안 운영자 옆으로 들어가지 않는다."
    ],
    [
      "고객 방문을 취소하려는 목적이 아니다.",
      "인터넷 신청 절차가 아니다.",
      "계약서로 인쇄하려는 목적이 아니다."
    ],
    [
      "회의실 컴퓨터는 있다.",
      "공유 폴더 영구 삭제는 없다.",
      "방문객에게 모든 파일을 주려는 목적이 아니다."
    ]
  ]
}
;

export const toeicLCQuestions: LCQuestion[] = [
  ...photoRows.map(([key, correct, explanation], i) => lc(1, `lc-v2-p1-${i+1}`, `lc-v2-photo-${key}-${i%4+1}`, '사진을 가장 정확하게 설명하는 문장을 고르세요.', [correct, ...photoDistractors[i]], explanation, '', photos[key])),
  ...responses.map(([question, options, explanation], i) => lc(2, `lc-v2-p2-${i+1}`, `lc-v2-response-${i+1}`, '질문이나 발언에 가장 알맞은 응답을 고르세요.', options, explanation, question)),
  ...conversations.flatMap(([key, transcript, questions], u) => questions.map(([prompt, options, explanation], q) => lc(3, `lc-v2-p3-${u*2+q+1}`, `lc-v2-conversation-${key}`, prompt, options, explanation, transcript))),
  ...talks.flatMap(([key, transcript, questions], u) => questions.map(([prompt, options, explanation], q) => lc(4, `lc-v2-p4-${u*2+q+1}`, `lc-v2-talk-${key}`, prompt, options, explanation, transcript))),
];
