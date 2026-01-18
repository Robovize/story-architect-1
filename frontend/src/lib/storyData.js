// ============================================
// STORY DATA CONSTANTS - Writer-Grade Options
// ============================================

// World Rules - constrain story logic
export const WORLD_RULES = [
  { id: 'magic-cost', label: 'Magic has a cost', description: 'Every spell demands payment' },
  { id: 'true-name', label: 'Magic requires spoken true name', description: 'Names hold power' },
  { id: 'no-create-life', label: 'Magic cannot create life', description: 'Life is beyond magic' },
  { id: 'night-only', label: 'Magic works only at night', description: 'Daylight suppresses power' },
  { id: 'equivalent-exchange', label: 'Magic obeys equivalent exchange', description: 'To gain, you must give' },
  { id: 'binding-deals', label: 'Deals are binding (fae law)', description: 'Promises become chains' },
  { id: 'rare-love', label: 'True love is rare / forbidden', description: 'Love is dangerous' },
  { id: 'royal-curse', label: 'Royals are sacred / cursed', description: 'Power marks its bearers' },
  { id: 'dead-speak-once', label: 'The dead can speak once', description: 'One message from beyond' },
  { id: 'iron-wards', label: 'Iron repels magic', description: 'Cold iron breaks spells' },
  { id: 'three-wishes', label: 'Wishes come in threes', description: 'Cosmic balance of three' },
  { id: 'moonlight-power', label: 'Full moon amplifies power', description: 'Lunar cycles matter' },
];

// World Aesthetics
export const WORLD_AESTHETICS = [
  { id: 'gothic', label: 'Gothic', color: 'hsl(0 0% 20%)' },
  { id: 'cozy', label: 'Cozy', color: 'hsl(35 80% 50%)' },
  { id: 'grim', label: 'Grim', color: 'hsl(0 30% 30%)' },
  { id: 'whimsical', label: 'Whimsical', color: 'hsl(280 60% 60%)' },
  { id: 'eerie', label: 'Eerie', color: 'hsl(200 40% 40%)' },
  { id: 'ancient', label: 'Ancient', color: 'hsl(40 50% 40%)' },
  { id: 'pastoral', label: 'Pastoral', color: 'hsl(120 40% 45%)' },
  { id: 'dreamlike', label: 'Dreamlike', color: 'hsl(260 50% 60%)' },
  { id: 'romantic', label: 'Romantic', color: 'hsl(340 60% 55%)' },
  { id: 'brutal', label: 'Brutal', color: 'hsl(15 70% 35%)' },
];

// Era / Tech Level
export const ERA_LEVELS = [
  { id: 'prehistoric', label: 'Prehistoric Myth', description: 'Before cities, before kings' },
  { id: 'medieval', label: 'Medieval', description: 'Castles, knights, feudal order' },
  { id: 'renaissance', label: 'Renaissance-ish', description: 'Courts, intrigue, early science' },
  { id: 'timeless', label: 'Timeless Fairy Tale', description: 'Once upon a time...' },
  { id: 'industrial', label: 'Early Industrial', description: 'Factories meet magic' },
  { id: 'other', label: 'Other', description: 'Custom setting' },
];

// Character Role Archetypes
export const CHARACTER_ROLES = {
  noble: [
    { id: 'king', label: 'King' },
    { id: 'queen', label: 'Queen' },
    { id: 'prince', label: 'Prince' },
    { id: 'princess', label: 'Princess' },
    { id: 'regent', label: 'Regent' },
    { id: 'courtier', label: 'Courtier' },
    { id: 'duke', label: 'Duke/Duchess' },
  ],
  common: [
    { id: 'farmer', label: 'Farmer' },
    { id: 'baker', label: 'Baker' },
    { id: 'orphan', label: 'Orphan' },
    { id: 'hunter', label: 'Hunter' },
    { id: 'shepherd', label: 'Shepherd' },
    { id: 'tailor', label: 'Tailor' },
    { id: 'miller', label: 'Miller' },
    { id: 'fisherman', label: 'Fisherman' },
  ],
  outcast: [
    { id: 'cursed-one', label: 'Cursed One' },
    { id: 'exile', label: 'Exile' },
    { id: 'bastard', label: 'Bastard Heir' },
    { id: 'runaway', label: 'Runaway' },
    { id: 'beggar', label: 'Beggar' },
    { id: 'thief', label: 'Thief' },
  ],
  special: [
    { id: 'knight', label: 'Knight' },
    { id: 'scholar', label: 'Scholar' },
    { id: 'healer', label: 'Healer' },
    { id: 'messenger', label: 'Messenger' },
    { id: 'seer', label: 'Seer' },
    { id: 'priest', label: 'Priest/Priestess' },
    { id: 'bard', label: 'Bard' },
  ],
};

