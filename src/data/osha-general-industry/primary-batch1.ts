import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OSHA_GENERAL_INDUSTRY';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const OSHA_GENERAL_INDUSTRY_PRIMARY_BATCH1: TrainingTemplate[] = [
  {
    id: makeId('primary', 1),
    focus: FOCUS,
    shortTitle: 'Hazard communication and SDS basics',
    fullTitle: 'Hazard Communication and Safety Data Sheets – OSHA General Industry',
    purpose:
      'Make sure every worker can recognise hazardous chemicals, read labels, and find critical information on SDS.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Worker burned by chemical they thought was “just cleaner”',
      body:
        'A worker refilled a spray bottle from an unlabelled drum. The liquid splashed on their arm, causing a chemical burn. The container had no proper label and no one had reviewed the SDS.',
      lesson:
        'If a container has no clear label, the hazard is unknown. Workers need labels and SDS access before they use any chemical.',
    },
    keyFactsAndReferences: [
      'OSHA’s Hazard Communication Standard (29 CFR 1910.1200) covers labels, SDS, and training.',
      'Secondary containers must be labelled unless for immediate use by one person.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'HazCom essentials',
        bullets: [
          'Every hazardous chemical must have an SDS available to workers.',
          'Labels must show product identifier, hazard statements, pictograms, and supplier.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Do not use any chemical from an unlabelled container.',
          'Know where SDS are kept and how to read key sections quickly.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we have any unlabelled containers in our work area?',
      'Does everyone know where to find SDS for the chemicals they use?',
    ],
    tags: ['OSHA General Industry', 'Hazard communication', 'Chemicals'],
  },
  {
    id: makeId('primary', 2),
    focus: FOCUS,
    shortTitle: 'Walking-working surfaces – slips, trips, falls',
    fullTitle: 'Walking-Working Surfaces – Slips, Trips, and Falls – OSHA General Industry',
    purpose:
      'Prevent common slip, trip, and same-level fall injuries in industrial and facility settings.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Slip on small oil spot near machine',
      body:
        'An operator slipped on a small spot of oil that had leaked from a nearby machine. The spill was known but left for “later cleanup.” The worker tore ligaments in their knee.',
      lesson:
        'Small leaks and clutter create real injuries when ignored. Walking-working surfaces must be actively managed.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1910 Subpart D covers walking-working surfaces.',
      'Housekeeping, lighting, and floor condition all influence slip/trip risk.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Where slips and trips happen',
        bullets: [
          'Around machinery where oil or coolant can leak.',
          'Near entrances where water is tracked in during rain.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Clean spills promptly and mark wet areas until dry.',
          'Keep aisles and walkways free of cords, tools, and parts.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our worst slip or trip hotspots right now?',
      'What simple change would most reduce slips and trips here?',
    ],
    tags: ['OSHA General Industry', 'Walking-working surfaces', 'Slips trips falls'],
  },
  {
    id: makeId('primary', 3),
    focus: FOCUS,
    shortTitle: 'Lockout/tagout – maintenance basics',
    fullTitle: 'Lockout/Tagout – Maintenance Basics – OSHA General Industry',
    purpose:
      'Prevent unexpected start-up or release of energy during servicing by enforcing basic lockout/tagout steps.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Hand caught when conveyor started unexpectedly',
      body:
        'A worker reached into a conveyor to clear jammed product. The machine was “off” at the panel, but not locked out. Another employee restarted the line, injuring the worker’s hand.',
      lesson:
        'Turning a switch off is not energy isolation. Locks and verification are non-negotiable for servicing.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1910.147 covers control of hazardous energy (lockout/tagout).',
      'Apply locks and verify zero energy before putting hands near moving parts.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'When LOTO is required',
        bullets: [
          'When removing guards or reaching into a danger zone.',
          'When servicing or maintaining equipment where unexpected movement could occur.',
        ],
      },
      {
        id: 'controls',
        title: 'Basic LOTO steps',
        bullets: [
          'Shut down, isolate, lock, and tag all energy sources.',
          'Verify zero energy (try-start or test) before beginning work.',
        ],
      },
    ],
    crewDiscussion: [
      'What equipment do we service that absolutely requires LOTO?',
      'Have we ever seen someone “just open the guard” without locking out?',
    ],
    tags: ['OSHA General Industry', 'Lockout/tagout', 'Hazardous energy'],
  },
  {
    id: makeId('primary', 4),
    focus: FOCUS,
    shortTitle: 'Machine guarding fundamentals',
    fullTitle: 'Machine Guarding Fundamentals – OSHA General Industry',
    purpose:
      'Keep hands, hair, and clothing out of hazard zones by ensuring guards and interlocks stay in place and functional.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Guard removed for “better access”',
      body:
        'An operator removed a fixed guard to clear jams faster. Their glove was caught in a rotating shaft, causing severe finger injuries.',
      lesson:
        'Guards are not optional. When guards come off, risk rises instantly, even for “quick jobs.”',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1910 Subpart O addresses machinery and machine guarding.',
      'Guards and devices must prevent contact with moving parts and be difficult to bypass.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Guarding concepts',
        bullets: [
          'Guard points of operation, in-running nip points, and rotating parts.',
          'Use fixed guards, interlocked guards, and presence-sensing devices where appropriate.',
        ],
      },
      {
        id: 'controls',
        title: 'Expectations for operators',
        bullets: [
          'Never remove or bypass guards without authorisation and LOTO.',
          'Report damaged or loose guards immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our most critical pinch or nip points?',
      'Have we seen guards propped open or bypassed to “save time”?',
    ],
    tags: ['OSHA General Industry', 'Machine guarding'],
  },
  {
    id: makeId('primary', 5),
    focus: FOCUS,
    shortTitle: 'Powered industrial trucks – basics',
    fullTitle: 'Powered Industrial Trucks – Forklift Basics – OSHA General Industry',
    purpose:
      'Prevent struck-by and tip-over incidents by reinforcing safe forklift operation and pedestrian awareness.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Pedestrian struck backing out of aisle',
      body:
        'A pedestrian stepped into an aisle just as a forklift backed out with a load blocking the driver’s view. There were no mirrors and no spotter.',
      lesson:
        'If pedestrians and forklifts share space, the design must protect people, not just rely on driver skill.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1910.178 covers powered industrial trucks.',
      'Only trained and authorised operators may use forklifts.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Key forklift hazards',
        bullets: [
          'Limited visibility, especially when carrying high loads.',
          'Tip-over risk from speed, cornering, and uneven surfaces.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Observe speed limits and sound horn at intersections.',
          'Keep pedestrians out of forklift aisles wherever possible.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our tightest or busiest forklift areas?',
      'Do pedestrians have clearly marked, safe routes?',
    ],
    tags: ['OSHA General Industry', 'Forklifts', 'Powered industrial trucks'],
  },
  {
    id: makeId('primary', 6),
    focus: FOCUS,
    shortTitle: 'Electrical safety – cords and panels',
    fullTitle: 'Electrical Safety – Cords and Panels – OSHA General Industry',
    purpose:
      'Prevent shocks, burns, and fires by managing cords, panels, and basic electrical housekeeping.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Damaged cord used near wet area',
      body:
        'A worker used an extension cord with exposed conductors near a wet floor. The cord shorted and tripped a breaker, narrowly avoiding shock.',
      lesson:
        'Damaged cords and wet conditions are a dangerous combination; they must be removed from service immediately.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1910 Subpart S addresses electrical safety.',
      'Panels require clear working space and closed covers.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Common electrical issues',
        bullets: [
          'Damaged cords, missing grounds, or makeshift repairs.',
          'Blocked electrical panels and open junction boxes.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Inspect cords before use; tag out damaged ones.',
          'Maintain clear access in front of panels and keep covers closed.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we have any cords in use that should be removed today?',
      'Are any electrical panels blocked by storage or equipment?',
    ],
    tags: ['OSHA General Industry', 'Electrical', 'Cords'],
  },
  {
    id: makeId('primary', 7),
    focus: FOCUS,
    shortTitle: 'PPE – eye, face, and hand protection',
    fullTitle: 'PPE – Eye, Face, and Hand Protection – OSHA General Industry',
    purpose:
      'Match PPE to industrial tasks that generate flying particles, splashes, or hand injuries.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Grinding without face shield',
      body:
        'An employee used a bench grinder wearing only safety glasses. A fragment struck their cheek close to the eye.',
      lesson:
        'Safety glasses alone are not enough for grinding; face shields reduce serious facial injuries.',
    },
    keyFactsAndReferences: [
      'Eye and face PPE must meet ANSI Z87.1 standards.',
      'Cut-resistant gloves must be matched to task and hazard.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'High-risk tasks',
        bullets: [
          'Grinding, cutting, chipping, and using compressed air.',
          'Handling sharp metal, glass, or sheet stock.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Wear both safety glasses and a face shield for grinding.',
          'Use appropriate gloves and replace damaged PPE promptly.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our highest eye and hand injury risks?',
      'Do we have the right PPE on hand at those stations?',
    ],
    tags: ['OSHA General Industry', 'PPE', 'Eye protection', 'Hand protection'],
  },
  {
    id: makeId('primary', 8),
    focus: FOCUS,
    shortTitle: 'Hearing conservation and noise',
    fullTitle: 'Hearing Conservation and Noise – OSHA General Industry',
    purpose:
      'Protect workers from gradual, permanent hearing loss in noisy environments.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: '“Normal” plant noise leads to hearing loss',
      body:
        'A long-term employee working around presses developed significant hearing loss. Hearing protection was available but not consistently worn.',
      lesson:
        'Noise-related damage is gradual and painless, but permanent. Consistent protection is the only defence.',
    },
    keyFactsAndReferences: [
      'OSHA’s noise standard (29 CFR 1910.95) establishes exposure limits.',
      'Hearing conservation programs include monitoring, PPE, and audiometric testing.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Noise risk areas',
        bullets: [
          'Around presses, stamping, grinding, and compressed air.',
          'Inside engine rooms or near large fans and blowers.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Wear hearing protection in posted high-noise areas.',
          'Report ringing in the ears or difficulty hearing conversations.',
        ],
      },
    ],
    crewDiscussion: [
      'Where is noise the worst in our facility?',
      'Do earplugs or earmuffs fit comfortably enough to wear all day?',
    ],
    tags: ['OSHA General Industry', 'Noise', 'Hearing conservation'],
  },
  {
    id: makeId('primary', 9),
    focus: FOCUS,
    shortTitle: 'Confined spaces – intro',
    fullTitle: 'Confined Spaces – Introduction – OSHA General Industry',
    purpose:
      'Help workers recognise confined spaces and basic entry controls in general industry facilities.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Unplanned entry into tank for quick clean',
      body:
        'A worker climbed into a small tank to clean residue without testing atmosphere or using a permit. Oxygen levels were low, and they became disoriented before being helped out.',
      lesson:
        'Confined spaces may look harmless but can hide deadly atmospheres. Entry controls must be followed, not improvised.',
    },
    keyFactsAndReferences: [
      'Many facilities have permit-required confined spaces (tanks, pits, silos).',
      'Atmospheric testing, ventilation, and rescue plans are critical.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Recognising confined spaces',
        bullets: [
          'Spaces large enough to enter, with limited entry/exit, not designed for continuous occupancy.',
          'Examples: pits, tanks, silos, certain ductwork.',
        ],
      },
      {
        id: 'controls',
        title: 'Basic controls',
        bullets: [
          'Never enter without proper evaluation and permit where required.',
          'Use testing, ventilation, and attendant as per site procedures.',
        ],
      },
    ],
    crewDiscussion: [
      'What confined spaces exist in our facility?',
      'Do we have a clear procedure for evaluating and controlling these spaces?',
    ],
    tags: ['OSHA General Industry', 'Confined spaces'],
  },
  {
    id: makeId('primary', 10),
    focus: FOCUS,
    shortTitle: 'Hot work and fire prevention',
    fullTitle: 'Hot Work and Fire Prevention – OSHA General Industry',
    purpose:
      'Prevent fires and explosions during welding, cutting, and other hot work in non-construction settings.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Hidden smouldering fire after hot work',
      body:
        'Hot work on piping ignited combustibles in a wall cavity. The area was not monitored after work ended; the fire later spread.',
      lesson:
        'Hot work can ignite hidden combustibles. Permits and fire watches exist for a reason.',
    },
    keyFactsAndReferences: [
      'Hot work often requires a permit, fire watch, and area preparation.',
      'Combustible dust, vapours, and residues can ignite easily.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Where hot work occurs',
        bullets: [
          'Maintenance welding on equipment and pipework.',
          'Cutting or grinding near combustible materials.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use hot work permits where required and follow them closely.',
          'Provide fire watch during and after work for smouldering hazards.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we perform hot work in this facility?',
      'Do we always clear combustibles and assign a fire watch?',
    ],
    tags: ['OSHA General Industry', 'Hot work', 'Fire prevention'],
  },
];
