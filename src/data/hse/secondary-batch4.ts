import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'HSE';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const HSE_SECONDARY_BATCH4: TrainingTemplate[] = [
  {
    id: makeId('secondary', 31),
    focus: FOCUS,
    shortTitle: 'Safe isolation 60-second reminder',
    fullTitle: 'Safe Electrical Isolation – 60-Second Reminder – HSE',
    purpose:
      'Reinforce the basic steps of safe isolation before electrical work.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Live conductor found during prove-dead check',
      body:
        'A prove-dead test before starting work revealed that the wrong circuit had been isolated. Without the check, the work would have been done live.',
      lesson:
        'Prove-dead is not paperwork – it is the last barrier against working live.',
    },
    keyFactsAndReferences: [
      'Safe isolation includes identify, isolate, lock off, and prove dead.',
      'Test equipment itself must be proven on a known live source before and after use.',
    ],
    sections: [
      {
        id: 'steps',
        title: 'Core steps',
        bullets: [
          'Identify the correct circuit and point of isolation.',
          'Isolate and apply lock-off and warning tags.',
          'Prove dead at the point of work before starting.',
        ],
      },
      {
        id: 'habits',
        title: 'Habits',
        bullets: [
          'Never rely on labels alone.',
          'Never skip the prove-dead step, even for “quick jobs”.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we perform electrical isolations most often?',
      'What could tempt someone to cut corners on the full isolation procedure?',
    ],
    tags: ['HSE', 'Electrical', 'Safe isolation'],
  },
  {
    id: makeId('secondary', 32),
    focus: FOCUS,
    shortTitle: 'Asbestos “red flags” for small jobs',
    fullTitle: 'Asbestos Red Flags for Small Jobs – HSE',
    purpose:
      'Give workers simple prompts to pause and check before disturbing building fabric.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Pause before drilling prevents asbestos exposure',
      body:
        'A technician stopped before drilling an old soffit to check the asbestos survey. The material was listed as asbestos cement, and a licensed contractor was brought in.',
      lesson:
        'A moment spent checking records can prevent long-term health consequences.',
    },
    keyFactsAndReferences: [
      'Surveys and registers must be consulted before intrusive work.',
      'Older buildings and certain materials deserve extra caution.',
    ],
    sections: [
      {
        id: 'flags',
        title: 'Red flag situations',
        bullets: [
          'Drilling, cutting, or chasing into older walls, ceilings, or panels.',
          'Working on old pipework, lagging, or sprayed insulation.',
        ],
      },
      {
        id: 'actions',
        title: 'If in doubt',
        bullets: [
          'Stop and check the asbestos register or survey.',
          'Report unknown or suspect materials – do not disturb them.',
        ],
      },
    ],
    crewDiscussion: [
      'Where on our sites are you most likely to encounter suspect materials?',
      'How easy is it to get hold of the latest asbestos information when you need it?',
    ],
    tags: ['HSE', 'Asbestos', 'Awareness'],
  },
  {
    id: makeId('secondary', 33),
    focus: FOCUS,
    shortTitle: 'Simple water system temperature checks',
    fullTitle: 'Simple Water System Temperature Checks – HSE',
    purpose:
      'Highlight front-line checks that support Legionella control in water systems.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Out-of-range temperature reported before problem grew',
      body:
        'A maintenance technician noticed that a hot water outlet was cooler than expected and reported it. Investigation found a failed valve that was quickly corrected.',
      lesson:
        'Basic temperature checks and prompt reporting are key early warnings in Legionella control.',
    },
    keyFactsAndReferences: [
      'Typical control strategies rely on keeping hot water hot and cold water cold.',
      'Front-line staff play a vital role by noticing unusual conditions.',
    ],
    sections: [
      {
        id: 'checks',
        title: 'Basic checks',
        bullets: [
          'Feeling for unusually tepid “hot” outlets or warm “cold” outlets.',
          'Noting rarely used taps or showers that may need flushing.',
        ],
      },
      {
        id: 'reporting',
        title: 'Reporting',
        bullets: [
          'Report out-of-range temperatures promptly to the responsible person.',
          'Do not alter control settings without authorisation.',
        ],
      },
    ],
    crewDiscussion: [
      'Who is responsible for formal Legionella checks here?',
      'What simple issues could you spot during your normal work?',
    ],
    tags: ['HSE', 'Legionella', 'Water systems'],
  },
  {
    id: makeId('secondary', 34),
    focus: FOCUS,
    shortTitle: 'Racking damage “stop and tag”',
    fullTitle: 'Racking Damage – Stop and Tag – HSE',
    purpose:
      'Encourage immediate tagging and reporting of damaged warehouse racking.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Small upright dent tagged before collapse risk developed',
      body:
        'A truck driver clipped a rack upright, causing a dent. They reported and tagged it, and it was repaired before any further loading.',
      lesson:
        'Early tagging and isolation of damaged racking prevents major incidents later.',
    },
    keyFactsAndReferences: [
      'Racking damage categories help decide whether bays can remain in use.',
      'Impacts that seem minor can seriously reduce strength.',
    ],
    sections: [
      {
        id: 'signs',
        title: 'Signs of damage',
        bullets: [
          'Dents, twists, or cracks in uprights and bracing.',
          'Loose or dislodged beams and connectors.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Stop using damaged bays and tag them clearly.',
          'Report damage so competent persons can assess and arrange repairs.',
        ],
      },
    ],
    crewDiscussion: [
      'How do we currently mark and manage damaged racking?',
      'Have you ever seen damage that was left unreported?',
    ],
    tags: ['HSE', 'Racking', 'Warehouse'],
  },
  {
    id: makeId('secondary', 35),
    focus: FOCUS,
    shortTitle: 'Stored energy quick check',
    fullTitle: 'Stored Energy Quick Check – HSE',
    purpose:
      'Remind teams to consider hidden stored energy before starting maintenance tasks.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Residual pressure released unexpectedly',
      body:
        'During maintenance on a hydraulic system, a technician discovered residual pressure only when loosening a fitting. A simple pressure check first would have prevented the shock.',
      lesson:
        'Even after isolation, residual energy may remain. Verify zero energy before opening systems.',
    },
    keyFactsAndReferences: [
      'Stored energy can exist in pressure, springs, gravity, and tension.',
      'Safe isolation includes dissipation of stored energy, not just closing valves.',
    ],
    sections: [
      {
        id: 'questions',
        title: 'Questions to ask',
        bullets: [
          'Could there be pressure, tension, or gravity still acting on this system?',
          'How will we confirm that energy has been safely released?',
        ],
      },
      {
        id: 'controls',
        title: 'Controls',
        bullets: [
          'Use gauges and bleed points to verify zero pressure.',
          'Support or block raised or suspended parts before working beneath them.',
        ],
      },
    ],
    crewDiscussion: [
      'Where have you seen stored energy present more than expected?',
      'Do our procedures explicitly cover dissipation of stored energy?',
    ],
    tags: ['HSE', 'Stored energy', 'Maintenance'],
  },
  {
    id: makeId('secondary', 36),
    focus: FOCUS,
    shortTitle: 'Small leaks and odours – speak up',
    fullTitle: 'Small Leaks and Odours – Speak Up – HSE',
    purpose:
      'Encourage early reporting of small leaks, spills, or unusual smells as potential process safety warnings.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Minor leak reported before major loss of containment',
      body:
        'An operator noticed a faint solvent smell and small residue under a pump. Investigation found a developing seal failure, fixed before a major release.',
      lesson:
        'Small signs often precede major events. A culture of speaking up about “minor” issues is vital.',
    },
    keyFactsAndReferences: [
      'Process safety relies on early detection of deviations.',
      'Near misses and weak signals must be treated seriously.',
    ],
    sections: [
      {
        id: 'examples',
        title: 'What to report',
        bullets: [
          'Unusual smells, mists, or visible vapours.',
          'Small drips, stains, or pools near equipment.',
          'Frequent minor alarms or overrides.',
        ],
      },
      {
        id: 'response',
        title: 'How to respond',
        bullets: [
          'Do not assume someone else has noticed or reported it.',
          'Use agreed reporting channels and escalate if necessary.',
        ],
      },
    ],
    crewDiscussion: [
      'How are small leaks or odours treated here – as annoyances or warning signs?',
      'What would encourage more prompt reporting of these issues?',
    ],
    tags: ['HSE', 'Process safety', 'Near miss'],
  },
  {
    id: makeId('secondary', 37),
    focus: FOCUS,
    shortTitle: 'Contractor pre-start huddle',
    fullTitle: 'Contractor Pre-Start Huddle – HSE',
    purpose:
      'Promote a brief joint meeting before contractors begin work alongside in-house teams.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Quick huddle reveals conflicting tasks',
      body:
        'A short pre-start huddle revealed that a contractor planned hot work in an area scheduled for cleaning with flammable solvent. The plan was changed before work started.',
      lesson:
        'Five minutes of joint planning can prevent serious conflicts and exposures.',
    },
    keyFactsAndReferences: [
      'Coordination between employers sharing a workplace is a legal duty.',
      'Pre-start meetings are an efficient way to exchange critical information.',
    ],
    sections: [
      {
        id: 'agenda',
        title: 'Simple agenda',
        bullets: [
          'Who is working where and on what today?',
          'What are the main hazards and controls?',
          'What could go wrong between our activities?',
        ],
      },
      {
        id: 'outcomes',
        title: 'Desired outcomes',
        bullets: [
          'Clear agreement on sequencing and interfaces.',
          'Everyone knows who to contact if conditions change.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we hold regular joint huddles when contractors are on site?',
      'What single question should always be asked in those meetings?',
    ],
    tags: ['HSE', 'Contractors', 'Coordination'],
  },
  {
    id: makeId('secondary', 38),
    focus: FOCUS,
    shortTitle: 'New starter buddy system',
    fullTitle: 'New Starter Buddy System – HSE',
    purpose:
      'Encourage pairing new or temporary workers with experienced buddies for the first shifts.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Buddy spots unsafe shortcut for new starter',
      body:
        'A new starter was about to take a shortcut across a vehicle route. Their buddy intervened and guided them to the marked walkway.',
      lesson:
        'Buddies help new workers learn safe habits quickly and feel able to ask questions.',
    },
    keyFactsAndReferences: [
      'New and young workers are statistically at greater risk of injury.',
      'Peer support improves both safety and confidence.',
    ],
    sections: [
      {
        id: 'role',
        title: 'Buddy role',
        bullets: [
          'Show safe routes, procedures, and informal norms.',
          'Encourage questions and correct unsafe shortcuts early.',
        ],
      },
      {
        id: 'duration',
        title: 'Duration',
        bullets: [
          'Maintain buddy pairing for at least the first few weeks or key rotations.',
          'Review progress and adjust support as needed.',
        ],
      },
    ],
    crewDiscussion: [
      'How do we currently support people in their first few days on site?',
      'Who would make strong buddies in your team?',
    ],
    tags: ['HSE', 'New starters', 'Buddy system'],
  },
  {
    id: makeId('secondary', 39),
    focus: FOCUS,
    shortTitle: 'Quick learning review after an event',
    fullTitle: 'Quick Learning Review After an Event – HSE',
    purpose:
      'Provide a simple structure for short team debriefs after incidents or near misses.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: '5-minute review leads to simple but powerful change',
      body:
        'After a near miss with a reversing vehicle, a quick team review led to changing the walking route and adding a mirror.',
      lesson:
        'Not every event needs a major investigation, but every event deserves a short learning conversation.',
    },
    keyFactsAndReferences: [
      'Debriefs help capture fresh memories and ideas while details are clear.',
      'Frontline ideas are often practical and low-cost.',
    ],
    sections: [
      {
        id: 'questions',
        title: 'Three simple questions',
        bullets: [
          'What happened?',
          'Why did it make sense to people to do what they did?',
          'What will we do differently next time?',
        ],
      },
      {
        id: 'followup',
        title: 'Follow-up',
        bullets: [
          'Agree one or two realistic actions.',
          'Assign an owner and timescale and check back later.',
        ],
      },
    ],
    crewDiscussion: [
      'When did we last hold a short learning review after an event?',
      'What makes these conversations easier or harder to have?',
    ],
    tags: ['HSE', 'Learning', 'Debrief', 'Near miss'],
  },
  {
    id: makeId('secondary', 40),
    focus: FOCUS,
    shortTitle: 'Supervisor walk-around focus points',
    fullTitle: 'Supervisor Walk-Around Focus Points – HSE',
    purpose:
      'Give supervisors a short checklist for safety-focused walk-arounds.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Supervisor walk uncovers recurring shortcut',
      body:
        'During a routine walk-around, a supervisor noticed recurring blockage of a fire exit with pallets. The issue was addressed and monitored.',
      lesson:
        'Regular, curious walk-arounds by supervisors help keep real conditions aligned with expectations.',
    },
    keyFactsAndReferences: [
      'Visible leadership is a core component of strong safety culture.',
      'Walk-arounds should focus on listening and observing, not just policing.',
    ],
    sections: [
      {
        id: 'focus',
        title: 'Focus areas',
        bullets: [
          'Housekeeping and access routes.',
          'Condition of guards, barriers, and interlocks.',
          'Whether people have what they need to work safely.',
        ],
      },
      {
        id: 'behaviour',
        title: 'Behaviour during walks',
        bullets: [
          'Ask open questions and listen more than you talk.',
          'Thank people for good practice as well as correcting problems.',
        ],
      },
    ],
    crewDiscussion: [
      'How often do supervisors walk the work areas purely to observe and listen?',
      'What would you like to see more of from leaders on their walk-arounds?',
    ],
    tags: ['HSE', 'Leadership', 'Walk-arounds'],
  },
];
