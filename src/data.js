export const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

export const DAY_CONFIG = [
  { type: 'lift',   label: 'Lift Day',              color: 'red',    icon: '🏋️' },
  { type: 'cycle',  label: 'Cycle Day (6:30am)',    color: 'blue',   icon: '🚴' },
  { type: 'rest',   label: 'Rest / WFH',            color: 'accent', icon: '💆' },
  { type: 'lift',   label: 'Lift Day',              color: 'red',    icon: '🏋️' },
  { type: 'cycle',  label: 'Cycle Day (6:30am)',    color: 'blue',   icon: '🚴' },
  { type: 'prep',   label: 'Meal Prep + Cheat',     color: 'orange', icon: '🍳' },
  { type: 'rest',   label: 'Full Rest',             color: 'accent', icon: '😴' },
];

export const DAY_NOTES = [
  'Resistance circuit tonight. Batch cook rice & chicken if you can.',
  '6:30am ride — banana + PB pre-ride. Add ~150 kcal to your day.',
  'WFH day — smash 3L water. Light walk if no cycling.',
  'Resistance circuit — push harder than Monday. You\'re warmed up for the week!',
  '6:30am ride — strong finish to the week. Cheat meal candidate tonight.',
  'Meal prep afternoon. Cook all chicken, rice, boil eggs, roast sweet potato.',
  'Full rest. Reflect on the week. Weigh in tomorrow morning.',
];

