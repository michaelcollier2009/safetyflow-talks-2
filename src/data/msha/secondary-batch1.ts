import type { TrainingTemplate, SafetyFocus } from '../trainingTypes';

const FOCUS: SafetyFocus = 'MSHA';

const makeMshaSecondaryId = (n: number): string =>
  `msha_secondary_${String(n).padStart(2, '0')}`;

export const MSHA_SECONDARY_BATCH1: TrainingTemplate[] = [
  {
    id: makeMshaSecondaryId(1),
    focus: FOCUS,
    shortTitle: 'Pre-shift exam quick drill',
    fullTitle:
      'Short Drill – Pre-Shift Examination Habits – MSHA',
    purpose:
      'Sharpen the way miners look for hazards during required pre-shift exams so serious issues are caught before machines move or crews enter.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Missed hazard spotted after start-up',
      body:
        'A loose guard on a conveyor tail pulley was only noticed after the belt started for the day. The hazard had been visible during pre-shift but was overlooked.',
      lesson:
        'If pre-shift exams become a checkbox exercise, real hazards will walk right past us.',
    },
    keyFactsAndReferences: [
      'Pre-shift and on-shift examinations are required by MSHA.',
      'Documented findings and corrections show that hazards are taken seriously.',
    ],
    sections: [
      {
        id: 'focus',
        title: 'Three focus points for today',
        bullets: [
          'Guards and covers in place and secure.',
          'Ground and highwalls in the areas you will enter.',
          'Walkways, ladders, and travelways clear and in good repair.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'If you find something, write it up and make sure it gets addressed.',
          'Treat exam time as hazard-hunting, not paperwork.',
        ],
      },
    ],
    crewDiscussion: [
      'What is one hazard you have caught because you slowed down during an exam?',
    ],
    tags: ['MSHA', 'Pre-shift exam', 'Inspections'],
  },
  {
    id: makeMshaSecondaryId(2),
    focus: FOCUS,
    shortTitle: 'Seatbelt habit in mobile equipment',
    fullTitle:
      'Micro-Habit – Seatbelts in Haul Trucks and Loaders – MSHA',
    purpose:
      'Turn seatbelt use into an automatic habit so operators are protected during rollovers and sudden stops.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Non-belted operator thrown in cab',
      body:
        'A haul truck hit a rut and lurched sideways. The unbelted operator was thrown across the cab and struck the interior hard.',
      lesson:
        'The cab is built to protect you, but only if you stay in the seat when things go wrong.',
    },
    keyFactsAndReferences: [
      'Seatbelts are required on many types of mobile mining equipment.',
      'Most rollover fatalities involve unbelted operators.',
    ],
    sections: [
      {
        id: 'habit',
        title: 'Seatbelt habit loop',
        bullets: [
          'Key on, belt on – before the machine moves.',
          'Belt stays on anytime the equipment is in gear.',
          'Machine off, belt off – after you have fully parked.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Supervisors and peers reinforce seatbelt use every time, no exceptions.',
          'Report damaged or missing belts so they can be fixed quickly.',
        ],
      },
    ],
    crewDiscussion: [
      'What excuses do people use for not buckling up, and how do we shut those down?',
    ],
    tags: ['MSHA', 'Seatbelts', 'Mobile equipment'],
  },
  {
    id: makeMshaSecondaryId(3),
    focus: FOCUS,
    shortTitle: 'Spotter signals at dumps',
    fullTitle:
      'Short Talk – Spotter Signals at Dumps and Load-Outs – MSHA',
    purpose:
      'Tighten communication between spotters and operators at dump points and load-out areas.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Mixed hand signals cause confusion',
      body:
        'At a busy dump point, different spotters used different hand signals. One operator misread a signal and backed too far toward the edge.',
      lesson:
        'If each person has their own “language,” it is only a matter of time before you say the wrong thing with your hands.',
    },
    keyFactsAndReferences: [
      'Clear, agreed hand and radio signals reduce backing incidents.',
      'Spotters must stay out of pinch points and maintain eye contact.',
    ],
    sections: [
      {
        id: 'signals',
        title: 'Signal basics',
        bullets: [
          'Agree on standard hand signals for stop, back, and turn.',
          'Use radios to back up hand signals when noise or dust is high.',
          'Stop work if signals are unclear or lost.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Only one person directs the truck at a time.',
          'Spotters stay visible and clear of travel paths.',
        ],
      },
    ],
    crewDiscussion: [
      'Do all operators and spotters here use the same signals?',
    ],
    tags: ['MSHA', 'Spotters', 'Dump safety'],
  },
  {
    id: makeMshaSecondaryId(4),
    focus: FOCUS,
    shortTitle: 'Travelways, handrails, and slip hazards',
    fullTitle:
      'Quick Review – Travelways, Handrails, and Slip Hazards – MSHA',
    purpose:
      'Prevent slips, trips, and falls on stairs, ladders, and walkways across mine sites.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Fall on wet plant stairs',
      body:
        'A miner slipped on a metal stairway where process water and mud had built up. The handrail was within reach but he was not using it.',
      lesson:
        'Handrails only help if your hand is on them when your foot goes out.',
    },
    keyFactsAndReferences: [
      'MSHA rules require safe access and travelways.',
      'Water, grease, and loose material are key slip drivers.',
    ],
    sections: [
      {
        id: 'checks',
        title: 'Simple travelway check',
        bullets: [
          'Are stairs and walkways clear of mud, ice, and loose rock?',
          'Are handrails solid and continuous where they are needed?',
          'Are ladders secured and in good repair?',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Use handrails every time on stairs.',
          'Report or correct slick spots and broken steps immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are slip hazards most common on your route to and from work?',
    ],
    tags: ['MSHA', 'Travelways', 'Slips trips falls'],
  },
  {
    id: makeMshaSecondaryId(5),
    focus: FOCUS,
    shortTitle: 'Working near highwalls – stand-off reminder',
    fullTitle:
      'Micro-Reminder – Working Near Highwalls and Benches – MSHA',
    purpose:
      'Reinforce safe distances and positioning when working near highwalls, banks, and benches.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Dozer crowding the toe of a wall',
      body:
        'A dozer operator worked very close to the toe of a weathered bank to clean up spillage. Sections of material broke loose unexpectedly near the blade.',
      lesson:
        'If you work under the problem, you are part of the problem when it fails.',
    },
    keyFactsAndReferences: [
      'Loose material above you is always a potential energy source.',
      'Equipment position matters as much as wall condition.',
    ],
    sections: [
      {
        id: 'reminder',
        title: 'Stand-off behaviors',
        bullets: [
          'Stay back far enough that a reasonable wall failure cannot reach your cab.',
          'Use longer reach or different equipment when walls are suspect.',
          'Do not work under overhangs or obvious loose rock.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Stop and call a supervisor if wall conditions look worse than normal.',
          'Adjust traffic and work patterns quickly when conditions change.',
        ],
      },
    ],
    crewDiscussion: [
      'Are there walls or banks today that warrant a bigger buffer than usual?',
    ],
    tags: ['MSHA', 'Highwall', 'Ground control'],
  },
  {
    id: makeMshaSecondaryId(6),
    focus: FOCUS,
    shortTitle: 'Lockout tags that tell the story',
    fullTitle:
      'Short Talk – Writing Clear Lockout Tags – MSHA',
    purpose:
      'Improve the clarity of lockout tags so everyone understands who locked out, why, and what must happen before restart.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Vague tag creates confusion at switch',
      body:
        'A main disconnect was tagged “do not start” with no name, date, or reason. Several people were unsure whether work was still underway or complete.',
      lesson:
        'If a tag does not answer basic questions, people will start guessing. Guessing and energy do not mix.',
    },
    keyFactsAndReferences: [
      'Lockout devices must identify the person applying them.',
      'Good tags reduce accidental attempts at restart.',
    ],
    sections: [
      {
        id: 'content',
        title: 'What every tag should say',
        bullets: [
          'Name of person applying the lock and tag.',
          'Date and reason for lockout (e.g., “liner change,” “belt repair”).',
          'Contact information or crew if follow-up is needed.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Never remove someone else’s lock or tag without following procedure.',
          'Update or replace illegible or damaged tags.',
        ],
      },
    ],
    crewDiscussion: [
      'Would someone who walks up to your lockout point understand what is going on?',
    ],
    tags: ['MSHA', 'Lockout/tagout', 'Tags'],
  },
  {
    id: makeMshaSecondaryId(7),
    focus: FOCUS,
    shortTitle: 'Fire extinguisher ready check',
    fullTitle:
      'Short Drill – Fire Extinguisher Condition and Access – MSHA',
    purpose:
      'Verify that extinguishers on equipment and around the mine are ready, accessible, and properly mounted.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Empty extinguisher during small equipment fire',
      body:
        'During a small engine fire, a miner grabbed the nearest extinguisher and found the gauge in the red. The fire grew before a working unit could be found.',
      lesson:
        'An extinguisher that will not discharge is just extra weight on the wall or machine.',
    },
    keyFactsAndReferences: [
      'Extinguishers must be inspected regularly and kept accessible.',
      'Correct type and size matter for fuel and electrical fires.',
    ],
    sections: [
      {
        id: 'check',
        title: '30-second extinguisher check',
        bullets: [
          'Is it in its proper location and easy to reach?',
          'Is the gauge in the green and pin/seal intact?',
          'Is the label legible and the nozzle unobstructed?',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Report missing, discharged, or damaged units immediately.',
          'Do not block extinguishers with tools, pallets, or parts.',
        ],
      },
    ],
    crewDiscussion: [
      'When did you last actually look at the gauge on the extinguisher nearest you?',
    ],
    tags: ['MSHA', 'Fire protection', 'Extinguishers'],
  },
  {
    id: makeMshaSecondaryId(8),
    focus: FOCUS,
    shortTitle: 'Housekeeping at belt drives and tail pieces',
    fullTitle:
      'Quick Focus – Housekeeping Around Belt Drives and Tail Pieces – MSHA',
    purpose:
      'Reduce fire and entanglement risk by keeping belt drives, tail pieces, and take-up areas clean and accessible.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Spillage and trash near tail pulley',
      body:
        'A tail area accumulated coal fines, paper, and scrap material. When a bearing overheated, the extra fuel helped start a stubborn fire.',
      lesson:
        'Spillage and trash are free fuel waiting for an ignition source.',
    },
    keyFactsAndReferences: [
      'MSHA citations often involve housekeeping around belts and drives.',
      'Clean, clear areas allow easier inspection and faster emergency response.',
    ],
    sections: [
      {
        id: 'targets',
        title: 'Housekeeping targets',
        bullets: [
          'Remove built-up fines, especially near bearings and motors.',
          'Keep hoses, cables, and tools out of pinch points.',
          'Maintain clear access for inspection and firefighting.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Do small cleanups daily instead of waiting for big problems.',
          'Report recurring spillage problems so root causes can be addressed.',
        ],
      },
    ],
    crewDiscussion: [
      'Are any of our belt drives or tails on the edge of being “too dirty” today?',
    ],
    tags: ['MSHA', 'Housekeeping', 'Belts', 'Fire risk'],
  },
  {
    id: makeMshaSecondaryId(9),
    focus: FOCUS,
    shortTitle: 'Near-miss reporting in mining',
    fullTitle:
      'Short Talk – Near-Miss Reporting Culture in Mines – MSHA',
    purpose:
      'Encourage honest reporting of close calls so patterns can be fixed before someone gets hurt.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Unreported close call becomes next month’s injury',
      body:
        'A piece of loose rock fell near a miner’s feet one week. No report was made. A similar area later failed and injured another worker.',
      lesson:
        'If near-misses stay in our heads instead of on paper, the next person may not be as lucky.',
    },
    keyFactsAndReferences: [
      'Near-miss reports help identify weak controls and trends.',
      'A blame-free approach encourages more accurate reporting.',
    ],
    sections: [
      {
        id: 'examples',
        title: 'Near-miss examples worth reporting',
        bullets: [
          'Falling rock or material that narrowly misses you or equipment.',
          'Equipment sliding, slipping, or losing control briefly.',
          'Unexpected gas readings, ventilation losses, or dust surges.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Treat near-misses as free lessons, not free passes.',
          'Share anonymous or de-identified examples in safety meetings.',
        ],
      },
    ],
    crewDiscussion: [
      'Have you ever had a close call you wish you had reported?',
    ],
    tags: ['MSHA', 'Near-miss', 'Reporting', 'Safety culture'],
  },
  {
    id: makeMshaSecondaryId(10),
    focus: FOCUS,
    shortTitle: 'Heat stress and hydration in pits and plants',
    fullTitle:
      'Quick Focus – Heat Stress and Hydration for Miners – MSHA',
    purpose:
      'Prevent heat stress and related incidents for miners working in hot pits, plants, and underground areas, especially in PPE and enclosed cabs.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Dozer operator overcome by heat',
      body:
        'A dozer operator working long hours in a hot pit began feeling dizzy and confused. He had skipped breaks and was not drinking enough water.',
      lesson:
        'Heat stress often builds quietly. By the time you feel bad, you may already be in danger.',
    },
    keyFactsAndReferences: [
      'High temperatures, humidity, and direct sun increase heat stress risk.',
      'Dark clothing and PPE add to the heat load.',
    ],
    sections: [
      {
        id: 'signs',
        title: 'Signs to watch for',
        bullets: [
          'Headache, dizziness, and unusual tiredness.',
          'Cramping, especially in legs or abdomen.',
          'Confusion or changes in behavior.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Drink water regularly, not just when you feel thirsty.',
          'Take cool-down breaks in shade or climate-controlled spaces when available.',
          'Look out for coworkers showing early signs and speak up.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are the hottest, most demanding spots on this operation?',
    ],
    tags: ['MSHA', 'Heat stress', 'Pit work'],
  },
];