// Character Traits (Desires, Fears, Lies)
export const CHARACTER_DESIRES = [
  'Prove their worth',
  'Find true love',
  'Gain power',
  'Protect family',
  'Escape their fate',
  'Revenge',
  'Freedom',
  'Knowledge',
  'Redemption',
  'Recognition',
  'Peace',
  'Adventure',
];

export const CHARACTER_FEARS = [
  'Being exposed as weak',
  'Abandonment',
  'Loss of control',
  'Death',
  'Betrayal',
  'Failure',
  'The truth',
  'Intimacy',
  'Powerlessness',
  'Being forgotten',
  'Repeating past mistakes',
  'Their own nature',
];

export const CHARACTER_LIES = [
  'Strength means never asking for help',
  'I am unworthy of love',
  'Power will solve everything',
  'I must sacrifice myself',
  'Trust no one',
  'My past defines me',
  'I can fix everyone',
  'Rules don\'t apply to me',
  'I\'m better alone',
  'Emotions are weakness',
  'I deserve punishment',
  'Love is transactional',
];

// Supernatural Being Types
export const SUPERNATURAL_TYPES = [
  { id: 'fairy', label: 'Fairy/Fairies' },
  { id: 'nymph', label: 'Water Nymph' },
  { id: 'ghost', label: 'Ghost/Spirit' },
  { id: 'old-god', label: 'Old God' },
  { id: 'demon', label: 'Demon' },
  { id: 'witch', label: 'Witch' },
  { id: 'dragon', label: 'Dragon' },
  { id: 'phoenix', label: 'Phoenix' },
  { id: 'angel', label: 'Angel' },
  { id: 'djinn', label: 'Djinn/Genie' },
];

export const SUPERNATURAL_ALIGNMENTS = [
  { id: 'helper', label: 'Helper' },
  { id: 'neutral', label: 'Neutral' },
  { id: 'adversary', label: 'Adversary' },
  { id: 'trickster', label: 'Trickster' },
];

export const SUPERNATURAL_RULES = [
  { id: 'cannot-lie', label: 'Cannot lie' },
  { id: 'bound-by-word', label: 'Bound by their word' },
  { id: 'invitation-only', label: 'Must be invited' },
  { id: 'riddles', label: 'Must speak in riddles' },
  { id: 'moonbound', label: 'Bound to lunar cycles' },
  { id: 'three-rule', label: 'Rule of three' },
];

export const SUPERNATURAL_PRICES = [
  { id: 'memory', label: 'Memory' },
  { id: 'years', label: 'Years of life' },
  { id: 'voice', label: 'Voice' },
  { id: 'firstborn', label: 'Firstborn promise' },
  { id: 'loyalty', label: 'Loyalty oath' },
  { id: 'blood', label: 'Blood' },
  { id: 'true-name', label: 'True name' },
  { id: 'shadow', label: 'Shadow' },
  { id: 'reflection', label: 'Reflection' },
];

export const SUPERNATURAL_WEAKNESSES = [
  { id: 'iron', label: 'Iron' },
  { id: 'salt', label: 'Salt' },
  { id: 'sunlight', label: 'Sunlight' },
  { id: 'true-name', label: 'Their true name' },
  { id: 'holy', label: 'Holy symbols' },
  { id: 'running-water', label: 'Running water' },
  { id: 'gratitude', label: 'Being thanked' },
];

export const SUPERNATURAL_GIFTS = [
  { id: 'passage', label: 'Safe passage' },
  { id: 'prophecy', label: 'Prophecy' },
  { id: 'transformation', label: 'Transformation' },
  { id: 'invisibility', label: 'Invisibility' },
  { id: 'healing', label: 'Healing' },
  { id: 'strength', label: 'Supernatural strength' },
  { id: 'time', label: 'Time manipulation' },
];

