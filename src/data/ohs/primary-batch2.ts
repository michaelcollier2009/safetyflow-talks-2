import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OHS';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const OHS_PRIMARY_BATCH2: TrainingTemplate[] = [
  {
    id: makeId('primary', 11),
    focus: FOCUS,
    shortTitle: 'Electrical safety in facilities',
    fullTitle: 'Electrical Safety in Facilities – OHS (Canada/AUS)',
    purpose:
      'Prevent shocks, burns, and fires from everyday electrical equipment and installations in non-construction workplaces.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Worker shocked by damaged extension cord',
      body:
        'In a maintenance shop, a worker grabbed a portable grinder plugged into a taped-up extension cord. The cord jacket was split, exposing conductors. When the cord was dragged through a wet area, the worker received an electric shock and suffered burns to his hand.',
      lesson:
        'Everyday cords and outlets feel routine, but damaged equipment and wet areas turn “ordinary” tasks into serious electrical hazards.',
    },
    keyFactsAndReferences: [
      'Only qualified persons should work on fixed electrical installations.',
      'Portable cords and tools must be inspected regularly and removed if damaged.',
      'Water, metal surfaces, and confined spaces increase the severity of shocks.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Common electrical hazards in facilities',
        bullets: [
          'Damaged cords with exposed conductors or loose plugs.',
          'Overloaded power boards and daisy-chained extension leads.',
          'Use of electrical equipment in wet or conductive areas without protection.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Remove and tag damaged cords/tools from service immediately.',
          'Avoid overloading outlets; use fixed wiring and dedicated circuits where needed.',
          'Keep electrical gear away from wet floors and ensure GFCI/RCD protection where required.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we see damaged cords or overloaded outlets in our workplace?',
      'How do we make it easy for people to pull unsafe electrical gear from service?',
    ],
    tags: ['OHS', 'Electrical safety', 'Facilities'],
  },
  {
    id: makeId('primary', 12),
    focus: FOCUS,
    shortTitle: 'Hazardous chemicals and SDS',
    fullTitle: 'Hazardous Chemicals and Safety Data Sheets – OHS',
    purpose:
      'Ensure workers can find, understand, and use Safety Data Sheets (SDS) and labels to control chemical risks.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Cleaning chemical causes serious eye injury',
      body:
        'A worker mixed a concentrated cleaning product with another detergent, creating a strong irritant. He was not wearing eye protection and could not find the SDS after the splash, delaying proper first aid.',
      lesson:
        'If people cannot quickly access or understand SDS and labels, they cannot protect themselves or respond correctly to exposures.',
    },
    keyFactsAndReferences: [
      'Chemical labels and SDS provide critical information about hazards, PPE, and first aid.',
      'Decanting into unlabelled containers is a common cause of confusion and misuse.',
      'WHMIS/GHS classification and pictograms help identify hazard types quickly.',
    ],
    sections: [
      {
        id: 'access',
        title: 'SDS and label basics',
        bullets: [
          'Know where SDS are stored (physical or electronic) and how to access them fast.',
          'Ensure all containers, including decanted ones, are properly labelled.',
          'Review key SDS sections: hazards, PPE, handling, and first aid.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use only approved chemicals and follow the specified PPE requirements.',
          'Never mix chemicals unless the procedure clearly allows it.',
          'Report missing labels or SDS immediately for correction.',
        ],
      },
    ],
    crewDiscussion: [
      'Could you find the SDS for the most hazardous product you use within two minutes?',
      'Which chemicals on site worry workers the most and why?',
    ],
    tags: ['OHS', 'Chemicals', 'SDS', 'WHMIS', 'GHS'],
  },
  {
    id: makeId('primary', 13),
    focus: FOCUS,
    shortTitle: 'Warehouse racking and storage stability',
    fullTitle: 'Warehouse Racking and Storage Stability – OHS',
    purpose:
      'Prevent collapses and falling objects from pallet racking and storage systems.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Racking collapse injures order picker',
      body:
        'A forklift struck an upright in a warehouse racking system. Damage was not reported, and a week later a heavily loaded bay partially collapsed while an order picker worked nearby.',
      lesson:
        'Small impacts and home-made repairs on racking can set the stage for sudden collapse later.',
    },
    keyFactsAndReferences: [
      'Racking must be designed, installed, and repaired by competent persons.',
      'Impact damage, missing braces, and overloading are critical red flags.',
      'Housekeeping and pallet condition strongly influence storage safety.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Racking and storage hazards',
        bullets: [
          'Bent uprights or braces from forklift impact.',
          'Overloaded beams or pallets stacked beyond rated capacity.',
          'Broken pallets and uneven loading creating instability.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Report and isolate damaged racking immediately; do not reload until assessed.',
          'Use load rating signs and keep within limits.',
          'Maintain good pallet quality and even load placement.',
        ],
      },
    ],
    crewDiscussion: [
      'Where have we seen racking or storage that doesn’t look quite right?',
      'How do we make impact reporting and repair fast and non-punitive?',
    ],
    tags: ['OHS', 'Racking', 'Storage', 'Warehousing'],
  },
  {
    id: makeId('primary', 14),
    focus: FOCUS,
    shortTitle: 'Working alone and remote work',
    fullTitle: 'Working Alone and Remote Work – OHS',
    purpose:
      'Protect workers who perform tasks without direct supervision or in remote locations.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Technician injured with no reliable check-in system',
      body:
        'A field technician fell down an embankment while checking remote equipment. With no robust check-in system, it took hours before anyone realised he was overdue.',
      lesson:
        'Working alone is not unsafe by default, but lack of planning, communication, and check-in discipline can make minor hazards life-threatening.',
    },
    keyFactsAndReferences: [
      'OHS laws require risks to lone and remote workers to be assessed and controlled.',
      'Communication, location awareness, and check-in systems are key controls.',
      'Weather, wildlife, and travel conditions often add to risk for remote work.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Lone and remote work hazards',
        bullets: [
          'Medical emergencies where help is far away.',
          'Vehicle breakdowns or crashes in remote areas.',
          'Violence or aggression when dealing with the public alone.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use documented check-in/check-out procedures and escalation triggers.',
          'Carry appropriate communication devices and ensure they work in the area.',
          'Plan routes, weather contingencies, and emergency contacts before leaving.',
        ],
      },
    ],
    crewDiscussion: [
      'Which tasks involve working alone or remotely in our operations?',
      'What would improve our current check-in and communication systems?',
    ],
    tags: ['OHS', 'Working alone', 'Remote work'],
  },
  {
    id: makeId('primary', 15),
    focus: FOCUS,
    shortTitle: 'Incident reporting and investigation',
    fullTitle: 'Incident Reporting and Investigation – OHS',
    purpose:
      'Turn incidents and near misses into learning opportunities instead of blame exercises.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Repeat incident after superficial investigation',
      body:
        'A minor injury from a slip was attributed to “worker inattention.” No deeper analysis was done. Months later, a second worker suffered a more serious fall in the same area due to the same drainage issue.',
      lesson:
        'If investigations stop at “human error,” the underlying conditions remain and incidents repeat.',
    },
    keyFactsAndReferences: [
      'OHS systems rely on timely reporting and effective investigation to prevent recurrence.',
      'Root cause analysis looks at systems, environment, equipment, and supervision, not just worker actions.',
      'Sharing lessons learned builds a stronger safety culture.',
    ],
    sections: [
      {
        id: 'reporting',
        title: 'Reporting expectations',
        bullets: [
          'Report injuries, property damage, and near misses promptly.',
          'Use simple, accessible reporting channels.',
          'Encourage reporting by focusing on learning, not punishment.',
        ],
      },
      {
        id: 'investigation',
        title: 'Strong investigation practices',
        bullets: [
          'Gather facts: what happened, where, when, and who was involved.',
          'Ask “why” multiple times to get beyond surface causes.',
          'Identify system improvements and track actions to completion.',
        ],
      },
    ],
    crewDiscussion: [
      'Do people feel that reporting incidents here leads to improvements or blame?',
      'What would make our investigations more useful and fair?',
    ],
    tags: ['OHS', 'Incident reporting', 'Investigation'],
  },
  {
    id: makeId('primary', 16),
    focus: FOCUS,
    shortTitle: 'PPE programs, fit, and maintenance',
    fullTitle: 'PPE Programs, Fit, and Maintenance – OHS',
    purpose:
      'Make PPE a reliable last line of defence by ensuring correct selection, fit, and care.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Ill-fitting respirator fails to protect worker',
      body:
        'A worker used a tight-fitting respirator without fit-testing. Facial hair and incorrect strap adjustment meant contaminants bypassed the seal, leading to respiratory symptoms.',
      lesson:
        'Having PPE on your face is not the same as being protected. Fit, training, and maintenance matter as much as the device itself.',
    },
    keyFactsAndReferences: [
      'PPE must match the hazard type and level.',
      'Fit-testing is required for tight-fitting respirators.',
      'Dirty, damaged, or expired PPE may offer little real protection.',
    ],
    sections: [
      {
        id: 'selection',
        title: 'Selection and fit',
        bullets: [
          'Match PPE to hazard and task (e.g., chemical splash vs. dust).',
          'Fit-test and train users on respirators when required.',
          'Provide sizes and styles that fit different body types.',
        ],
      },
      {
        id: 'care',
        title: 'Care and maintenance',
        bullets: [
          'Store PPE clean, dry, and protected from damage.',
          'Replace damaged, worn, or expired PPE immediately.',
          'Train workers to inspect PPE before each use.',
        ],
      },
    ],
    crewDiscussion: [
      'Which PPE items here are most often used incorrectly or reluctantly?',
      'What would make proper PPE use easier and more consistent?',
    ],
    tags: ['OHS', 'PPE', 'Respiratory protection'],
  },
  {
    id: makeId('primary', 17),
    focus: FOCUS,
    shortTitle: 'Young and new workers',
    fullTitle: 'Young and New Workers – OHS',
    purpose:
      'Protect young and inexperienced workers who are at higher risk of injury.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'New worker injured on first week',
      body:
        'A young worker unfamiliar with the job was asked to help with a machine cleanout. They received only a quick verbal briefing and reached into an area that restarted unexpectedly, causing a hand injury.',
      lesson:
        'New workers rarely know the “unwritten rules.” Without structured onboarding, they are exposed to hazards they cannot recognise.',
    },
    keyFactsAndReferences: [
      'Young and new workers are over-represented in injury statistics.',
      'They may hesitate to ask questions or challenge unsafe instructions.',
      'Extra supervision and clear instructions are required, not optional.',
    ],
    sections: [
      {
        id: 'risks',
        title: 'Risks for new workers',
        bullets: [
          'Unfamiliarity with equipment and hazards.',
          'Pressure to impress or avoid speaking up.',
          'Lack of experience recognising when something is wrong.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Provide structured inductions and task-specific training.',
          'Assign experienced buddies or mentors.',
          'Check in frequently and encourage questions without judgement.',
        ],
      },
    ],
    crewDiscussion: [
      'How do we currently treat new workers on this site?',
      'What changes would help them become safe and confident faster?',
    ],
    tags: ['OHS', 'Young workers', 'New workers'],
  },
  {
    id: makeId('primary', 18),
    focus: FOCUS,
    shortTitle: 'Exposure to noise, dust, and fumes',
    fullTitle: 'Exposure to Noise, Dust, and Fumes – OHS',
    purpose:
      'Reduce chronic health risks from noise, dust, and airborne contaminants.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Hearing loss from years of unprotected noise exposure',
      body:
        'A worker in a manufacturing plant developed permanent hearing loss after years of working in noisy areas with inconsistent use of hearing protection and no engineering controls.',
      lesson:
        'Health effects from noise and dust build slowly. By the time people notice symptoms, damage may already be permanent.',
    },
    keyFactsAndReferences: [
      'OHS laws set exposure limits for noise and many airborne contaminants.',
      'Engineering controls (enclosures, local exhaust ventilation) are preferred.',
      'Regular health surveillance may be required for certain exposures.',
    ],
    sections: [
      {
        id: 'sources',
        title: 'Common exposure sources',
        bullets: [
          'Grinding, cutting, and impact tools for noise and dust.',
          'Welding, soldering, and spraying for fumes.',
          'Bulk material handling and bag dumping for dust.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use extraction, enclosures, and process changes to reduce emissions.',
          'Ensure PPE (ear protection, respirators) is correctly selected and fitted.',
          'Report persistent dust, smoke, or noise issues for assessment.',
        ],
      },
    ],
    crewDiscussion: [
      'Which tasks here are hardest on ears, lungs, or sinuses?',
      'Where could engineering controls be improved instead of relying only on PPE?',
    ],
    tags: ['OHS', 'Noise', 'Dust', 'Fumes', 'Occupational hygiene'],
  },
  {
    id: makeId('primary', 19),
    focus: FOCUS,
    shortTitle: 'Low-risk workplaces – real hazards',
    fullTitle:
      '“Low-Risk” Workplaces – Real Hazards in Offices and Retail – OHS',
    purpose:
      'Highlight that offices and retail environments still contain serious hazards.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Office worker suffers serious fall on wet floor',
      body:
        'An office worker slipped on a freshly mopped floor with no signage and fell awkwardly, sustaining a fractured hip.',
      lesson:
        'Even in low-risk environments, poor housekeeping and rushed tasks can cause life-changing injuries.',
    },
    keyFactsAndReferences: [
      'Slips, trips, and falls are major sources of injury in offices and retail.',
      'Ergonomic issues (poor workstation setup) drive long-term musculoskeletal problems.',
      'Violence and aggression from the public can affect retail and front-line staff.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Key hazards in “low-risk” areas',
        bullets: [
          'Wet floors, cluttered walkways, and unsecured cables.',
          'Poor workstation ergonomics and long static postures.',
          'Aggressive customers or members of the public.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use signage, barriers, and timing to manage cleaning-related slips.',
          'Set up workstations to match the worker and task.',
          'Train staff in de-escalation and clear procedures for violent incidents.',
        ],
      },
    ],
    crewDiscussion: [
      'Which office or customer-facing areas here feel most at risk?',
      'What small changes would make those areas safer immediately?',
    ],
    tags: ['OHS', 'Office', 'Retail', 'Slips trips falls'],
  },
  {
    id: makeId('primary', 20),
    focus: FOCUS,
    shortTitle: 'Emergency planning and drills',
    fullTitle: 'Emergency Planning and Drills – OHS',
    purpose:
      'Ensure workers know what to do in fires, spills, medical events, and other emergencies.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Confusion during evacuation increases risk',
      body:
        'During a real fire alarm, workers from different departments used different exits, some stopping to collect belongings. Muster point counts were delayed and two workers were briefly unaccounted for.',
      lesson:
        'Emergencies are chaotic. Clear plans and practiced drills are the only way to ensure people respond effectively under stress.',
    },
    keyFactsAndReferences: [
      'OHS laws require emergency plans appropriate to the workplace.',
      'Plans should cover evacuation, communication, first aid, and specific scenarios (fire, chemical release, etc.).',
      'Regular drills test and refine plans before real events occur.',
    ],
    sections: [
      {
        id: 'elements',
        title: 'Key elements of emergency plans',
        bullets: [
          'Clear alarm and communication methods.',
          'Designated exits and muster points with backup options.',
          'Defined roles: wardens, first aiders, spill responders.',
        ],
      },
      {
        id: 'practice',
        title: 'Drills and continuous improvement',
        bullets: [
          'Conduct regular drills and treat them seriously.',
          'Debrief to identify confusion, bottlenecks, or unsafe behaviours.',
          'Update plans and training based on lessons learned.',
        ],
      },
    ],
    crewDiscussion: [
      'If an alarm sounded right now, what would you do and where would you go?',
      'What is one improvement we should make before the next drill?',
    ],
    tags: ['OHS', 'Emergency response', 'Evacuation', 'Drills'],
  },
];
