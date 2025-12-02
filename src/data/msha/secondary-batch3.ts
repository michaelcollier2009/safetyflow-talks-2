import type { TrainingTemplate, SafetyFocus } from '../trainingTypes';

const FOCUS: SafetyFocus = 'MSHA';

const makeMshaSecondaryId = (n: number): string =>
  `msha_secondary_${String(n).padStart(2, '0')}`;

export const MSHA_SECONDARY_BATCH3: TrainingTemplate[] = [
  {
    id: makeMshaSecondaryId(21),
    focus: FOCUS,
    shortTitle: 'Spot checks – haul road defects',
    fullTitle:
      'Short Focus – Spotting Haul Road Defects – MSHA',
    purpose:
      'Sharpen eyes for ruts, soft spots, and berm damage before they cause a rollover or stuck truck.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Driver reports rut before it becomes a trap',
      body:
        'A haul truck operator noticed a deepening rut on the inside of a curve and reported it. Maintenance fixed it before a loaded truck dropped in and lost control.',
      lesson:
        'One radio call about a rut can prevent the crash everyone remembers.',
    },
    keyFactsAndReferences: [
      'Road defects grow quickly under heavy loads.',
      'Early reporting reduces downtime and risk.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'What to look for today',
        bullets: [
          'Ruts, potholes, and washboarding on grades and curves.',
          'Soft shoulders near edges and berms.',
          'Standing water hiding defects.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Slow down when you see defects; do not “test” them.',
          'Call them in immediately with location and direction of travel.',
        ],
      },
    ],
    crewDiscussion: [
      'Where did you see the worst haul road spot on your last shift?',
      'Do operators feel their reports actually get acted on?',
    ],
    tags: ['MSHA', 'Haul roads', 'Inspections'],
  },
  {
    id: makeMshaSecondaryId(22),
    focus: FOCUS,
    shortTitle: 'Dump point walk-around',
    fullTitle:
      'Quick Check – Dump Point Conditions – MSHA',
    purpose:
      'Reinforce fast visual checks of dump points before backing and dumping.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Low berm spotted during pre-shift check',
      body:
        'A supervisor noticed a dump berm worn down below axle height during a quick walk-around. Haulage was stopped and the berm rebuilt before shift start.',
      lesson:
        'The easiest time to fix a dump is before the first truck backs up.',
    },
    keyFactsAndReferences: [
      'Dump points change as material is moved.',
      'Short inspections prevent dangerous surprises mid-shift.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Look for',
        bullets: [
          'Berm height and solid construction.',
          'Cracks or slumps at the edge.',
          'Soft or loose material where tires will stop.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Do not dump if berms are low, broken, or soft.',
          'Report and barricade bad dumps until repaired.',
        ],
      },
    ],
    crewDiscussion: [
      'Who owns checking dump conditions at the start of each shift?',
      'Do we ever feel pressured to “just dump this load” on a bad edge?',
    ],
    tags: ['MSHA', 'Dump points', 'Edges'],
  },
  {
    id: makeMshaSecondaryId(23),
    focus: FOCUS,
    shortTitle: 'Flyrock awareness around blasts',
    fullTitle:
      'Flyrock Awareness Around Blasting – MSHA',
    purpose:
      'Reinforce standoff distances and shelter from flyrock during blasting.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Windshield cracked by flyrock at borderline distance',
      body:
        'A light vehicle was parked near the edge of a blast exclusion zone. A small piece of rock traveled farther than expected and cracked the windshield.',
      lesson:
        'If flyrock can reach your truck, it can reach your body. Distance matters.',
    },
    keyFactsAndReferences: [
      'Blast design and burden affect flyrock risk.',
      'Wind, topography, and stemming quality change actual throw.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Look for',
        bullets: [
          'People or vehicles creeping toward the blast line.',
          'Unclear or poorly marked exclusion zones.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Stay within designated safe areas during blasts.',
          'Challenge anyone who wants to “watch from a better angle.”',
        ],
      },
    ],
    crewDiscussion: [
      'Are our current blast exclusion zones respected every time?',
      'Where do people try to “just watch” that is too close?',
    ],
    tags: ['MSHA', 'Blasting', 'Flyrock'],
  },
  {
    id: makeMshaSecondaryId(24),
    focus: FOCUS,
    shortTitle: 'Hand signals and radio backup',
    fullTitle:
      'Hand Signals and Radio Backup – MSHA',
    purpose:
      'Strengthen shared hand signals so work can continue safely when radios fail or noise is high.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Loader and truck avoid collision using hand signal',
      body:
        'When radio contact dropped, a loader operator used a clear stop signal and eye contact to keep a truck from backing into his swing radius.',
      lesson:
        'A common language of simple signals can stop accidents when electronics do not cooperate.',
    },
    keyFactsAndReferences: [
      'Hand signals must be standardized and understood by all.',
      'Backup methods are critical during noise or radio outages.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Look for',
        bullets: [
          'Workers improvising signals that others do not know.',
          'Assumptions that “everyone understands” without practice.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Review a small set of standard signals regularly.',
          'Use stop signals when there is any doubt or confusion.',
        ],
      },
    ],
    crewDiscussion: [
      'Do our crews truly share the same signals, or just think they do?',
      'When was the last time we practiced signals as a group?',
    ],
    tags: ['MSHA', 'Communication', 'Hand signals'],
  },
  {
    id: makeMshaSecondaryId(25),
    focus: FOCUS,
    shortTitle: 'Quick PPE reality check',
    fullTitle:
      'Quick PPE Reality Check for Miners – MSHA',
    purpose:
      'Remind crews that PPE must match actual tasks, not just meet minimum rules.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Glove choice turns small cut into deep laceration',
      body:
        'A miner used thin knit gloves to handle sharp metal, assuming “something is better than nothing.” The glove snagged and pulled his hand into the edge.',
      lesson:
        'Wrong PPE can be worse than none if it creates false confidence.',
    },
    keyFactsAndReferences: [
      'Task-specific PPE selection prevents the wrong gear for high hazards.',
      'Fit and condition are as important as having equipment.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Look for',
        bullets: [
          'Gloves not suited to sharp edges or chemicals.',
          'Old, scratched safety glasses used in grinding and chipping areas.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Stop and swap PPE when the task risk changes.',
          'Replace damaged PPE instead of “making do.”',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we see the biggest mismatch between PPE and tasks?',
      'Do miners feel they can request different PPE without hassle?',
    ],
    tags: ['MSHA', 'PPE', 'Task-based'],
  },
  {
    id: makeMshaSecondaryId(26),
    focus: FOCUS,
    shortTitle: 'Quick check – loose ground indicators',
    fullTitle:
      'Quick Check – Loose Ground Indicators – MSHA',
    purpose:
      'Build habits for noticing early signs of loose or unstable ground underground or in pits.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Minor rock fall avoided after noticing crack',
      body:
        'A miner noticed a new crack along a rib and reported it. The area was supported before a slab could fall.',
      lesson:
        'Most “sudden” falls send quiet warnings first. We must train ourselves to hear them.',
    },
    keyFactsAndReferences: [
      'Cracks, sloughing, and drummy sounds are key early indicators.',
      'Reporting and barricading are immediate controls.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Look for',
        bullets: [
          'New cracks along backs, ribs, or highwalls.',
          'Fresh spalling or rock on the ground.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Do not work under suspect areas.',
          'Barricade and report hazards immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Where have you seen questionable ground on this site?',
      'Do people ever “just work under it” instead of reporting?',
    ],
    tags: ['MSHA', 'Ground control', 'Inspections'],
  },
  {
    id: makeMshaSecondaryId(27),
    focus: FOCUS,
    shortTitle: 'Fueling and shutdown fire checks',
    fullTitle:
      'Fueling and Shutdown Fire Checks – MSHA',
    purpose:
      'Encourage quick fire-risk checks during fueling and end-of-shift shutdowns.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Leak spotted during routine fueling',
      body:
        'During fueling, an operator saw a diesel drip on a hot engine component and tagged the unit out. A potential fire was stopped before it started.',
      lesson:
        'Fueling and shutdown are natural times to catch leaks and fire hazards.',
    },
    keyFactsAndReferences: [
      'Fuel leaks on hot surfaces are a leading cause of equipment fires.',
      'End-of-shift checks prevent surprises for the next crew.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Look for',
        bullets: [
          'Wet or stained areas near fuel, oil, and hydraulic lines.',
          'Trash, rags, and debris in engine compartments.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Do not ignore small leaks; tag and report.',
          'Clean combustible buildup regularly, not just for inspections.',
        ],
      },
    ],
    crewDiscussion: [
      'Do operators feel rushed during fueling and shutdown?',
      'How can we bake fire checks into what we already do?',
    ],
    tags: ['MSHA', 'Fires', 'Fueling'],
  },
  {
    id: makeMshaSecondaryId(28),
    focus: FOCUS,
    shortTitle: 'Conveyor cleanup snapshot',
    fullTitle:
      'Conveyor Cleanup Snapshot – Lockout, Spills, and Access – MSHA',
    purpose:
      'Highlight safe cleanup practices around belts and transfer points.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Worker pulled toward moving belt while shoveling',
      body:
        'A miner tried to shovel spilled material from near a running conveyor. His boot slipped and he almost fell toward an unguarded section.',
      lesson:
        'No cleanup task is worth reaching into an active conveyor system.',
    },
    keyFactsAndReferences: [
      'Lockout and guarding are critical during cleanup near moving parts.',
      'Spills must be managed without putting people in danger zones.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Look for',
        bullets: [
          'Spillage requiring workers to stand close to moving belts.',
          'Missing or opened guards at pulleys and drives.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Lock out conveyors when cleaning near nip points.',
          'Use tools and long handles to keep distance when possible.',
        ],
      },
    ],
    crewDiscussion: [
      'Where is conveyor cleanup most common on this property?',
      'Do we ever shortcut lockout “just to grab a shovel of spillage”?',
    ],
    tags: ['MSHA', 'Conveyors', 'Cleanup'],
  },
  {
    id: makeMshaSecondaryId(29),
    focus: FOCUS,
    shortTitle: 'Shift-start emergency reminder',
    fullTitle:
      'Shift-Start Emergency Reminder – Routes, Numbers, and Roles – MSHA',
    purpose:
      'Keep emergency routes, contact numbers, and basic roles fresh in everyone’s mind.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Faster medical response after practiced drill',
      body:
        'A miner collapsed on site. Because crews had recently reviewed routes and contact steps, EMS access was smooth and timely.',
      lesson:
        'The worst time to figure out an emergency plan is during the emergency.',
    },
    keyFactsAndReferences: [
      'Frequent small reminders make full drills more effective.',
      'Knowing who to call and where to go saves minutes when they matter most.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Know today',
        bullets: [
          'Your nearest emergency route and assembly point.',
          'How to call for help from your current work area.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Mentally rehearse what you would do if an emergency started right now.',
          'Clarify any confusion about routes or numbers before starting work.',
        ],
      },
    ],
    crewDiscussion: [
      'If someone needed EMS right now, what would your first two steps be?',
      'Are any route maps or contact lists out of date?',
    ],
    tags: ['MSHA', 'Emergency response', 'Reminders'],
  },
  {
    id: makeMshaSecondaryId(30),
    focus: FOCUS,
    shortTitle: 'Fatigue check-in at lineup',
    fullTitle:
      'Fatigue Check-In at Lineup – MSHA',
    purpose:
      'Create space for crews to acknowledge fatigue and adjust work where possible.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Loader operator swapped after admitting fatigue',
      body:
        'A loader operator said he felt too tired to safely work near a busy highwall. The supervisor reassigned tasks and avoided putting him in the highest-risk role.',
      lesson:
        'It takes more courage to admit fatigue than to hide it. Supervisors must reward honesty, not speed.',
    },
    keyFactsAndReferences: [
      'Fatigue impacts reaction time and judgment.',
      'Lineup is a natural time to gauge crew readiness.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Look for',
        bullets: [
          'Crew members unusually quiet, irritable, or unfocused.',
          'Recent long shifts, rotations, or overtime.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Encourage honest discussion of fatigue without punishment.',
          'Adjust assignments or break schedules when risk is high.',
        ],
      },
    ],
    crewDiscussion: [
      'Do miners feel safe saying “I am too tired for that job today”?',
      'How can supervisors support fatigue reporting instead of dismissing it?',
    ],
    tags: ['MSHA', 'Fatigue', 'Supervision'],
  },
];
