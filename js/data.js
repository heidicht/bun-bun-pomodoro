export const BISCUIT_SETS = {
  pretzel: {
    id: 'pretzel',
    name: 'Pretzel Biscuits',
    zhName: '蝴蝶餅乾',
    icon: '🥨',
    tagline: 'Crunchy golden twists with cozy bakery glazes',
    items: [
      { id: 'pretzel_salted', name: 'Classic Salted Pretzel', icon: '🥨', rarity: 'common', color: '#d99b52' },
      { id: 'pretzel_choco', name: 'Chocolate-Dipped Pretzel', icon: '🍫', rarity: 'common', color: '#7c4a32' },
      { id: 'pretzel_matcha', name: 'Matcha Glaze Pretzel', icon: '🍵', rarity: 'common', color: '#7da868' },
      { id: 'pretzel_cinnamon', name: 'Cinnamon Sugar Pretzel', icon: '✨', rarity: 'common', color: '#c47b47' },
      { id: 'pretzel_berry', name: 'Strawberry Cream Pretzel', icon: '🍓', rarity: 'common', color: '#e67e9c' },
      { id: 'pretzel_honey', name: 'Honey Butter Twist', icon: '🍯', rarity: 'common', color: '#e3ad42' },
      { id: 'pretzel_golden', name: 'Golden Crown Pretzel', icon: '👑', rarity: 'golden', color: '#f5b82e' }
    ]
  },
  animal: {
    id: 'animal',
    name: 'Animal Biscuits',
    zhName: '愉快動物餅',
    icon: '🦁',
    tagline: 'Tabekko-style crispy animals stamped with words',
    items: [
      { id: 'animal_rabbit', name: 'Butter Rabbit', icon: '🐰', rarity: 'common', color: '#e8a2b2' },
      { id: 'animal_bear', name: 'Honey Bear', icon: '🐻', rarity: 'common', color: '#c68b59' },
      { id: 'animal_lion', name: 'Cinnamon Lion', icon: '🦁', rarity: 'common', color: '#d99642' },
      { id: 'animal_penguin', name: 'Milk Penguin', icon: '🐧', rarity: 'common', color: '#7b98b8' },
      { id: 'animal_cat', name: 'Strawberry Cat', icon: '🐱', rarity: 'common', color: '#e895a8' },
      { id: 'animal_fox', name: 'Maple Fox', icon: '🦊', rarity: 'common', color: '#d97a41' },
      { id: 'animal_owl', name: 'Cocoa Owl', icon: '🦉', rarity: 'common', color: '#8f6b53' },
      { id: 'animal_whale', name: 'Sea-Salt Whale', icon: '🐳', rarity: 'common', color: '#6ba3c4' },
      { id: 'animal_golden', name: 'Golden Crown Rabbit', icon: '👑', rarity: 'golden', color: '#f5b82e' }
    ]
  },
  alphabet: {
    id: 'alphabet',
    name: 'Alphabet Biscuits',
    zhName: '字母餅乾',
    icon: '🔤',
    tagline: 'Crunchy A–Z butter letters paired with matching vocab',
    items: [
      ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(ch => ({
        id: `alpha_${ch.toLowerCase()}`,
        name: `Letter ${ch} Biscuit`,
        icon: ch,
        letter: ch,
        rarity: 'common',
        color: '#d99e5b'
      })),
      { id: 'alpha_golden', name: 'Golden Star Letter', icon: '⭐', rarity: 'golden', color: '#f5b82e' }
    ]
  },
  plain: {
    id: 'plain',
    name: 'Plain Biscuits',
    zhName: '原味奶油餅乾',
    icon: '🍪',
    tagline: 'Timeless minimalist butter & honey tea biscuits',
    items: [
      { id: 'plain_round', name: 'Classic Butter Round', icon: '🍪', rarity: 'common', color: '#d49d62' },
      { id: 'plain_scallop', name: 'Honey Scallop', icon: '🌼', rarity: 'common', color: '#e2b15b' },
      { id: 'plain_heart', name: 'Vanilla Heart', icon: '💛', rarity: 'common', color: '#e5be67' },
      { id: 'plain_star', name: 'Milk Star', icon: '🌟', rarity: 'common', color: '#d9b25f' },
      { id: 'plain_cocoa', name: 'Cocoa Square', icon: '🟫', rarity: 'common', color: '#8a5a44' },
      { id: 'plain_maple', name: 'Maple Leaf Crisp', icon: '🍁', rarity: 'common', color: '#c97642' },
      { id: 'plain_golden', name: 'Golden Butter Crown', icon: '👑', rarity: 'golden', color: '#f5b82e' }
    ]
  }
};

