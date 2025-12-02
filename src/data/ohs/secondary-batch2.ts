import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OHS';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const OHS_SECONDARY_BATCH2: TrainingTemplate[] = [
  {
    id: makeId('secondary', 11),
    focus: FOCUS,
    shortTitle: 'Extension cords and power boards check',
    fullTitle: 'Extension Cords and Power Boards Check – OHS',
    purpose:
      'Reinforce quick field checks on cords, plugs, and power boards before use.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Taped-up cord hides deeper damage',
      body:
        'A worker wrapped tape around a nicked cord instead of reporting it. Over time, the damage worsened and exposed live conductors.',
      lesson:
        'Tape is not a repair method for electrical cords. Damaged gear must be removed and replaced.',
    },
    keyFactsAndReferences: [
      'Look for cuts, crushed sections, exposed conductors, or loose plugs.',
      'Keep cords clear of wet areas and pinch points.',
    ],
    sections: [
      {
        id: 'checks',
        title: 'Quick cord and board checks',
        bullets: [
          'Inspect plugs, strain relief, and cord jacket.',
          'Avoid daisy-chaining power boards and overloading sockets.',
        ],
      },
      {
        id: 'actions',
        title: 'If you find a defect',
        bullets: [
          'Disconnect, tag, and remove from service.',
          'Report to maintenance or your supervisor immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are extension cords used most on site?',
      'Have you seen taped or damaged cords that should be pulled?',
    ],
    tags: ['OHS', 'Electrical', 'Cords'],
  },
  {
    id: makeId('secondary', 12),
    focus: FOCUS,
    shortTitle: 'Chemical labelling spot check',
    fullTitle: 'Chemical Labelling Spot Check – OHS',
    purpose:
      'Encourage short, regular checks that all chemical containers are correctly labelled.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Unlabelled bottle in workshop sink',
      body:
        'A clear bottle with unknown liquid was found near a wash sink. No one knew what it was or how to dispose of it.',
      lesson:
        'Unlabelled containers are a sign that chemical controls are slipping and can create serious risks.',
    },
    keyFactsAndReferences: [
      'Every container should have a label that matches its contents.',
      'Decanting into drink bottles or food containers is never acceptable.',
    ],
    sections: [
      {
        id: 'walk',
        title: 'Five-minute label walk',
        bullets: [
          'Scan benches, sinks, and storage shelves.',
          'Flag any unlabelled or mislabelled containers.',
        ],
      },
      {
        id: 'fix',
        title: 'Fixing issues',
        bullets: [
          'Stop using unlabelled products until identified.',
          'Dispose or relabel according to procedure.',
        ],
      },
    ],
    crewDiscussion: [
      'How often do we see unlabelled containers?',
      'What simple change would reduce that to near zero?',
    ],
    tags: ['OHS', 'Chemicals', 'Labels'],
  },
  {
    id: makeId('secondary', 13),
    focus: FOCUS,
    shortTitle: 'Racking weekly visual walk',
    fullTitle: 'Racking Weekly Visual Walk – OHS',
    purpose:
      'Promote a short, routine visual inspection of racking and storage systems.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Small bend spotted before big collapse',
      body:
        'A weekly walk picked up a slightly bent upright hidden behind stock. The bay was unloaded and repaired before collapse.',
      lesson:
        'Regular low-effort walks catch damage early, when fixes are easy.',
    },
    keyFactsAndReferences: [
      'Impact damage and missing components must be addressed promptly.',
      'Visual checks complement periodic engineer inspections.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Look for',
        bullets: [
          'Bent or twisted uprights and braces.',
          'Missing beam locks or safety pins.',
          'Heavily damaged or leaning pallets.',
        ],
      },
      {
        id: 'actions',
        title: 'If you see something',
        bullets: [
          'Stop loading the affected bay.',
          'Report and tag for assessment.',
        ],
      },
    ],
    crewDiscussion: [
      'Who should own the weekly racking walk in our area?',
      'Where is damage most likely to occur?',
    ],
    tags: ['OHS', 'Racking', 'Inspection'],
  },
  {
    id: makeId('secondary', 14),
    focus: FOCUS,
    shortTitle: 'Lone worker check-in drill',
    fullTitle: 'Lone Worker Check-In Drill – OHS',
    purpose:
      'Test and reinforce the check-in process for lone and remote workers.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Missed check-in exposes weak process',
      body:
        'During a drill, a missed check-in went unnoticed for over an hour, revealing gaps in the system.',
      lesson:
        'Drills show whether our procedures work when people are busy, not just on paper.',
    },
    keyFactsAndReferences: [
      'Check-in frequency should match the level of risk.',
      'Clear escalation steps are needed if contact is lost.',
    ],
    sections: [
      {
        id: 'drill',
        title: 'Drill steps',
        bullets: [
          'Simulate a missed check-in and track how long until it is noticed.',
          'Review how staff escalate and who they contact.',
        ],
      },
      {
        id: 'improve',
        title: 'Improvement ideas',
        bullets: [
          'Simplify procedures and responsibilities.',
          'Consider technology aids (apps, GPS, automated alerts).',
        ],
      },
    ],
    crewDiscussion: [
      'Would our current system catch a real missed check-in quickly enough?',
      'What one change would improve it?',
    ],
    tags: ['OHS', 'Lone workers', 'Drill'],
  },
  {
    id: makeId('secondary', 15),
    focus: FOCUS,
    shortTitle: '5 Whys – quick root cause exercise',
    fullTitle: '5 Whys – Quick Root Cause Exercise – OHS',
    purpose:
      'Teach teams to look beyond surface causes using a simple 5 Whys technique.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'From “didn’t look” to “poor layout and lighting”',
      body:
        'A near miss initially blamed on “worker inattention” was unpacked using 5 Whys, revealing poor lighting and obstructed views.',
      lesson:
        'Short, structured questioning can turn blame into insight.',
    },
    keyFactsAndReferences: [
      'The 5 Whys method asks “why?” repeatedly to uncover system causes.',
      'It works best in a no-blame environment.',
    ],
    sections: [
      {
        id: 'how_to',
        title: 'How to use 5 Whys',
        bullets: [
          'Start with the event: what happened?',
          'Ask “why?” and answer based on facts, not guesses.',
          'Repeat until you reach system or process issues.',
        ],
      },
      {
        id: 'practice',
        title: 'Practice round',
        bullets: [
          'Choose a recent minor incident or near miss.',
          'Work through 5 Whys as a group on a whiteboard.',
        ],
      },
    ],
    crewDiscussion: [
      'How often do we stop at “human error” when things go wrong?',
      'What system issues did our practice example reveal?',
    ],
    tags: ['OHS', 'Root cause', '5 Whys'],
  },
  {
    id: makeId('secondary', 16),
    focus: FOCUS,
    shortTitle: 'PPE inspection and cleaning huddle',
    fullTitle: 'PPE Inspection and Cleaning Huddle – OHS',
    purpose:
      'Encourage regular inspection and cleaning of commonly used PPE.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Dirty, scratched eyewear leads to non-use',
      body:
        'Workers avoided using scratched, dirty safety glasses because they were hard to see through.',
      lesson:
        'If PPE is uncomfortable or poorly maintained, people will find reasons not to use it.',
    },
    keyFactsAndReferences: [
      'PPE must be in good condition to provide protection.',
      'Cleaning and replacing PPE should be easy and encouraged.',
    ],
    sections: [
      {
        id: 'check',
        title: 'Group check',
        bullets: [
          'Have everyone inspect their PPE for damage or wear.',
          'Swap out damaged items on the spot.',
        ],
      },
      {
        id: 'care',
        title: 'Care tips',
        bullets: [
          'Store PPE in clean, dry locations.',
          'Use appropriate wipes or cleaners to avoid degrading materials.',
        ],
      },
    ],
    crewDiscussion: [
      'Which PPE items are most often dirty or damaged?',
      'What can we do to make replacement and cleaning easier?',
    ],
    tags: ['OHS', 'PPE', 'Inspection'],
  },
  {
    id: makeId('secondary', 17),
    focus: FOCUS,
    shortTitle: 'New worker buddy check',
    fullTitle: 'New Worker Buddy Check – OHS',
    purpose:
      'Reinforce the use of buddy systems to support new workers.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Buddy prevents shortcut by new hire',
      body:
        'A new worker started to take a shortcut to “speed up.” Their buddy intervened and explained the correct method and hazard.',
      lesson:
        'Buddy systems work when buddies feel responsible and empowered to intervene.',
    },
    keyFactsAndReferences: [
      'New workers benefit from a single consistent point of contact.',
      'Buddies also reinforce their own knowledge by teaching.',
    ],
    sections: [
      {
        id: 'roles',
        title: 'Buddy role',
        bullets: [
          'Check that the new worker understands tasks and hazards.',
          'Model safe behaviour and challenge shortcuts.',
        ],
      },
      {
        id: 'check_ins',
        title: 'Daily check-ins',
        bullets: [
          'Ask new workers what feels confusing or risky.',
          'Feed issues back to supervision quickly.',
        ],
      },
    ],
    crewDiscussion: [
      'How well do we support new workers today?',
      'Who would make strong buddies in our team?',
    ],
    tags: ['OHS', 'New workers', 'Buddy system'],
  },
  {
    id: makeId('secondary', 18),
    focus: FOCUS,
    shortTitle: 'Noise awareness self-test',
    fullTitle: 'Noise Awareness Self-Test – OHS',
    purpose:
      'Make workers more aware of when hearing protection is required.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: '“Too noisy to talk” but no earplugs in use',
      body:
        'In an area where people had to shout to be heard, many still skipped hearing protection for short tasks.',
      lesson:
        'If you have to shout to be heard at arm’s length, it is likely too noisy to work without hearing protection.',
    },
    keyFactsAndReferences: [
      'A simple rule of thumb: if you must raise your voice at 1–2 m distance, noise may be hazardous.',
      'Short exposures can add up over time.',
    ],
    sections: [
      {
        id: 'rule',
        title: 'Rule of thumb',
        bullets: [
          'Try speaking at normal volume at arm’s length.',
          'If others struggle to hear, treat it as a hearing protection zone.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Use hearing protection and ensure it is fitted correctly.',
          'Report persistently noisy areas for assessment.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we regularly shout to be heard?',
      'Are people consistently using hearing protection in those areas?',
    ],
    tags: ['OHS', 'Noise', 'Hearing protection'],
  },
  {
    id: makeId('secondary', 19),
    focus: FOCUS,
    shortTitle: 'Desk and workstation reset',
    fullTitle: 'Desk and Workstation Reset – OHS',
    purpose:
      'Prompt office and hybrid workers to reset their workstation ergonomics.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Neck pain from laptop at wrong height',
      body:
        'An office worker used a laptop on a low table for months, leading to neck and shoulder pain.',
      lesson:
        'Simple adjustments to screen height and chair setup can prevent long-term discomfort.',
    },
    keyFactsAndReferences: [
      'Neutral postures reduce strain on muscles and joints.',
      'Regular movement breaks are as important as good setup.',
    ],
    sections: [
      {
        id: 'adjust',
        title: 'Quick adjustment steps',
        bullets: [
          'Feet flat on the floor, knees roughly at 90 degrees.',
          'Screen top near eye level, about an arm’s length away.',
          'Keyboard and mouse close enough to avoid reaching.',
        ],
      },
      {
        id: 'habits',
        title: 'Movement habits',
        bullets: [
          'Stand, stretch, or move briefly every 30–60 minutes.',
          'Change posture rather than sitting rigidly all day.',
        ],
      },
    ],
    crewDiscussion: [
      'What simple changes could we make to our desks today?',
      'How can we remind ourselves to move regularly?',
    ],
    tags: ['OHS', 'Ergonomics', 'Office'],
  },
  {
    id: makeId('secondary', 20),
    focus: FOCUS,
    shortTitle: 'Evac routes and muster point walk',
    fullTitle: 'Evacuation Routes and Muster Point Walk – OHS',
    purpose:
      'Reinforce knowledge of evacuation routes and muster points through a short walk-through.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'New staff unsure where to assemble',
      body:
        'During a drill, several new staff wandered in the car park, unsure of the official muster point.',
      lesson:
        'People cannot follow a plan they have never physically walked through.',
    },
    keyFactsAndReferences: [
      'Clear, practiced routes reduce confusion and delay during real emergencies.',
      'Secondary routes are essential if primary exits are blocked.',
    ],
    sections: [
      {
        id: 'walk',
        title: 'On-foot review',
        bullets: [
          'Walk primary and secondary evacuation routes.',
          'Point out alarm points and fire equipment along the way.',
        ],
      },
      {
        id: 'muster',
        title: 'At the muster point',
        bullets: [
          'Confirm where to line up and who does head counts.',
          'Explain what information supervisors need to report.',
        ],
      },
    ],
    crewDiscussion: [
      'If your usual exit was blocked, which way would you go?',
      'Where is our main muster point and who takes the roll?',
    ],
    tags: ['OHS', 'Emergency', 'Evacuation'],
  },
];
