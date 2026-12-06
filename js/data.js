export const BISCUIT_SETS = {
  pretzel: {
    id: 'pretzel',
    name: 'Pretzel Biscuits',
    zhName: '蝴蝶餅乾',
    theme: 'Bakery, Café & Sensory',
    icon: '🥨',
    tagline: 'Bakery, café craft & delicious sensory words',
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
  plain: {
    id: 'plain',
    name: 'Plain Biscuits',
    zhName: '原味奶油餅乾',
    theme: 'Relaxing & Cozy Moods',
    icon: '🍪',
    tagline: 'Slow living, calm moods & gentle comfort words',
    items: [
      { id: 'plain_round', name: 'Classic Butter Round', icon: '🍪', rarity: 'common', color: '#d49d62' },
      { id: 'plain_scallop', name: 'Honey Scallop', icon: '🌼', rarity: 'common', color: '#e2b15b' },
      { id: 'plain_heart', name: 'Vanilla Heart', icon: '💛', rarity: 'common', color: '#e5be67' },
      { id: 'plain_star', name: 'Milk Star', icon: '🌟', rarity: 'common', color: '#d9b25f' },
      { id: 'plain_cocoa', name: 'Cocoa Square', icon: '🟫', rarity: 'common', color: '#8a5a44' },
      { id: 'plain_maple', name: 'Maple Leaf Crisp', icon: '🍁', rarity: 'common', color: '#c97642' },
      { id: 'plain_golden', name: 'Golden Butter Crown', icon: '👑', rarity: 'golden', color: '#f5b82e' }
    ]
  },
  animal: {
    id: 'animal',
    name: 'Animal Biscuits',
    zhName: '動物餅',
    theme: 'Animals & Nature',
    icon: '🦁',
    tagline: 'Wildlife, animal habits & nature vocabulary',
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
    theme: 'A–Z Letter Match',
    icon: '🔤',
    tagline: 'Every letter biscuit pairs with a matching A–Z word',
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

/**
 * Themed vocabulary banks:
 * - pretzel: Bakery, Café & Sensory
 * - plain: Relaxing & Cozy Moods
 * - animal: Animals & Nature
 */
export const THEMED_VOCAB = {
  pretzel: {
    A2: [
      { id: 'pr_a2_crisp', word: 'crisp', pos: 'adj.', en: 'pleasantly firm, dry, and crunchy when bitten', zh: '酥脆的', hook: 'Fresh out of the oven—crisp outside, soft inside!' },
      { id: 'pr_a2_brew', word: 'brew', pos: 'v.', en: 'to make coffee or tea by pouring hot water over it', zh: '沖泡、釀造', hook: 'Brew a warm drink before your next sprint.' },
      { id: 'pr_a2_crust', word: 'crust', pos: 'n.', en: 'the crisp brown outer layer of baked bread or pastry', zh: '麵包外皮、餅皮', hook: 'A golden crust means the oven timer worked!' },
      { id: 'pr_a2_sprinkle', word: 'sprinkle', pos: 'v.', en: 'to scatter small drops or bits lightly over something', zh: '撒上、點綴', hook: 'Sprinkle flaky sea salt over a warm pretzel.' },
      { id: 'pr_a2_whisk', word: 'whisk', pos: 'v.', en: 'to beat ingredients quickly to make them light and airy', zh: '攪拌、打發', hook: 'Whisk steadily—no shortcuts in baking or focus!' }
    ],
    B1: [
      { id: 'pr_b1_knead', word: 'knead', pos: 'v.', en: 'to press and fold dough repeatedly with your hands', zh: '揉麵團', hook: 'Good dough—and good skills—take patient kneading.' },
      { id: 'pr_b1_glaze', word: 'glaze', pos: 'n.', en: 'a smooth, shiny sweet or savory coating on pastry', zh: '糖霜、淋面', hook: 'Matcha glaze on a pretzel is pure bakery joy.' },
      { id: 'pr_b1_aroma', word: 'aroma', pos: 'n.', en: 'a pleasant, noticeable smell from food or coffee', zh: '香氣、芳香', hook: 'Follow the roasted coffee aroma straight to focus.' },
      { id: 'pr_b1_savory', word: 'savory', pos: 'adj.', en: 'salty or spicy in flavor rather than sweet', zh: '鹹香的', hook: 'Classic salted pretzels win the savory snack crown.' },
      { id: 'pr_b1_drizzle', word: 'drizzle', pos: 'v.', en: 'to pour a thin, light stream of liquid over food', zh: '細細淋上', hook: 'Drizzle honey lightly—balanced flavor, zero chaos.' }
    ],
    B2: [
      { id: 'pr_b2_artisan', word: 'artisan', pos: 'adj.', en: 'made in small batches with traditional skill and care', zh: '職人手作的', hook: 'Treat your work like artisan baking, not rushed fast food.' },
      { id: 'pr_b2_flaky', word: 'flaky', pos: 'adj.', en: 'breaking easily into thin, crisp, buttery layers', zh: '酥脆分層的', hook: 'Flaky is amazing for croissants, terrible for promises!' },
      { id: 'pr_b2_velvety', word: 'velvety', pos: 'adj.', en: 'richly smooth and soft in texture or taste', zh: '絲絨般滑順的', hook: 'Like velvety latte foam after a clean 25-minute sprint.' },
      { id: 'pr_b2_ambiance', word: 'ambiance', pos: 'n.', en: 'the warm mood, character, and atmosphere of a place', zh: '氛圍、情調', hook: 'A calm café ambiance helps your brain settle right in.' },
      { id: 'pr_b2_zest', word: 'zest', pos: 'n.', en: 'bright citrus peel flavor, or lively enthusiasm', zh: '柑橘皮屑；熱情', hook: 'Add a pinch of zest to keep afternoon study lively.' }
    ],
    C1: [
      { id: 'pr_c1_delectable', word: 'delectable', pos: 'adj.', en: 'exceptionally delicious and delightful to taste', zh: '極為美味的', hook: 'A delectable cinnamon pretzel earned fair and square.' },
      { id: 'pr_c1_connoisseur', word: 'connoisseur', pos: 'n.', en: 'an expert judge in matters of fine taste or craft', zh: '鑑賞家、行家', hook: 'You are officially a pretzel & vocabulary connoisseur.' },
      { id: 'pr_c1_leaven', word: 'leaven', pos: 'v.', en: 'to make dough rise, or to lighten something serious', zh: '使發酵；增添輕鬆感', hook: 'A 5-minute break leavens a heavy afternoon schedule.' },
      { id: 'pr_c1_caramelize', word: 'caramelize', pos: 'v.', en: 'to heat sugar slowly until rich, golden, and nutty', zh: '焦糖化', hook: 'Rushing burns it; steady heat makes it caramelize.' },
      { id: 'pr_c1_piquant', word: 'piquant', pos: 'adj.', en: 'pleasantly sharp, tangy, or stimulating to the palate', zh: '開胃帶微辛的；耐人尋味的', hook: 'A piquant honey-mustard twist wakes up sleepy taste buds.' }
    ],
    C2: [
      { id: 'pr_c2_gastronomy', word: 'gastronomy', pos: 'n.', en: 'the art and science of good eating and culinary craft', zh: '美食學、烹飪藝術', hook: 'Elevating snack breaks into high-level gastronomy.' },
      { id: 'pr_c2_effervescent', word: 'effervescent', pos: 'adj.', en: 'bubbly and fizzy like sparkling water, or vivacious', zh: '冒泡的；活力洋溢的', hook: 'Effervescent energy during rest, laser focus during work!' },
      { id: 'pr_c2_ambrosial', word: 'ambrosial', pos: 'adj.', en: 'exceptionally fragrant and delicious, worthy of legends', zh: '芬芳無比的、極品美味的', hook: 'Fresh butter pretzels smell positively ambrosial.' },
      { id: 'pr_c2_epicurean', word: 'epicurean', pos: 'adj.', en: 'devoted to refined pleasure in fine food and comfort', zh: '講究美食享受的', hook: 'An epicurean reward for finishing a 45-minute deep dive.' },
      { id: 'pr_c2_oleaginous', word: 'unctuous', pos: 'adj.', en: 'richly smooth and buttery in texture (or overly oily)', zh: '油潤豐腴的；油腔滑調的', hook: 'Great for rich ganache—never great for fake flattery!' }
    ],
    Business: [
      { id: 'pr_biz_boutique', word: 'boutique', pos: 'adj.', en: 'small, specialized, and focused on high-quality craft', zh: '精品小眾的', hook: 'A boutique focus tool beats a bloated all-in-one monster.' },
      { id: 'pr_biz_craftsmanship', word: 'craftsmanship', pos: 'n.', en: 'high skill and care shown in making something well', zh: '匠心工藝', hook: 'Clean details show real craftsmanship.' },
      { id: 'pr_biz_curate', word: 'curate', pos: 'v.', en: 'to carefully select and organize the best items', zh: '精心策選', hook: 'Curate your task list—three clear goals beat twenty vague ones.' },
      { id: 'pr_biz_hospitality', word: 'hospitality', pos: 'n.', en: 'warm, generous welcome and care for guests', zh: '款待之道、待客熱情', hook: 'Cozy café hospitality makes people want to return.' },
      { id: 'pr_biz_signature', word: 'signature', pos: 'adj.', en: 'distinctive and closely associated with a maker or brand', zh: '招牌的、標誌性的', hook: 'Find your signature work rhythm and protect it.' }
    ]
  },

  plain: {
    A2: [
      { id: 'pl_a2_calm', word: 'calm', pos: 'adj.', en: 'peaceful, quiet, and free from worry or rush', zh: '平靜的', hook: 'A calm breath resets a tangled mind in five seconds.' },
      { id: 'pl_a2_gentle', word: 'gentle', pos: 'adj.', en: 'soft, kind, and never harsh or sudden', zh: '溫柔的、輕柔的', hook: 'Like our gentle overtime chime—zero jumpscares allowed.' },
      { id: 'pl_a2_cozy', word: 'cozy', pos: 'adj.', en: 'warm, comfortable, and pleasantly snug', zh: '溫暖舒適的', hook: 'Plain butter biscuits + warm tea = peak cozy.' },
      { id: 'pl_a2_nap', word: 'nap', pos: 'n.', en: 'a short, refreshing sleep during the day', zh: '小睡、打盹', hook: 'A 15-minute power nap beats staring blankly at a screen.' },
      { id: 'pl_a2_peaceful', word: 'peaceful', pos: 'adj.', en: 'quiet, restful, and free from noise or stress', zh: '寧靜祥和的', hook: 'Keep your focus screen peaceful and clutter-free.' }
    ],
    B1: [
      { id: 'pl_b1_unwind', word: 'unwind', pos: 'v.', en: 'to relax and let go of tension after working hard', zh: '放鬆、卸下壓力', hook: 'Rest time exists so you actually unwind—no guilt!' },
      { id: 'pl_b1_soothe', word: 'soothe', pos: 'v.', en: 'to gently calm stress, tiredness, or discomfort', zh: '安撫、舒緩', hook: 'A warm biscuit break helps soothe a tired brain.' },
      { id: 'pl_b1_content', word: 'content', pos: 'adj.', en: 'quietly happy and satisfied with what you have', zh: '滿足安心的', hook: 'Finish one honest sprint and feel genuinely content.' },
      { id: 'pl_b1_harmony', word: 'harmony', pos: 'n.', en: 'a pleasing balance where parts fit together smoothly', zh: '和諧、平衡', hook: 'Work and rest belong in harmony, not at war.' },
      { id: 'pl_b1_refreshed', word: 'refreshed', pos: 'adj.', en: 'feeling rested and full of fresh energy again', zh: '精神煥發的', hook: 'Step away from your chair so you return refreshed.' }
    ],
    B2: [
      { id: 'pl_b2_serene', word: 'serene', pos: 'adj.', en: 'deeply calm, clear, and untroubled', zh: '寧靜澄明的', hook: 'A serene mind gets twice as much done with half the panic.' },
      { id: 'pl_b2_nostalgic', word: 'nostalgic', pos: 'adj.', en: 'feeling warm, bittersweet affection for past memories', zh: '懷舊的', hook: 'Classic butter biscuits have that sweet nostalgic charm.' },
      { id: 'pl_b2_tranquil', word: 'tranquil', pos: 'adj.', en: 'quiet, still, and undisturbed by chaos', zh: '靜謐安寧的', hook: 'Protect a tranquil corner for your deep work.' },
      { id: 'pl_b2_solace', word: 'solace', pos: 'n.', en: 'comfort and peace during a tiring or difficult moment', zh: '慰藉、安撫', hook: 'Small daily rituals offer quiet solace on busy days.' },
      { id: 'pl_b2_mellow', word: 'mellow', pos: 'adj.', en: 'soft, relaxed, and pleasantly unhurried', zh: '柔和放鬆的', hook: 'Keep a mellow pace—sprinting forever burns out fast.' }
    ],
    C1: [
      { id: 'pl_c1_wistful', word: 'wistful', pos: 'adj.', en: 'gently thoughtful with a touch of quiet longing', zh: '帶著淡淡悵惘的', hook: 'Watching golden sunset light through a café window feels wistful.' },
      { id: 'pl_c1_cathartic', word: 'cathartic', pos: 'adj.', en: 'providing strong emotional relief and release', zh: '宣洩療癒的', hook: 'Checking off that one dreaded task feels deeply cathartic!' },
      { id: 'pl_c1_repose', word: 'repose', pos: 'n.', en: 'a state of quiet rest, stillness, and composure', zh: '靜息、安寧', hook: 'Big Rest is your scheduled pocket of repose.' },
      { id: 'pl_c1_whimsical', word: 'whimsical', pos: 'adj.', en: 'playfully quaint, lighthearted, and full of gentle charm', zh: '俏皮奇趣的', hook: 'A biscuit-collecting study bunny is delightfully whimsical.' },
      { id: 'pl_c1_languid', word: 'languid', pos: 'adj.', en: 'pleasantly slow, relaxed, and unhurried', zh: '慵懶舒緩的', hook: 'Save the languid stretching for your 15-minute Big Rest!' }
    ],
    C2: [
      { id: 'pl_c2_equanimity', word: 'equanimity', pos: 'n.', en: 'steady mental calmness and composure under pressure', zh: '從容鎮定', hook: 'Meet tight deadlines with equanimity—and a butter biscuit.' },
      { id: 'pl_c2_halcyon', word: 'halcyon', pos: 'adj.', en: 'denoting a peaceful, golden, carefree time', zh: '寧靜美好的', hook: 'Enjoy these halcyon five minutes before the next sprint.' },
      { id: 'pl_c2_ataraxia', word: 'ataraxia', pos: 'n.', en: 'lucid, unshakable tranquility free from distress', zh: '心如止水、澄明無擾', hook: 'Focus Monk Mode: your shortcut to digital ataraxia.' },
      { id: 'pl_c2_bucolic', word: 'bucolic', pos: 'adj.', en: 'relating to the pleasant, peaceful charm of countryside life', zh: '田園詩意的', hook: 'Storybook cream tones give a cozy bucolic warmth.' },
      { id: 'pl_c2_soporific', word: 'soporific', pos: 'adj.', en: 'tending to bring on gentle drowsiness or sleep', zh: '令人昏昏欲睡的', hook: 'If a textbook feels soporific, switch to a 15-minute sprint!' }
    ],
    Business: [
      { id: 'pl_biz_wellbeing', word: 'well-being', pos: 'n.', en: 'overall physical, mental, and emotional health', zh: '身心健康、福祉', hook: 'Sustainable output depends on your well-being first.' },
      { id: 'pl_biz_boundaries', word: 'boundaries', pos: 'n.', en: 'clear limits that protect your time and energy', zh: '界線、分寸', hook: 'Good boundaries keep work time sharp and rest time sacred.' },
      { id: 'pl_biz_burnout', word: 'burnout', pos: 'n.', en: 'deep exhaustion caused by prolonged overwork', zh: '職業倦怠、過勞', hook: 'Skipping every rest break is the fastest road to burnout.' },
      { id: 'pl_biz_sustainable', word: 'sustainable', pos: 'adj.', en: 'able to be maintained steadily over the long run', zh: '可持續的', hook: 'A sustainable cadence beats one heroic marathon day.' },
      { id: 'pl_biz_mindful', word: 'mindful', pos: 'adj.', en: 'consciously aware and present in the current moment', zh: '專注覺察的、正念的', hook: 'Be mindful of one task at a time—multitasking is a myth.' }
    ]
  },

  animal: {
    A2: [
      { id: 'an_a2_otter', word: 'otter', pos: 'n.', en: 'a playful furry river mammal that loves swimming', zh: '水獺', hook: 'Sea otters hold paws while napping so they never drift apart!' },
      { id: 'an_a2_burrow', word: 'burrow', pos: 'n.', en: 'a cozy underground tunnel dug by a rabbit or fox', zh: '地洞、兔窩', hook: 'Every bunny needs a tidy burrow to focus.' },
      { id: 'an_a2_flock', word: 'flock', pos: 'n.', en: 'a group of birds or sheep moving together', zh: '一群（鳥／羊）', hook: 'A flock stays together by keeping a steady rhythm.' },
      { id: 'an_a2_whisker', word: 'whisker', pos: 'n.', en: 'a long sensitive hair growing near an animal’s nose', zh: '觸鬚、鬍鬚', hook: 'My whiskers detect distraction from three meters away!' },
      { id: 'an_a2_paw', word: 'paw', pos: 'n.', en: 'the soft padded foot of a rabbit, cat, or bear', zh: '動物爪子、肉球', hook: 'Soft paws on the keyboard—ready for one more sprint!' }
    ],
    B1: [
      { id: 'an_b1_habitat', word: 'habitat', pos: 'n.', en: 'the natural home environment where an animal lives', zh: '棲息地', hook: 'Set up your desk like a distraction-free focus habitat.' },
      { id: 'an_b1_migrate', word: 'migrate', pos: 'v.', en: 'to travel seasonally from one region to another', zh: '遷徙', hook: 'Even migrating birds rest along the route!' },
      { id: 'an_b1_hibernate', word: 'hibernate', pos: 'v.', en: 'to spend winter in a deep, energy-saving sleep', zh: '冬眠', hook: 'Bears hibernate in winter; bunnies take 15-minute Big Rests.' },
      { id: 'an_b1_agile', word: 'agile', pos: 'adj.', en: 'able to move quickly, lightly, and easily', zh: '敏捷靈活的', hook: 'Stay agile—switch to 15m sprints on low-energy days.' },
      { id: 'an_b1_forage', word: 'forage', pos: 'v.', en: 'to search widely for food or useful supplies', zh: '覓食、搜尋', hook: 'Finish a sprint to forage fresh biscuits for the jar!' }
    ],
    B2: [
      { id: 'an_b2_nocturnal', word: 'nocturnal', pos: 'adj.', en: 'active mainly at night rather than during the day', zh: '夜行性的', hook: 'Owls are nocturnal—humans still need real sleep!' },
      { id: 'an_b2_camouflage', word: 'camouflage', pos: 'n.', en: 'natural colors or patterns that blend into surroundings', zh: '保護色、偽裝', hook: 'Procrastination often wears "research" as camouflage!' },
      { id: 'an_b2_predator', word: 'predator', pos: 'n.', en: 'an animal that naturally hunts other animals', zh: '掠食者', hook: 'Phone notifications are the apex predators of deep focus.' },
      { id: 'an_b2_instinct', word: 'instinct', pos: 'n.', en: 'an innate pattern of behavior not learned by study', zh: '本能、直覺', hook: 'Trust your instinct, then verify it with facts.' },
      { id: 'an_b2_resilience', word: 'endemic', pos: 'adj.', en: 'native and restricted to a specific region or habitat', zh: '某地特有的、原生的', hook: 'Some rare wildlife—and golden biscuits—are wonderfully rare.' }
    ],
    C1: [
      { id: 'an_c1_gregarious', word: 'gregarious', pos: 'adj.', en: 'fond of company and living naturally in social groups', zh: '群居的、愛社交的', hook: 'Penguins are gregarious; deep work prefers solo quiet.' },
      { id: 'an_c1_arboreal', word: 'arboreal', pos: 'adj.', en: 'living in or adapted to life among trees', zh: '樹棲的', hook: 'Koalas and owls thrive in peaceful arboreal heights.' },
      { id: 'an_c1_symbiosis', word: 'symbiosis', pos: 'n.', en: 'a close, mutually beneficial relationship between two species', zh: '共生關係', hook: 'You focus, I get biscuits—textbook symbiosis!' },
      { id: 'an_c1_metamorphosis', word: 'metamorphosis', pos: 'n.', en: 'a dramatic transformation in form or character', zh: '蛻變、變態發育', hook: 'Small daily sprints add up to a real metamorphosis.' },
      { id: 'an_c1_fauna', word: 'fauna', pos: 'n.', en: 'the animal life characteristic of a particular region', zh: '動物群', hook: 'Your Biscuit Dex is a tiny baked catalog of cute fauna.' }
    ],
    C2: [
      { id: 'an_c2_crepuscular', word: 'crepuscular', pos: 'adj.', en: 'active primarily during twilight at dawn and dusk', zh: '晨昏活動的', hook: 'Real wild rabbits are crepuscular—sharpest at dawn and dusk!' },
      { id: 'an_c2_avian', word: 'avian', pos: 'adj.', en: 'relating to or characteristic of birds', zh: '鳥類的', hook: 'An avian overview helps you see the whole project at once.' },
      { id: 'an_c2_cetacean', word: 'cetacean', pos: 'n.', en: 'a marine mammal of the whale and dolphin family', zh: '鯨豚類動物', hook: 'Our Sea-Salt Whale biscuit is your friendliest cetacean.' },
      { id: 'an_c2_ethology', word: 'ethology', pos: 'n.', en: 'the scientific study of animal behavior in nature', zh: '動物行為學', hook: 'Ethology note: poking a bunny 5 times triggers grumpiness.' },
      { id: 'an_c2_lapine', word: 'lapine', pos: 'adj.', en: 'of, relating to, or resembling rabbits', zh: '兔類的、似兔的', hook: 'Peak lapine dignity—even while munching a biscuit.' }
    ],
    Business: [
      { id: 'an_biz_ecosystem', word: 'ecosystem', pos: 'n.', en: 'a network of interconnected tools, people, or partners', zh: '生態系統', hook: 'Build a simple tool ecosystem where every piece has one job.' },
      { id: 'an_biz_adaptable', word: 'adaptable', pos: 'adj.', en: 'able to adjust smoothly to new conditions', zh: '適應力強的', hook: 'Nature rewards the most adaptable—not the busiest.' },
      { id: 'an_biz_niche', word: 'niche', pos: 'n.', en: 'a specialized role or market segment where one thrives', zh: '利基市場、專屬定位', hook: 'Find your niche and own it with clarity.' },
      { id: 'an_biz_bellwether', word: 'bellwether', pos: 'n.', en: 'a leading indicator that predicts broader trends', zh: '風向標、領頭羊', hook: 'Your first morning sprint is the bellwether of your whole day.' },
      { id: 'an_biz_synergy', word: 'synergy', pos: 'n.', en: 'combined effort producing more than the sum of parts', zh: '協同效應', hook: 'Focus + vocab + biscuits = genuine study synergy.' }
    ]
  }
};

/**
 * Complete A–Z bank guaranteeing every Alphabet Biscuit (A through Z)
 * always matches its exact starting letter!
 */
export const ALPHABET_VOCAB = {
  A: [
    { id: 'az_a_1', level: 'B1', word: 'accomplish', pos: 'v.', en: 'to succeed in finishing something through effort', zh: '完成、達成', hook: 'Another sprint accomplished—crunch that A biscuit!' },
    { id: 'az_a_2', level: 'C1', word: 'audacious', pos: 'adj.', en: 'showing bold willingness to take smart risks', zh: '大膽無畏的', hook: 'Audacious goals need steady daily execution.' }
  ],
  B: [
    { id: 'az_b_1', level: 'A2', word: 'bright', pos: 'adj.', en: 'intelligent, lively, or full of light', zh: '聰明的、明亮的', hook: 'Bright ideas still need a timer to get built!' },
    { id: 'az_b_2', level: 'Business', word: 'bottleneck', pos: 'n.', en: 'a single congested point slowing down an entire workflow', zh: '瓶頸、卡關點', hook: 'Fix the real bottleneck before polishing side details.' }
  ],
  C: [
    { id: 'az_c_1', level: 'B1', word: 'consistent', pos: 'adj.', en: 'reliable and steady in action over time', zh: '一貫穩定的', hook: 'Consistent 15-minute sprints beat rare bursts of panic.' },
    { id: 'az_c_2', level: 'C1', word: 'candor', pos: 'n.', en: 'open, direct, and honest expression', zh: '坦率直言', hook: 'Zero sugar-coating—always speak with candor.' }
  ],
  D: [
    { id: 'az_d_1', level: 'B2', word: 'diligent', pos: 'adj.', en: 'showing careful, persistent effort in work', zh: '勤奮細心的', hook: 'Diligent habits compound faster than you think.' },
    { id: 'az_d_2', level: 'Business', word: 'deliverable', pos: 'n.', en: 'a concrete, measurable output produced for a task', zh: '可交付成果', hook: 'Name one clear deliverable before pressing Start.' }
  ],
  E: [
    { id: 'az_e_1', level: 'C1', word: 'ephemeral', pos: 'adj.', en: 'lasting for only a very short time', zh: '短暫的、轉瞬即逝的', hook: 'Motivation is ephemeral; good routines stay.' }
  ],
  F: [
    { id: 'az_f_1', level: 'C2', word: 'fastidious', pos: 'adj.', en: 'very attentive to accuracy and fine details', zh: '一絲不苟的', hook: 'Fastidious about both satin ear bows and clean code.' }
  ],
  G: [
    { id: 'az_g_1', level: 'B2', word: 'grit', pos: 'n.', en: 'firm courage and quiet persistence toward long-term goals', zh: '毅力、堅韌', hook: 'Grit is showing up for sprint #2 even when tired.' }
  ],
  H: [
    { id: 'az_h_1', level: 'A2', word: 'habit', pos: 'n.', en: 'a regular practice done almost automatically', zh: '習慣', hook: 'Focus is a habit you train, not luck you wait for.' }
  ],
  I: [
    { id: 'az_i_1', level: 'B2', word: 'intricate', pos: 'adj.', en: 'very detailed and finely interwoven', zh: '錯綜精巧的', hook: 'Break intricate problems into bite-sized pieces.' }
  ],
  J: [
    { id: 'az_j_1', level: 'C1', word: 'judicious', pos: 'adj.', en: 'having or showing wise, careful judgment', zh: '明智審慎的', hook: 'A judicious break saves your afternoon accuracy.' }
  ],
  K: [
    { id: 'az_k_1', level: 'B2', word: 'keen', pos: 'adj.', en: 'sharp, eager, and quick to notice details', zh: '敏銳的、熱衷的', hook: 'Keep a keen eye on what actually matters today.' }
  ],
  L: [
    { id: 'az_l_1', level: 'B2', word: 'lucid', pos: 'adj.', en: 'clear, logical, and effortless to understand', zh: '清晰明瞭的', hook: 'Short rests keep your thinking crisp and lucid.' },
    { id: 'az_l_2', level: 'Business', word: 'leverage', pos: 'v.', en: 'to use an existing advantage or resource to maximum effect', zh: '善用、發揮槓桿作用', hook: 'Leverage your best morning energy for the hardest task.' }
  ],
  M: [
    { id: 'az_m_1', level: 'B1', word: 'momentum', pos: 'n.', en: 'forward energy that keeps progress moving', zh: '動力、勢頭', hook: 'Starting is the friction; momentum does the heavy lifting.' },
    { id: 'az_m_2', level: 'C1', word: 'meticulous', pos: 'adj.', en: 'showing extreme care and precision', zh: '極度細心的', hook: 'Meticulous work prevents messy rework later.' }
  ],
  N: [
    { id: 'az_n_1', level: 'C1', word: 'nuance', pos: 'n.', en: 'a subtle difference in meaning, tone, or expression', zh: '微妙差別', hook: 'Great writers and analysts spot the nuance.' }
  ],
  O: [
    { id: 'az_o_1', level: 'B2', word: 'objective', pos: 'adj.', en: 'based on verifiable facts rather than personal bias', zh: '客觀的', hook: 'Stay objective—test the idea, not your ego.' }
  ],
  P: [
    { id: 'az_p_1', level: 'B2', word: 'pragmatic', pos: 'adj.', en: 'dealing with things sensibly and realistically', zh: '務實的', hook: 'A pragmatic 15-minute plan beats a perfectionist fantasy.' },
    { id: 'az_p_2', level: 'C2', word: 'perspicacious', pos: 'adj.', en: 'having sharp, ready insight into complex matters', zh: '洞察力敏銳的', hook: 'Spotting subtle UX flaws early is truly perspicacious.' }
  ],
  Q: [
    { id: 'az_q_1', level: 'C1', word: 'quintessential', pos: 'adj.', en: 'representing the purest, most classic example of something', zh: '最典型的、精髓的', hook: 'The quintessential cozy study break!' }
  ],
  R: [
    { id: 'az_r_1', level: 'B1', word: 'resilient', pos: 'adj.', en: 'able to bounce back quickly after setbacks', zh: '有韌性的', hook: 'Quit a timer early? Be resilient and try again.' },
    { id: 'az_r_2', level: 'C1', word: 'rigorous', pos: 'adj.', en: 'thorough, exact, and intellectually disciplined', zh: '嚴謹的', hook: 'Sweet outside, rigorous logic inside!' }
  ],
  S: [
    { id: 'az_s_1', level: 'A2', word: 'steady', pos: 'adj.', en: 'firm, regular, and calm in pace', zh: '穩定的、踏實的', hook: 'Steady progress wins every single week.' },
    { id: 'az_s_2', level: 'C2', word: 'sagacious', pos: 'adj.', en: 'wise, sharp-minded, and full of good judgment', zh: '睿智精明的', hook: 'Protecting your flow state is a sagacious move.' }
  ],
  T: [
    { id: 'az_t_1', level: 'B2', word: 'tangible', pos: 'adj.', en: 'clear, real, and concrete enough to measure', zh: '切實可見的', hook: 'Turn vague wishes into tangible sprint results.' },
    { id: 'az_t_2', level: 'C1', word: 'tenacious', pos: 'adj.', en: 'holding firmly to a purpose without giving up', zh: '頑強執著的', hook: 'Tenacious on the goal, flexible on the path.' }
  ],
  U: [
    { id: 'az_u_1', level: 'B2', word: 'unflappable', pos: 'adj.', en: 'calm and steady even during busy moments', zh: '臨危不亂的', hook: 'Stay unflappable—one timer at a time.' }
  ],
  V: [
    { id: 'az_v_1', level: 'C1', word: 'veracity', pos: 'n.', en: 'conformity to facts and truthfulness', zh: '真實性、準確性', hook: 'Always check the veracity before accepting a claim!' }
  ],
  W: [
    { id: 'az_w_1', level: 'B2', word: 'wholesome', pos: 'adj.', en: 'promoting health, warmth, and good spirits', zh: '健康正向、療癒的', hook: 'Feeding a pink plush bunny biscuits is 100% wholesome.' }
  ],
  X: [
    { id: 'az_x_1', level: 'C2', word: 'xenial', pos: 'adj.', en: 'warm, hospitable, and friendly toward guests', zh: '熱情好客的', hook: 'Rare X word unlocked—extra cozy café hospitality!' }
  ],
  Y: [
    { id: 'az_y_1', level: 'B2', word: 'yield', pos: 'v.', en: 'to produce a useful result or harvest after effort', zh: '產出、帶來回報', hook: 'Consistent sprints yield real results.' }
  ],
  Z: [
    { id: 'az_z_1', level: 'C1', word: 'zenith', pos: 'n.', en: 'the highest peak of success, clarity, or energy', zh: '頂峰、全盛點', hook: 'Ride your daily energy zenith for your top priority!' }
  ]
};

/**
 * Unified flat lookup across all themed & alphabet banks (for Vocab Log rendering).
 */
export function getAllVocabEntries() {
  const all = [];
  for (const [themeId, levels] of Object.entries(THEMED_VOCAB)) {
    for (const [level, words] of Object.entries(levels)) {
      for (const w of words) {
        all.push({ ...w, level, themeId });
      }
    }
  }
  for (const [letter, words] of Object.entries(ALPHABET_VOCAB)) {
    for (const w of words) {
      all.push({ ...w, themeId: 'alphabet', letter });
    }
  }
  return all;
}

// Backwards-compatible grouped map by level
export const VOCAB_BANK = VOCAB_LEVELS.reduce((acc, lv) => {
  acc[lv.id] = getAllVocabEntries().filter(w => w.level === lv.id);
  return acc;
}, {});

export const POKE_QUIPS = {
  nose: [
    '*twitches nose* Hold on—do you have a peer-reviewed reason for that boop? 🧐',
    '*nose twitch!* My skepticism sensor just fired on your break! 🔍',
    'Boop detected! Checking my study notes for your motive... 📖',
    'Hey! Careful with that boop—my nose is super ticklish! 🐰'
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
    '*blushes* Flattery will not stop me from cheering your next sprint! 🎀',
    'Soft plushie recharge! You earned this break! 🍭'
  ],
  belly: [
    'Eek!! Ticklish belly! Watch out, I just ate a biscuit! 🥨✨',
    '*giggles* Squishy tummy alert! Stop, I am losing bunny dignity! 🐰',
    'Bouncy plush stuffing! 10/10 squish factor! 🌸'
  ],
  grumpy: [
    'HEY!! What is the hypothesis behind poking me this fast?! ⚖️',
    'Break audit: 0% resting, 100% harassing a pink rabbit! 🧐',
    'I am a serious study buddy, NOT a stress ball! Present your evidence! 🐰',
    'Fact-checking your poke frequency—statistically unhinged! 🔍'
  ]
};

/**
 * Draw a biscuit from the chosen set and pair it with a themed vocabulary word:
 * - pretzel -> Bakery, Café & Sensory (at vocabLevel)
 * - plain   -> Relaxing & Cozy Moods (at vocabLevel)
 * - animal  -> Animals & Nature (at vocabLevel)
 * - alphabet -> Strict matching starting letter (A–Z) for the drawn letter biscuit!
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

  const safeLevel = VOCAB_LEVELS.some(l => l.id === vocabLevel) ? vocabLevel : 'B2';
  let wordPool = [];

  if (set.id === 'alphabet') {
    if (biscuit.letter) {
      const letter = biscuit.letter.toUpperCase();
      // Gather all words starting with this exact letter (prefer selected level first!)
      const allMatching = [
        ...(ALPHABET_VOCAB[letter] || []),
        ...getAllVocabEntries().filter(w => w.themeId !== 'alphabet' && w.word[0].toUpperCase() === letter)
      ];
      // Deduplicate by id
      const seen = new Set();
      const uniqueMatching = allMatching.filter(w => {
        if (seen.has(w.id)) return false;
        seen.add(w.id);
        return true;
      });
      const levelMatched = uniqueMatching.filter(w => w.level === safeLevel);
      wordPool = levelMatched.length > 0 ? levelMatched : uniqueMatching;
    } else {
      // Golden Star Letter -> draw from selected level across A-Z
      const allAZ = Object.values(ALPHABET_VOCAB).flat();
      const levelAZ = allAZ.filter(w => w.level === safeLevel);
      wordPool = levelAZ.length > 0 ? levelAZ : allAZ;
    }
  } else {
    const themeBank = THEMED_VOCAB[set.id] || THEMED_VOCAB.pretzel;
    wordPool = themeBank[safeLevel] || themeBank.B2;
  }

  const unseen = wordPool.filter(w => !vocabLog[w.id]);
  const finalPool = unseen.length > 0 ? unseen : wordPool;
  const vocab = finalPool[Math.floor(rng() * finalPool.length)];

  return {
    uid: `b_${Date.now()}_${Math.floor(rng() * 1e6)}`,
    setId: set.id,
    theme: set.theme,
    biscuitId: biscuit.id,
    name: biscuit.name,
    icon: biscuit.icon,
    letter: biscuit.letter || null,
    rarity: biscuit.rarity,
    color: biscuit.color,
    vocabLevel: vocab.level || safeLevel,
    vocab,
    earnedAt: Date.now()
  };
}