export const VOCAB_LEVELS = [
  { id: 'A2', label: 'CEFR A2', desc: 'Everyday foundations' },
  { id: 'B1', label: 'CEFR B1', desc: 'Independent daily English' },
  { id: 'B2', label: 'CEFR B2', desc: 'Upper-intermediate fluency' },
  { id: 'C1', label: 'CEFR C1', desc: 'Advanced precision' },
  { id: 'C2', label: 'CEFR C2', desc: 'Mastery & nuance' },
  { id: 'Business', label: 'Business', desc: 'Workplace & strategy' }
];

export const VOCAB_BANK = {
  A2: [
    { id: 'a2_steady', word: 'steady', pos: 'adj.', en: 'firm, regular, and not changing suddenly', zh: '穩定的、持續的', hook: 'Steady 15-minute sprints beat chaotic all-nighters every time!' },
    { id: 'a2_tidy', word: 'tidy', pos: 'adj.', en: 'neat and arranged in good order', zh: '整潔的', hook: 'A tidy desk leaves zero excuses for your eyes to wander.' },
    { id: 'a2_curious', word: 'curious', pos: 'adj.', en: 'eager to know or learn something', zh: '好奇的', hook: 'Stay curious, not distracted—there is a sharp difference!' },
    { id: 'a2_gentle', word: 'gentle', pos: 'adj.', en: 'calm, kind, and soft in manner', zh: '溫柔的、輕柔的', hook: 'Like my gentle overtime chime—zero jumpscares allowed.' },
    { id: 'a2_habit', word: 'habit', pos: 'n.', en: 'something you do regularly, often automatically', zh: '習慣', hook: 'Focus is a habit, not a magical mood you wait for.' },
    { id: 'a2_reward', word: 'reward', pos: 'n.', en: 'something given in return for good effort', zh: '獎勵', hook: 'Finish the timer, earn the biscuit—classic positive reinforcement!' },
    { id: 'a2_patient', word: 'patient', pos: 'adj.', en: 'able to wait calmly without getting annoyed', zh: '有耐心的', hook: 'Be patient with progress, impatient with excuses.' },
    { id: 'a2_bright', word: 'bright', pos: 'adj.', en: 'intelligent, lively, or filled with light', zh: '聰明的、明亮的', hook: 'Bright minds still need a timer to stay on track!' }
  ],
  B1: [
    { id: 'b1_momentum', word: 'momentum', pos: 'n.', en: 'the strength or force that keeps something moving forward', zh: '動力、勢頭', hook: 'Starting is the hardest part; momentum carries the rest.' },
    { id: 'b1_consistent', word: 'consistent', pos: 'adj.', en: 'acting or done in the same reliable way over time', zh: '一貫的、穩定的', hook: 'Consistent small wins crush random bursts of motivation.' },
    { id: 'b1_clarify', word: 'clarify', pos: 'v.', en: 'to make an idea or statement clearer and easier to understand', zh: '釐清、說明白', hook: 'When you feel stuck, clarify the very next tiny step.' },
    { id: 'b1_distract', word: 'distract', pos: 'v.', en: 'to pull someone’s attention away from what they are doing', zh: '使分心', hook: 'That is literally why I lock my poke buttons during focus time!' },
    { id: 'b1_prioritize', word: 'prioritize', pos: 'v.', en: 'to decide which tasks are most important and do them first', zh: '排列優先次序', hook: 'If everything is urgent, nothing is prioritized. Pick ONE.' },
    { id: 'b1_accomplish', word: 'accomplish', pos: 'v.', en: 'to succeed in finishing something after effort', zh: '完成、達成', hook: 'Another session accomplished—here, crunch this biscuit!' },
    { id: 'b1_hesitate', word: 'hesitate', pos: 'v.', en: 'to pause before doing something because you feel unsure', zh: '猶豫', hook: 'Stop hesitating on the start button—15 minutes is painless.' },
    { id: 'b1_resilient', word: 'resilient', pos: 'adj.', en: 'able to recover quickly from difficulties', zh: '有韌性的', hook: 'Quit a timer early? Be resilient—shake it off and go again.' }
  ],
  B2: [
    { id: 'b2_diligent', word: 'diligent', pos: 'adj.', en: 'showing careful, persistent effort in your work', zh: '勤奮細心的', hook: 'Diligent bunnies double-check their facts before speaking.' },
    { id: 'b2_pragmatic', word: 'pragmatic', pos: 'adj.', en: 'dealing with problems sensibly and realistically', zh: '務實的', hook: 'A pragmatic plan beats a fantasy perfectionist schedule.' },
    { id: 'b2_scrutinize', word: 'scrutinize', pos: 'v.', en: 'to examine something very carefully and critically', zh: '仔細審查', hook: 'My literal full-time job as your 25cm Red Team rabbit.' },
    { id: 'b2_tangible', word: 'tangible', pos: 'adj.', en: 'real and clear enough to be seen, touched, or measured', zh: '切實可見的', hook: 'Turn vague goals into tangible 25-minute outputs.' },
    { id: 'b2_lucid', word: 'lucid', pos: 'adj.', en: 'expressed clearly and easy to understand', zh: '清晰明瞭的', hook: 'Short rests keep your thinking lucid instead of foggy.' },
    { id: 'b2_persevere', word: 'persevere', pos: 'v.', en: 'to keep trying to achieve something despite difficulty', zh: '堅持不懈', hook: 'Persevere through the first 5 minutes—flow follows.' },
    { id: 'b2_alleviate', word: 'alleviate', pos: 'v.', en: 'to make pain, stress, or difficulty less severe', zh: '緩解、減輕', hook: 'Breaking a scary task into 15 minutes alleviates dread fast.' },
    { id: 'b2_coherent', word: 'coherent', pos: 'adj.', en: 'logical, well-organized, and easy to follow', zh: '連貫有條理的', hook: 'No rambling—keep your argument crisp and coherent!' }
  ],
  C1: [
    { id: 'c1_audacious', word: 'audacious', pos: 'adj.', en: 'showing a bold willingness to take surprising risks', zh: '大膽無畏的', hook: 'Audacious goals are great—provided your execution plan holds up.' },
    { id: 'c1_meticulous', word: 'meticulous', pos: 'adj.', en: 'showing extreme care and precision about every detail', zh: '一絲不苟的', hook: 'Meticulous craftsmanship—like keeping dev tools out of production!' },
    { id: 'c1_tenacious', word: 'tenacious', pos: 'adj.', en: 'holding firmly to a purpose and refusing to give up', zh: '頑強執著的', hook: 'Be tenacious about the goal, flexible about the route.' },
    { id: 'c1_ephemeral', word: 'ephemeral', pos: 'adj.', en: 'lasting for only a very short time', zh: '短暫的、轉瞬即逝的', hook: 'Motivation is ephemeral; systems and timers are durable.' },
    { id: 'c1_rigorous', word: 'rigorous', pos: 'adj.', en: 'extremely thorough, accurate, and strict', zh: '嚴謹的', hook: 'Cute pink plush outside, rigorous logic engine inside.' },
    { id: 'c1_cogent', word: 'cogent', pos: 'adj.', en: 'clear, logical, and convincingly argued', zh: '有說服力的', hook: 'Give me one cogent reason before you open social media!' },
    { id: 'c1_mitigate', word: 'mitigate', pos: 'v.', en: 'to make something harmful or unpleasant less severe', zh: '減輕、緩解風險', hook: 'Hiding my poke zones during focus mitigates temptation.' },
    { id: 'c1_candor', word: 'candor', pos: 'n.', en: 'the quality of being open, direct, and honest', zh: '坦率直言', hook: 'Zero sugar-coating—I deliver truth with 100% candor.' }
  ],
  C2: [
    { id: 'c2_perspicacious', word: 'perspicacious', pos: 'adj.', en: 'having a ready, sharp insight into complex things', zh: '洞察力敏銳的', hook: 'Spotting that cute animations can ruin focus? Very perspicacious.' },
    { id: 'c2_equanimity', word: 'equanimity', pos: 'n.', en: 'mental calmness and composure, especially under stress', zh: '從容鎮定', hook: 'Meet tight deadlines with equanimity—and a pretzel biscuit.' },
    { id: 'c2_fastidious', word: 'fastidious', pos: 'adj.', en: 'very attentive to accuracy, cleanliness, and fine detail', zh: '講究細節的', hook: 'I am fastidious about my satin ear bow and your evidence.' },
    { id: 'c2_indefatigable', word: 'indefatigable', pos: 'adj.', en: 'persisting tirelessly without losing energy', zh: '不知疲倦的', hook: 'Even indefatigable rabbits still take their 15-minute Big Rest!' },
    { id: 'c2_verisimilitude', word: 'verisimilitude', pos: 'n.', en: 'the appearance of being true or real', zh: '逼真感、真實性', hook: 'A claim needs actual evidence, not just verisimilitude.' },
    { id: 'c2_pellucid', word: 'pellucid', pos: 'adj.', en: 'translucently clear in style or meaning', zh: '清澈透明的、極清晰的', hook: 'Write with pellucid clarity—zero fluff allowed.' },
    { id: 'c2_alacrity', word: 'alacrity', pos: 'n.', en: 'brisk, cheerful readiness to act', zh: '欣然敏捷', hook: 'Claiming a Golden Pretzel with maximum alacrity!' },
    { id: 'c2_sagacious', word: 'sagacious', pos: 'adj.', en: 'having keen mental discernment and good judgment', zh: '睿智精明的', hook: 'Overtime flow mode instead of a jarring alarm? Sagacious design.' }
  ],
  Business: [
    { id: 'biz_bottleneck', word: 'bottleneck', pos: 'n.', en: 'a point of congestion that slows down an entire process', zh: '瓶頸、卡關點', hook: 'Find the single bottleneck before optimizing everything else.' },
    { id: 'biz_leverage', word: 'leverage', pos: 'v.', en: 'to use an existing advantage or resource to maximum effect', zh: '善用、發揮槓桿作用', hook: 'Leverage your best morning energy for the hardest task.' },
    { id: 'biz_deliverable', word: 'deliverable', pos: 'n.', en: 'a concrete, measurable output produced for a project', zh: '可交付成果', hook: 'Define the exact deliverable before you hit Start.' },
    { id: 'biz_tradeoff', word: 'trade-off', pos: 'n.', en: 'a balance achieved between two desirable but competing features', zh: '權衡取捨', hook: 'Every feature has a trade-off—minimalism wins during focus.' },
    { id: 'biz_cadence', word: 'cadence', pos: 'n.', en: 'a regular, predictable rhythm of recurring work or check-ins', zh: '節奏、頻率', hook: 'Four sprints and a Big Rest builds a sustainable work cadence.' },
    { id: 'biz_stakeholder', word: 'stakeholder', pos: 'n.', en: 'a person or group with an interest in the outcome of a project', zh: '利害關係人', hook: 'Future-You is the most important stakeholder of this session.' },
    { id: 'biz_scope', word: 'scope creep', pos: 'n.', en: 'uncontrolled expansion of a project beyond its original goals', zh: '需求蔓延', hook: 'Red Team warning: guard your sprint against scope creep!' },
    { id: 'biz_benchmark', word: 'benchmark', pos: 'n.', en: 'a standard or point of reference used to measure performance', zh: '基準、標竿', hook: 'Track your real focus minutes to set an honest benchmark.' }
  ]
};

