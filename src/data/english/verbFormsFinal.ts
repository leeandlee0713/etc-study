import type {Topic} from '../../types';

export interface VerbFormsFinal {
  past: string;
  participle: string;
  third: string;
  ing: string;
}

/**
 * A reviewed whitelist of verb senses in the current vocabulary cards.
 * A word's existence in the forms table alone does not establish the part of
 * speech of a card: correct is an adjective in 기본단어 but a verb in 토익단어.
 * Mixed noun/verb cards are included only when their definition teaches a verb
 * sense. A cloze still needs its own sentence context to select that sense.
 * American regular spellings are used (canceled, learned).
 * lie is deliberately absent: 눕다 and 거짓말하다 have different past forms.
 */
export const verbVocabularyTitlesFinal: Readonly<Record<string, readonly string[]>> = {
  기본단어: `
accept add allow answer arrive ask avoid begin believe borrow break bring build buy
change choose clean close collect compare continue cook create decide describe discover
draw drink earn eat enjoy explain fall feel find finish follow forget give grow happen
help hold hope improve include invite join keep know learn leave lend listen live look
lose make meet move need notice open pay plan play prepare protect read receive remember
repair return save search seem sell send share show sit sleep speak spend stand stay stop
study suggest take teach tell think try understand use visit wait walk write
lock comb brush handle park store slow act agree appear apply argue attend belong breathe
call climb complain connect consider cost count cover cross cry cut dance deliver disagree
divide drop encourage enter expect fail feed fight fit fix fly guess hide hit hurry hurt
imagine introduce jump kick laugh lift marry miss offer order own dress tie suit face hand
rain snow
`.trim().split(/\s+/),
  토익단어: `
charge deposit document estimate recruit refund schedule accommodate achieve advertise apply
attach authorize cancel certify comply conduct confirm consent consult contribute coordinate
delay demonstrate designate ensure enroll exceed expand expire guarantee implement inspect
install notify obtain operate participate postpone purchase relocate renew require resolve
resume submit verify record request update volunteer welcome transfer leave commute upgrade
lease grant fund quote dispatch load damage repair measure adjust advise afford analyze
announce anticipate approve arrange assign assist attend calculate clarify combine compare
complete contact convert correct decrease determine distribute duplicate eliminate encourage
establish evaluate expedite forward gather handle identify increase inform maintain manage
monitor organize perform process provide recommend reduce refer replace retain revise select
reimburse
`.trim().split(/\s+/),
  전문단어: `
accelerate accumulate adapt allocate analyze approach approximate assess assume attribute
contradict deduce define derive emerge enhance evaluate evolve fluctuate generate infer
integrate interact interpret justify monitor optimize predict replicate retain simulate
estimate paraphrase operationalize distinguish differentiate elucidate substantiate corroborate
refute rebut reconcile scrutinize synthesize conceptualize contextualize formulate articulate
delineate exemplify illustrate signify entail presuppose stipulate posit postulate hypothesize
generalize quantify qualify categorize classify characterize specify verify validate invalidate
falsify converge diverge mitigate exacerbate facilitate inhibit constrain sustain undermine
reinforce consolidate supplement complement substitute supersede precede coincide coexist
correspond contrast juxtapose overlap encompass comprise constitute disseminate propagate
transmit transform modify manipulate intervene mediate moderate calibrate encode decode
enumerate interpolate extrapolate
`.trim().split(/\s+/),
};

const vocabularyVerbSetsFinal = Object.fromEntries(
  Object.entries(verbVocabularyTitlesFinal).map(([group, words]) => [group, new Set(words)]),
);

/** Checks the taught vocabulary sense, not merely whether English permits a verb. */
export function hasVerbSenseFinal(topic: Pick<Topic, 'subject' | 'section' | 'group' | 'title'>): boolean {
  return topic.subject === 'english' && topic.section === '영단어'
    && Boolean(vocabularyVerbSetsFinal[topic.group]?.has(topic.title.toLowerCase()));
}