export const MEALS = [
  [
    { time:'7:00am',  name:'Oats + YoPro + Banana',        desc:'80g Aldi oats, 1 banana, 150g YoPro plain, splash milk', p:28, c:68, f:8,  kcal:460, type:'breakfast' },
    { time:'12:30pm', name:'Chicken Rice Bowl',            desc:'150g prepped chicken, 200g rice, frozen veg, olive oil',  p:48, c:58, f:9,  kcal:510, type:'lunch'     },
    { time:'3:30pm',  name:'Boiled Eggs + Tomatoes',       desc:'2 boiled eggs + cherry tomatoes from the fridge',         p:14, c:4,  f:10, kcal:162, type:'snack'     },
    { time:'7:00pm',  name:'Paneer & Veg Stir-fry',        desc:'150g paneer, frozen veg, garlic, spices, 150g rice',      p:32, c:52, f:18, kcal:490, type:'dinner'    },
  ],
  [
    { time:'6:20am',  name:'Pre-ride: Banana + PB',        desc:'1 banana + 1 tbsp Aldi natural PB — quick ride fuel',     p:5,  c:28, f:8,  kcal:200, type:'breakfast' },
    { time:'9:00am',  name:'Coffee + YoPro',               desc:'Post-ride recovery — YoPro + long black at office',       p:20, c:12, f:0,  kcal:130, type:'snack'     },
    { time:'12:30pm', name:'Chicken Sweet Potato Bowl',    desc:'150g chicken, 200g roasted sweet potato, spinach salad',  p:44, c:48, f:9,  kcal:450, type:'lunch'     },
    { time:'3:30pm',  name:'Boiled Eggs',                  desc:'2 boiled eggs — prepped Sunday',                          p:13, c:1,  f:10, kcal:148, type:'snack'     },
    { time:'7:30pm',  name:'Bean & Paneer Bowl',           desc:'150g paneer, kidney beans, spinach, tomatoes, rice',      p:38, c:55, f:16, kcal:510, type:'dinner'    },
  ],
  [
    { time:'7:00am',  name:'Banana at home',               desc:'1 banana before leaving — quick and easy',                p:2,  c:27, f:0,  kcal:116, type:'breakfast' },
    { time:'10:30am', name:'YoPro at office',              desc:'1 YoPro Greek yogurt — high protein mid-morning snack',   p:20, c:12, f:0,  kcal:130, type:'snack'     },
    { time:'12:30pm', name:'Chicken Rice Bowl',            desc:'Prepped chicken + rice + frozen veg',                     p:48, c:58, f:9,  kcal:510, type:'lunch'     },
    { time:'7:00pm',  name:'Egg Fried Rice (15-min)',      desc:'2 eggs + leftover rice + frozen veg + low-sodium soy',    p:22, c:55, f:12, kcal:418, type:'dinner'    },
  ],
  [
    { time:'7:00am',  name:'Oats + YoPro + PB',           desc:'80g oats + 150g YoPro + 1 tbsp peanut butter',            p:30, c:65, f:12, kcal:488, type:'breakfast' },
    { time:'12:30pm', name:'Chicken Sweet Potato Bowl',    desc:'150g chicken + sweet potato + salad',                     p:44, c:48, f:9,  kcal:450, type:'lunch'     },
    { time:'3:30pm',  name:'Boiled Eggs + Tomatoes',       desc:'2 boiled eggs + cherry tomatoes',                         p:14, c:4,  f:10, kcal:162, type:'snack'     },
    { time:'7:00pm',  name:'Paneer Stir-fry',              desc:'150g paneer + veg + spices + 150g rice',                  p:32, c:52, f:18, kcal:490, type:'dinner'    },
  ],
  [
    { time:'6:20am',  name:'Pre-ride: Banana + PB',        desc:'Quick pre-ride fuel — banana + peanut butter',            p:5,  c:28, f:8,  kcal:200, type:'breakfast' },
    { time:'9:00am',  name:'Coffee + YoPro',               desc:'Post-ride recovery — YoPro + long black',                 p:20, c:12, f:0,  kcal:130, type:'snack'     },
    { time:'12:30pm', name:'Chicken Rice Bowl',            desc:'Prepped chicken + rice + frozen veg',                     p:48, c:58, f:9,  kcal:510, type:'lunch'     },
    { time:'3:30pm',  name:'Boiled Eggs',                  desc:'2 boiled eggs',                                           p:13, c:1,  f:10, kcal:148, type:'snack'     },
    { time:'7:30pm',  name:'Chilli Paneer Bowl (15-min)',  desc:'Paneer + canned beans + tomatoes + spices + rice',        p:38, c:55, f:16, kcal:510, type:'dinner'    },
  ],
  [
    { time:'8:00am',  name:'Big Weekend Eggs',             desc:'3 scrambled eggs + 2 toast + spinach + coffee',           p:26, c:34, f:16, kcal:380, type:'breakfast' },
    { time:'12:00pm', name:'Paneer Wrap (15-min)',         desc:'Paneer + beans + YoPro as sour cream + wrap/rice',        p:35, c:45, f:14, kcal:446, type:'lunch'     },
    { time:'2:30pm',  name:'Prep Snack',                   desc:'Boiled egg + tomatoes while meal prepping',               p:8,  c:4,  f:5,  kcal:93,  type:'snack'     },
    { time:'7:30pm',  name:'CHEAT MEAL 🎉',                desc:'Your choice — pasta, takeaway, whatever you want!',       p:25, c:80, f:20, kcal:600, type:'dinner'    },
  ],
  [
    { time:'8:30am',  name:'Oats + PB + Honey',           desc:'80g Aldi oats + 1 tbsp PB + drizzle of honey',            p:18, c:72, f:12, kcal:468, type:'breakfast' },
    { time:'12:30pm', name:'Chicken Wrap (15-min)',        desc:'Prepped chicken + beans + YoPro + wrap — 10-min assembly',p:44, c:40, f:10, kcal:428, type:'lunch'     },
    { time:'3:30pm',  name:'YoPro + Banana',               desc:'Afternoon snack combo',                                   p:21, c:38, f:0,  kcal:238, type:'snack'     },
    { time:'7:00pm',  name:'Paneer & Veg Soup',            desc:'Paneer + frozen veg + stock + spices. Light and easy.',   p:28, c:20, f:14, kcal:314, type:'dinner'    },
  ],
];

export const MACRO_TARGETS = { kcal: 1950, p: 155, c: 190, f: 60 };

