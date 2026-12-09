/** Reviewed alternatives for verb cards whose narrow research field has too few verbs. */
export const researchClozeChoicesFinal:Record<string,{title:string;reason:string}[]>={
 'en-v2-specialized-paraphrase':[
  {title:'quantify',reason:'수량으로 나타낸다는 뜻입니다. 이 문장은 원래 뜻을 유지하며 자신의 말로 바꾸는 행동을 묻습니다.'},
  {title:'validate',reason:'타당성을 확인한다는 뜻입니다. 표현을 다른 말로 바꾸어 쓴다는 뜻은 아닙니다.'},
  {title:'replicate',reason:'연구나 절차를 반복해 재현한다는 뜻입니다. 문장이나 주장을 자신의 말로 바꾸는 행동과 다릅니다.'},
 ],
 'en-v2-specialized-operationalize':[
  {title:'paraphrase',reason:'다른 말로 바꾸어 표현한다는 뜻입니다. 개념을 관찰·측정할 규칙으로 정의하는 단계와 다릅니다.'},
  {title:'replicate',reason:'연구를 반복해 재현한다는 뜻입니다. 이 문장은 추상적 개념의 측정 방법을 정하는 단계입니다.'},
  {title:'falsify',reason:'주장을 반증하거나 자료를 조작한다는 뜻입니다. 측정 가능한 기준으로 정의한다는 뜻은 아닙니다.'},
 ],
};