// Stress is lexical information: a blanket CVC rule would produce such errors as
// "visitted", "inhibitted", "positted", and "enterred". Only reviewed stems double.
const doubledStemsFinal = new Set(`
begin drop fit forget hit infer overlap plan rebut refer sit stop submit transfer transmit
`.trim().split(/\s+/));

function regularFormsFinal(base: string): VerbFormsFinal {
  const consonantY = /[^aeiou]y$/.test(base);
  const doubled = doubledStemsFinal.has(base) ? base + base.slice(-1) : base;
  const past = consonantY ? base.slice(0, -1) + 'ied'
    : base.endsWith('e') ? base + 'd' : doubled + 'ed';
  const third = consonantY ? base.slice(0, -1) + 'ies'
    : /(?:s|x|z|ch|sh)$/.test(base) ? base + 'es' : base + 's';
  const ing = base.endsWith('ie') ? base.slice(0, -2) + 'ying'
    : /e$/.test(base) && !/(?:ee|ye|oe)$/.test(base) ? base.slice(0, -1) + 'ing'
    : doubled + 'ing';
  return {past, participle: past, third, ing};
}

// Irregular past / past participle. The regular function still supplies accurate
// -s and -ing forms, including beginning, forgetting, sitting, and hitting.
const irregularPastFinal: Readonly<Record<string, readonly [string, string]>> = {
  begin: ['began', 'begun'],
  break: ['broke', 'broken'],
  bring: ['brought', 'brought'],
  build: ['built', 'built'],
  buy: ['bought', 'bought'],
  choose: ['chose', 'chosen'],
  cost: ['cost', 'cost'],
  cut: ['cut', 'cut'],
  draw: ['drew', 'drawn'],
  drink: ['drank', 'drunk'],
  eat: ['ate', 'eaten'],
  fall: ['fell', 'fallen'],
  feed: ['fed', 'fed'],
  feel: ['felt', 'felt'],
  fight: ['fought', 'fought'],
  find: ['found', 'found'],
  fit: ['fit', 'fit'],
  fly: ['flew', 'flown'],
  forget: ['forgot', 'forgotten'],
  give: ['gave', 'given'],
  grow: ['grew', 'grown'],
  hide: ['hid', 'hidden'],
  hit: ['hit', 'hit'],
  hold: ['held', 'held'],
  hurt: ['hurt', 'hurt'],
  keep: ['kept', 'kept'],
  know: ['knew', 'known'],
  leave: ['left', 'left'],
  lend: ['lent', 'lent'],
  lose: ['lost', 'lost'],
  make: ['made', 'made'],
  meet: ['met', 'met'],
  pay: ['paid', 'paid'],
  read: ['read', 'read'],
  sell: ['sold', 'sold'],
  send: ['sent', 'sent'],
  show: ['showed', 'shown'],
  sit: ['sat', 'sat'],
  sleep: ['slept', 'slept'],
  speak: ['spoke', 'spoken'],
  spend: ['spent', 'spent'],
  stand: ['stood', 'stood'],
  take: ['took', 'taken'],
  teach: ['taught', 'taught'],
  tell: ['told', 'told'],
  think: ['thought', 'thought'],
  understand: ['understood', 'understood'],
  write: ['wrote', 'written'],
};

export const verbFormsFinal: Record<string, VerbFormsFinal> = Object.fromEntries(
  [...new Set(Object.values(verbVocabularyTitlesFinal).flat())].map(base => {
    const forms = regularFormsFinal(base);
    const irregular = irregularPastFinal[base];
    if (irregular) {
      forms.past = irregular[0];
      forms.participle = irregular[1];
    }
    // cut ends in one consonant although its past tense does not add -ed.
    if (base === 'cut') forms.ing = 'cutting';
    return [base, forms];
  }),
);

export const verbFormsReferencesFinal = [
  {title: 'Cambridge English Grammar Today · Spelling and verb forms', url: 'https://dictionary.cambridge.org/grammar/british-grammar/spelling-and-verb-forms'},
  {title: 'Cambridge English Grammar Today · Verbs: basic forms', url: 'https://dictionary.cambridge.org/grammar/british-grammar/verbs-forms'},
  {title: 'British Council · Irregular verbs', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/irregular-verbs'},
] as const;