export const EXERCISES = [
  { name: 'Goblet Squat',         sets: '3 × 12', muscle: 'Quads, Glutes',      weight: true },
  { name: 'Push-Up',              sets: '3 × 15', muscle: 'Chest, Triceps',     weight: false },
  { name: 'Romanian Deadlift',    sets: '3 × 12', muscle: 'Hamstrings, Glutes', weight: true },
  { name: 'Bent-Over Row',        sets: '3 × 12', muscle: 'Back, Biceps',       weight: true },
  { name: 'Shoulder Press',       sets: '3 × 10', muscle: 'Shoulders',          weight: true },
  { name: 'Reverse Lunges',       sets: '3 × 10 each', muscle: 'Glutes, Quads', weight: true },
  { name: 'Bicep Curl',           sets: '3 × 12', muscle: 'Biceps',             weight: true },
  { name: 'Tricep Dips',          sets: '3 × 15', muscle: 'Triceps',            weight: false },
  { name: 'Plank Pull-Through',   sets: '3 × 8 each', muscle: 'Core, Stability', weight: false },
  { name: 'Burpee',               sets: '3 × 10', muscle: 'Full Body Finisher', weight: false },
];

export const GROCERY_ITEMS = {
  proteins: [
    { name: 'Coles RSPCA Chicken Breast 1kg', store: 'Coles',      price: 10.00 },
    { name: 'Paneer (Coles or Aldi)',          store: 'Coles/Aldi', price: 4.50  },
    { name: 'YoPro Greek Yogurt 6-pack plain', store: 'Coles',      price: 9.00  },
    { name: 'Coles Free Range Eggs 12-pack',   store: 'Coles',      price: 5.00  },
    { name: 'Aldi Kidney Beans canned × 2',    store: 'Aldi',       price: 2.00  },
  ],
  vegs: [
    { name: 'Aldi Baby Spinach 200g',          store: 'Aldi',       price: 2.00  },
    { name: 'Aldi Frozen Mixed Veg 1kg',       store: 'Aldi',       price: 2.00  },
    { name: 'Coles Basmati Rice 1kg',          store: 'Coles',      price: 2.50  },
    { name: 'Aldi Sweet Potato ~1kg loose',    store: 'Aldi',       price: 2.00  },
    { name: 'Aldi Cherry Tomatoes punnet',     store: 'Aldi',       price: 2.00  },
  ],
  pantry: [
    { name: 'Aldi Natural Peanut Butter',      store: 'Aldi',       price: 3.00  },
    { name: 'Aldi Oats 1kg',                   store: 'Aldi',       price: 2.00  },
    { name: 'Bananas bunch (~6)',              store: 'Coles/Aldi', price: 2.50  },
    { name: 'Low-sodium soy sauce small',      store: 'Coles',      price: 2.50  },
  ],
};

export const HABITS = [
  { id: 'water',    label: 'Drink 3L+ water',              icon: '💧' },
  { id: 'protein',  label: 'Hit 150g+ protein',            icon: '🥩' },
  { id: 'steps',    label: '5k+ steps or cycling day',     icon: '👟' },
  { id: 'sodium',   label: 'Under 2,000mg sodium',         icon: '🧂' },
  { id: 'sleep',    label: '7–8 hrs sleep last night',     icon: '😴' },
  { id: 'beans',    label: 'Rinsed canned beans',          icon: '🫘' },
  { id: 'nosnack',  label: 'No mindless late-night snacks',icon: '🌙' },
  { id: 'stretch',  label: '5-min stretch / mobility',     icon: '🧘' },
];

export const REMINDERS = [
  { title: 'Morning ride',        time: '6:15am — Tue, Thu, Sat', note: 'Kit up. Banana + PB before you go.', type: 'cycling' },
  { title: 'Resistance circuit',  time: '6:30pm — Mon & Thu',     note: '20-min circuit. Set up before dinner.', type: 'lift' },
  { title: 'Meal prep session',   time: '2:00pm — Saturday',      note: 'Rice, chicken, eggs, sweet potato.', type: 'meal' },
  { title: 'Grocery run',         time: 'Morning — Sunday',       note: 'Coles first then Aldi.', type: 'habit' },
  { title: 'Mid-morning snack',   time: '10:30am — Weekdays',     note: 'YoPro yogurt — don\'t skip the protein.', type: 'meal' },
  { title: 'Water check',         time: '5:30pm — Daily',         note: 'Hit 3L before you leave. Refill bottle.', type: 'habit' },
  { title: 'Post-ride protein',   time: '8:00am — Ride days',     note: 'YoPro immediately after cycling.', type: 'meal' },
  { title: 'Weekly weigh-in',     time: '7:00am — Monday',        note: 'Same time, same conditions every week.', type: 'habit' },
];