export const POKE_QUIPS = {
  nose: [
    '*twitches nose* Hold on—do you have a peer-reviewed reason for that boop? 🧐',
    '*nose twitch!* My Twitch Protocol just fired on your break! 🔍',
    'Boop detected! Checking my mental archives for your motive... 📖',
    'Hey! That is my 25cm skepticism sensor you are poking! 🐰'
  ],
  'ear-l': [
    'Careful! Do not mess up my satin ear bow! 🎀',
    '*ear flops* My bow was clipped at an exact 15-degree angle! ✨',
    'Wiggle-wiggle! Left ear is officially ruffled! 🐰'
  ],
  'ear-r': [
    '*ear wiggle!* Floppy ears are sensitive radar dishes! 🐰',
    'Whoaaa, you made my right ear flop sideways! 🌸',
    'Stop tickling my velvet ear—I am trying to look dignified! 🎀'
  ],
  cheek: [
    'Aww... okay, cozy break-time cheek squishes are approved. 🌸✨',
    '*blushes* Flattery will not stop me from Red-Teaming your next sprint! 🎀',
    'Soft plushie recharge! You earned this break! 🍭'
  ],
  belly: [
    'Eek!! Ticklish belly! Watch out, I just ate a biscuit! 🥨✨',
    '*giggles* Squishy tummy alert! Stop, I am losing mentor dignity! 🐰',
    'Bouncy 25cm plush stuffing! 10/10 squish factor! 🌸'
  ],
  grumpy: [
    'HEY!! What is the hypothesis behind poking me this fast?! ⚖️',
    'Red Team audit: 0% resting, 100% harassing a pink rabbit! 🧐',
    'I am a rigorous 25cm mentor, NOT a stress ball! Present your evidence! 🐰',
    'Wiggling away to fact-check your poke frequency—statistically unhinged! 🔍'
  ]
};

