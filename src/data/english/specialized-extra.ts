import type {Topic} from '../../types';
export const specializedExtra:Topic[]=[];
function add(domain:string,rows:string){for(const line of rows.trim().split('\n')){const[title,summary,synonyms,a,b]=line.split('|');if(!title||!summary||!a||!b)throw new Error('전문 어휘 필드 누락: '+line);if(specializedExtra.some(x=>x.title===title))throw new Error('중복 전문 어휘: '+title);const examples=[a,b].map(s=>{const[text,translation]=s.split('~');return {text,translation};});specializedExtra.push({id:'en-v2-specialized-'+title.replace(/\W+/g,'-'),subject:'english',section:'영단어',group:'전문단어',kind:'word',level:3,title,summary,fineField:domain,tags:[domain],synonyms:synonyms?synonyms.split(','):[],examples,explanation:[summary],sources:[{title:'Cambridge Dictionary · 표제어와 사용역 확인',url:'https://dictionary.cambridge.org/dictionary/english/'+title.replace(/ /g,'-')}]});}}
add('연구·통계·학술 읽기',`
accuracy|측정이나 설명이 참값에 가까운 정도|correctness|The accuracy of the scale improved after calibration.~눈금을 조정한 뒤 저울의 정확도가 높아졌다.|We checked the accuracy of every quotation.~우리는 모든 인용의 정확성을 확인했다.
precision|반복 측정값이 서로 가까운 정도, 정밀함|exactness|The instrument has high precision but a small systematic error.~이 기기는 정밀도가 높지만 작은 계통 오차가 있다.|Greater precision requires a finer measuring scale.~더 높은 정밀도를 얻으려면 더 세밀한 눈금이 필요하다.
reliability|결과나 도구를 일관되게 믿을 수 있는 정도|dependability|The reliability of the questionnaire was tested twice.~설문지의 신뢰도를 두 번 검사했다.|A larger sample alone cannot guarantee reliability.~표본이 크다는 사실만으로 신뢰성이 보장되지는 않는다.
validity|측정이나 주장이 목적과 근거에 맞는 정도|soundness|The validity of the test depends on what it measures.~검사의 타당도는 무엇을 측정하는지에 달려 있다.|The criticism challenged the validity of the conclusion.~그 비판은 결론의 타당성에 의문을 제기했다.
sampling|전체를 알아보기 위해 일부를 뽑는 일||Random sampling gives each eligible person a known chance of selection.~무작위 표집은 대상자마다 알려진 선택 확률을 준다.|Poor sampling can distort a national survey.~잘못된 표집은 전국 조사를 왜곡할 수 있다.
sample|조사나 검사에 사용하는 일부|specimen|The sample included students from six schools.~표본에는 여섯 학교의 학생들이 포함되었다.|Store the water sample in a clean container.~물 시료를 깨끗한 용기에 보관해라.
population|통계에서 조사하려는 전체 집단||Our population of interest is all first-year students.~우리의 관심 모집단은 모든 신입생이다.|The population differs from the people who answered the survey.~모집단은 설문에 응답한 사람들과 다르다.
variance|값들이 평균에서 얼마나 흩어졌는지 나타내는 양||The variance increased when extreme values were added.~극단적인 값을 더하자 분산이 커졌다.|A small variance means the scores are relatively similar.~분산이 작다는 것은 점수들이 비교적 비슷하다는 뜻이다.
deviation|기준이나 평균에서 벗어난 차이|departure|Each deviation is measured from the sample mean.~각 편차는 표본 평균을 기준으로 측정한다.|The unexpected deviation prompted a second inspection.~예상 밖의 이탈 때문에 두 번째 검사가 이루어졌다.
median|크기순으로 놓았을 때 가운데 값||The median income is less affected by a few very high incomes.~중위 소득은 소수의 매우 높은 소득에 덜 영향을 받는다.|Arrange the numbers before finding the median.~중앙값을 찾기 전에 수를 순서대로 놓아라.
mode|자료에서 가장 자주 나타나는 값||The mode of these responses is three visits per week.~이 응답들의 최빈값은 주당 세 번 방문이다.|A data set can have more than one mode.~한 자료 집합은 최빈값이 여러 개일 수 있다.
percentile|전체 중 그 값 이하가 차지하는 비율로 나타낸 위치||Her score is at the ninetieth percentile.~그녀의 점수는 백분위 90에 있다.|A percentile describes relative position, not a percentage correct.~백분위는 정답 비율이 아니라 상대적 위치를 나타낸다.
quartile|정렬된 자료를 네 부분으로 나누는 경계값||The first quartile marks the lower quarter of the observations.~제1사분위수는 관측값의 아래쪽 사분의 일을 가른다.|Compare the upper quartile with the median.~상위 사분위수와 중앙값을 비교해라.
outlier|다른 관측값에서 크게 떨어진 값||One outlier resulted from a typing mistake.~한 이상치는 입력 실수 때문에 생겼다.|An outlier should be investigated before it is removed.~이상치는 제거하기 전에 이유를 조사해야 한다.
regression|변수 사이의 관계를 모형으로 추정하는 방법||The regression estimates how sales vary with price.~회귀 분석은 가격에 따라 판매량이 어떻게 달라지는지 추정한다.|A regression coefficient does not automatically show causation.~회귀 계수가 자동으로 인과관계를 뜻하지는 않는다.
coefficient|식에서 변수에 곱해지는 수, 관계의 크기를 나타내는 값||The coefficient changes when the units are changed.~단위를 바꾸면 계수도 달라진다.|A negative coefficient indicates an inverse association in this model.~이 모형에서 음의 계수는 반대 방향의 관련성을 나타낸다.
estimator|표본에서 모수를 추정하는 계산 규칙||The sample mean is an estimator of the population mean.~표본 평균은 모집단 평균의 추정량이다.|We compared the bias of each estimator.~우리는 각 추정량의 편향을 비교했다.
estimate|자료를 바탕으로 대략 구한 값; 추정하다|approximation|The estimate includes a range of uncertainty.~그 추정값에는 불확실성의 범위가 포함된다.|We estimate the cost before ordering equipment.~우리는 장비를 주문하기 전에 비용을 추정한다.
interval|두 값이나 시점 사이의 범위|range|The interval extends from four to seven seconds.~그 구간은 4초부터 7초까지이다.|A wider interval usually communicates greater uncertainty.~더 넓은 구간은 보통 더 큰 불확실성을 전달한다.
margin|기준과 결과 사이의 여유나 차이||The safety margin allows for unexpected loads.~안전 여유는 예상하지 못한 하중을 고려한다.|The winning margin was smaller than expected.~승리한 점수 차는 예상보다 작았다.
confidence|추정 절차의 신뢰 수준, 확신|certainty|The confidence level refers to the long-run performance of the procedure.~신뢰 수준은 그 절차를 반복했을 때의 장기적 성능을 뜻한다.|New evidence increased confidence in the explanation.~새 근거는 그 설명에 대한 확신을 높였다.
uncertainty|정확한 값이나 결과를 알기 어려운 상태|doubt|The report describes the uncertainty in the forecast.~보고서는 예측의 불확실성을 설명한다.|More measurements can reduce some sources of uncertainty.~측정을 늘리면 일부 불확실성의 원인을 줄일 수 있다.
likelihood|모형에서 관측된 자료가 나올 가능성을 나타내는 값||The likelihood compares parameter choices using the observed data.~우도는 관측 자료로 모수 선택들을 비교한다.|We selected the value with the highest likelihood.~우리는 우도가 가장 높은 값을 선택했다.
posterior|새 자료를 반영한 뒤의, 사후의||The posterior distribution combines prior information with new evidence.~사후 분포는 사전 정보와 새 근거를 결합한다.|A narrow posterior interval suggests reduced uncertainty within the model.~좁은 사후 구간은 모형 안의 불확실성이 줄었음을 시사한다.
prior|새 자료를 보기 전의, 사전의|previous|The prior distribution expresses assumptions made before this experiment.~사전 분포는 이번 실험 전에 정한 가정을 나타낸다.|Prior knowledge helped us interpret the diagram.~사전 지식은 도표를 해석하는 데 도움이 되었다.
confounding|제3의 요인이 두 변수의 관계를 흐리는 현상||Confounding can make an association look causal.~교란은 단순한 관련성을 인과관계처럼 보이게 할 수 있다.|The researchers adjusted for age to reduce confounding.~연구자들은 교란을 줄이려고 나이를 보정했다.
causation|한 일이 다른 일을 일어나게 하는 관계|causality|Correlation alone does not establish causation.~상관관계만으로 인과관계가 성립하지는 않는다.|The study used several methods to investigate causation.~그 연구는 인과관계를 조사하기 위해 여러 방법을 사용했다.
association|두 현상이 함께 달라지는 관련성|relationship|We observed an association between sleep and test scores.~우리는 수면과 시험 점수 사이의 관련성을 관찰했다.|An association may reflect an unmeasured factor.~관련성은 측정하지 않은 요인을 반영할 수 있다.
replication|같은 연구를 되풀이해 결과를 확인하는 일|repetition|Independent replication strengthens confidence in a finding.~독립적인 재현 연구는 발견에 대한 신뢰를 높인다.|The replication used a different group of participants.~재현 연구는 다른 참가자 집단을 사용했다.
reproducibility|같은 자료와 방법으로 같은 결과를 얻을 수 있음||Sharing code improves computational reproducibility.~코드를 공유하면 계산 결과의 재현성을 높일 수 있다.|The journal asks authors to explain reproducibility limits.~학술지는 저자에게 재현성의 한계를 설명하도록 요구한다.
transparency|절차와 근거를 분명하게 공개하는 성질|openness|The team published its protocol to improve transparency.~연구팀은 투명성을 높이기 위해 절차서를 공개했다.|Transparency allows readers to check the analysis.~투명성은 독자가 분석을 점검할 수 있게 한다.
protocol|미리 정한 연구나 업무의 절차|procedure|The protocol specifies when samples should be collected.~절차서는 시료를 언제 모을지 정한다.|Any change to the protocol must be documented.~절차의 모든 변경은 기록해야 한다.
procedure|일을 진행하는 정해진 순서|process|Follow the procedure before switching on the device.~장치를 켜기 전에 절차를 따라라.|The same procedure was used at each location.~각 장소에서 같은 절차를 사용했다.
apparatus|실험에 쓰는 장치의 전체|equipment|The apparatus measures the force on the beam.~그 장치는 들보에 작용하는 힘을 측정한다.|We cleaned the apparatus after each trial.~우리는 매 시행 후 실험 장치를 청소했다.
calibration|기기의 눈금이나 기준을 맞추는 작업||Calibration was performed using a known mass.~알려진 질량으로 교정을 수행했다.|Incorrect calibration can shift every measurement.~잘못된 교정은 모든 측정값을 이동시킬 수 있다.
measurement|길이·양 등을 수치로 재는 일이나 그 값||Repeat the measurement from the same reference point.~같은 기준점에서 측정을 반복해라.|Each measurement includes some uncertainty.~모든 측정에는 어느 정도 불확실성이 있다.
observation|주의 깊게 보고 기록한 사실|finding|The observation was recorded before any explanation was proposed.~설명을 제시하기 전에 관찰 사실을 기록했다.|One observation cannot represent every possible case.~한 번의 관찰이 모든 경우를 대표할 수는 없다.
experimental|실험에 관한, 시험적인||The experimental group received the new teaching method.~실험 집단은 새 교육 방법을 적용받았다.|An experimental design should identify possible sources of bias.~실험 설계는 가능한 편향의 원인을 찾아야 한다.
control|비교 기준, 조건을 일정하게 유지함||The control group followed the usual schedule.~대조 집단은 평소 일정을 따랐다.|Temperature control is essential for this reaction.~이 반응에는 온도 제어가 필수이다.
placebo|특정 치료 성분 없이 비교에 사용하는 처치||The placebo was designed to resemble the study tablet.~위약은 연구 약과 비슷하게 만들었다.|Participants did not know whether they received the placebo.~참가자는 자신이 위약을 받았는지 몰랐다.
blinding|배정 정보를 숨겨 판단의 영향을 줄이는 방법|masking|Blinding prevents expectations from influencing the assessment.~눈가림은 기대가 평가에 영향을 주는 것을 막는다.|The report states who was included in the blinding procedure.~보고서는 눈가림 대상이 누구인지 밝힌다.
randomization|우연의 규칙으로 집단에 배정하는 일||Randomization helps balance known and unknown factors.~무작위 배정은 알려진 요인과 알려지지 않은 요인을 고르게 하는 데 도움이 된다.|The randomization sequence was generated before recruitment.~무작위 배정 순서는 모집 전에 만들었다.
stratification|특성에 따라 층을 나누는 일||Stratification ensured that each age group was represented.~층화는 각 연령 집단이 포함되도록 했다.|The analysis used stratification by region.~분석은 지역별 층화를 사용했다.
longitudinal|같은 대상을 시간에 걸쳐 추적하는||A longitudinal study follows changes within the same people.~종단 연구는 같은 사람들 안의 변화를 추적한다.|The longitudinal data cover ten years.~종단 자료는 10년을 다룬다.
cross-sectional|한 시점의 여러 대상을 비교하는||The cross-sectional survey captured conditions in May.~횡단 조사는 5월의 상태를 포착했다.|Cross-sectional data cannot directly show individual change over time.~횡단 자료는 개인의 시간에 따른 변화를 직접 보여주지 못한다.
cohort|공통 경험이나 조건을 가진 추적 집단||The cohort entered school in the same year.~그 코호트는 같은 해에 학교에 입학했다.|Researchers contacted the cohort every two years.~연구자들은 2년마다 그 집단에 연락했다.
attrition|추적 중 참가자가 빠져나가는 현상|dropout|High attrition made the final sample less representative.~높은 탈락률 때문에 마지막 표본의 대표성이 낮아졌다.|The authors reported reasons for attrition.~저자들은 참가자 탈락 이유를 보고했다.
baseline|비교의 출발점이 되는 측정이나 상태||We measured strength at baseline and after training.~우리는 시작 시점과 훈련 후에 근력을 측정했다.|The baseline provides a reference for later changes.~기준선은 이후 변화의 비교 기준을 제공한다.
follow-up|첫 조사 뒤 이어지는 추적 조사||The follow-up took place six months later.~추적 조사는 6개월 후에 이루어졌다.|A follow-up interview clarified the original answer.~추가 면담은 처음 답의 뜻을 분명히 했다.
peer review|같은 분야 전문가가 연구를 검토하는 절차||Peer review can identify weaknesses before publication.~동료 심사는 출판 전에 약점을 찾을 수 있다.|Peer review does not guarantee that every conclusion is correct.~동료 심사가 모든 결론의 정확성을 보장하지는 않는다.
manuscript|출판 전의 원고|draft|The manuscript includes a detailed methods section.~원고에는 자세한 방법 절이 있다.|The editor returned the manuscript for revision.~편집자는 수정을 위해 원고를 돌려보냈다.
citation|인용과 출처 표시|reference|Add a citation for the historical claim.~그 역사적 주장에 출처를 달아라.|The citation leads readers to the original study.~인용 표시는 독자를 원 연구로 안내한다.
quotation|다른 글의 말을 그대로 옮긴 부분|quote|The quotation must match the original wording.~직접 인용은 원문 표현과 일치해야 한다.|A short quotation supports the author's interpretation.~짧은 인용은 저자의 해석을 뒷받침한다.
paraphrase|뜻을 유지하면서 다른 말로 바꾸어 표현하다|reword|Paraphrase the argument in your own words.~그 주장을 자신의 말로 바꾸어 써라.|Students paraphrase the results instead of copying the original sentences.~학생들은 원래 문장을 복사하는 대신 결과를 다른 말로 바꾸어 쓴다.
plagiarism|남의 표현이나 생각을 자기 것처럼 사용하는 일||The course explains how to avoid plagiarism.~그 수업은 표절을 피하는 방법을 설명한다.|Copying without attribution may constitute plagiarism.~출처 없이 베끼는 것은 표절에 해당할 수 있다.
attribution|표현이나 결과의 출처·원인을 밝히는 일|credit|Proper attribution distinguishes the student's work from borrowed ideas.~적절한 출처 표시는 학생의 작업과 빌린 생각을 구분한다.|The attribution of the painting remains disputed.~그 그림의 작가 판정은 여전히 논쟁 중이다.
bibliography|참고한 자료의 목록||The bibliography lists books and journal articles.~참고문헌 목록에는 책과 학술지 논문이 있다.|Check that each source appears in the bibliography.~각 출처가 참고문헌 목록에 있는지 확인해라.
appendix|본문 뒤에 붙이는 보충 자료||The appendix contains the full questionnaire.~부록에는 전체 설문지가 실려 있다.|Detailed calculations are presented in the appendix.~자세한 계산은 부록에 제시한다.
supplementary|주된 내용을 보충하는|additional|Supplementary tables show results for each region.~보충 표는 지역별 결과를 보여준다.|The supplementary material includes the coding guide.~보충 자료에는 분류 지침이 포함된다.
method|목적을 이루기 위해 쓰는 방법|technique|The method works best with complete records.~그 방법은 기록이 완전할 때 가장 잘 작동한다.|Explain why this method fits the research question.~이 방법이 연구 질문에 맞는 이유를 설명해라.
paradigm|공유하는 연구의 기본 틀|model|The discovery challenged the prevailing paradigm.~그 발견은 지배적인 연구 틀에 도전했다.|A paradigm influences which questions scientists ask.~패러다임은 과학자가 어떤 질문을 하는지에 영향을 준다.
heuristic|빠른 판단을 돕지만 항상 맞지는 않는 경험 법칙|rule of thumb|A heuristic can save time when information is limited.~경험 법칙은 정보가 적을 때 시간을 줄일 수 있다.|The heuristic failed in this unusual case.~그 경험 법칙은 이 특이한 사례에서 통하지 않았다.
algorithm|문제를 풀기 위한 정해진 단계의 절차||The algorithm sorts the records by date.~그 알고리즘은 기록을 날짜순으로 정렬한다.|An algorithm must specify what happens at each step.~알고리즘은 각 단계에서 할 일을 정해야 한다.
iteration|같은 절차를 조건을 바꾸며 반복하는 과정|repetition|Each iteration reduces the remaining error.~반복할 때마다 남은 오차가 줄어든다.|The second iteration used a smaller step size.~두 번째 반복에서는 더 작은 간격을 사용했다.
convergence|값이나 과정이 한곳으로 가까워짐||Convergence was checked before the estimate was reported.~추정값을 보고하기 전에 수렴을 확인했다.|The convergence of several findings supports the explanation.~여러 결과가 한 방향으로 모이는 것은 그 설명을 뒷받침한다.
divergence|값이나 방향이 서로 벌어짐||The divergence between the two forecasts increased.~두 예측 사이의 차이가 커졌다.|Rapid divergence may indicate an unstable model.~빠르게 벌어지는 것은 모형이 불안정하다는 신호일 수 있다.
robustness|조건이 조금 달라져도 결과가 유지되는 성질||The robustness check used another definition of income.~강건성 검사는 소득의 다른 정의를 사용했다.|Robustness matters when measurements are imperfect.~측정이 불완전할 때는 강건성이 중요하다.
sensitivity|조건의 작은 변화에 반응하는 정도||The sensitivity analysis varied the assumed cost.~민감도 분석은 가정한 비용을 바꾸었다.|High sensitivity means a small change can alter the result.~높은 민감도는 작은 변화가 결과를 바꿀 수 있다는 뜻이다.
specificity|다른 대상을 제외하고 목표를 구별하는 정도||The specificity of the rule was tested on unrelated cases.~그 규칙의 특이도를 관련 없는 사례로 검사했다.|Greater specificity can make a claim easier to test.~더 구체적인 주장은 검증하기 쉬울 수 있다.
threshold|효과나 판단이 달라지는 경계값|cutoff|The alarm sounds when the temperature exceeds the threshold.~온도가 기준값을 넘으면 경보가 울린다.|Changing the threshold changes how many cases are selected.~기준값을 바꾸면 선택되는 사례 수가 달라진다.
benchmark|성능이나 결과를 비교하는 기준||The old model serves as a benchmark.~이전 모형은 비교 기준으로 쓰인다.|A benchmark should reflect realistic tasks.~성능 기준은 현실적인 과제를 반영해야 한다.
indicator|상태나 변화를 보여주는 지표|measure|Attendance is one indicator of participation.~출석은 참여를 보여주는 한 지표이다.|No single indicator captures every aspect of learning.~어느 한 지표도 학습의 모든 면을 담지는 못한다.
proxy|직접 측정하기 어려운 대상을 대신하는 지표||Distance was used as a proxy for travel difficulty.~거리는 이동의 어려움을 나타내는 대리 지표로 쓰였다.|A weak proxy can produce misleading comparisons.~부적절한 대리 지표는 잘못된 비교를 만들 수 있다.
construct|연구를 위해 정의한 추상적 개념||Motivation is a construct that can be measured in several ways.~동기는 여러 방법으로 측정할 수 있는 구성개념이다.|The authors define the construct before designing the survey.~저자들은 설문을 만들기 전에 구성개념을 정의한다.
operationalize|추상적 개념을 측정 가능한 규칙으로 바꾸다||We operationalize participation as the number of completed activities.~우리는 완료한 활동 수로 참여를 측정하도록 정의한다.|Researchers must operationalize each key concept clearly.~연구자는 각 핵심 개념을 측정 가능하게 명확히 정의해야 한다.
triangulation|여러 방법이나 자료를 함께 써 확인하는 일||Triangulation combines interviews with classroom observations.~다각 검증은 면담과 교실 관찰을 결합한다.|Triangulation can reveal disagreements between data sources.~다각 검증은 자료 출처 사이의 불일치를 드러낼 수 있다.
synthesis|여러 결과나 생각을 모아 하나로 정리함|integration|The review provides a synthesis of twenty studies.~그 검토는 스무 연구를 종합해 제시한다.|A synthesis should explain both agreement and disagreement.~종합은 일치점과 불일치점을 모두 설명해야 한다.
meta-analysis|여러 연구의 수치 결과를 통계적으로 합치는 분석||The meta-analysis combined comparable effect estimates.~메타 분석은 비교 가능한 효과 추정값을 합쳤다.|A meta-analysis can be limited by poor original studies.~메타 분석은 원 연구의 낮은 질 때문에 한계가 생길 수 있다.
systematic|정해진 계획과 기준에 따라 이루어지는|methodical|A systematic search uses explicit inclusion rules.~체계적인 검색은 명확한 포함 기준을 사용한다.|We made a systematic record of each error.~우리는 각 오류를 체계적으로 기록했다.
narrative|사건이나 경험을 이야기로 설명하는|story-based|A narrative review discusses themes across studies.~서술적 검토는 여러 연구의 주제를 논한다.|The narrative connects personal experience with social change.~그 서사는 개인의 경험과 사회 변화를 연결한다.
heterogeneity|집단이나 결과가 서로 다른 정도|diversity|Heterogeneity was high across the included studies.~포함된 연구 사이의 이질성이 높았다.|Ignoring heterogeneity can hide important differences.~이질성을 무시하면 중요한 차이를 놓칠 수 있다.
homogeneity|구성이나 성질이 서로 비슷한 정도|uniformity|The sample's homogeneity limits wider application.~표본의 동질성은 넓은 적용을 제한한다.|We tested the homogeneity of the mixture.~우리는 혼합물의 균질성을 검사했다.
generalizability|결과를 다른 대상이나 상황에 적용할 수 있는 정도||The small local sample limits generalizability.~작은 지역 표본은 일반화 가능성을 제한한다.|Generalizability should be assessed before adopting the policy elsewhere.~다른 곳에 정책을 적용하기 전에 일반화 가능성을 평가해야 한다.
extrapolation|관측 범위 밖까지 추정하는 일||Extrapolation beyond the observed ages is risky.~관측한 나이 범위 밖으로 추정하는 것은 위험할 수 있다.|The forecast relies on extrapolation from recent trends.~그 예측은 최근 추세를 밖으로 늘린 추정에 의존한다.
interpolation|알려진 값들 사이의 값을 추정하는 일||Interpolation estimates the missing value between two observations.~보간은 두 관측값 사이의 빠진 값을 추정한다.|Linear interpolation assumes a straight line between the points.~선형 보간은 두 점 사이가 직선이라고 가정한다.
normalization|값을 공통 기준에 맞추는 변환||Normalization makes differently scaled features easier to compare.~정규화는 척도가 다른 특징을 비교하기 쉽게 한다.|The normalization rule must be reported clearly.~정규화 규칙은 명확히 보고해야 한다.
standardization|방법이나 척도를 공통 기준으로 통일함||Standardization reduces differences between testing sites.~표준화는 검사 장소 사이의 차이를 줄인다.|The standardization of units prevents conversion errors.~단위의 표준화는 환산 오류를 막는다.
aggregation|여러 개별 값을 한데 모아 합침||Aggregation can conceal differences within a region.~집계는 지역 안의 차이를 감출 수 있다.|The aggregation level determines what the chart can show.~집계 수준은 도표가 무엇을 보여줄 수 있는지 결정한다.
disaggregation|합쳐진 자료를 세부 집단으로 나눔||Disaggregation by age revealed a different pattern.~나이별 세분화는 다른 양상을 드러냈다.|The report recommends disaggregation before comparison.~보고서는 비교 전에 자료를 세분화하도록 권한다.
classification|공통 특징에 따라 부류를 나누는 일|categorization|The classification separates temporary and permanent changes.~그 분류는 일시적 변화와 지속적 변화를 나눈다.|A useful classification should have clear rules.~유용한 분류에는 명확한 규칙이 있어야 한다.
taxonomy|개념이나 생물을 체계적으로 나눈 분류 체계||The taxonomy groups organisms by shared characteristics.~분류 체계는 공통 특징으로 생물을 묶는다.|We developed a taxonomy of reading errors.~우리는 독해 오류의 분류 체계를 만들었다.
annotation|자료에 설명이나 분류 표시를 다는 일||Each annotation identifies the speaker and time.~각 주석은 화자와 시간을 표시한다.|Human annotation was checked by a second reviewer.~사람이 붙인 주석은 두 번째 검토자가 확인했다.
coding|자료를 분석 가능한 기호나 범주로 바꾸는 작업||The coding guide defines each category.~코딩 지침은 각 범주를 정의한다.|Two researchers compared their coding of the interview.~두 연구자는 면담의 분류 결과를 비교했다.
transcription|말이나 녹음 내용을 글로 옮김||The transcription includes pauses and interruptions.~전사에는 쉼과 끼어들기가 포함된다.|Check the transcription against the recording.~전사 내용을 녹음과 대조해라.
consent|설명을 듣고 자발적으로 동의하는 것|permission|Written consent was obtained before the interview.~면담 전에 서면 동의를 받았다.|Consent can be withdrawn without giving a reason.~동의는 이유를 밝히지 않고 철회할 수 있다.
confidentiality|맡겨진 정보를 허락 없이 공개하지 않는 원칙||Confidentiality protects the participants' personal information.~비밀 보장은 참가자의 개인정보를 보호한다.|The agreement explains the limits of confidentiality.~약정은 비밀 보장의 한계를 설명한다.
anonymity|개인의 신원을 알아볼 수 없는 상태||Anonymity is harder to maintain in a small community.~작은 공동체에서는 익명성을 유지하기 더 어렵다.|The questionnaire was designed to preserve anonymity.~설문지는 익명성을 지키도록 만들었다.
disclosure|정보나 이해관계를 밝히는 일|revelation|The disclosure lists the study's funding sources.~공개 사항에는 연구비 출처가 적혀 있다.|Disclosure helps readers judge possible conflicts of interest.~정보 공개는 독자가 이해충돌 가능성을 판단하도록 돕는다.
preregistration|자료 분석 전에 계획을 공개 등록하는 일||Preregistration records the main hypothesis before analysis.~사전 등록은 분석 전에 핵심 가설을 기록한다.|The preregistration distinguishes planned tests from later exploration.~사전 등록은 계획된 검정과 후속 탐색을 구별한다.
falsifiable|관찰로 틀렸음을 입증할 수 있는|testable|A scientific claim should make a falsifiable prediction.~과학적 주장은 반증 가능한 예측을 해야 한다.|The statement is not falsifiable if every outcome is treated as support.~모든 결과를 지지 근거로 여기면 그 진술은 반증할 수 없다.
`);
add('과학·생명·공학',`
conduction|물질의 직접 접촉으로 열이나 전기가 전달되는 현상||Heat moves along the metal bar by conduction.~열은 전도로 금속 막대를 따라 이동한다.|The experiment compares conduction in different materials.~이 실험은 여러 물질의 전도를 비교한다.
convection|유체의 움직임으로 열이 옮겨지는 현상||Convection carries warm air toward the ceiling.~대류는 따뜻한 공기를 천장 쪽으로 옮긴다.|The diagram shows a convection current in water.~도표는 물속의 대류 흐름을 보여준다.
radiation|파동이나 입자 형태로 에너지가 퍼지는 현상||Solar radiation can travel through empty space.~태양 복사 에너지는 빈 공간을 통과할 수 있다.|The sensor measures the intensity of radiation.~센서는 복사 에너지의 세기를 측정한다.
wavelength|파동에서 같은 모양이 반복되는 거리||Red light has a longer wavelength than violet light.~빨간빛은 보랏빛보다 파장이 길다.|The graph marks one complete wavelength.~그래프는 한 파장의 길이를 표시한다.
frequency|일정 시간 동안 반복되는 횟수|rate|The frequency is measured in hertz.~진동수는 헤르츠로 측정한다.|Higher frequency means more cycles each second.~더 높은 진동수는 초당 반복 횟수가 더 많다는 뜻이다.
amplitude|파동이 중심에서 가장 크게 벗어난 크기||The amplitude decreases as the vibration loses energy.~진동이 에너지를 잃으면 진폭이 작아진다.|The two waves have the same amplitude.~두 파동은 진폭이 같다.
velocity|방향을 포함한 물체의 이동 속도||Velocity changes when a runner turns a corner.~달리던 사람이 방향을 틀면 속도가 바뀐다.|The arrow shows the direction of the velocity.~화살표는 속도의 방향을 나타낸다.
acceleration|시간에 따라 속도가 변하는 정도||A change in direction can produce acceleration.~방향의 변화도 가속도를 만들 수 있다.|The graph shows constant acceleration.~그래프는 일정한 가속도를 보여준다.
momentum|질량과 속도의 곱으로 나타내는 운동량||A heavier cart has more momentum at the same velocity.~같은 속도라면 무거운 수레의 운동량이 더 크다.|We compared momentum before and after the collision.~우리는 충돌 전후의 운동량을 비교했다.
inertia|물체가 현재 운동 상태를 유지하려는 성질||Inertia helps explain why passengers lean forward when a bus stops.~관성은 버스가 멈출 때 승객이 앞으로 쏠리는 현상을 설명한다.|An object with greater mass has greater inertia.~질량이 큰 물체는 관성도 크다.
torque|물체를 회전시키려는 힘의 효과||A longer handle can increase torque for the same force.~긴 손잡이는 같은 힘으로 더 큰 돌림힘을 낼 수 있다.|The wrench applies torque to the bolt.~렌치는 볼트에 돌림힘을 가한다.
friction|접촉면 사이에서 상대 운동을 방해하는 힘||Friction between the shoe and ground helps the player stop.~신발과 땅의 마찰은 선수가 멈추는 데 도움이 된다.|Oil reduces friction between moving machine parts.~기름은 움직이는 기계 부품 사이의 마찰을 줄인다.
density|단위 부피에 들어 있는 질량||The density of this sample is measured in grams per cubic centimeter.~이 시료의 밀도는 세제곱센티미터당 그램으로 측정한다.|Density depends on both mass and volume.~밀도는 질량과 부피에 모두 관련된다.
viscosity|액체나 기체가 흐름에 저항하는 정도||Honey has a higher viscosity than water at room temperature.~실온에서 꿀은 물보다 점성이 크다.|The viscosity changed as the liquid warmed.~액체가 따뜻해지자 점성이 달라졌다.
pressure|단위 면적에 작용하는 힘||A small contact area produces greater pressure for the same force.~같은 힘이라면 접촉 면적이 작을수록 압력이 커진다.|The gauge displays the pressure inside the pipe.~계기는 관 안의 압력을 보여준다.
volume|물체나 공간이 차지하는 크기||The cylinder measures the volume of the liquid.~메스실린더는 액체의 부피를 측정한다.|The volume of the gas increased when it expanded.~기체가 팽창하자 부피가 커졌다.
elasticity|변형 후 원래 모양으로 돌아가려는 성질||The experiment tests the elasticity of a spring.~실험은 용수철의 탄성을 검사한다.|Elasticity has limits when a material is stretched too far.~물질을 너무 많이 늘리면 탄성의 한계를 넘는다.
buoyancy|유체가 물체를 위로 밀어 올리는 힘과 관련된 성질||Buoyancy supports the boat in water.~부력은 물속에서 배를 떠받친다.|The diver adjusted the equipment to control buoyancy.~잠수부는 부력을 조절하려고 장비를 조정했다.
gravity|질량을 가진 물체 사이의 끌어당기는 작용||Gravity pulls the ball toward Earth.~중력은 공을 지구 쪽으로 끌어당긴다.|The model includes the effect of gravity.~모형은 중력의 효과를 포함한다.
magnetism|자석이나 전류와 관련된 힘의 성질||Magnetism helps explain how the compass works.~자기 현상은 나침반의 작동을 설명한다.|The demonstration links electricity and magnetism.~시연은 전기와 자기의 관계를 보여준다.
induction|변화하는 자기장 등으로 전압이나 전류가 생기는 현상||The generator uses electromagnetic induction.~발전기는 전자기 유도를 이용한다.|Induction occurs when the magnetic flux changes.~자기 선속이 바뀌면 유도 현상이 일어난다.
resistance|전류의 흐름을 방해하는 정도||A thinner wire may have greater resistance if the material and length are unchanged.~물질과 길이가 같으면 가는 전선의 저항이 더 클 수 있다.|We measured the resistance of the component.~우리는 부품의 저항을 측정했다.
impedance|교류 회로에서 전류 흐름을 방해하는 전체 효과||The impedance depends on the signal frequency.~임피던스는 신호의 주파수에 따라 달라진다.|The technician matched the impedance of the connected devices.~기술자는 연결된 장치들의 임피던스를 맞췄다.
capacitance|전하를 저장할 수 있는 정도||The capacitance increases when the plate area increases under the same conditions.~같은 조건에서 판의 면적이 커지면 정전용량이 커진다.|The circuit uses a component with a known capacitance.~회로는 정전용량이 알려진 부품을 사용한다.
conductivity|열이나 전기를 전달하는 능력||Copper has high electrical conductivity.~구리는 전기 전도도가 높다.|The conductivity of the solution changed after salt was added.~소금을 넣자 용액의 전도도가 변했다.
semiconductor|조건에 따라 전기가 흐르는 정도를 조절할 수 있는 물질||A semiconductor is used in the transistor.~트랜지스터에는 반도체가 사용된다.|Adding impurities changes the properties of a semiconductor.~불순물을 넣으면 반도체의 성질이 변한다.
transistor|전기 신호를 증폭하거나 스위치처럼 조절하는 소자||The transistor switches the circuit on and off.~트랜지스터는 회로를 켜고 끈다.|A tiny transistor can control a larger electrical signal.~작은 트랜지스터는 더 큰 전기 신호를 제어할 수 있다.
diode|전류가 주로 한 방향으로 흐르도록 하는 소자||The diode blocks most current in the reverse direction.~다이오드는 역방향 전류의 대부분을 막는다.|An LED is a diode that emits light.~LED는 빛을 내는 다이오드이다.
photon|빛 에너지의 양자||A photon carries energy related to its frequency.~광자는 진동수와 관련된 에너지를 가진다.|The detector registered a single photon.~검출기는 광자 하나를 감지했다.
electron|음전하를 띤 작은 입자||An electron carries a negative electric charge.~전자는 음전하를 띤다.|The diagram shows an electron moving between energy levels.~도표는 에너지 준위 사이를 이동하는 전자를 보여준다.
proton|원자핵에 있는 양전하 입자||A proton has a positive electric charge.~양성자는 양전하를 띤다.|The number of protons identifies an element.~양성자 수는 원소의 종류를 정한다.
neutron|원자핵에 있는 전기적으로 중성인 입자||A neutron has no net electric charge.~중성자의 알짜 전하는 없다.|Different isotopes can contain different numbers of neutrons.~동위원소는 중성자 수가 서로 다를 수 있다.
nucleus|원자의 중심핵 또는 세포핵||The atomic nucleus contains protons and neutrons in most atoms.~대부분의 원자에서 원자핵에는 양성자와 중성자가 있다.|The cell nucleus contains much of the cell's genetic material.~세포핵에는 세포 유전물질의 많은 부분이 들어 있다.
isotope|양성자 수는 같고 중성자 수는 다른 원자 종류||Each isotope of carbon has six protons.~탄소의 각 동위원소에는 양성자가 여섯 개 있다.|An isotope can be stable or radioactive.~동위원소는 안정적일 수도 방사성일 수도 있다.
ion|전자를 얻거나 잃어 전하를 띤 원자나 분자||A sodium ion has lost an electron.~나트륨 이온은 전자 하나를 잃었다.|The membrane controls the movement of ions.~막은 이온의 이동을 조절한다.
molecule|원자가 결합해 이루는 입자||A water molecule contains hydrogen and oxygen.~물 분자에는 수소와 산소가 들어 있다.|The shape of a molecule affects its properties.~분자의 모양은 성질에 영향을 준다.
atom|원소의 화학적 성질을 이루는 기본 단위||An atom is much smaller than a cell.~원자는 세포보다 훨씬 작다.|A neutral atom has equal numbers of protons and electrons.~중성 원자는 양성자와 전자 수가 같다.
compound|서로 다른 원소가 화학적으로 결합한 물질||Water is a compound rather than an element.~물은 원소가 아니라 화합물이다.|The compound was identified by its chemical formula.~그 화합물은 화학식으로 확인했다.
element|한 종류의 원자로 이루어진 화학 원소||Gold is an element on the periodic table.~금은 주기율표에 있는 원소이다.|Each element has a characteristic atomic number.~각 원소는 고유한 원자 번호를 가진다.
catalyst|반응 후에도 전체적으로 소모되지 않으며 반응 속도를 높이는 물질||The catalyst speeds up the reaction.~촉매는 반응을 빠르게 한다.|The experiment compares reactions with and without a catalyst.~실험은 촉매가 있을 때와 없을 때의 반응을 비교한다.
solvent|다른 물질을 녹이는 물질||Water acts as the solvent in this salt solution.~이 소금물에서 물은 용매 역할을 한다.|Choose a solvent that can dissolve the sample.~시료를 녹일 수 있는 용매를 골라라.
solute|용매에 녹아 있는 물질||Salt is the solute in this example.~이 예에서 소금은 용질이다.|The amount of solute determines the concentration when volume is fixed.~부피가 일정하면 용질의 양이 농도를 정한다.
solution|용질이 용매에 고르게 섞인 혼합물||Stir the solution until the salt dissolves.~소금이 녹을 때까지 용액을 저어라.|The solution appears uniform throughout the container.~용액은 용기 전체에서 균일해 보인다.
diffusion|입자의 무작위 운동으로 물질이 퍼지는 현상||Diffusion spreads the dye through the water.~확산은 염료를 물속으로 퍼뜨린다.|The rate of diffusion depends on several conditions.~확산 속도는 여러 조건에 따라 달라진다.
osmosis|선택적 막을 사이에 둔 물의 이동 현상||Osmosis moves water across the membrane.~삼투는 막을 가로질러 물을 이동시킨다.|The experiment observes osmosis in plant tissue.~실험은 식물 조직에서 삼투를 관찰한다.
oxidation|전자 상실 등을 포함하는 산화 반응||Oxidation involves the loss of electrons.~산화는 전자를 잃는 것을 포함한다.|The coating slows oxidation of the metal.~코팅은 금속의 산화를 늦춘다.
reduction|전자 획득 등을 포함하는 환원 반응||Reduction involves the gain of electrons.~환원은 전자를 얻는 것을 포함한다.|Oxidation and reduction occur together in this reaction.~이 반응에서는 산화와 환원이 함께 일어난다.
electrolysis|전기 에너지로 화학 반응을 일으키는 과정||Electrolysis can split water under suitable conditions.~전기 분해는 적절한 조건에서 물을 분해할 수 있다.|The apparatus collects gases produced by electrolysis.~장치는 전기 분해로 생긴 기체를 모은다.
polymer|작은 단위들이 반복 연결된 큰 분자||A polymer consists of many linked units.~고분자는 연결된 많은 단위로 이루어진다.|The polymer becomes flexible when heated.~그 고분자는 가열하면 유연해진다.
monomer|고분자를 만드는 작은 분자 단위||A monomer can join other units during polymerization.~단량체는 중합 중에 다른 단위와 결합할 수 있다.|The diagram identifies the monomer used to make the chain.~도표는 사슬을 만드는 데 사용한 단량체를 보여준다.
lattice|입자나 점이 규칙적으로 배열된 구조||The crystal has an ordered lattice.~그 결정은 규칙적인 격자 구조를 가진다.|A defect interrupts the regular lattice.~결함은 규칙적인 격자 배열을 끊는다.
crystal|입자들이 규칙적으로 배열된 고체||A salt crystal formed as the water evaporated.~물이 증발하자 소금 결정이 생겼다.|The crystal was examined under a microscope.~결정을 현미경으로 관찰했다.
alloy|금속을 다른 원소와 섞어 만든 물질||Bronze is an alloy containing copper and tin.~청동은 구리와 주석을 포함한 합금이다.|The alloy was selected for its resistance to corrosion.~그 합금은 부식에 강해서 선택되었다.
substrate|효소가 작용하는 물질 또는 아래 바탕 재료||The enzyme binds to its substrate.~효소는 기질과 결합한다.|The coating adheres to a glass substrate.~코팅은 유리 기판에 붙는다.
enzyme|생물체의 화학 반응을 촉진하는 분자||The enzyme helps break down the food molecule.~그 효소는 음식 분자를 분해하는 데 도움이 된다.|Changing the temperature can affect enzyme activity.~온도 변화는 효소 활성에 영향을 줄 수 있다.
protein|아미노산들이 연결된 생체 분자||A protein folds into a particular three-dimensional shape.~단백질은 특정한 입체 모양으로 접힌다.|The protein participates in cell signaling.~그 단백질은 세포 신호 전달에 참여한다.
carbohydrate|당을 기본으로 하는 주요 생체 물질군||Starch is a carbohydrate stored by many plants.~녹말은 많은 식물이 저장하는 탄수화물이다.|The label lists the carbohydrate content.~표시는 탄수화물 함량을 알려준다.
lipid|지방 등 물에 잘 녹지 않는 생체 물질군||A lipid forms part of the cell membrane.~지질은 세포막의 일부를 이룬다.|The sample contains several lipid molecules.~시료에는 여러 지질 분자가 들어 있다.
amino acid|단백질을 이루는 기본 단위||An amino acid contains an amino group and a carboxyl group.~아미노산에는 아미노기와 카복실기가 있다.|The sequence of each amino acid affects the protein.~아미노산의 배열 순서는 단백질에 영향을 준다.
genome|생물의 유전 정보 전체||The genome contains instructions involved in development.~유전체에는 발생에 관련된 정보가 들어 있다.|Researchers compared the genome of two related species.~연구자들은 가까운 두 종의 유전체를 비교했다.
gene|유전 정보의 기능적 단위||A gene can influence a trait through its expression.~유전자는 발현을 통해 형질에 영향을 줄 수 있다.|The same gene may function differently in different contexts.~같은 유전자도 맥락에 따라 다르게 작용할 수 있다.
chromosome|유전물질이 단백질 등과 함께 조직된 구조||A chromosome contains a long DNA molecule.~염색체에는 긴 DNA 분자가 들어 있다.|The chromosome becomes easier to observe during cell division.~세포 분열 중에는 염색체를 관찰하기 쉬워진다.
mutation|유전물질의 서열이 달라지는 변화||A mutation can occur when DNA is copied.~DNA가 복제될 때 돌연변이가 생길 수 있다.|Not every mutation changes an observable trait.~모든 돌연변이가 눈에 보이는 형질을 바꾸는 것은 아니다.
heredity|부모의 유전 정보가 자손에게 전해지는 현상|inheritance|Heredity helps explain similarities within a family.~유전은 가족 안의 유사성을 설명하는 데 도움이 된다.|The lesson distinguishes heredity from environmental influence.~수업은 유전과 환경의 영향을 구별한다.
phenotype|유전과 환경의 영향으로 나타난 형질||The phenotype includes observable features such as flower color.~표현형에는 꽃 색처럼 관찰할 수 있는 특징이 포함된다.|The same genotype can produce a different phenotype in another environment.~같은 유전자형도 다른 환경에서 다른 표현형을 만들 수 있다.
genotype|개체가 가진 유전적 구성||The genotype was inferred from the offspring patterns.~자손의 양상을 바탕으로 유전자형을 추정했다.|A genotype does not describe every environmental influence.~유전자형은 환경의 모든 영향을 설명하지 않는다.
adaptation|환경에 적합하게 된 유전적 특징, 적응||The thick coat is an adaptation to cold conditions.~두꺼운 털은 추운 환경에 대한 적응이다.|Evolutionary adaptation differs from a short-term adjustment by one individual.~진화적 적응은 한 개체의 단기 조절과 다르다.
selection|특정 특성을 가진 대상이 더 남거나 번식하는 선택 과정||Natural selection depends on differences in reproductive success.~자연 선택은 번식 성공의 차이에 달려 있다.|Selection acts on variation already present in a population.~선택은 집단에 이미 존재하는 변이에 작용한다.
ecosystem|생물과 비생물 환경이 상호작용하는 체계||The forest ecosystem includes soil, water, and living organisms.~숲 생태계에는 토양과 물, 생물이 포함된다.|A change in one species can affect the ecosystem.~한 종의 변화가 생태계에 영향을 줄 수 있다.
biodiversity|생물의 유전자·종·생태계가 다양한 정도||Biodiversity can be studied at several levels.~생물다양성은 여러 수준에서 연구할 수 있다.|The survey recorded biodiversity in the wetland.~조사는 습지의 생물다양성을 기록했다.
habitat|생물이 살아가는 장소와 환경||The wetland provides habitat for many birds.~습지는 많은 새에게 서식지를 제공한다.|Road construction divided the habitat into smaller areas.~도로 공사는 서식지를 더 작은 지역으로 나누었다.
niche|생태계에서 생물이 차지하는 생활 방식과 역할||The species occupies a narrow ecological niche.~그 종은 좁은 생태적 지위를 차지한다.|A niche includes resources used and environmental conditions tolerated.~생태적 지위에는 이용하는 자원과 견디는 환경 조건이 포함된다.
symbiosis|서로 다른 종이 밀접하게 함께 살아가는 관계||Symbiosis can involve benefits or costs for the partners.~공생은 참여 생물에게 이익이나 비용을 줄 수 있다.|The diagram shows symbiosis between a fungus and an alga.~도표는 균류와 조류의 공생을 보여준다.
predation|한 생물이 다른 생물을 먹이로 잡는 관계||Predation influences the size of the prey population.~포식은 먹이 생물의 개체 수에 영향을 준다.|The study measured predation on insect larvae.~연구는 곤충 유충에 대한 포식을 측정했다.
photosynthesis|빛 에너지로 유기물을 만드는 과정||Photosynthesis converts light energy into chemical energy.~광합성은 빛 에너지를 화학 에너지로 바꾼다.|The leaf needs suitable conditions for photosynthesis.~잎의 광합성에는 적절한 조건이 필요하다.
respiration|세포가 유기물에서 이용 가능한 에너지를 얻는 과정||Cellular respiration transfers energy from nutrients to ATP.~세포 호흡은 영양소의 에너지를 ATP로 옮긴다.|Respiration occurs in plants as well as animals.~호흡은 동물뿐 아니라 식물에서도 일어난다.
fermentation|산소 없이 에너지를 얻는 일부 분해 과정||Yeast fermentation produces carbon dioxide in bread dough.~효모 발효는 빵 반죽에서 이산화탄소를 만든다.|The temperature affects the rate of fermentation.~온도는 발효 속도에 영향을 준다.
homeostasis|몸 안의 조건을 비교적 일정하게 유지하는 조절||Homeostasis helps maintain a stable internal environment.~항상성은 몸속 환경을 안정적으로 유지하도록 돕는다.|Sweating can contribute to temperature homeostasis.~땀 흘리기는 체온 항상성에 기여할 수 있다.
feedback|결과가 앞선 과정에 다시 영향을 주는 작용||Negative feedback can reduce a deviation from the target value.~음성 되먹임은 목표값에서 벗어난 정도를 줄일 수 있다.|The diagram traces the feedback loop.~도표는 되먹임 고리를 따라간다.
stimulus|반응을 일으키는 자극||Light is the stimulus in this experiment.~이 실험의 자극은 빛이다.|The response changed when the stimulus became stronger.~자극이 강해지자 반응이 달라졌다.
receptor|특정 신호나 물질을 받아들이는 구조||The receptor binds to a specific signaling molecule.~수용체는 특정 신호 분자와 결합한다.|A sensory receptor detects a change in the environment.~감각 수용기는 환경의 변화를 감지한다.
synapse|신경세포가 다른 세포와 신호를 주고받는 연결 부위||A signal crosses the chemical synapse through neurotransmitters.~신호는 신경전달물질을 통해 화학적 시냅스를 건넌다.|The diagram labels the two sides of the synapse.~도표는 시냅스의 양쪽을 표시한다.
neurotransmitter|신경세포 사이에서 신호를 전달하는 화학 물질||A neurotransmitter is released into the synaptic gap.~신경전달물질은 시냅스 틈으로 방출된다.|The receptor responds to a particular neurotransmitter.~수용체는 특정 신경전달물질에 반응한다.
hormone|몸의 다른 부위에 신호를 보내는 화학 물질||The hormone travels through the bloodstream.~그 호르몬은 혈류를 통해 이동한다.|A hormone can affect cells that have the appropriate receptor.~호르몬은 알맞은 수용체가 있는 세포에 영향을 줄 수 있다.
membrane|안팎을 구분하고 이동을 조절하는 얇은 구조||The membrane separates the cell from its surroundings.~세포막은 세포와 주변을 나눈다.|Some substances pass through the membrane more easily than others.~일부 물질은 다른 물질보다 막을 더 쉽게 통과한다.
organelle|세포 안에서 특정 역할을 하는 구조||An organelle performs a specialized function within the cell.~세포소기관은 세포 안에서 특정 역할을 한다.|The diagram identifies each organelle by its shape.~도표는 모양으로 각 세포소기관을 구분한다.
mitochondrion|세포 호흡의 주요 과정이 일어나는 세포소기관||A mitochondrion has an inner and an outer membrane.~미토콘드리아에는 안쪽 막과 바깥쪽 막이 있다.|The model shows folds inside the mitochondrion.~모형은 미토콘드리아 안의 주름을 보여준다.
ribosome|유전 정보를 바탕으로 단백질을 만드는 구조||A ribosome links amino acids into a protein chain.~리보솜은 아미노산을 단백질 사슬로 연결한다.|The ribosome reads information carried by messenger RNA.~리보솜은 전령 RNA가 전달하는 정보를 읽는다.
cytoplasm|세포막 안에서 핵 등을 제외한 세포질 부분||Many chemical reactions occur in the cytoplasm.~많은 화학 반응이 세포질에서 일어난다.|The stain makes the cytoplasm easier to see.~염색하면 세포질을 보기 쉬워진다.
evolution|세대에 걸쳐 생물 집단의 유전적 구성이 변하는 과정||Evolution occurs across generations in a population.~진화는 집단에서 여러 세대에 걸쳐 일어난다.|The fossil record provides evidence relevant to evolution.~화석 기록은 진화와 관련된 근거를 제공한다.
allele|같은 유전자 위치에 존재하는 서로 다른 형태||An allele can become more common over generations.~한 대립유전자는 여러 세대에 걸쳐 더 흔해질 수 있다.|The diagram tracks each allele through the family.~도표는 가족 안에서 각 대립유전자의 전달을 추적한다.
meiosis|염색체 수를 줄이는 세포 분열||Meiosis produces cells with a reduced chromosome number.~감수 분열은 염색체 수가 줄어든 세포를 만든다.|The lesson compares meiosis with mitosis.~수업은 감수 분열과 체세포 분열을 비교한다.
mitosis|복제한 염색체를 두 핵으로 나누는 분열 과정||Mitosis distributes copied chromosomes into two nuclei.~유사 분열은 복제한 염색체를 두 핵으로 나눈다.|The microscope image shows one stage of mitosis.~현미경 사진은 유사 분열의 한 단계를 보여준다.
abiotic|생물이 아닌 환경 요인에 관한||Temperature is an abiotic factor.~온도는 비생물적 요인이다.|The study measured abiotic conditions in the pond.~연구는 연못의 비생물적 조건을 측정했다.
biotic|생물 또는 생물 사이 관계에 관한||Competition is a biotic interaction.~경쟁은 생물적 상호작용이다.|The ecosystem includes biotic and nonliving components.~생태계에는 생물적 요소와 비생물적 요소가 포함된다.
thermodynamics|열·일·에너지의 관계를 다루는 학문||Thermodynamics describes energy transfers in the engine.~열역학은 엔진의 에너지 전달을 설명한다.|The course introduces the laws of thermodynamics.~그 과목은 열역학 법칙을 소개한다.
kinetics|반응이나 운동의 속도와 과정을 연구하는 분야||Chemical kinetics examines how fast reactions occur.~화학 반응 속도론은 반응이 얼마나 빨리 일어나는지 살핀다.|The experiment studies the kinetics of this reaction.~실험은 이 반응의 속도론을 연구한다.
stoichiometry|화학 반응에서 물질의 양적 관계를 다루는 계산||Stoichiometry connects the amounts of reactants and products.~화학량론은 반응물과 생성물의 양을 연결한다.|The balanced equation is the starting point for stoichiometry.~균형을 맞춘 반응식은 화학량론의 출발점이다.
spectroscopy|빛과 물질의 상호작용으로 물질을 분석하는 방법||Spectroscopy helps identify substances from their spectra.~분광법은 스펙트럼으로 물질을 식별하는 데 도움이 된다.|The laboratory uses spectroscopy to examine the sample.~실험실은 시료를 조사하기 위해 분광법을 사용한다.
chromatography|혼합물의 성분을 이동 차이로 분리하는 방법||Chromatography separates the pigments in the ink.~크로마토그래피는 잉크의 색소들을 분리한다.|The experiment uses paper chromatography.~실험은 종이 크로마토그래피를 사용한다.
`);
add('사회·경영·경제',`
governance|조직이나 사회를 운영하고 책임을 나누는 체계||The report examines governance in public organizations.~보고서는 공공 조직의 운영 체계를 살핀다.|Good governance requires clear responsibilities.~좋은 운영 체계에는 분명한 책임이 필요하다.
sovereignty|국가가 스스로 결정할 수 있는 최고 권한||The treaty raised questions about national sovereignty.~그 조약은 국가 주권에 관한 질문을 낳았다.|The essay compares different meanings of sovereignty.~글은 주권의 여러 의미를 비교한다.
legitimacy|권한이나 제도가 정당하다고 인정받는 성질||Public trust can affect the legitimacy of an institution.~대중의 신뢰는 제도의 정당성에 영향을 줄 수 있다.|The author distinguishes legitimacy from legal permission.~저자는 정당성과 법적 허가를 구별한다.
jurisdiction|법적 판단이나 통치 권한이 미치는 범위||The dispute concerns the court's jurisdiction.~분쟁은 법원의 관할권에 관한 것이다.|The map shows overlapping jurisdiction.~지도는 관할권이 겹치는 구역을 보여준다.
constitution|국가의 기본 원칙과 권력 구조를 정하는 헌법||The constitution defines the main institutions of government.~헌법은 정부의 주요 기관을 정한다.|The class compared the constitution with ordinary legislation.~수업에서는 헌법과 일반 법률을 비교했다.
legislation|법률을 만들거나 개정하는 일, 제정된 법||The proposed legislation was debated in parliament.~제안된 법안이 의회에서 논의되었다.|Legislation can establish standards for public services.~법률은 공공 서비스의 기준을 정할 수 있다.
regulation|행동을 관리하기 위한 공식 규칙이나 규제||The regulation sets a limit on emissions.~규정은 배출량의 한도를 정한다.|The study examines the effects of regulation on small firms.~연구는 규제가 소기업에 미치는 영향을 살핀다.
compliance|규칙이나 요구에 따르는 것|conformity|The audit checked compliance with the safety policy.~감사는 안전 정책 준수 여부를 확인했다.|Compliance requires staff to understand the rules.~규정을 준수하려면 직원이 규칙을 이해해야 한다.
accountability|판단과 행동에 대해 설명하고 책임지는 의무||The committee demanded greater accountability.~위원회는 더 큰 책무성을 요구했다.|Accountability includes explaining how funds were used.~책무성에는 자금을 어떻게 썼는지 설명하는 일이 포함된다.
representation|다른 사람의 의사나 이익을 대신 나타냄||The system aims to improve representation of smaller regions.~제도는 작은 지역의 대표성을 높이는 것을 목표로 한다.|Representation is not the same as direct participation.~대표와 직접 참여는 같은 것이 아니다.
deliberation|여러 근거를 신중하게 따져 논의하는 과정||Deliberation gave members time to consider alternatives.~숙의는 구성원이 대안을 검토할 시간을 주었다.|The decision followed a period of public deliberation.~결정은 공개 숙의 기간 뒤에 이루어졌다.
consensus|참여자들이 대체로 공유하는 합의||The group reached consensus on the main goal.~집단은 주요 목표에 합의했다.|Consensus does not mean every detail is uncontested.~합의가 모든 세부 사항에 논쟁이 없다는 뜻은 아니다.
dissent|다수 의견에 동의하지 않는 의사 표현||The report records the members' dissent.~보고서는 구성원들의 반대 의견을 기록한다.|Peaceful dissent can reveal weaknesses in a policy.~평화적인 이견 표명은 정책의 약점을 드러낼 수 있다.
pluralism|다양한 집단과 관점이 함께 존재하는 원리||Pluralism recognizes more than one source of social influence.~다원주의는 사회적 영향의 근원이 하나 이상임을 인정한다.|The debate concerns the limits of political pluralism.~논쟁은 정치적 다원주의의 한계에 관한 것이다.
ideology|사회를 이해하고 행동을 이끄는 생각의 체계||An ideology can shape how people interpret events.~이념은 사람들이 사건을 해석하는 방식에 영향을 줄 수 있다.|The historian distinguishes ideology from individual opinion.~역사학자는 이념과 개인 의견을 구별한다.
rhetoric|말이나 글로 설득하는 기법과 표현||The speech uses rhetoric to create a sense of urgency.~연설은 긴박감을 만들기 위해 수사법을 쓴다.|The analysis compares political rhetoric with policy outcomes.~분석은 정치적 수사와 정책 결과를 비교한다.
discourse|특정 주제에 관해 이루어지는 말과 글의 체계||Media discourse influences which issues receive attention.~매체 담론은 어떤 문제가 주목받는지에 영향을 준다.|The study traces changes in public discourse.~연구는 공적 담론의 변화를 추적한다.
sociology|사회관계와 제도를 연구하는 학문||Sociology studies patterns in social life.~사회학은 사회생활의 양상을 연구한다.|The course connects sociology with everyday experiences.~그 수업은 사회학과 일상 경험을 연결한다.
anthropology|인간과 문화의 다양성을 연구하는 학문||Anthropology examines how people create meaning.~인류학은 사람이 의미를 만드는 방식을 살핀다.|The museum uses anthropology to explain cultural practices.~박물관은 문화 관행을 설명하기 위해 인류학을 활용한다.
ethnography|공동체의 생활을 가까이 관찰하여 기록하는 연구||The ethnography describes daily life in a fishing village.~민족지는 어촌의 일상생활을 묘사한다.|Ethnography often involves extended fieldwork.~민족지 연구에는 오랜 현장 조사가 포함되는 경우가 많다.
archaeology|유물과 유적으로 과거를 연구하는 학문||Archaeology uses material traces to investigate the past.~고고학은 물질적 흔적으로 과거를 조사한다.|The discovery changed a debate in archaeology.~그 발견은 고고학의 한 논쟁을 바꾸었다.
historiography|역사를 쓰는 방법과 해석의 변화를 연구하는 분야||Historiography asks how historical accounts were produced.~역사서술 연구는 역사 기록이 어떻게 만들어졌는지 묻는다.|The seminar compares national traditions of historiography.~세미나는 여러 나라의 역사서술 전통을 비교한다.
chronology|사건이 일어난 시간 순서||The chronology places the reform before the uprising.~연대기는 개혁을 봉기보다 앞에 놓는다.|An accurate chronology is necessary for the argument.~그 논증에는 정확한 시간 순서가 필요하다.
periodization|역사를 특징에 따라 시대로 나누는 일||Periodization depends on the questions being asked.~시대 구분은 어떤 질문을 하는지에 따라 달라진다.|The book explains its periodization of Korean history.~책은 한국사의 시대 구분 기준을 설명한다.
provenance|물건이나 자료가 만들어지고 전해진 출처||The painting's provenance was checked before the sale.~판매 전에 그림의 출처와 소장 이력을 확인했다.|Provenance helps researchers judge a document's value.~출처는 연구자가 문서의 가치를 판단하는 데 도움이 된다.
artifact|사람이 만들거나 사용한 유물||The artifact was found beside an ancient hearth.~그 유물은 오래된 화덕 옆에서 발견되었다.|An artifact must be studied in its archaeological context.~유물은 고고학적 맥락에서 연구해야 한다.
inscription|돌이나 금속 등에 새긴 글||The inscription records the ruler's name.~명문에는 통치자의 이름이 기록되어 있다.|The damaged inscription is difficult to read.~손상된 명문은 읽기 어렵다.
heritage|과거에서 물려받은 문화와 유산||The festival is part of the community's cultural heritage.~축제는 공동체의 문화유산 일부이다.|The project documents heritage that is rarely recorded.~사업은 기록이 드문 유산을 남긴다.
colonialism|다른 지역을 지배하고 이용하는 식민 체제||The chapter examines colonialism through local experiences.~그 장은 현지 경험을 통해 식민주의를 살핀다.|Colonialism changed land ownership and labor systems.~식민주의는 토지 소유와 노동 체계를 바꾸었다.
imperialism|국가가 다른 지역에 지배력을 넓히려는 정책||The essay links imperialism with competition for resources.~글은 제국주의와 자원 경쟁을 연결한다.|Imperialism can involve political and economic influence.~제국주의에는 정치적·경제적 영향력이 포함될 수 있다.
decolonization|식민 지배에서 벗어나는 과정||Decolonization did not occur in the same way everywhere.~탈식민화는 모든 곳에서 같은 방식으로 일어나지 않았다.|The course studies the social consequences of decolonization.~그 과목은 탈식민화의 사회적 결과를 연구한다.
nationalism|국민이나 민족의 공동체와 자결을 중시하는 사상||Nationalism took different forms in different regions.~민족주의는 지역마다 다른 형태를 띠었다.|The historian examines both inclusion and exclusion in nationalism.~역사학자는 민족주의의 포용과 배제를 함께 살핀다.
cosmopolitanism|국경을 넘어 인류 공동체를 중시하는 관점||Cosmopolitanism encourages attention to people beyond one's nation.~세계시민주의는 자국 밖 사람들에게도 관심을 기울이게 한다.|The debate contrasts cosmopolitanism with exclusive nationalism.~논쟁은 세계시민주의와 배타적 민족주의를 대비한다.
migration|사람이나 동물이 거주지를 옮기는 이동||Migration can connect distant communities.~이주는 멀리 떨어진 공동체들을 연결할 수 있다.|The chart shows seasonal migration.~도표는 계절적 이동을 보여준다.
diaspora|원래의 고향에서 흩어져 살아가는 집단||The diaspora maintained ties through language and festivals.~이산 공동체는 언어와 축제로 유대를 유지했다.|The novel describes life within a diaspora.~소설은 이산 공동체 안의 삶을 묘사한다.
assimilation|다른 집단의 문화나 체계에 흡수되는 과정||Assimilation can place pressure on minority languages.~동화는 소수 언어에 압력을 줄 수 있다.|The study distinguishes assimilation from cultural exchange.~연구는 동화와 문화 교류를 구별한다.
integration|서로 다른 부분이나 집단을 연결하여 함께 작동하게 함||Social integration involves participation in common institutions.~사회 통합에는 공동 제도에 참여하는 일이 포함된다.|The integration of transport networks improved access.~교통망의 통합은 접근성을 높였다.
segregation|집단을 공간이나 제도에서 분리하는 것||The map reveals residential segregation.~지도는 주거 분리를 드러낸다.|The policy sought to reduce segregation in schools.~정책은 학교의 분리를 줄이려 했다.
discrimination|집단 특성을 이유로 불리하게 대우하는 것||The survey asked about discrimination at work.~설문은 직장의 차별을 물었다.|Discrimination can occur through rules as well as personal behavior.~차별은 개인 행동뿐 아니라 규칙을 통해서도 일어날 수 있다.
marginalization|의사결정이나 자원에서 주변으로 밀려남||Marginalization limited the group's access to services.~주변화는 그 집단의 서비스 이용을 제한했다.|The report explains the causes of marginalization.~보고서는 주변화의 원인을 설명한다.
inequality|자원이나 기회 등이 고르게 나뉘지 않은 상태||Income inequality differs across regions.~소득 불평등은 지역마다 다르다.|The report compares levels of inequality in three cities.~보고서는 세 도시의 불평등 수준을 비교한다.
equity|상황과 필요를 고려하는 공정함; 지분||Equity may require different support for different needs.~형평성을 위해 필요에 따른 다른 지원이 필요할 수 있다.|The owner holds equity in the company.~소유자는 회사의 지분을 갖고 있다.
equality|권리나 대우가 동등한 상태||Equality before the law is a central principle.~법 앞의 평등은 핵심 원칙이다.|The discussion distinguishes equality from identical treatment in every situation.~논의는 평등과 모든 상황에서 똑같이 대우하는 것을 구별한다.
justice|옳고 공정한 관계를 추구하는 원칙||The course compares different theories of justice.~수업은 여러 정의 이론을 비교한다.|The decision raises questions of justice and responsibility.~결정은 정의와 책임에 관한 질문을 제기한다.
reciprocity|받은 것에 응답하며 서로 주고받는 관계||Reciprocity helps maintain cooperation.~상호성은 협력을 유지하는 데 도움이 된다.|The agreement is based on reciprocity between the two groups.~협정은 두 집단 사이의 상호성을 바탕으로 한다.
solidarity|공통 문제를 위해 서로 연대하는 태도||Workers expressed solidarity with the affected families.~노동자들은 피해 가족에게 연대를 나타냈다.|Solidarity can connect people who have different experiences.~연대는 경험이 다른 사람들을 연결할 수 있다.
autonomy|스스로 판단하고 결정하는 능력과 권한||The school gives teachers autonomy in lesson planning.~학교는 교사에게 수업 계획의 자율성을 준다.|Autonomy does not remove responsibility for one's decisions.~자율성이 자기 결정의 책임을 없애지는 않는다.
agency|행동하고 선택하여 영향을 미치는 능력||The story emphasizes the child's agency.~이야기는 아이의 주체성을 강조한다.|Agency can be constrained by social conditions.~행위 능력은 사회적 조건에 의해 제한될 수 있다.
institution|지속적으로 사회 행동을 조직하는 제도나 기관||The institution manages public records.~그 기관은 공공 기록을 관리한다.|Marriage can be studied as a social institution.~혼인은 사회 제도로 연구할 수 있다.
norm|집단에서 기대하는 행동의 기준||A social norm can influence behavior without a written law.~사회 규범은 성문법 없이도 행동에 영향을 줄 수 있다.|The norm changed as new practices spread.~새 관행이 퍼지면서 규범이 바뀌었다.
convention|사람들이 관례로 따르는 약속이나 방식||The convention places the title above the figure.~관례는 도표 위에 제목을 놓는다.|A social convention can differ between cultures.~사회 관습은 문화에 따라 다를 수 있다.
sanction|규칙 위반에 대한 제재 또는 공식 승인||The organization imposed a sanction for repeated violations.~조직은 반복된 위반에 제재를 가했다.|The proposal received official sanction.~그 제안은 공식 승인을 받았다.
coercion|강제력이나 위협으로 행동을 이끄는 것||The researcher distinguished persuasion from coercion.~연구자는 설득과 강압을 구별했다.|A choice made under coercion is not fully voluntary.~강압 아래의 선택은 완전히 자발적이지 않다.
stakeholder|결정에 영향을 주거나 영향을 받는 이해관계자||Each stakeholder was invited to the consultation.~각 이해관계자는 협의에 초대되었다.|The stakeholder map includes workers and local residents.~이해관계자 지도에는 노동자와 지역 주민이 포함된다.
externality|거래 밖의 다른 사람에게 미치는 영향||Air pollution is a common example of a negative externality.~대기오염은 부정적 외부효과의 흔한 예이다.|The analysis includes the externality affecting nearby residents.~분석은 인근 주민에게 미치는 외부효과를 포함한다.
scarcity|욕구에 비해 자원이 부족한 상태||Scarcity forces people to choose between alternatives.~희소성은 사람들에게 대안 사이의 선택을 요구한다.|Scarcity is not the same as absolute poverty.~희소성은 절대적 빈곤과 같지 않다.
trade-off|한 가지를 얻으려면 다른 것을 포기해야 하는 관계||The design involves a trade-off between weight and durability.~설계에는 무게와 내구성 사이의 상충 관계가 있다.|The report makes the trade-off explicit.~보고서는 무엇을 포기해야 하는지 분명히 밝힌다.
opportunity cost|선택으로 포기한 가장 가치 있는 대안의 가치||The opportunity cost of studying tonight is the best alternative use of that time.~오늘 밤 공부하는 기회비용은 그 시간을 쓰는 최선의 다른 대안의 가치이다.|Opportunity cost is not limited to money paid.~기회비용은 지출한 돈에만 한정되지 않는다.
marginal|기존 수준에서 하나 더 늘릴 때의, 한계의||The marginal cost measures the cost of one additional unit.~한계비용은 한 단위를 더 만들 때의 비용을 측정한다.|The marginal benefit decreases in this example.~이 예에서는 추가 편익이 줄어든다.
utility|소비나 선택에서 얻는 만족이나 유용함||Utility is a model of preferences, not a direct measure of happiness.~효용은 선호의 모형이며 행복의 직접 측정값은 아니다.|The consumer compares the utility of two alternatives.~소비자는 두 대안의 효용을 비교한다.
demand|특정 조건에서 구매하려는 수량의 관계||Demand can change when income changes.~소득이 변하면 수요가 바뀔 수 있다.|The graph distinguishes demand from quantity demanded.~그래프는 수요와 수요량을 구별한다.
supply|특정 조건에서 판매하려는 수량의 관계||Supply depends on production costs and other conditions.~공급은 생산비와 다른 조건에 따라 달라진다.|A new technology can shift supply.~새 기술은 공급을 이동시킬 수 있다.
inflation|전반적인 물가 수준이 지속적으로 오르는 현상||Inflation reduces purchasing power when income stays fixed.~소득이 고정되어 있으면 인플레이션은 구매력을 줄인다.|The chart reports annual inflation.~도표는 연간 물가 상승률을 보여준다.
deflation|전반적인 물가 수준이 지속적으로 내려가는 현상||Deflation is different from a fall in the price of one product.~디플레이션은 한 제품의 가격 하락과 다르다.|The lesson examines possible causes of deflation.~수업은 디플레이션의 가능한 원인을 살핀다.
stagflation|경제 정체와 높은 물가 상승이 함께 나타나는 상태||Stagflation creates difficulties for economic policy.~스태그플레이션은 경제 정책에 어려움을 만든다.|The chapter uses historical cases to explain stagflation.~그 장은 역사적 사례로 스태그플레이션을 설명한다.
recession|경제 활동이 전반적으로 줄어드는 경기 침체||The recession affected employment and investment.~경기 침체는 고용과 투자에 영향을 주었다.|A recession is assessed using several indicators.~경기 침체는 여러 지표로 판단한다.
fiscal|정부의 세입과 지출에 관한||Fiscal policy includes decisions about taxes and spending.~재정 정책에는 조세와 지출 결정이 포함된다.|The report discusses fiscal constraints.~보고서는 재정적 제약을 논한다.
monetary|화폐·금리·통화량에 관한||Monetary policy influences financial conditions.~통화 정책은 금융 여건에 영향을 준다.|The essay compares monetary and fiscal measures.~글은 통화 정책과 재정 정책 수단을 비교한다.
deficit|수입보다 지출이 큰 부족분||The budget shows a deficit.~예산은 적자를 보인다.|A deficit must be interpreted in its wider economic context.~적자는 더 넓은 경제적 맥락에서 해석해야 한다.
surplus|필요량이나 지출을 넘는 나머지||The farm sold its surplus grain.~농장은 남는 곡식을 팔았다.|The budget recorded a surplus for that period.~해당 기간 예산은 흑자를 기록했다.
liquidity|자산을 큰 손실 없이 현금으로 바꾸기 쉬운 정도||Liquidity can fall during periods of market stress.~시장 불안기에는 유동성이 낮아질 수 있다.|The firm keeps cash to maintain liquidity.~회사는 유동성을 유지하기 위해 현금을 보유한다.
solvency|채무를 장기적으로 감당할 수 있는 능력||The analyst examined the company's solvency.~분석가는 회사의 지급 능력을 조사했다.|Solvency and short-term liquidity are related but different.~지급 능력과 단기 유동성은 관련되지만 다르다.
leverage|차입 등을 이용해 자기자본보다 큰 규모로 활동하는 효과||Higher leverage can amplify both gains and losses.~높은 레버리지는 이익과 손실을 모두 키울 수 있다.|The example compares firms with different leverage.~예시는 차입 수준이 다른 기업들을 비교한다.
collateral|빚을 갚지 못할 때를 대비해 제공하는 담보||The loan is backed by collateral.~대출은 담보로 뒷받침된다.|The value of the collateral can change over time.~담보의 가치는 시간이 지나며 바뀔 수 있다.
capital|생산이나 사업에 사용하는 자금과 자원||The company raised capital for new equipment.~회사는 새 장비를 위해 자본을 조달했다.|Human capital refers to productive knowledge and skills.~인적 자본은 생산적인 지식과 기술을 뜻한다.
depreciation|시간이 지나며 자산 가치가 줄거나 그 비용을 배분하는 것||Depreciation spreads the cost of equipment over its useful life.~감가상각은 장비 비용을 사용 기간에 나누어 배분한다.|The example separates depreciation from cash payments.~예시는 감가상각과 현금 지급을 구별한다.
amortization|무형자산 비용이나 채무를 기간에 걸쳐 나누는 것||Amortization allocates the cost of the patent over time.~상각은 특허 비용을 기간에 걸쳐 배분한다.|The schedule shows the amortization of the loan.~일정표는 대출의 분할 상환을 보여준다.
revenue|판매나 서비스로 들어온 수익||Revenue increased while total profit fell.~매출은 늘었지만 전체 이익은 줄었다.|The table separates revenue from operating expenses.~표는 매출과 영업비용을 구분한다.
expenditure|돈을 쓰는 행위나 지출액||Public expenditure includes spending on education.~공공지출에는 교육 지출이 포함된다.|The manager reviewed each item of expenditure.~관리자는 각 지출 항목을 검토했다.
productivity|투입량에 비해 얻는 산출량||Productivity improved after the workflow changed.~작업 흐름을 바꾼 뒤 생산성이 높아졌다.|Longer working hours do not always mean higher productivity.~노동시간이 길다고 생산성이 항상 높은 것은 아니다.
efficiency|낭비를 줄이며 자원을 활용하는 정도||Energy efficiency improved with better insulation.~단열을 개선하자 에너지 효율이 높아졌다.|The study separates efficiency from fairness.~연구는 효율성과 공정성을 구별한다.
allocation|한정된 자원을 용도별로 나누는 일||The allocation of funding reflects policy priorities.~자금 배분은 정책의 우선순위를 반영한다.|The team proposed a new allocation of tasks.~팀은 새로운 업무 배분을 제안했다.
procurement|조직이 필요한 물품이나 서비스를 구입하는 과정||The procurement process includes supplier evaluation.~조달 과정에는 공급업체 평가가 포함된다.|Transparent procurement can improve public trust.~투명한 조달은 공공 신뢰를 높일 수 있다.
diversification|위험이나 활동을 여러 대상으로 나누는 것||Diversification reduces dependence on one customer.~다각화는 한 고객에 대한 의존을 줄인다.|Diversification does not eliminate every risk.~분산이 모든 위험을 없애지는 않는다.
consolidation|여러 부분을 합쳐 규모나 체계를 정리하는 것||Consolidation combined several offices into one location.~통합으로 여러 사무실이 한 장소로 모였다.|The report examines consolidation in the industry.~보고서는 산업의 통합을 살핀다.
merger|둘 이상의 기업이 하나로 합쳐지는 일||The merger required careful integration of the two teams.~합병에는 두 팀의 신중한 통합이 필요했다.|The case study examines the merger's effect on competition.~사례 연구는 합병이 경쟁에 미친 영향을 살핀다.
acquisition|기업이나 자산을 사들여 확보하는 일||The acquisition added a new product line.~인수로 새 제품군이 추가되었다.|The company reviewed the acquisition cost.~회사는 인수 비용을 검토했다.
monopoly|한 공급자가 시장을 지배하는 구조||A monopoly faces limited direct competition.~독점은 직접적인 경쟁이 제한된 상태이다.|The lesson distinguishes monopoly power from simply being a large firm.~수업은 독점력과 단순히 큰 기업인 것을 구별한다.
oligopoly|소수 기업이 큰 비중을 차지하는 시장 구조||In an oligopoly, firms consider competitors' reactions.~과점에서 기업들은 경쟁사의 반응을 고려한다.|The industry is often modeled as an oligopoly.~그 산업은 과점으로 모형화되는 경우가 많다.
competition|같은 자원이나 고객 등을 둘러싼 경쟁||Competition can encourage firms to improve quality.~경쟁은 기업의 품질 개선을 촉진할 수 있다.|The study examines barriers to competition.~연구는 경쟁을 막는 장벽을 살핀다.
comparative advantage|상대적으로 더 낮은 기회비용으로 생산하는 능력||Comparative advantage depends on opportunity cost.~비교우위는 기회비용에 달려 있다.|A country can have comparative advantage without being the fastest producer.~가장 빠른 생산자가 아니어도 한 국가는 비교우위를 가질 수 있다.
specialization|특정 활동이나 분야에 집중하는 것||Specialization can increase skill through repetition.~전문화는 반복을 통해 숙련을 높일 수 있다.|The factory's specialization also creates dependence on one market.~공장의 전문화는 한 시장에 대한 의존도 만든다.
transaction|경제적 가치가 교환되는 거래||The transaction was recorded in the accounts.~거래는 회계 장부에 기록되었다.|Every transaction involves some cost of coordination.~모든 거래에는 어느 정도 조정 비용이 따른다.
asymmetric|양쪽의 조건이나 모양이 대칭적이지 않은||The buyers and sellers have asymmetric information.~구매자와 판매자는 비대칭적 정보를 가지고 있다.|The contract creates asymmetric responsibilities.~계약은 서로 대칭적이지 않은 책임을 만든다.
arbitrage|가격 차이를 이용한 차익 거래||Arbitrage can narrow price differences between markets.~차익 거래는 시장 사이의 가격 차이를 줄일 수 있다.|The classroom example ignores transaction costs in arbitrage.~수업 예시는 차익 거래의 거래비용을 제외한다.
speculation|불확실한 미래 변화에 기대는 추측이나 투기||The claim remains speculation without supporting evidence.~그 주장은 뒷받침하는 근거 없이는 추측에 머문다.|Speculation about future prices can affect current demand.~미래 가격에 대한 투기적 기대는 현재 수요에 영향을 줄 수 있다.
volatility|가격이나 수치가 변동하는 정도||The graph shows increased volatility.~그래프는 커진 변동성을 보여준다.|Volatility describes variation, not a guaranteed direction of change.~변동성은 변화의 크기를 설명하며 방향을 보장하지 않는다.
valuation|자산이나 기업 등의 가치를 평가하는 과정||The valuation depends on several assumptions.~가치 평가는 여러 가정에 달려 있다.|Two analysts produced different valuation estimates.~두 분석가는 서로 다른 가치 추정치를 냈다.
dividend|기업이 이익 등을 주주에게 나누어 주는 배당||The company announced a dividend.~회사는 배당을 발표했다.|A dividend is different from an increase in the share price.~배당은 주가 상승과 다르다.
liability|갚아야 할 의무나 부채||The balance sheet records the liability.~재무상태표는 부채를 기록한다.|A future payment can create a liability.~미래의 지급 의무는 부채를 만들 수 있다.
`);
add('학술 논증·고급 표현',`
distinguish|차이를 알아보고 구별하다|differentiate|Distinguish the author's claim from the supporting evidence.~저자의 주장과 뒷받침하는 근거를 구별해라.|We must distinguish association from causation.~우리는 관련성과 인과관계를 구별해야 한다.
differentiate|차이를 밝히거나 다르게 만들다|distinguish|The diagram helps differentiate the two processes.~도표는 두 과정을 구별하도록 돕는다.|Schools differentiate support according to students' needs.~학교는 학생의 필요에 따라 지원을 다르게 한다.
elucidate|어려운 내용을 명확히 설명하다|clarify|The example helps elucidate the abstract principle.~예시는 추상적인 원리를 명확히 설명하도록 돕는다.|The researcher used a diagram to elucidate the mechanism.~연구자는 작용 원리를 밝히기 위해 도표를 사용했다.
substantiate|주장을 구체적인 근거로 뒷받침하다|support|The author must substantiate the central claim.~저자는 핵심 주장을 근거로 뒷받침해야 한다.|New records helped substantiate the historical account.~새 기록은 그 역사 설명을 뒷받침하는 데 도움이 되었다.
corroborate|다른 근거로 기존 주장을 확인해 주다|confirm|The second witness could corroborate the account.~두 번째 목격자는 그 진술을 뒷받침할 수 있었다.|Independent measurements corroborate the original finding.~독립적인 측정값이 처음의 발견을 확인해 준다.
refute|틀렸음을 근거로 밝혀 반박하다|disprove|One clear counterexample can refute a universal claim.~명확한 반례 하나가 보편 주장을 반박할 수 있다.|The evidence does not refute every part of the theory.~그 근거는 이론의 모든 부분을 반박하지는 않는다.
rebut|반대 논증에 답하여 반박하다|counter|The essay attempts to rebut the main criticism.~글은 주요 비판을 반박하려 한다.|To rebut the objection, address its strongest argument.~이의를 반박하려면 가장 강한 논거에 답해라.
reconcile|서로 충돌하는 사실이나 견해를 조화시키다|harmonize|The model tries to reconcile the two observations.~모형은 두 관찰을 양립시키려 한다.|We need more information to reconcile these accounts.~두 설명을 조화시키려면 정보가 더 필요하다.
scrutinize|자세하고 비판적으로 살펴보다|examine|Scrutinize the assumptions before accepting the result.~결과를 받아들이기 전에 가정을 면밀히 살펴라.|The reviewers will scrutinize the data selection process.~검토자들은 자료 선택 과정을 자세히 살필 것이다.
synthesize|여러 자료나 생각을 종합하다|combine|Synthesize the findings instead of listing each study separately.~각 연구를 따로 나열하는 대신 결과를 종합해라.|The conclusion should synthesize the main arguments.~결론은 주요 논거를 종합해야 한다.
conceptualize|대상을 개념의 틀로 생각하고 정의하다||The study asks how people conceptualize fairness.~연구는 사람들이 공정성을 어떻게 개념화하는지 묻는다.|We conceptualize learning as a process of revision.~우리는 학습을 수정의 과정으로 개념화한다.
contextualize|배경과 조건 안에 놓고 이해하다||The introduction helps contextualize the quoted passage.~도입부는 인용 구절을 배경 안에서 이해하도록 돕는다.|Contextualize the statistic before comparing regions.~지역을 비교하기 전에 통계의 맥락을 설명해라.
formulate|생각이나 계획을 체계적으로 만들다|develop|Formulate a question that can be tested.~검증할 수 있는 질문을 만들어라.|The committee will formulate a revised policy.~위원회는 수정된 정책을 수립할 것이다.
articulate|생각을 분명한 말로 표현하다|express|Students should articulate the reason for their choice.~학생들은 선택한 이유를 명확히 표현해야 한다.|The statement helps articulate a shared purpose.~그 진술은 공동 목적을 분명하게 표현하는 데 도움이 된다.
delineate|범위나 특징을 명확히 설명하다|outline|The first section will delineate the scope of the study.~첫 절은 연구 범위를 명확히 설명할 것이다.|Delineate the difference between the two positions.~두 입장의 차이를 명확히 밝혀라.
exemplify|특징을 보여주는 좋은 예가 되다|illustrate|These cases exemplify a broader pattern.~이 사례들은 더 넓은 양상의 예가 된다.|The poem can exemplify the use of contrast.~그 시는 대조의 사용을 보여주는 예가 될 수 있다.
illustrate|예나 그림으로 설명하다|demonstrate|The graph will illustrate the change over time.~그래프는 시간에 따른 변화를 설명할 것이다.|Use a concrete case to illustrate the concept.~구체적인 사례로 개념을 설명해라.
signify|의미하거나 나타내다|indicate|A higher score does not always signify better understanding.~높은 점수가 항상 더 깊은 이해를 뜻하지는 않는다.|The symbol can signify different things in different cultures.~그 상징은 문화에 따라 다른 것을 의미할 수 있다.
entail|필연적으로 포함하거나 요구하다|involve|The decision may entail additional costs.~그 결정에는 추가 비용이 따를 수 있다.|Equal outcomes do not entail identical processes.~같은 결과가 반드시 같은 과정을 뜻하지는 않는다.
presuppose|논의에 앞서 참이라고 전제하다|assume|The question appears to presuppose that the policy failed.~질문은 정책이 실패했다고 전제하는 듯하다.|Do not presuppose the conclusion you are trying to establish.~입증하려는 결론을 미리 전제하지 마라.
stipulate|조건이나 규칙을 명시하여 정하다|specify|The instructions stipulate a minimum sample size.~지침은 최소 표본 크기를 명시한다.|The agreement will stipulate each party's responsibilities.~협약은 각 당사자의 책임을 정할 것이다.
posit|논의를 위해 어떤 것이 존재하거나 참이라고 제시하다|propose|The theory will posit a relationship between the two factors.~이론은 두 요인 사이의 관계를 가정해 제시할 것이다.|We need not posit an invisible cause to explain this pattern.~이 양상을 설명하려고 보이지 않는 원인을 반드시 가정할 필요는 없다.
postulate|추론의 출발점으로 가정하다|assume|The model will postulate a constant rate of change.~모형은 일정한 변화율을 가정할 것이다.|Scientists may postulate an entity before observing it directly.~과학자는 어떤 대상을 직접 관찰하기 전에 가정할 수 있다.
hypothesize|검증할 수 있는 가설을 세우다||We hypothesize that the effect depends on task difficulty.~우리는 효과가 과제 난이도에 달려 있다고 가정한다.|The researchers hypothesize a different mechanism.~연구자들은 다른 작용 원리를 가설로 세운다.
generalize|일부 사례의 결론을 더 넓은 범위로 넓히다||Do not generalize from a single unusual case.~특이한 사례 하나로 일반화하지 마라.|The findings may not generalize to younger students.~결과는 더 어린 학생들에게 일반화되지 않을 수 있다.
quantify|양이나 정도를 수치로 나타내다|measure|The study attempts to quantify the delay.~연구는 지연을 수치로 나타내려 한다.|It is difficult to quantify every aspect of artistic value.~예술적 가치의 모든 면을 수량화하기는 어렵다.
qualify|주장의 범위에 조건을 달아 한정하다||The final paragraph will qualify the earlier conclusion.~마지막 문단은 앞선 결론에 조건을 붙일 것이다.|We should qualify the claim because the evidence is limited.~근거가 제한적이므로 주장의 범위를 한정해야 한다.
categorize|공통점에 따라 범주로 나누다|classify|Categorize the responses by their main concern.~주요 관심사에 따라 응답을 분류해라.|The software can categorize short documents.~소프트웨어는 짧은 문서를 분류할 수 있다.
classify|기준에 따라 종류를 나누다|categorize|We classify the samples by composition.~우리는 시료를 성분별로 분류한다.|Explain the rule used to classify each case.~각 사례를 분류하는 데 쓴 규칙을 설명해라.
characterize|주요 특징을 묘사하거나 규정하다|describe|The author will characterize the period as one of transition.~저자는 그 시기를 전환기로 묘사할 것이다.|Several features characterize this approach.~여러 특징이 이 접근법을 규정한다.
specify|세부 내용을 분명하게 명시하다|state|Specify the units used in the table.~표에 사용한 단위를 명시해라.|The protocol must specify the stopping rule.~절차서는 중단 규칙을 명시해야 한다.
verify|사실이나 정확성을 확인하다|check|Verify the quotation against the original text.~인용을 원문과 대조해 확인해라.|A second measurement can help verify the reading.~두 번째 측정은 측정값을 확인하는 데 도움이 될 수 있다.
validate|목적에 맞게 작동하거나 타당한지 검증하다||The team used new data to validate the model.~팀은 새 자료로 모형을 검증했다.|We must validate the instrument before using it in a different population.~다른 모집단에 쓰기 전에 측정 도구를 검증해야 한다.
invalidate|유효하거나 타당하지 않게 만들다||A recording error can invalidate the comparison.~기록 오류는 비교의 타당성을 무너뜨릴 수 있다.|The exception does not invalidate the narrower claim.~그 예외가 더 좁은 주장을 무효로 하지는 않는다.
falsify|틀렸음을 입증하다; 자료를 조작하다||A counterexample may falsify the proposed rule.~반례는 제안한 규칙이 틀렸음을 보여줄 수 있다.|Researchers must never falsify their data.~연구자는 자료를 조작해서는 안 된다.
converge|서로 가까워지거나 한 방향으로 모이다||The estimates converge as more data are added.~자료를 더하면 추정값들이 수렴한다.|Several lines of evidence converge on the same explanation.~여러 근거가 같은 설명으로 모인다.
diverge|방향이나 결과가 서로 벌어지다|differ|The two forecasts diverge after the fifth year.~두 예측은 5년 차 이후에 갈라진다.|Opinions diverge on the meaning of the final scene.~마지막 장면의 의미에 대한 의견은 갈린다.
mitigate|문제나 피해의 정도를 줄이다|alleviate|Better drainage can mitigate flood damage.~더 나은 배수는 홍수 피해를 줄일 수 있다.|The policy aims to mitigate the effect on small firms.~정책은 소기업에 미치는 영향을 완화하려 한다.
exacerbate|문제나 나쁜 상태를 더 심하게 하다|worsen|Poor communication can exacerbate uncertainty.~부족한 소통은 불확실성을 키울 수 있다.|The shortage may exacerbate existing inequalities.~부족은 기존 불평등을 악화시킬 수 있다.
facilitate|어떤 일이 더 쉽게 이루어지도록 돕다|enable|Clear labels facilitate comparison.~분명한 표시는 비교를 쉽게 한다.|The new schedule will facilitate cooperation between teams.~새 일정은 팀 사이의 협력을 도울 것이다.
inhibit|과정이나 행동을 억제하다|restrain|Excessive heat can inhibit the reaction under these conditions.~이 조건에서는 과도한 열이 반응을 억제할 수 있다.|Fear of criticism may inhibit participation.~비판에 대한 두려움은 참여를 억제할 수 있다.
constrain|선택이나 행동의 범위를 제한하다|limit|Limited resources constrain the available options.~한정된 자원은 가능한 선택지를 제한한다.|The evidence should constrain our interpretation.~근거는 해석의 범위를 제한해야 한다.
sustain|어떤 상태나 활동을 계속 유지하다|maintain|The team needs time to sustain the new routine.~팀이 새 습관을 유지하려면 시간이 필요하다.|These resources cannot sustain unlimited growth.~이 자원으로 무한한 성장을 유지할 수는 없다.
undermine|기반이나 신뢰를 약화시키다|weaken|Repeated errors can undermine trust in the data.~반복되는 오류는 자료에 대한 신뢰를 약화시킬 수 있다.|The finding may undermine one assumption of the model.~그 발견은 모형의 한 가정을 약화시킬 수 있다.
reinforce|이미 있는 생각이나 구조를 더 강하게 하다|strengthen|The additional evidence helps reinforce the argument.~추가 근거는 논증을 강화하는 데 도움이 된다.|Repeated practice can reinforce a useful habit.~반복 연습은 유익한 습관을 강화할 수 있다.
consolidate|여러 부분을 합치거나 기반을 단단하게 하다|unify|The report will consolidate information from five offices.~보고서는 다섯 사무실의 정보를 합칠 것이다.|Review sessions help consolidate learning.~복습 시간은 학습을 단단히 하는 데 도움이 된다.
supplement|부족한 부분을 덧붙여 보충하다|add to|Interviews supplement the numerical data.~면담은 수치 자료를 보충한다.|The diagram can supplement the written explanation.~도표는 글로 된 설명을 보충할 수 있다.
complement|서로 부족한 부분을 채워 완성도를 높이다||The two methods complement each other.~두 방법은 서로 보완한다.|Practical exercises complement the lectures.~실습은 강의를 보완한다.
substitute|다른 대상을 대신 사용하다|replace|We cannot substitute opinion for evidence.~의견으로 근거를 대신할 수는 없다.|Substitute the measured value into the equation.~측정한 값을 식에 대입해라.
supersede|새로운 것이 이전 것을 대신하다|replace|The revised guidelines will supersede the old version.~수정 지침이 이전 판을 대체할 것이다.|A new explanation may supersede an earlier model.~새 설명이 이전 모형을 대신할 수 있다.
precede|시간이나 순서상 앞서다|come before|Planning should precede data collection.~계획은 자료 수집보다 먼저 이루어져야 한다.|A cause must precede its effect in the proposed sequence.~제안된 순서에서 원인은 결과보다 앞서야 한다.
coincide|시간이나 위치가 일치하다||The two events happen to coincide.~두 사건은 우연히 같은 시기에 일어난다.|A price increase may coincide with a change in demand.~가격 상승은 수요 변화와 동시에 나타날 수 있다.
coexist|서로 다른 것들이 함께 존재하다||Several interpretations can coexist.~여러 해석이 함께 존재할 수 있다.|Old and new practices often coexist during a transition.~전환기에는 옛 관행과 새 관행이 함께 존재하는 경우가 많다.
correspond|서로 맞거나 대응하다|match|The symbols correspond to different categories.~기호는 서로 다른 범주에 대응한다.|The description does not correspond to the observed result.~설명은 관측 결과와 일치하지 않는다.
contrast|차이를 드러내어 비교하다|compare|Contrast the two explanations before choosing one.~하나를 고르기 전에 두 설명의 차이를 비교해라.|The photographs contrast urban and rural landscapes.~사진들은 도시와 농촌 풍경을 대비한다.
juxtapose|비교하기 위해 나란히 놓다||The exhibition will juxtapose early and later works.~전시는 초기 작품과 후기 작품을 나란히 놓을 것이다.|Juxtapose the two passages to identify a change in tone.~두 구절을 나란히 놓고 어조의 변화를 찾아라.
overlap|범위나 영역의 일부가 겹치다||The two categories overlap in some cases.~두 범주는 일부 사례에서 겹친다.|Their responsibilities overlap during emergency planning.~비상 계획 중에는 그들의 책임이 겹친다.
encompass|넓은 범위의 것을 포함하다|include|The review will encompass several competing theories.~검토는 여러 경쟁 이론을 포함할 것이다.|The term can encompass both formal and informal learning.~그 용어는 정규 학습과 비정규 학습을 모두 포함할 수 있다.
comprise|여러 부분으로 이루어지다, 전체를 구성하다|consist of|The collection will comprise letters and photographs.~자료집은 편지와 사진으로 이루어질 것이다.|Five chapters comprise the main report.~다섯 장이 본 보고서를 구성한다.
constitute|일부가 모여 전체가 되거나 무엇에 해당하다|form|These records constitute an important source of evidence.~이 기록들은 중요한 근거 자료를 이룬다.|A disagreement does not necessarily constitute a contradiction.~의견 차이가 반드시 논리적 모순에 해당하지는 않는다.
disseminate|정보나 생각을 널리 퍼뜨리다|spread|The project will disseminate its findings through public workshops.~사업은 공개 워크숍을 통해 결과를 널리 알릴 것이다.|Libraries help disseminate reliable information.~도서관은 신뢰할 수 있는 정보를 퍼뜨리는 데 도움이 된다.
propagate|파동·정보·생물 등을 퍼뜨리다||A disturbance can propagate through the medium.~교란은 매질을 통해 퍼질 수 있다.|The network may propagate an incorrect update.~망은 잘못된 갱신 정보를 전파할 수 있다.
transmit|신호나 정보를 전달하다|send|The device will transmit the measurement to a receiver.~장치는 측정값을 수신기로 전송할 것이다.|Written records transmit knowledge across generations.~문자 기록은 세대를 넘어 지식을 전달한다.
transform|형태나 성질을 크게 바꾸다|convert|The process can transform raw materials into useful products.~그 과정은 원료를 유용한 제품으로 바꿀 수 있다.|New evidence can transform our understanding of an event.~새 근거는 사건에 대한 이해를 크게 바꿀 수 있다.
modify|일부를 고쳐 바꾸다|adjust|Modify the procedure when the conditions change.~조건이 달라지면 절차를 수정해라.|The authors will modify their conclusion in light of new evidence.~저자들은 새 근거를 고려해 결론을 수정할 것이다.
manipulate|조건이나 변수를 의도적으로 조절하다||Researchers manipulate one variable while holding others constant.~연구자들은 다른 변수를 일정하게 두고 하나의 변수를 조작한다.|Do not manipulate the graph to hide an inconvenient pattern.~불편한 양상을 감추려고 그래프를 조작하지 마라.
intervene|진행 중인 과정에 개입하다||The observer should not intervene during the task.~관찰자는 과제 수행 중에 개입해서는 안 된다.|The policy allows authorities to intervene under specified conditions.~정책은 정해진 조건에서 당국이 개입할 수 있게 한다.
mediate|사이에서 영향을 전달하거나 갈등을 중재하다||Social networks may mediate the spread of information.~사회관계망은 정보의 확산을 매개할 수 있다.|A neutral facilitator can mediate the disagreement.~중립적인 진행자는 의견 충돌을 중재할 수 있다.
moderate|효과의 크기를 조절하거나 강도를 낮추다||Prior experience may moderate the effect of training.~사전 경험은 훈련 효과의 크기를 조절할 수 있다.|The chair will moderate the discussion.~의장이 토론을 진행할 것이다.
calibrate|측정 기기의 기준을 맞추다||Calibrate the scale before collecting measurements.~측정하기 전에 저울을 교정해라.|The technician used a reference signal to calibrate the sensor.~기술자는 센서를 교정하려고 기준 신호를 사용했다.
encode|정보를 일정한 기호나 형식으로 바꾸다||The program will encode the text as numbers.~프로그램은 글을 숫자로 부호화할 것이다.|Cells encode information in molecular sequences.~세포는 분자 서열에 정보를 담는다.
decode|부호화된 정보의 뜻을 풀다||The receiver must decode the incoming signal.~수신기는 들어오는 신호를 해독해야 한다.|Readers use context to decode unfamiliar expressions.~독자는 낯선 표현을 이해하기 위해 맥락을 사용한다.
enumerate|항목을 하나씩 열거하다|list|Enumerate the assumptions before beginning the proof.~증명 전에 가정을 하나씩 열거해라.|The appendix will enumerate all included studies.~부록은 포함된 모든 연구를 열거할 것이다.
interpolate|알려진 값 사이의 값을 추정하다||We interpolate between the two measured points.~우리는 측정한 두 점 사이의 값을 추정한다.|The software can interpolate a missing frame.~소프트웨어는 빠진 화면을 보간할 수 있다.
extrapolate|관측 범위를 넘어 값을 추정하다||Do not extrapolate far beyond the available data.~있는 자료의 범위를 크게 넘어 추정하지 마라.|The model will extrapolate the trend for one additional year.~모형은 추세를 1년 더 연장해 추정할 것이다.
tentative|확정되지 않고 잠정적인|provisional|The conclusion remains tentative.~결론은 여전히 잠정적이다.|We made a tentative classification of the new samples.~우리는 새 시료를 잠정적으로 분류했다.
provisional|나중에 바뀔 수 있도록 임시로 정한|temporary|The figures are provisional and may be revised.~수치는 잠정적이며 수정될 수 있다.|The committee reached a provisional agreement.~위원회는 잠정 합의에 도달했다.
preliminary|본격적인 것에 앞선 예비 단계의|initial|The preliminary analysis revealed a possible error.~예비 분석은 오류 가능성을 드러냈다.|These are preliminary findings, not final conclusions.~이것은 예비 결과이며 최종 결론이 아니다.
subsequent|시간이나 순서상 뒤에 오는|later|Subsequent experiments used a different method.~후속 실험들은 다른 방법을 사용했다.|The initial choice influenced subsequent decisions.~처음 선택은 이후 결정에 영향을 주었다.
simultaneous|둘 이상의 일이 같은 시간에 일어나는|concurrent|The system records simultaneous measurements.~시스템은 동시에 이루어지는 측정을 기록한다.|Simultaneous changes make individual effects harder to separate.~동시 변화는 개별 효과를 나누기 어렵게 한다.
successive|차례차례 이어지는|consecutive|The pattern appeared in three successive trials.~그 양상은 연속된 세 시행에서 나타났다.|Each successive version corrected an earlier weakness.~각 후속 판은 이전의 약점을 고쳤다.
incremental|작은 단계로 조금씩 더해지는|gradual|The team made incremental improvements.~팀은 점진적인 개선을 이루었다.|Incremental change can accumulate over a long period.~작은 변화는 오랜 기간 쌓일 수 있다.
cumulative|시간이 지나며 쌓여 커지는||The graph shows the cumulative total.~그래프는 누적 합계를 보여준다.|The cumulative effect was larger than each single change.~누적 효과는 각각의 단일 변화보다 컸다.
prevalent|특정 집단이나 시기에 널리 퍼진|common|The practice was prevalent in the region.~그 관행은 지역에 널리 퍼져 있었다.|A prevalent belief is not necessarily correct.~널리 퍼진 믿음이 반드시 옳은 것은 아니다.
pervasive|곳곳에 광범위하게 스며든|widespread|The report describes pervasive uncertainty.~보고서는 전반적으로 퍼진 불확실성을 묘사한다.|The theme is pervasive throughout the novel.~주제는 소설 전체에 스며 있다.
salient|특히 눈에 띄거나 중요한|prominent|The summary identifies the salient features.~요약은 두드러진 특징을 짚는다.|A visually salient detail can attract attention.~시각적으로 두드러지는 세부 요소는 주의를 끌 수 있다.
pertinent|현재 논의와 직접 관련된|relevant|The reviewer requested more pertinent evidence.~검토자는 더 관련성 있는 근거를 요청했다.|That example is pertinent to the question.~그 예시는 질문과 관련이 있다.
relevant|문제나 주제와 관련이 있는|pertinent|Only relevant records were included.~관련 있는 기록만 포함되었다.|Explain why the historical context is relevant.~역사적 맥락이 왜 관련 있는지 설명해라.
arbitrary|뚜렷한 원칙 없이 임의로 정한||An arbitrary cutoff can change the apparent pattern.~임의적인 기준값은 겉으로 드러나는 양상을 바꿀 수 있다.|The numbering system is arbitrary but consistent.~번호 체계는 임의적이지만 일관된다.
contingent|다른 조건에 따라 달라지는|dependent|The outcome is contingent on the initial conditions.~결과는 초기 조건에 달려 있다.|The agreement is contingent on further review.~합의는 추가 검토를 조건으로 한다.
conditional|특정 조건이 충족될 때 성립하는||The statement expresses a conditional relationship.~진술은 조건부 관계를 나타낸다.|The approval is conditional on completion of the inspection.~승인은 검사 완료를 조건으로 한다.
indispensable|없어서는 안 되는|essential|Careful source checking is indispensable to this project.~주의 깊은 출처 확인은 이 사업에 필수적이다.|The index is an indispensable guide to the archive.~색인은 기록 보관소의 필수 안내 자료이다.
sufficient|목적이나 조건을 충족하기에 충분한|adequate|The evidence is not sufficient to support that conclusion.~그 근거는 결론을 지지하기에 충분하지 않다.|A sufficient condition guarantees the result under the stated assumptions.~충분조건은 명시한 가정 아래에서 결과를 보장한다.
necessary|반드시 필요하지만 그것만으로 충분하지 않을 수 있는|required|A necessary condition must hold if the result is true.~결과가 참이라면 필요조건은 성립해야 한다.|The additional measurement is necessary for a fair comparison.~공정한 비교를 위해 추가 측정이 필요하다.
extrinsic|대상 자체가 아니라 외부에서 오는|external|The study compares intrinsic and extrinsic motivation.~연구는 내적 동기와 외적 동기를 비교한다.|The reward is an extrinsic incentive.~그 보상은 외적 유인이다.
innate|태어날 때부터 갖고 있는|inborn|The debate concerns whether the ability is innate.~논쟁은 그 능력이 타고난 것인지에 관한 것이다.|An innate tendency can still interact with experience.~선천적 성향도 경험과 상호작용할 수 있다.
latent|겉으로 드러나지 않고 숨어 있는|hidden|The model includes a latent variable.~모형에는 잠재 변수가 포함된다.|The conflict remained latent until conditions changed.~갈등은 조건이 바뀔 때까지 잠복해 있었다.
overt|겉으로 분명하게 드러난|open|The statement contains no overt criticism.~진술에는 노골적인 비판이 없다.|The analysis distinguishes overt behavior from private belief.~분석은 드러난 행동과 내면의 믿음을 구별한다.
tacit|말로 밝히지 않아도 알고 있거나 암묵적인|unspoken|Experienced workers often rely on tacit knowledge.~숙련 노동자는 암묵지에 의존하는 경우가 많다.|The group had a tacit agreement about the routine.~집단은 일과에 관해 암묵적인 합의를 가지고 있었다.
rigorous|기준과 논리를 엄격하고 철저하게 적용한|thorough|The claim requires rigorous testing.~그 주장에는 엄격한 검증이 필요하다.|A rigorous argument explains each logical step.~엄밀한 논증은 각 논리 단계를 설명한다.
`);