// Nonhuman Asset Types
export const ASSET_TYPES = [
  { id: 'talking-animal', label: 'Talking Animal' },
  { id: 'magic-object', label: 'Magical Object' },
  { id: 'cursed-item', label: 'Cursed Item' },
  { id: 'guardian', label: 'Guardian Monster' },
  { id: 'living-landmark', label: 'Living Landmark' },
];

export const ASSET_FUNCTIONS = [
  { id: 'helper', label: 'Helper' },
  { id: 'obstacle', label: 'Obstacle' },
  { id: 'messenger', label: 'Messenger' },
  { id: 'judge', label: 'Judge' },
  { id: 'witness', label: 'Witness' },
  { id: 'mirror', label: 'Moral Mirror' },
];

// Conflict Types
export const CONFLICT_TYPES = [
  { id: 'curse', label: 'Curse / Affliction', description: 'A magical burden that must be lifted' },
  { id: 'betrayal', label: 'Betrayal', description: 'Trust broken, relationships destroyed' },
  { id: 'forbidden-love', label: 'Forbidden Love', description: 'Love across impossible boundaries' },
  { id: 'stolen-identity', label: 'Stolen Identity', description: 'Who you are has been taken' },
  { id: 'succession', label: 'Succession Dispute', description: 'Who inherits the throne?' },
  { id: 'broken-promise', label: 'Broken Promise', description: 'A vow unfulfilled, consequences rippling' },
  { id: 'famine', label: 'Hunger / Famine / Plague', description: 'The land itself is dying' },
  { id: 'invasion', label: 'Invasion / War', description: 'External threat to everything' },
  { id: 'corruption', label: 'Moral Corruption', description: 'The rot comes from within' },
];

export const CONFLICT_STAKES = [
  { id: 'life-death', label: 'Life / Death' },
  { id: 'freedom', label: 'Freedom / Imprisonment' },
  { id: 'love-loss', label: 'Love / Loss' },
  { id: 'reputation', label: 'Reputation / Shame' },
  { id: 'kingdom', label: 'Kingdom Collapse' },
  { id: 'soul', label: 'Soul Damnation' },
  { id: 'child', label: 'Child Endangered' },
  { id: 'transformation', label: 'Irreversible Transformation' },
  { id: 'memory', label: 'Memory / Identity' },
];

export const TIME_PRESSURES = [
  { id: 'full-moon', label: 'Before the full moon' },
  { id: 'coronation', label: 'Before the coronation' },
  { id: 'winter', label: 'Before winter ends' },
  { id: 'wedding', label: 'Before the wedding day' },
  { id: 'three-nights', label: 'Within three nights' },
  { id: 'curse-permanent', label: 'Before the curse becomes permanent' },
  { id: 'sunrise', label: 'Before sunrise' },
  { id: 'thirteenth-hour', label: 'The thirteenth hour' },
];

// Theme Seeds
export const THEME_SEEDS = [
  { id: 'love-sacrifice', statement: 'Love requires sacrifice' },
  { id: 'pride-destroys', statement: 'Pride destroys what it seeks to protect' },
  { id: 'kindness-strength', statement: 'Kindness is a form of strength' },
  { id: 'power-corrupts', statement: 'Power corrupts even good intentions' },
  { id: 'truth-price', statement: 'Truth demands a price' },
  { id: 'freedom-responsibility', statement: 'Freedom requires responsibility' },
  { id: 'forgiveness-liberation', statement: 'Forgiveness liberates the forgiver' },
  { id: 'family-choice', statement: 'Family is chosen, not given' },
  { id: 'identity-constant', statement: 'Identity is not fixed' },
  { id: 'justice-mercy', statement: 'Justice without mercy is cruelty' },
];

// Curse Components
export const CURSE_TARGETS = [
  { id: 'protagonist', label: 'The Protagonist' },
  { id: 'royal-family', label: 'Royal Family' },
  { id: 'land', label: 'The Land Itself' },
  { id: 'innocent', label: 'Someone Innocent' },
  { id: 'villain-twist', label: 'The Villain (twist)' },
  { id: 'relationship', label: 'A Relationship' },
  { id: 'entire-village', label: 'Entire Village' },
];