/**
 * Draw a biscuit from the chosen set and pair it with a vocabulary word.
 * Prefers unlearned words at the chosen level before cycling.
 */
export function drawBiscuitReward({
  setId = 'pretzel',
  vocabLevel = 'B2',
  forceGolden = false,
  vocabLog = {},
  rng = Math.random
} = {}) {
  const set = BISCUIT_SETS[setId] || BISCUIT_SETS.pretzel;
  const normals = set.items.filter(i => i.rarity !== 'golden');
  const goldens = set.items.filter(i => i.rarity === 'golden');

  const isGolden = forceGolden || (goldens.length > 0 && rng() < 0.1);
  const pool = isGolden && goldens.length > 0 ? goldens : normals;
  const biscuit = pool[Math.floor(rng() * pool.length)];

  const levelWords = VOCAB_BANK[vocabLevel] || VOCAB_BANK.B2;
  const unseen = levelWords.filter(w => !vocabLog[w.id]);
  let wordPool = unseen.length > 0 ? unseen : levelWords;

  // For Alphabet set, try to match the letter if a word starts with it
  if (biscuit.letter) {
    const matching = wordPool.filter(w => w.word[0].toUpperCase() === biscuit.letter);
    if (matching.length > 0) wordPool = matching;
  }

  const vocab = wordPool[Math.floor(rng() * wordPool.length)];
  return {
    uid: `b_${Date.now()}_${Math.floor(rng() * 1e6)}`,
    setId: set.id,
    biscuitId: biscuit.id,
    name: biscuit.name,
    icon: biscuit.icon,
    rarity: biscuit.rarity,
    color: biscuit.color,
    vocabLevel: VOCAB_BANK[vocabLevel] ? vocabLevel : 'B2',
    vocab,
    earnedAt: Date.now()
  };
}
