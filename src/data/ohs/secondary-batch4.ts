import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OHS';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const OHS_SECONDARY_BATCH4: TrainingTemplate[] = [
  {
    id: makeId('secondary', 31),
    focus: FOCUS,
    shortTitle: 'Lone worker check-in drill',
    fullTitle: 'Lone Worker Check-In Drill – OHS',
    purpose:
      'Practise simple, reliable check-in procedures for people working alone or remote.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Missed check-in revealed weak process',
      body:
        'A worker missed a scheduled call-in and no one noticed until much later because no one was assigned to monitor.',
      lesson:
        'Check-in systems only work if someone is clearly responsible for monitoring and responding.',
    },
    keyFactsAndReferences: [
      'Check-in frequency should match risk level and remoteness.',
      'Someone must be designated to react promptly to missed check-ins.',
    ],
    sections: [
      {
        id: 'steps',
        title: 'Drill steps',
        bullets: [
          'Review who uses lone work or remote work today.',
          'Agree check-in times and who monitors them.',
        ],
      },
      {
        id: 'actions',
        title: 'If a check-in is missed',
        bullets: [
          'Attempt contact by phone or radio.',
          'Escalate according to a clear plan if there is no response.',
        ],
      },
    ],
    crewDiscussion: [
      'Is our current check-in system clear and reliable?',
      'Who is responsible for following up missed check-ins on each shift?',
    ],
    tags: ['OHS', 'Lone work', 'Remote work'],
  },
  {
    id: makeId('secondary', 32),
    focus: FOCUS,
    shortTitle: 'Sun-smart and hydration check',
    fullTitle: 'Sun-Smart and Hydration Check – OHS',
    purpose:
      'Prompt crews to review simple UV and heat protection measures before outdoor work.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Forgotten hat and no water nearby',
      body:
        'A worker started a long outdoor task without a hat or water nearby, leading to headache and fatigue before the break.',
      lesson:
        'When protection is inconvenient or not prepared, workers are more likely to push on without it.',
    },
    keyFactsAndReferences: [
      'UV exposure can damage skin even on cool or cloudy days.',
      'Hydration needs increase during hot or physically demanding work.',
    ],
    sections: [
      {
        id: 'check',
        title: 'Pre-task check',
        bullets: [
          'Confirm hats, sunscreen, and long sleeves are available and used.',
          'Ensure cool drinking water is accessible at the work area.',
        ],
      },
      {
        id: 'team',
        title: 'Team habits',
        bullets: [
          'Encourage workers to look out for early signs of heat stress in each other.',
          'Normalise pausing briefly to drink water and cool down.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we always have easy access to water and shade?',
      'What makes it difficult to stay sun-safe or hydrated on our jobs?',
    ],
    tags: ['OHS', 'Heat stress', 'UV', 'Hydration'],
  },
  {
    id: makeId('secondary', 33),
    focus: FOCUS,
    shortTitle: 'New worker buddy check-in',
    fullTitle: 'New Worker Buddy Check-In – OHS',
    purpose:
      'Encourage experienced workers to check in deliberately with new starters.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'New starter unsure but afraid to ask',
      body:
        'A new worker was unsure how to use a piece of equipment but feared looking incompetent, so they guessed instead of asking.',
      lesson:
        'A friendly, proactive buddy can make it easier for new workers to ask questions before mistakes happen.',
    },
    keyFactsAndReferences: [
      'Informal mentoring strongly influences safety culture.',
      'Scheduled check-ins create space for questions and feedback.',
    ],
    sections: [
      {
        id: 'buddy_role',
        title: 'Buddy role',
        bullets: [
          'Introduce new workers to key people and routines.',
          'Ask “any questions?” in private, low-pressure settings.',
        ],
      },
      {
        id: 'check_ins',
        title: 'Check-ins',
        bullets: [
          'Schedule short end-of-day conversations for the first weeks.',
          'Encourage new workers to share concerns without judgement.',
        ],
      },
    ],
    crewDiscussion: [
      'Who is acting as a buddy for our newest workers?',
      'What questions did you wish you had asked when you started here?',
    ],
    tags: ['OHS', 'New workers', 'Mentoring'],
  },
  {
    id: makeId('secondary', 34),
    focus: FOCUS,
    shortTitle: 'Chemical cabinet housekeeping',
    fullTitle: 'Chemical Cabinet Housekeeping – OHS',
    purpose:
      'Focus on simple housekeeping and labelling in small chemical storage areas.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Unlabelled bottle in cupboard',
      body:
        'A small unlabelled bottle was found in a shared chemical cupboard; no one was sure what it contained or how to dispose of it.',
      lesson:
        'If a container is unlabelled, it is a safety and compliance problem waiting to happen.',
    },
    keyFactsAndReferences: [
      'Every chemical container must be labelled with content and hazards.',
      'Small cupboards and cabinets can easily become cluttered and unsafe.',
    ],
    sections: [
      {
        id: 'audit',
        title: 'Mini-audit steps',
        bullets: [
          'Check that all containers are clearly and correctly labelled.',
          'Remove old, expired, or unused chemicals according to procedures.',
        ],
      },
      {
        id: 'improvements',
        title: 'Improvements',
        bullets: [
          'Group chemicals by compatibility and class where practical.',
          'Ensure spill kits and PPE are available nearby.',
        ],
      },
    ],
    crewDiscussion: [
      'Are any of our cupboards cluttered or poorly labelled?',
      'Who can help arrange disposal of unwanted chemicals?',
    ],
    tags: ['OHS', 'Chemical storage', 'Housekeeping'],
  },
  {
    id: makeId('secondary', 35),
    focus: FOCUS,
    shortTitle: 'Water edge and lifejacket check',
    fullTitle: 'Water Edge and Lifejacket Check – OHS',
    purpose:
      'Reinforce simple checks before starting work near water.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Lifejacket left in vehicle',
      body:
        'A worker arrived at a job near a river bank and realised lifejackets had been left behind. Work proceeded anyway because “it’s only a short job.”',
      lesson:
        'If critical equipment like lifejackets is not on hand, postpone the task until it is.',
    },
    keyFactsAndReferences: [
      'Lifejackets must be worn, not just available, where fall-to-water risk exists.',
      'Edges and access points should be assessed for slip and fall potential.',
    ],
    sections: [
      {
        id: 'prestart',
        title: 'Pre-start near water',
        bullets: [
          'Check lifejackets for condition and correct fit.',
          'Walk the edge to identify slip hazards and access/egress points.',
        ],
      },
      {
        id: 'rescue',
        title: 'Rescue readiness',
        bullets: [
          'Confirm availability of throw-lines or other rescue devices.',
          'Agree who will call emergency services and from where.',
        ],
      },
    ],
    crewDiscussion: [
      'Where in our work could someone fall into water or deep pits?',
      'Do we have enough lifejackets and rescue gear for those tasks?',
    ],
    tags: ['OHS', 'Drowning', 'Work near water'],
  },
  {
    id: makeId('secondary', 36),
    focus: FOCUS,
    shortTitle: 'Desk and display quick check',
    fullTitle: 'Desk and Display Quick Check – OHS',
    purpose:
      'Encourage office and hybrid workers to make small ergonomic improvements.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Monitor too low causing neck strain',
      body:
        'A worker realised their monitor had been several inches too low for years, contributing to neck discomfort.',
      lesson:
        'Simple, low-cost adjustments can make a big difference but are often never tried.',
    },
    keyFactsAndReferences: [
      'Self-checklists can help workers adjust their own workstations.',
      'Ergonomics is not a one-time setup; it should be reviewed as tasks change.',
    ],
    sections: [
      {
        id: 'self_check',
        title: 'Self-check items',
        bullets: [
          'Is the top of the screen around eye level?',
          'Are shoulders relaxed with elbows near the body?',
        ],
      },
      {
        id: 'follow_up',
        title: 'Follow-up',
        bullets: [
          'Encourage workers to request equipment (stands, footrests) if needed.',
          'Offer short coaching on posture and movement.',
        ],
      },
    ],
    crewDiscussion: [
      'What small adjustments could you try at your workstation today?',
      'Do people know who to contact for ergonomic help or equipment?',
    ],
    tags: ['OHS', 'Ergonomics', 'Office work'],
  },
  {
    id: makeId('secondary', 37),
    focus: FOCUS,
    shortTitle: 'Pre-visit safety brief for client sites',
    fullTitle: 'Pre-Visit Safety Brief for Client Sites – OHS',
    purpose:
      'Standardise quick safety briefs before field staff attend client or customer sites.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Surprised by hot work and overhead lifts',
      body:
        'A technician arrived at a client site and discovered hot work and lifting activities in their work area that had not been mentioned.',
      lesson:
        'A short pre-visit conversation can uncover concurrent work and hazards that field staff must prepare for.',
    },
    keyFactsAndReferences: [
      'Pre-visit briefs should cover hazards, PPE, permits, and local procedures.',
      'Unexpected concurrent work is a common source of risk.',
    ],
    sections: [
      {
        id: 'questions',
        title: 'Questions to ask before visiting',
        bullets: [
          'What hazards are present in the area we will work?',
          'Are any permits, inductions, or escorts required?',
        ],
      },
      {
        id: 'field',
        title: 'Field expectations',
        bullets: [
          'If conditions differ from what was described, stop and call your supervisor.',
          'Record any issues to improve future pre-visit brief quality.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we always have a pre-visit safety discussion for client sites?',
      'What question would you add to our standard list?',
    ],
    tags: ['OHS', 'Client sites', 'Field work'],
  },
  {
    id: makeId('secondary', 38),
    focus: FOCUS,
    shortTitle: 'Decompress after tough incidents',
    fullTitle: 'Decompress After Tough Incidents – OHS',
    purpose:
      'Normalise short debriefs and support after difficult events or near-misses.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Crew shaken but silent after serious near-miss',
      body:
        'After a serious near-miss, a crew went straight back to work without discussion. Several workers later reported feeling anxious and distracted for days.',
      lesson:
        'A brief, structured debrief helps people process events and focus on learning rather than blame.',
    },
    keyFactsAndReferences: [
      'Psychological responses after incidents can affect performance and safety.',
      'Supportive debriefs focus on facts, feelings, and fixes.',
    ],
    sections: [
      {
        id: 'steps',
        title: 'Simple debrief steps',
        bullets: [
          'Gather the team in a quiet space.',
          'Ask: what happened, what went well, what can we change?',
        ],
      },
      {
        id: 'support',
        title: 'Support options',
        bullets: [
          'Remind workers about available support services or EAPs.',
          'Follow up later with anyone directly involved or distressed.',
        ],
      },
    ],
    crewDiscussion: [
      'How do we currently handle tough incidents or near-misses?',
      'Would regular short debriefs help us learn and recover better?',
    ],
    tags: ['OHS', 'Psychosocial', 'Incidents'],
  },
  {
    id: makeId('secondary', 39),
    focus: FOCUS,
    shortTitle: 'High-pressure hose inspection drill',
    fullTitle: 'High-Pressure Hose Inspection Drill – OHS',
    purpose:
      'Focus attention on hose and fitting condition before high-pressure cleaning or spraying tasks.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Hose whip near-miss',
      body:
        'A worn hose burst during use, whipping dangerously close to workers. The outer cover had shown damage for weeks.',
      lesson:
        'Visible damage is an early warning; hoses must be inspected and replaced before failure.',
    },
    keyFactsAndReferences: [
      'Regular hose inspection reduces sudden failures under pressure.',
      'Tagging out damaged equipment prevents inadvertent reuse.',
    ],
    sections: [
      {
        id: 'inspect',
        title: 'Inspection points',
        bullets: [
          'Check for cuts, bulges, abrasions, or exposed reinforcement.',
          'Inspect fittings and couplings for corrosion or looseness.',
        ],
      },
      {
        id: 'action',
        title: 'Action on defects',
        bullets: [
          'Remove damaged hoses from service immediately.',
          'Report defects and arrange replacement before continuing work.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we use high-pressure hoses in our work?',
      'Do we have a routine for inspecting and tagging out hoses?',
    ],
    tags: ['OHS', 'High-pressure water', 'Inspection'],
  },
  {
    id: makeId('secondary', 40),
    focus: FOCUS,
    shortTitle: 'First aid kit and AED check',
    fullTitle: 'First Aid Kit and AED Check – OHS',
    purpose:
      'Prompt teams to confirm first aid kits and AEDs are present, stocked, and accessible.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Empty first aid kit during incident',
      body:
        'When a worker needed a dressing, the nearest kit was missing several basic items.',
      lesson:
        'Kits and AEDs do not maintain themselves – someone must own the checks.',
    },
    keyFactsAndReferences: [
      'First aid needs vary by task, location, and distance from medical care.',
      'AEDs require periodic checks of indicators, pads, and batteries.',
    ],
    sections: [
      {
        id: 'kit',
        title: 'Kit checks',
        bullets: [
          'Confirm kits are in their designated locations and easy to find.',
          'Check contents against the inventory; note items to be replenished.',
        ],
      },
      {
        id: 'aed',
        title: 'AED checks',
        bullets: [
          'Confirm status indicators show ready/OK.',
          'Check pad expiry dates and ensure the device is unobstructed.',
        ],
      },
    ],
    crewDiscussion: [
      'Who is responsible for kit and AED checks in our area?',
      'Should we add a simple monthly checklist to keep this on track?',
    ],
    tags: ['OHS', 'First aid', 'AED', 'Emergency response'],
  },
];