export const CURSE_FORMS = [
  { id: 'transformation', label: 'Transformation (beast/stone/sleep)' },
  { id: 'forgetting', label: 'Forgetting (identity erased)' },
  { id: 'binding-oath', label: 'Binding Oath (cannot disobey)' },
  { id: 'hunger', label: 'Hunger (endless craving)' },
  { id: 'exile', label: 'Exile (banished magically)' },
  { id: 'silence', label: 'Silence (voice stolen)' },
  { id: 'doomed-love', label: 'Doomed Love (cannot touch)' },
  { id: 'aging', label: 'Aging (time distortion)' },
  { id: 'reflection', label: 'Reflection (true form visible)' },
];

export const CURSE_TRIGGERS = [
  { id: 'broken-vow', label: 'Broken Vow' },
  { id: 'stolen-relic', label: 'Stolen Relic' },
  { id: 'insulted-spirit', label: 'Insulted Spirit' },
  { id: 'greed', label: 'Greed' },
  { id: 'fear', label: 'Fear' },
  { id: 'betrayal', label: 'Betrayal' },
  { id: 'accidental-magic', label: 'Accidental Misuse of Magic' },
  { id: 'jealousy', label: 'Jealousy' },
  { id: 'forbidden-love', label: 'Forbidden Love' },
];

export const CURSE_ESCALATIONS = [
  { id: 'spreads', label: 'Spreads to others' },
  { id: 'progresses', label: 'Progresses daily' },
  { id: 'night-activation', label: 'Activates on certain nights' },
  { id: 'memory-payment', label: 'Takes memories as payment' },
  { id: 'villain-turn', label: 'Slowly turns victim into villain' },
  { id: 'physical-decay', label: 'Physical decay over time' },
  { id: 'isolation', label: 'Forces isolation' },
];

// Victory/Rescue Components
export const VICTORY_PATHS = [
  { id: 'confession', label: 'Confession', description: 'The truth must be spoken' },
  { id: 'sacrifice', label: 'Sacrifice', description: 'Something precious given up' },
  { id: 'journey', label: 'Impossible Journey', description: 'A quest to the ends of the world' },
  { id: 'moral-choice', label: 'Moral Choice', description: 'Choose between two impossible options' },
  { id: 'riddle-trial', label: 'Riddle / Trial', description: 'Prove worthiness through test' },
  { id: 'weakness', label: 'Exploit Enemy\'s Weakness', description: 'Find and use the fatal flaw' },
  { id: 'reconciliation', label: 'Reconciliation', description: 'Heal a broken relationship' },
  { id: 'love-proved', label: 'Love Proved Under Cost', description: 'Love demonstrated through suffering' },
];

export const VICTORY_COSTS = [
  { id: 'power-loss', label: 'Loss of Power' },
  { id: 'memory-loss', label: 'Loss of Memory' },
  { id: 'exile', label: 'Exile' },
  { id: 'public-shame', label: 'Public Shame' },
  { id: 'dream-death', label: 'Death of a Dream' },
  { id: 'scar', label: 'Permanent Scar' },
  { id: 'separation', label: 'Separation from Loved One' },
  { id: 'life', label: 'Life Itself' },
  { id: 'innocence', label: 'Loss of Innocence' },
];

// 12-Beat Structure
export const BEAT_STRUCTURE = [
  { id: 'ordinary-world', name: 'Ordinary World', description: 'The world before disruption' },
  { id: 'hook', name: 'Hook Image', description: 'The striking image that draws us in' },
  { id: 'inciting', name: 'Inciting Incident', description: 'The event that changes everything' },
  { id: 'refusal', name: 'Refusal / Hesitation', description: 'Resistance to the call' },
  { id: 'threshold', name: 'First Threshold Crossed', description: 'Commitment to the journey' },
  { id: 'midpoint', name: 'Midpoint Reversal', description: 'Everything changes again' },
  { id: 'escalation', name: 'Consequence Escalates', description: 'Stakes rise, options narrow' },
  { id: 'all-is-lost', name: '"All Is Lost" Moment', description: 'The darkest hour' },
  { id: 'revelation', name: 'Revelation / Truth Exposed', description: 'The crucial insight' },
  { id: 'confrontation', name: 'Final Confrontation', description: 'The ultimate test' },
  { id: 'resolution', name: 'Resolution', description: 'The conflict concludes' },
  { id: 'new-normal', name: 'New Normal', description: 'The world transformed' },
];
