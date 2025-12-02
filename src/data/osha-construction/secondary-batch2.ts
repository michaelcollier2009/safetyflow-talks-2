import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OSHA_CONSTRUCTION';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const OSHA_CONSTRUCTION_SECONDARY_BATCH2: TrainingTemplate[] = [
  {
    id: makeId('secondary', 11),
    focus: FOCUS,
    shortTitle: 'Lift platform pre-use snapshot',
    fullTitle: 'Lift Platform Pre-Use Snapshot',
    purpose:
      'Take a quick look at aerial lift condition before stepping on: rails, controls, ground, and overhead.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Rail pin missing at platform gate',
      body:
        'A quick pre-use look found a missing pin that could have allowed the gate to swing open unexpectedly.',
      lesson:
        'Small hardware issues on lifts can have big fall consequences.',
    },
    keyFactsAndReferences: [
      'Pre-use checks should follow the manufacturer checklist.',
      'Ground and overhead hazards change from day to day.',
    ],
    sections: [
      {
        id: 'check',
        title: 'Check points',
        bullets: [
          'Guardrails and gates in good shape and secured.',
          'No visible leaks, damage, or alarms showing on controls.',
          'Ground firm and level; overhead path clear.',
        ],
      },
      {
        id: 'actions',
        title: 'If something is off',
        bullets: [
          'Tag the lift and report immediately.',
          'Do not “work around” known issues.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we always perform pre-use checks, even on busy days?',
      'What lift problems have we caught in the past?',
    ],
    tags: ['OSHA Construction', 'Aerial lifts'],
  },
  {
    id: makeId('secondary', 12),
    focus: FOCUS,
    shortTitle: 'Crane hand signals refresher',
    fullTitle: 'Crane Hand Signals Refresher',
    purpose:
      'Review a few key crane hand signals and confirm everyone uses the same language.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Mixed signals between two people',
      body:
        'Two people gave signals at once, confusing the operator during a critical pick.',
      lesson:
        'Only one person should signal the crane at a time.',
    },
    keyFactsAndReferences: [
      'Standard signals reduce confusion between sites and companies.',
      'Voice or radio can supplement, not replace, clear hand signals.',
    ],
    sections: [
      {
        id: 'signals',
        title: 'Key signals',
        bullets: [
          'Hoist, lower, stop, and emergency stop.',
          'Boom up/down, swing, and travel as needed.',
        ],
      },
      {
        id: 'rules',
        title: 'Rules of signaling',
        bullets: [
          'One designated signal person per lift unless emergency stop.',
          'Operator stops if signals are unclear or conflicting.',
        ],
      },
    ],
    crewDiscussion: [
      'Who is our designated signal person today?',
      'Do new workers know where to find our signal chart?',
    ],
    tags: ['OSHA Construction', 'Cranes', 'Signals'],
  },
  {
    id: makeId('secondary', 13),
    focus: FOCUS,
    shortTitle: 'Rigging gear inspection',
    fullTitle: 'Rigging Gear Inspection',
    purpose:
      'Check slings, shackles, hooks, and hardware before the first lift of the day.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Cut found in sling eye',
      body:
        'A cut in a sling eye was discovered during a pre-use check and the sling was removed from service.',
      lesson:
        'Defects rarely get better with time; they only get worse under load.',
    },
    keyFactsAndReferences: [
      'Tags, stitching, and hardware must all be in good condition.',
      'Bending or deforming hardware is a clear removal trigger.',
    ],
    sections: [
      {
        id: 'look',
        title: 'Look for',
        bullets: [
          'Cuts, kinks, burns, or broken wires.',
          'Missing or unreadable tags.',
          'Out-of-shape shackles or hooks.',
        ],
      },
      {
        id: 'act',
        title: 'Act',
        bullets: [
          'Tag out bad gear and place it in a “do not use” area.',
          'Do not let questionable rigging stay in the gang box.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we have any rigging today we are not fully comfortable with?',
      'Where do we store removed-from-service rigging so it does not sneak back into use?',
    ],
    tags: ['OSHA Construction', 'Rigging', 'Inspection'],
  },
  {
    id: makeId('secondary', 14),
    focus: FOCUS,
    shortTitle: 'Overhead line awareness',
    fullTitle: 'Overhead Line Awareness',
    purpose:
      'Remind crews to look up and respect approach distances before moving booms, pipes, or tall materials.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Load swung near line',
      body:
        'A long load swung unexpectedly and came closer to an overhead line than anyone was comfortable with.',
      lesson:
        'If you are surprised by how close you got, your plan was not good enough.',
    },
    keyFactsAndReferences: [
      'Look up and identify lines during pre-task planning.',
      'Use markers, flags, or barriers to show “do not cross” limits.',
    ],
    sections: [
      {
        id: 'check',
        title: 'Before moving tall items',
        bullets: [
          'Scan overhead for lines and structures.',
          'Confirm maximum boom or load height versus line clearance.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls',
        bullets: [
          'Use a dedicated spotter when working near lines.',
          'Stop work if clearance is uncertain – get engineering and utility input.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our closest line clearances today?',
      'Do we need additional visual boundaries for those areas?',
    ],
    tags: ['OSHA Construction', 'Electrical', 'Overhead lines'],
  },
  {
    id: makeId('secondary', 15),
    focus: FOCUS,
    shortTitle: 'Deck loading sanity check',
    fullTitle: 'Deck Loading Sanity Check',
    purpose:
      'Check that decks and slabs are not overloaded with materials beyond design or plan.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Material stacked at one bay',
      body:
        'Multiple trades stacked material on one bay of a deck, creating higher loads than the plan allowed.',
      lesson:
        'Material loading should be planned, not random.',
    },
    keyFactsAndReferences: [
      'Engineered limits exist for fresh and partially cured concrete decks.',
      'Concentrated loads can cause deflection or failure.',
    ],
    sections: [
      {
        id: 'look',
        title: 'Look for',
        bullets: [
          'Massive stacks of material in one location.',
          'Deflection, cracking, or unusual noises.',
        ],
      },
      {
        id: 'act',
        title: 'Actions',
        bullets: [
          'Spread loads or relocate materials per plan.',
          'Report any deck concerns immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Are any areas carrying more materials than we expected?',
      'Do we know our deck loading plan and limits?',
    ],
    tags: ['OSHA Construction', 'Formwork', 'Deck loading'],
  },
  {
    id: makeId('secondary', 16),
    focus: FOCUS,
    shortTitle: 'Hot work zone scan',
    fullTitle: 'Hot Work Zone Scan',
    purpose:
      'Walk the area before hot work and identify combustibles and hidden hazards.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Cardboard behind pipe rack',
      body:
        'Extra cardboard was stored behind a pipe rack directly under a weld area, noticed only during a pre-job scan.',
      lesson:
        'Combustibles drift into hot work zones if no one owns the space.',
    },
    keyFactsAndReferences: [
      'Clear 35-foot radius where feasible; shield what cannot be moved.',
      'Remember concealed spaces and below-floor areas.',
    ],
    sections: [
      {
        id: 'scan',
        title: 'Scan steps',
        bullets: [
          'Look under and behind work for packing, plastic, or trash.',
          'Check for flammable liquids, gases, or dust.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls',
        bullets: [
          'Remove combustibles where possible; shield the rest.',
          'Confirm extinguishers and fire watch are ready.',
        ],
      },
    ],
    crewDiscussion: [
      'Where is our biggest hot work fire risk on this floor?',
      'Are we giving fire watch enough time after the last spark?',
    ],
    tags: ['OSHA Construction', 'Hot work', 'Fire prevention'],
  },
  {
    id: makeId('secondary', 17),
    focus: FOCUS,
    shortTitle: 'Silica tool check',
    fullTitle: 'Silica Tool Check',
    purpose:
      'Verify that silica-producing tools have the correct controls installed and functioning.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Vacuum not connected',
      body:
        'A grinder with a shroud was used without connecting the vacuum, defeating the control.',
      lesson:
        'Having the right tool is not enough; it has to be used correctly.',
    },
    keyFactsAndReferences: [
      'Silica controls rely on shrouds, water feeds, and vacuums working together.',
      'Filter condition and hose connections matter.',
    ],
    sections: [
      {
        id: 'check',
        title: 'Check before starting',
        bullets: [
          'Is the shroud, water feed, or vacuum attachment installed?',
          'Is the hose intact and the vacuum filter maintained?',
        ],
      },
      {
        id: 'actions',
        title: 'If controls are missing',
        bullets: [
          'Do not start the task until controls are in place.',
          'Request proper attachments or alternate methods.',
        ],
      },
    ],
    crewDiscussion: [
      'What silica-producing tools are we using this week?',
      'Do we need more vacuums, filters, or shrouds on site?',
    ],
    tags: ['OSHA Construction', 'Silica', 'Tools'],
  },
  {
    id: makeId('secondary', 18),
    focus: FOCUS,
    shortTitle: 'Confined space “pause” question',
    fullTitle: 'Confined Space “Pause” Question',
    purpose:
      'Prompt crews to stop and ask whether a space they are about to enter is confined and needs evaluation.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Valve pit entered on impulse',
      body:
        'A worker climbed into a small valve pit to take measurements without testing or ventilation.',
      lesson:
        'Unplanned entries are how most confined space tragedies begin.',
    },
    keyFactsAndReferences: [
      'If you are not sure a space is safe, assume it is not.',
      'Construction sites create temporary spaces that still have serious hazards.',
    ],
    sections: [
      {
        id: 'question',
        title: 'Ask before entry',
        bullets: [
          'Is this space deep, tight, or hard to get out of?',
          'Could air quality, water, or engulfment be a problem?',
        ],
      },
      {
        id: 'controls',
        title: 'Controls',
        bullets: [
          'If yes or unsure, stop and contact the supervisor or competent person.',
          'Follow confined space procedures if the space qualifies.',
        ],
      },
    ],
    crewDiscussion: [
      'What spaces on this job look “borderline” for confined space?',
      'Do we have a clear process to get them evaluated?',
    ],
    tags: ['OSHA Construction', 'Confined spaces'],
  },
  {
    id: makeId('secondary', 19),
    focus: FOCUS,
    shortTitle: 'Cone and sign check in work zones',
    fullTitle: 'Cone and Sign Check in Work Zones',
    purpose:
      'Verify that signs, cones, and barricades in road work zones match the plan and are in good condition.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Missing sign before taper',
      body:
        'A key advance warning sign went missing overnight, leaving drivers less prepared to slow down.',
      lesson:
        'If drivers do not get enough warning, they panic late.',
    },
    keyFactsAndReferences: [
      'Advance warning, transition, buffer, and work area all need protection.',
      'Traffic devices drift or get hit; they need checks.',
    ],
    sections: [
      {
        id: 'inspect',
        title: 'Inspect the setup',
        bullets: [
          'Walk the work zone and confirm required signs are present and visible.',
          'Check cones for spacing and damage.',
        ],
      },
      {
        id: 'fix',
        title: 'Fix issues',
        bullets: [
          'Replace damaged or missing devices on the spot if possible.',
          'Escalate layout problems to the traffic control lead.',
        ],
      },
    ],
    crewDiscussion: [
      'Does our current work zone look clear and professional?',
      'Where do we see drivers most confused or surprised?',
    ],
    tags: ['OSHA Construction', 'Work zones', 'Traffic'],
  },
  {
    id: makeId('secondary', 20),
    focus: FOCUS,
    shortTitle: 'Near-miss huddle – construction',
    fullTitle: 'Near-Miss Huddle – Construction',
    purpose:
      'Take one recent near-miss and quickly ask what it is trying to teach the team.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Almost hit by falling object',
      body:
        'A small tool fell from an upper level and missed a worker by inches. It was reported but not discussed until weeks later.',
      lesson:
        'Near-misses that stay in paperwork do not change behavior.',
    },
    keyFactsAndReferences: [
      'Near-misses give free lessons if you talk about them.',
      'Blame-free discussion finds better fixes.',
    ],
    sections: [
      {
        id: 'discussion',
        title: 'Huddle questions',
        bullets: [
          'What happened and what stopped it from being worse?',
          'What change will we make so it cannot repeat?',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Capture the agreed change and owner.',
          'Share the lesson with other crews if it applies.',
        ],
      },
    ],
    crewDiscussion: [
      'What is one near-miss from the last month that still bothers you?',
      'How do we make sure our near-miss system leads to visible changes?',
    ],
    tags: ['OSHA Construction', 'Near-miss', 'Culture'],
  },
];
