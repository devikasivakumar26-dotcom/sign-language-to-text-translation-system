// Indian Sign Language (ISL) gesture definitions
// Comprehensive dataset based on ISL standards and common Indian communication gestures
// References: AI4Bharat OpenHands, ISLTranslate dataset, NIHH ISL resources

export interface GestureDefinition {
  name: string;
  type: 'letter' | 'word' | 'phrase' | 'action' | 'emotion' | 'number';
  category: string;
  description: string;
  fingerPattern: {
    thumb: 'extended' | 'folded' | 'half';
    index: 'extended' | 'folded' | 'half';
    middle: 'extended' | 'folded' | 'half';
    ring: 'extended' | 'folded' | 'half';
    pinky: 'extended' | 'folded' | 'half';
  };
  priority?: number; // Higher priority for common phrases
}

// ISL Alphabet patterns (A-Z)
export const ISL_ALPHABET: Record<string, GestureDefinition> = {
  A: {
    name: 'A',
    type: 'letter',
    category: 'alphabet',
    description: 'Fist with thumb to the side',
    fingerPattern: { thumb: 'extended', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 1
  },
  B: {
    name: 'B',
    type: 'letter',
    category: 'alphabet',
    description: 'Flat hand with fingers together, thumb folded',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 1
  },
  C: {
    name: 'C',
    type: 'letter',
    category: 'alphabet',
    description: 'Curved hand like holding a cup',
    fingerPattern: { thumb: 'half', index: 'half', middle: 'half', ring: 'half', pinky: 'half' },
    priority: 1
  },
  D: {
    name: 'D',
    type: 'letter',
    category: 'alphabet',
    description: 'Index up, others touch thumb',
    fingerPattern: { thumb: 'half', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 1
  },
  E: {
    name: 'E',
    type: 'letter',
    category: 'alphabet',
    description: 'All fingers curled, thumb across',
    fingerPattern: { thumb: 'half', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 1
  },
  F: {
    name: 'F',
    type: 'letter',
    category: 'alphabet',
    description: 'OK sign with index touching thumb',
    fingerPattern: { thumb: 'half', index: 'half', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 1
  },
  G: {
    name: 'G',
    type: 'letter',
    category: 'alphabet',
    description: 'Pointing sideways with thumb and index',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 1
  },
  H: {
    name: 'H',
    type: 'letter',
    category: 'alphabet',
    description: 'Two fingers pointing sideways',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'extended', ring: 'folded', pinky: 'folded' },
    priority: 1
  },
  I: {
    name: 'I',
    type: 'letter',
    category: 'alphabet',
    description: 'Pinky extended, others folded',
    fingerPattern: { thumb: 'folded', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'extended' },
    priority: 1
  },
  J: {
    name: 'J',
    type: 'letter',
    category: 'alphabet',
    description: 'Like I with a J motion',
    fingerPattern: { thumb: 'folded', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'extended' },
    priority: 1
  },
  K: {
    name: 'K',
    type: 'letter',
    category: 'alphabet',
    description: 'Index and middle up with thumb between',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'folded', pinky: 'folded' },
    priority: 1
  },
  L: {
    name: 'L',
    type: 'letter',
    category: 'alphabet',
    description: 'L shape with thumb and index',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 1
  },
  M: {
    name: 'M',
    type: 'letter',
    category: 'alphabet',
    description: 'Three fingers over thumb in fist',
    fingerPattern: { thumb: 'folded', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 1
  },
  N: {
    name: 'N',
    type: 'letter',
    category: 'alphabet',
    description: 'Two fingers over thumb in fist',
    fingerPattern: { thumb: 'folded', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 1
  },
  O: {
    name: 'O',
    type: 'letter',
    category: 'alphabet',
    description: 'All fingers touch to form O',
    fingerPattern: { thumb: 'half', index: 'half', middle: 'half', ring: 'half', pinky: 'half' },
    priority: 1
  },
  P: {
    name: 'P',
    type: 'letter',
    category: 'alphabet',
    description: 'Like K but pointing down',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'folded', pinky: 'folded' },
    priority: 1
  },
  Q: {
    name: 'Q',
    type: 'letter',
    category: 'alphabet',
    description: 'Like G pointing down',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 1
  },
  R: {
    name: 'R',
    type: 'letter',
    category: 'alphabet',
    description: 'Crossed index and middle fingers',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'extended', ring: 'folded', pinky: 'folded' },
    priority: 1
  },
  S: {
    name: 'S',
    type: 'letter',
    category: 'alphabet',
    description: 'Fist with thumb over fingers',
    fingerPattern: { thumb: 'half', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 1
  },
  T: {
    name: 'T',
    type: 'letter',
    category: 'alphabet',
    description: 'Thumb between index and middle',
    fingerPattern: { thumb: 'half', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 1
  },
  U: {
    name: 'U',
    type: 'letter',
    category: 'alphabet',
    description: 'Two fingers up together',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'extended', ring: 'folded', pinky: 'folded' },
    priority: 1
  },
  V: {
    name: 'V',
    type: 'letter',
    category: 'alphabet',
    description: 'Peace/Victory sign',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'extended', ring: 'folded', pinky: 'folded' },
    priority: 1
  },
  W: {
    name: 'W',
    type: 'letter',
    category: 'alphabet',
    description: 'Three fingers up',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'folded' },
    priority: 1
  },
  X: {
    name: 'X',
    type: 'letter',
    category: 'alphabet',
    description: 'Hooked index finger',
    fingerPattern: { thumb: 'folded', index: 'half', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 1
  },
  Y: {
    name: 'Y',
    type: 'letter',
    category: 'alphabet',
    description: 'Thumb and pinky extended (shaka)',
    fingerPattern: { thumb: 'extended', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'extended' },
    priority: 1
  },
  Z: {
    name: 'Z',
    type: 'letter',
    category: 'alphabet',
    description: 'Index traces Z in air',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 1
  },
};

// Common greetings and basic communication
export const ISL_GREETINGS: Record<string, GestureDefinition> = {
  NAMASTE: {
    name: 'Namaste',
    type: 'phrase',
    category: 'greetings',
    description: 'Palms together at chest (prayer position)',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 10
  },
  HELLO: {
    name: 'Hello',
    type: 'phrase',
    category: 'greetings',
    description: 'Wave with open palm',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 10
  },
  GOODBYE: {
    name: 'Goodbye',
    type: 'phrase',
    category: 'greetings',
    description: 'Wave goodbye motion',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 9
  },
  WELCOME: {
    name: 'Welcome',
    type: 'phrase',
    category: 'greetings',
    description: 'Open arms gesture',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 8
  },
  GOOD_MORNING: {
    name: 'Good Morning',
    type: 'phrase',
    category: 'greetings',
    description: 'Sun rising gesture',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 7
  },
};

// Yes/No and basic responses
export const ISL_RESPONSES: Record<string, GestureDefinition> = {
  YES: {
    name: 'Yes',
    type: 'word',
    category: 'responses',
    description: 'Fist nodding motion (thumbs up)',
    fingerPattern: { thumb: 'extended', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 10
  },
  NO: {
    name: 'No',
    type: 'word',
    category: 'responses',
    description: 'Index wagging side to side',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 10
  },
  OK: {
    name: 'OK',
    type: 'word',
    category: 'responses',
    description: 'Thumb and index form circle',
    fingerPattern: { thumb: 'half', index: 'half', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 9
  },
  MAYBE: {
    name: 'Maybe',
    type: 'word',
    category: 'responses',
    description: 'Hand tilts side to side',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 6
  },
  I_DONT_KNOW: {
    name: "I Don't Know",
    type: 'phrase',
    category: 'responses',
    description: 'Shrug shoulders with palms up',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 7
  },
};

// Emotions and feelings
export const ISL_EMOTIONS: Record<string, GestureDefinition> = {
  HAPPY: {
    name: 'Happy',
    type: 'emotion',
    category: 'emotions',
    description: 'Flat hand circles on chest',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 8
  },
  SAD: {
    name: 'Sad',
    type: 'emotion',
    category: 'emotions',
    description: 'Fingers trace tears down cheeks',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'extended', ring: 'folded', pinky: 'folded' },
    priority: 8
  },
  ANGRY: {
    name: 'Angry',
    type: 'emotion',
    category: 'emotions',
    description: 'Claw hands at face',
    fingerPattern: { thumb: 'extended', index: 'half', middle: 'half', ring: 'half', pinky: 'half' },
    priority: 7
  },
  LOVE: {
    name: 'Love',
    type: 'emotion',
    category: 'emotions',
    description: 'ILY sign - thumb, index, pinky extended',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'extended' },
    priority: 10
  },
  I_LOVE_YOU: {
    name: 'I Love You',
    type: 'phrase',
    category: 'emotions',
    description: 'ILY hand sign',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'extended' },
    priority: 10
  },
  FEAR: {
    name: 'Fear/Scared',
    type: 'emotion',
    category: 'emotions',
    description: 'Hands shaking at chest',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 6
  },
  SURPRISE: {
    name: 'Surprise',
    type: 'emotion',
    category: 'emotions',
    description: 'Hands open near face',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 6
  },
  TIRED: {
    name: 'Tired',
    type: 'emotion',
    category: 'emotions',
    description: 'Hands droop down',
    fingerPattern: { thumb: 'folded', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 5
  },
  EXCITED: {
    name: 'Excited',
    type: 'emotion',
    category: 'emotions',
    description: 'Fingers wiggle rapidly',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 6
  },
  PAIN: {
    name: 'Pain/Hurt',
    type: 'emotion',
    category: 'emotions',
    description: 'Index fingers tap together',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 7
  },
};

// Action words and commands
export const ISL_ACTIONS: Record<string, GestureDefinition> = {
  STOP: {
    name: 'Stop',
    type: 'action',
    category: 'actions',
    description: 'Flat palm facing forward',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 10
  },
  WAIT: {
    name: 'Wait',
    type: 'action',
    category: 'actions',
    description: 'Palm up, fingers wiggle',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 9
  },
  COME: {
    name: 'Come',
    type: 'action',
    category: 'actions',
    description: 'Beckoning motion with fingers',
    fingerPattern: { thumb: 'folded', index: 'half', middle: 'half', ring: 'half', pinky: 'half' },
    priority: 8
  },
  GO: {
    name: 'Go',
    type: 'action',
    category: 'actions',
    description: 'Point forward with index',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 8
  },
  HELP: {
    name: 'Help',
    type: 'action',
    category: 'actions',
    description: 'Thumbs up on flat palm',
    fingerPattern: { thumb: 'extended', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 10
  },
  EAT: {
    name: 'Eat',
    type: 'action',
    category: 'actions',
    description: 'Fingers to mouth motion',
    fingerPattern: { thumb: 'half', index: 'half', middle: 'half', ring: 'half', pinky: 'half' },
    priority: 8
  },
  DRINK: {
    name: 'Drink',
    type: 'action',
    category: 'actions',
    description: 'Cupped hand to mouth',
    fingerPattern: { thumb: 'half', index: 'half', middle: 'half', ring: 'half', pinky: 'half' },
    priority: 8
  },
  SLEEP: {
    name: 'Sleep',
    type: 'action',
    category: 'actions',
    description: 'Hands together near tilted head',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 7
  },
  WALK: {
    name: 'Walk',
    type: 'action',
    category: 'actions',
    description: 'Two fingers walking motion',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'extended', ring: 'folded', pinky: 'folded' },
    priority: 6
  },
  RUN: {
    name: 'Run',
    type: 'action',
    category: 'actions',
    description: 'Fast walking gesture',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'extended', ring: 'folded', pinky: 'folded' },
    priority: 6
  },
  SIT: {
    name: 'Sit',
    type: 'action',
    category: 'actions',
    description: 'Two fingers sitting on palm',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'extended', ring: 'folded', pinky: 'folded' },
    priority: 6
  },
  STAND: {
    name: 'Stand',
    type: 'action',
    category: 'actions',
    description: 'Two fingers standing upright',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'extended', ring: 'folded', pinky: 'folded' },
    priority: 6
  },
  LISTEN: {
    name: 'Listen',
    type: 'action',
    category: 'actions',
    description: 'Hand cupped near ear',
    fingerPattern: { thumb: 'extended', index: 'half', middle: 'half', ring: 'half', pinky: 'half' },
    priority: 7
  },
  LOOK: {
    name: 'Look/See',
    type: 'action',
    category: 'actions',
    description: 'V fingers from eyes outward',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'extended', ring: 'folded', pinky: 'folded' },
    priority: 7
  },
  SPEAK: {
    name: 'Speak/Talk',
    type: 'action',
    category: 'actions',
    description: 'Hand opens and closes near mouth',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 7
  },
  QUIET: {
    name: 'Quiet/Silent',
    type: 'action',
    category: 'actions',
    description: 'Index finger on lips (shh)',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 9
  },
  WRITE: {
    name: 'Write',
    type: 'action',
    category: 'actions',
    description: 'Writing motion on palm',
    fingerPattern: { thumb: 'half', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 5
  },
  READ: {
    name: 'Read',
    type: 'action',
    category: 'actions',
    description: 'Hands like open book',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 5
  },
  CALL: {
    name: 'Call',
    type: 'action',
    category: 'actions',
    description: 'Phone gesture at ear',
    fingerPattern: { thumb: 'extended', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'extended' },
    priority: 8
  },
  GIVE: {
    name: 'Give',
    type: 'action',
    category: 'actions',
    description: 'Hands move outward from body',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 6
  },
  TAKE: {
    name: 'Take',
    type: 'action',
    category: 'actions',
    description: 'Grabbing motion toward body',
    fingerPattern: { thumb: 'half', index: 'half', middle: 'half', ring: 'half', pinky: 'half' },
    priority: 6
  },
  OPEN: {
    name: 'Open',
    type: 'action',
    category: 'actions',
    description: 'Hands spread apart',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 5
  },
  CLOSE: {
    name: 'Close',
    type: 'action',
    category: 'actions',
    description: 'Hands come together',
    fingerPattern: { thumb: 'folded', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 5
  },
  PUSH: {
    name: 'Push',
    type: 'action',
    category: 'actions',
    description: 'Palms push forward',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 5
  },
  PULL: {
    name: 'Pull',
    type: 'action',
    category: 'actions',
    description: 'Fists pull toward body',
    fingerPattern: { thumb: 'folded', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 5
  },
  POINT: {
    name: 'Point',
    type: 'action',
    category: 'actions',
    description: 'Index finger points',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 6
  },
};

// Polite phrases and courtesies
export const ISL_COURTESIES: Record<string, GestureDefinition> = {
  PLEASE: {
    name: 'Please',
    type: 'phrase',
    category: 'courtesies',
    description: 'Flat hand circles on chest',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 9
  },
  THANK_YOU: {
    name: 'Thank You',
    type: 'phrase',
    category: 'courtesies',
    description: 'Flat hand from chin forward',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 10
  },
  SORRY: {
    name: 'Sorry',
    type: 'phrase',
    category: 'courtesies',
    description: 'Fist circles on chest',
    fingerPattern: { thumb: 'half', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 9
  },
  EXCUSE_ME: {
    name: 'Excuse Me',
    type: 'phrase',
    category: 'courtesies',
    description: 'Hand brushes off shoulder',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 7
  },
  CONGRATULATIONS: {
    name: 'Congratulations',
    type: 'phrase',
    category: 'courtesies',
    description: 'Clapping motion',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 6
  },
};

// Physical expressions and gestures
export const ISL_EXPRESSIONS: Record<string, GestureDefinition> = {
  CLAP: {
    name: 'Clap',
    type: 'action',
    category: 'expressions',
    description: 'Hands clapping together',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 8
  },
  HUG: {
    name: 'Hug',
    type: 'action',
    category: 'expressions',
    description: 'Arms crossed over chest',
    fingerPattern: { thumb: 'folded', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 8
  },
  WAVE: {
    name: 'Wave',
    type: 'action',
    category: 'expressions',
    description: 'Hand waving motion',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 8
  },
  THUMBS_UP: {
    name: 'Thumbs Up',
    type: 'action',
    category: 'expressions',
    description: 'Thumb pointing up',
    fingerPattern: { thumb: 'extended', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 9
  },
  THUMBS_DOWN: {
    name: 'Thumbs Down',
    type: 'action',
    category: 'expressions',
    description: 'Thumb pointing down',
    fingerPattern: { thumb: 'extended', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 8
  },
  PEACE: {
    name: 'Peace',
    type: 'action',
    category: 'expressions',
    description: 'Victory/Peace sign',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'extended', ring: 'folded', pinky: 'folded' },
    priority: 8
  },
  FIST_BUMP: {
    name: 'Fist Bump',
    type: 'action',
    category: 'expressions',
    description: 'Closed fist forward',
    fingerPattern: { thumb: 'folded', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 7
  },
  HIGH_FIVE: {
    name: 'High Five',
    type: 'action',
    category: 'expressions',
    description: 'Open palm forward',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 7
  },
  ROCK_ON: {
    name: 'Rock On',
    type: 'action',
    category: 'expressions',
    description: 'Horn gesture - index and pinky up',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'extended' },
    priority: 7
  },
  SHAKA: {
    name: 'Shaka/Hang Loose',
    type: 'action',
    category: 'expressions',
    description: 'Thumb and pinky extended',
    fingerPattern: { thumb: 'extended', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'extended' },
    priority: 7
  },
};

// Question words
export const ISL_QUESTIONS: Record<string, GestureDefinition> = {
  WHAT: {
    name: 'What',
    type: 'word',
    category: 'questions',
    description: 'Palms up, eyebrows raised',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 8
  },
  WHERE: {
    name: 'Where',
    type: 'word',
    category: 'questions',
    description: 'Index pointing, side to side',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 8
  },
  WHEN: {
    name: 'When',
    type: 'word',
    category: 'questions',
    description: 'Circle with index on palm',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 7
  },
  WHO: {
    name: 'Who',
    type: 'word',
    category: 'questions',
    description: 'Index circles near mouth',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 8
  },
  WHY: {
    name: 'Why',
    type: 'word',
    category: 'questions',
    description: 'Y hand touches forehead',
    fingerPattern: { thumb: 'extended', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'extended' },
    priority: 8
  },
  HOW: {
    name: 'How',
    type: 'word',
    category: 'questions',
    description: 'Knuckles together, roll outward',
    fingerPattern: { thumb: 'folded', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 7
  },
};

// People and pronouns
export const ISL_PRONOUNS: Record<string, GestureDefinition> = {
  I: {
    name: 'I/Me',
    type: 'word',
    category: 'pronouns',
    description: 'Point to self',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 9
  },
  YOU: {
    name: 'You',
    type: 'word',
    category: 'pronouns',
    description: 'Point to person',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 9
  },
  WE: {
    name: 'We/Us',
    type: 'word',
    category: 'pronouns',
    description: 'Index moves side to side',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 7
  },
  THEY: {
    name: 'They/Them',
    type: 'word',
    category: 'pronouns',
    description: 'Point to others',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 6
  },
  FRIEND: {
    name: 'Friend',
    type: 'word',
    category: 'pronouns',
    description: 'Index fingers hook together',
    fingerPattern: { thumb: 'folded', index: 'half', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 7
  },
  FAMILY: {
    name: 'Family',
    type: 'word',
    category: 'pronouns',
    description: 'F hands circle out',
    fingerPattern: { thumb: 'half', index: 'half', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 7
  },
};

// Numbers (0-10)
export const ISL_NUMBERS: Record<string, GestureDefinition> = {
  ZERO: {
    name: 'Zero / 0',
    type: 'number',
    category: 'numbers',
    description: 'O shape with hand',
    fingerPattern: { thumb: 'half', index: 'half', middle: 'half', ring: 'half', pinky: 'half' },
    priority: 5
  },
  ONE: {
    name: 'One / 1',
    type: 'number',
    category: 'numbers',
    description: 'Index finger up',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 6
  },
  TWO: {
    name: 'Two / 2',
    type: 'number',
    category: 'numbers',
    description: 'Index and middle up',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'extended', ring: 'folded', pinky: 'folded' },
    priority: 6
  },
  THREE: {
    name: 'Three / 3',
    type: 'number',
    category: 'numbers',
    description: 'Thumb, index, middle up',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'folded', pinky: 'folded' },
    priority: 6
  },
  FOUR: {
    name: 'Four / 4',
    type: 'number',
    category: 'numbers',
    description: 'Four fingers up',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 6
  },
  FIVE: {
    name: 'Five / 5',
    type: 'number',
    category: 'numbers',
    description: 'All five fingers extended',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 6
  },
  SIX: {
    name: 'Six / 6',
    type: 'number',
    category: 'numbers',
    description: 'Thumb and pinky extended (W shape)',
    fingerPattern: { thumb: 'extended', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'extended' },
    priority: 5
  },
  SEVEN: {
    name: 'Seven / 7',
    type: 'number',
    category: 'numbers',
    description: 'Thumb, index, middle extended',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'folded', pinky: 'folded' },
    priority: 5
  },
  EIGHT: {
    name: 'Eight / 8',
    type: 'number',
    category: 'numbers',
    description: 'Thumb up with three fingers',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'folded' },
    priority: 5
  },
  NINE: {
    name: 'Nine / 9',
    type: 'number',
    category: 'numbers',
    description: 'Thumb touches index (bent)',
    fingerPattern: { thumb: 'half', index: 'half', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 5
  },
  TEN: {
    name: 'Ten / 10',
    type: 'number',
    category: 'numbers',
    description: 'Thumbs up shake',
    fingerPattern: { thumb: 'extended', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 5
  },
};

// Common everyday phrases
export const ISL_COMMON_PHRASES: Record<string, GestureDefinition> = {
  HOW_ARE_YOU: {
    name: 'How Are You?',
    type: 'phrase',
    category: 'common',
    description: 'Thumbs up with questioning look',
    fingerPattern: { thumb: 'extended', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 9
  },
  I_AM_FINE: {
    name: 'I Am Fine',
    type: 'phrase',
    category: 'common',
    description: 'Thumb taps chest',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 8
  },
  NEED_HELP: {
    name: 'Need Help',
    type: 'phrase',
    category: 'common',
    description: 'Fist on open palm rises',
    fingerPattern: { thumb: 'extended', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 9
  },
  UNDERSTAND: {
    name: 'Understand',
    type: 'word',
    category: 'common',
    description: 'Index flicks up from forehead',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 7
  },
  DONT_UNDERSTAND: {
    name: "Don't Understand",
    type: 'phrase',
    category: 'common',
    description: 'Shake head with confused gesture',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 8
  },
  SLOW_DOWN: {
    name: 'Slow Down',
    type: 'phrase',
    category: 'common',
    description: 'Palms push down slowly',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 7
  },
  REPEAT: {
    name: 'Repeat/Again',
    type: 'word',
    category: 'common',
    description: 'Bent hand arcs into palm',
    fingerPattern: { thumb: 'half', index: 'half', middle: 'half', ring: 'half', pinky: 'half' },
    priority: 7
  },
  IMPORTANT: {
    name: 'Important',
    type: 'word',
    category: 'common',
    description: 'F hands meet at center',
    fingerPattern: { thumb: 'half', index: 'half', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 6
  },
  FINISHED: {
    name: 'Finished/Done',
    type: 'word',
    category: 'common',
    description: 'Open hands flip outward',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 7
  },
  BEAUTIFUL: {
    name: 'Beautiful',
    type: 'word',
    category: 'common',
    description: 'Open hand circles face',
    fingerPattern: { thumb: 'extended', index: 'extended', middle: 'extended', ring: 'extended', pinky: 'extended' },
    priority: 6
  },
  GOOD_JOB: {
    name: 'Good Job',
    type: 'phrase',
    category: 'common',
    description: 'Thumbs up with nod',
    fingerPattern: { thumb: 'extended', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 8
  },
  VERY_GOOD: {
    name: 'Very Good',
    type: 'phrase',
    category: 'common',
    description: 'Two thumbs up',
    fingerPattern: { thumb: 'extended', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 8
  },
};

// Emergency and safety phrases
export const ISL_EMERGENCY: Record<string, GestureDefinition> = {
  DANGER: {
    name: 'Danger',
    type: 'word',
    category: 'emergency',
    description: 'Fist strikes palm',
    fingerPattern: { thumb: 'folded', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'folded' },
    priority: 9
  },
  EMERGENCY: {
    name: 'Emergency',
    type: 'word',
    category: 'emergency',
    description: 'E hand shakes',
    fingerPattern: { thumb: 'half', index: 'half', middle: 'half', ring: 'half', pinky: 'half' },
    priority: 9
  },
  CALL_POLICE: {
    name: 'Call Police',
    type: 'phrase',
    category: 'emergency',
    description: 'Phone gesture + badge',
    fingerPattern: { thumb: 'extended', index: 'folded', middle: 'folded', ring: 'folded', pinky: 'extended' },
    priority: 8
  },
  HOSPITAL: {
    name: 'Hospital',
    type: 'word',
    category: 'emergency',
    description: 'Cross on arm',
    fingerPattern: { thumb: 'folded', index: 'extended', middle: 'extended', ring: 'folded', pinky: 'folded' },
    priority: 7
  },
  MEDICINE: {
    name: 'Medicine',
    type: 'word',
    category: 'emergency',
    description: 'Middle finger on palm circles',
    fingerPattern: { thumb: 'half', index: 'folded', middle: 'extended', ring: 'folded', pinky: 'folded' },
    priority: 6
  },
};

// Combine all gestures for detection (sorted by priority for better matching)
export const ALL_GESTURES: Record<string, GestureDefinition> = {
  // High priority phrases first
  ...ISL_EMOTIONS,
  ...ISL_RESPONSES,
  ...ISL_GREETINGS,
  ...ISL_COURTESIES,
  ...ISL_ACTIONS,
  ...ISL_EXPRESSIONS,
  ...ISL_QUESTIONS,
  ...ISL_PRONOUNS,
  ...ISL_COMMON_PHRASES,
  ...ISL_EMERGENCY,
  ...ISL_NUMBERS,
  // Letters have lower priority
  ...ISL_ALPHABET,
};

// Get gestures sorted by priority
export const getSortedGestures = (): [string, GestureDefinition][] => {
  return Object.entries(ALL_GESTURES).sort((a, b) => {
    const priorityA = a[1].priority || 0;
    const priorityB = b[1].priority || 0;
    return priorityB - priorityA;
  });
};

// Get gestures by category
export const getGesturesByCategory = (category: string): GestureDefinition[] => {
  return Object.values(ALL_GESTURES).filter(g => g.category === category);
};

// Get all categories
export const getCategories = (): string[] => {
  const categories = new Set(Object.values(ALL_GESTURES).map(g => g.category));
  return Array.from(categories);
};

export type GestureKey = keyof typeof ALL_GESTURES;
