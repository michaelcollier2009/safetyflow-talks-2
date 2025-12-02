import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OHS';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const OHS_PRIMARY_BATCH4: TrainingTemplate[] = [
  {
    id: makeId('primary', 31),
    focus: FOCUS,
    shortTitle: 'Lone and remote work',
    fullTitle: 'Lone and Remote Work – OHS (Canada/AUS)',
    purpose:
      'Protect workers who work alone, in remote locations, or outside normal hours where help is not immediately available.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Worker injured with no check-in system',
      body:
        'A technician carrying out after-hours maintenance slipped on stairs and injured an ankle. There was no formal check-in, and they were not discovered until the morning.',
      lesson:
        'When people work alone or remote, basic injuries can turn serious if no one realises they need help.',
    },
    keyFactsAndReferences: [
      'Lone work includes working out of sight or earshot of others, even on the same site.',
      'Remote work can involve long travel distances, poor phone coverage, and delayed emergency response.',
      'Formal check-in and rescue arrangements are required where risks are significant.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Lone and remote work hazards',
        bullets: [
          'Medical emergencies or injuries with delayed discovery.',
          'Vehicle breakdowns or getting lost when travelling.',
          'Exposure to violence, animals, or environmental extremes with no back-up.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use documented journey management and check-in procedures.',
          'Ensure reliable communication devices and backup options.',
          'Clearly define when lone work is prohibited for high-risk tasks.',
        ],
      },
    ],
    crewDiscussion: [
      'Who in our organisation works alone or remote most often?',
      'Do our current check-in procedures feel robust or just “tick-the-box”?',
    ],
    tags: ['OHS', 'Lone work', 'Remote work'],
  },
  {
    id: makeId('primary', 32),
    focus: FOCUS,
    shortTitle: 'Outdoor work – heat, UV, and weather',
    fullTitle: 'Outdoor Work – Heat, UV, and Weather – OHS',
    purpose:
      'Prevent heat stress, sun damage, and weather-related incidents for outdoor workers.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Heat exhaustion during summer shift',
      body:
        'During a heatwave, a worker experienced dizziness and nausea while working outdoors. They had not been encouraged to pace work or increase fluid intake.',
      lesson:
        'Heat and UV risks increase gradually; without planning, workers may miss early warning signs until they collapse.',
    },
    keyFactsAndReferences: [
      'High temperatures, humidity, and radiant heat from surfaces all contribute to heat stress.',
      'UV exposure accumulates over time and is a major cause of skin cancer in outdoor workers.',
      'Sudden storms, lightning, and high winds can create acute safety hazards.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Outdoor risk factors',
        bullets: [
          'Hot, humid, or still-air conditions with direct sun.',
          'Dark or heavy PPE that traps heat.',
          'Rapid weather changes, storms, or strong winds.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Adjust work/rest schedules and provide shade and cool drinking water.',
          'Encourage sunscreen, UV-rated clothing, hats, and sunglasses.',
          'Monitor weather forecasts and set clear triggers to stop or modify work.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our hottest outdoor locations or tasks?',
      'Do workers feel empowered to call a break or raise heat stress concerns?',
    ],
    tags: ['OHS', 'Heat stress', 'UV', 'Weather'],
  },
  {
    id: makeId('primary', 33),
    focus: FOCUS,
    shortTitle: 'Young and new workers',
    fullTitle: 'Young and New Workers – OHS',
    purpose:
      'Provide extra protection for young and new workers who may lack experience and confidence to speak up.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'New worker copies unsafe shortcut',
      body:
        'A new worker saw a longer-term employee bypass a guard to “speed things up” and assumed it was acceptable, resulting in a near-miss.',
      lesson:
        'New workers learn culture from what they see, not from posters. If they see shortcuts, they will copy shortcuts.',
    },
    keyFactsAndReferences: [
      'Young and new workers are over-represented in many injury statistics.',
      'They may not recognise hazards or may feel unable to question instructions.',
      'Structured supervision and mentoring significantly reduce incidents.',
    ],
    sections: [
      {
        id: 'risks',
        title: 'Specific risks for new workers',
        bullets: [
          'Limited knowledge of hazards and control measures.',
          'Reluctance to say “I don’t understand” or “this seems unsafe.”',
          'Pressure to prove themselves by working quickly.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Provide thorough onboarding and task-specific training.',
          'Assign mentors or buddies to check on new workers regularly.',
          'Encourage questions and explicitly invite feedback about confusing tasks.',
        ],
      },
    ],
    crewDiscussion: [
      'How do we currently support new workers in our area?',
      'What shortcuts or bad habits might they see and copy?',
    ],
    tags: ['OHS', 'Young workers', 'New workers', 'Supervision'],
  },
  {
    id: makeId('primary', 34),
    focus: FOCUS,
    shortTitle: 'Chemical storage and segregation',
    fullTitle: 'Chemical Storage and Segregation – OHS',
    purpose:
      'Prevent fires, reactions, and exposure by storing chemicals correctly and keeping incompatible materials apart.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Incompatible chemicals stored together',
      body:
        'Acids and chlorine-based products were stored on the same shelf in a small storeroom. A container leak caused a reaction and release of toxic gas.',
      lesson:
        'Even small volumes of incompatible chemicals can create dangerous reactions if stored together.',
    },
    keyFactsAndReferences: [
      'Safety Data Sheets (SDS) provide storage compatibility and segregation guidance.',
      'Ventilation, bunding, and temperature control can be critical for some chemicals.',
      'Decanted containers and unlabelled bottles greatly increase risk.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Common storage problems',
        bullets: [
          'Incompatible products stored side-by-side.',
          'Poor labelling or decanted chemicals in drink bottles.',
          'Overfull shelves and blocked access to spill kits or exits.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use segregation rules and cabinets designed for specific classes (e.g., flammable, corrosive).',
          'Label all containers clearly; ban use of food/drink containers for chemicals.',
          'Keep spill kits, eye wash, and ventilation systems maintained and accessible.',
        ],
      },
    ],
    crewDiscussion: [
      'When did we last review our chemical storage areas?',
      'Are there any decanted or poorly labelled containers we should address today?',
    ],
    tags: ['OHS', 'Chemical storage', 'Segregation'],
  },
  {
    id: makeId('primary', 35),
    focus: FOCUS,
    shortTitle: 'Work near water and drowning risk',
    fullTitle: 'Work Near Water and Drowning Risk – OHS',
    purpose:
      'Control drowning and immersion risks when working near rivers, lakes, tanks, or other water bodies.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Worker falls from edge into canal',
      body:
        'During inspection work along a narrow canal path, a worker slipped and fell into the water, struggling to reach the bank.',
      lesson:
        'Work near unprotected edges over water requires controls beyond normal slip prevention – immersion and rescue must be considered.',
    },
    keyFactsAndReferences: [
      'Even shallow water or fast-moving currents can be fatal.',
      'Cold water shock and hidden hazards (debris, sudden depth changes) increase risk.',
      'Life jackets, edge protection, and rescue equipment are key controls.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Water-related hazards',
        bullets: [
          'Unprotected banks, jetties, or docks.',
          'Work on or near small boats or pontoons.',
          'Slippery or unstable ground near edges.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use life jackets or personal flotation where there is a fall-to-water risk.',
          'Install edge protection or use fall restraint where practical.',
          'Plan rescue: throw-lines, ladders, and trained responders.',
        ],
      },
    ],
    crewDiscussion: [
      'Do any of our tasks involve work near water or deep pits?',
      'What rescue options would be available if someone fell in today?',
    ],
    tags: ['OHS', 'Drowning', 'Work near water'],
  },
  {
    id: makeId('primary', 36),
    focus: FOCUS,
    shortTitle: 'Office and hybrid ergonomics',
    fullTitle: 'Office and Hybrid Ergonomics – OHS',
    purpose:
      'Reduce musculoskeletal discomfort and long-term injury for office and hybrid (home/office) workers.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Neck and shoulder pain after long home-working period',
      body:
        'An employee spent months working from a laptop at the kitchen table without proper setup, developing chronic neck and shoulder pain.',
      lesson:
        'Ergonomics matter outside the main office – home and ad-hoc workspaces can quietly create long-term injury.',
    },
    keyFactsAndReferences: [
      'Prolonged static postures and poor setup are major contributors to discomfort.',
      'Small adjustments in chair, desk, and screen height can significantly reduce strain.',
      'Alternating between sitting, standing, and moving is more protective than any perfect posture.',
    ],
    sections: [
      {
        id: 'setup',
        title: 'Basic ergonomic setup',
        bullets: [
          'Screen at or slightly below eye height; top of screen not far above eye level.',
          'Keyboard and mouse positioned to keep wrists straight and shoulders relaxed.',
          'Feet flat on the floor or on a footrest; thighs roughly horizontal.',
        ],
      },
      {
        id: 'habits',
        title: 'Healthy work habits',
        bullets: [
          'Take micro breaks and change position regularly.',
          'Use phone or video meetings as opportunities to stand or walk briefly.',
          'Report early signs of discomfort and seek adjustments.',
        ],
      },
    ],
    crewDiscussion: [
      'How comfortable do you feel at the end of a typical screen-heavy day?',
      'What small change to your setup could you try this week?',
    ],
    tags: ['OHS', 'Ergonomics', 'Office work', 'Hybrid work'],
  },
  {
    id: makeId('primary', 37),
    focus: FOCUS,
    shortTitle: 'Work at client and customer sites',
    fullTitle: 'Work at Client and Customer Sites – OHS',
    purpose:
      'Manage safety when your people work on premises controlled by others, where hazards and rules may differ.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Technician exposed to uncommunicated hazard on client site',
      body:
        'A field technician arrived at a client facility and was directed to work in an area with overhead loads and forklift traffic they had not been briefed on.',
      lesson:
        'Working on someone else’s site does not remove your duty of care. Pre-visit planning and on-arrival assessments are essential.',
    },
    keyFactsAndReferences: [
      'Clients control many hazards but you still have obligations to your workers.',
      'Permits, inductions, and local rules may differ from your home base.',
      'Field workers need authority to stop work if conditions are not as described.',
    ],
    sections: [
      {
        id: 'risks',
        title: 'Risks at other sites',
        bullets: [
          'Unfamiliar traffic routes and emergency procedures.',
          'Assumptions about PPE, permits, and supervision.',
          'Pressure to “get the job done” despite unclear conditions.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Gather information and risk assessments from the client before attending.',
          'Require inductions and clarify permits and PPE on arrival.',
          'Empower technicians to pause work and call their supervisor if concerns arise.',
        ],
      },
    ],
    crewDiscussion: [
      'Who regularly works at client or customer sites?',
      'What extra information would make those jobs safer and smoother?',
    ],
    tags: ['OHS', 'Client sites', 'Field work'],
  },
  {
    id: makeId('primary', 38),
    focus: FOCUS,
    shortTitle: 'Industrial cleaning and high-pressure water',
    fullTitle: 'Industrial Cleaning and High-Pressure Water – OHS',
    purpose:
      'Prevent injection injuries, slips, and chemical exposure during industrial cleaning and pressure washing.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'High-pressure jet injection injury',
      body:
        'A worker using a high-pressure water jet to clean equipment lost control briefly, and the jet penetrated their glove and skin, causing a serious injection injury.',
      lesson:
        'High-pressure jets can cut skin and inject contaminants deep into tissue; injuries may look small but be life-threatening.',
    },
    keyFactsAndReferences: [
      'High-pressure water, steam, or chemicals can cut, inject, or burn.',
      'Hoses and fittings can fail catastrophically if not inspected.',
      'Slippery surfaces and spray can increase slip and fall risks.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Cleaning hazards',
        bullets: [
          'Hose whip or fitting failure at high pressure.',
          'Contact with the jet stream or splash-back chemicals.',
          'Slippery floors and restricted visibility from spray.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use appropriate PPE including eye/face protection and protective clothing.',
          'Inspect hoses, lances, and fittings before use; tag out damaged equipment.',
          'Control access and footing in the cleaning area; manage drainage and runoff.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we use high-pressure water or chemicals for cleaning?',
      'Do we have clear procedures and PPE for those tasks?',
    ],
    tags: ['OHS', 'High-pressure water', 'Cleaning'],
  },
  {
    id: makeId('primary', 39),
    focus: FOCUS,
    shortTitle: 'First aid, AED, and emergency response',
    fullTitle: 'First Aid, AED, and Emergency Response – OHS',
    purpose:
      'Ensure that first aid and emergency response arrangements are effective for the real risks on site.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Confusion during medical emergency',
      body:
        'When a worker collapsed, colleagues were unsure where the first aid kit and AED were located, losing critical minutes.',
      lesson:
        'Even good equipment is useless if people do not know where it is or how to use it under pressure.',
    },
    keyFactsAndReferences: [
      'OHS laws require adequate first aid facilities, equipment, and trained personnel.',
      'Response time is critical for sudden cardiac arrest; AED access and confidence matter.',
      'Emergency drills improve performance during real incidents.',
    ],
    sections: [
      {
        id: 'needs',
        title: 'Assessing first aid needs',
        bullets: [
          'Consider distance from medical facilities and typical response times.',
          'Match first aid supplies and training to likely injuries and illnesses.',
          'Ensure coverage across all shifts and locations.',
        ],
      },
      {
        id: 'readiness',
        title: 'Readiness checks',
        bullets: [
          'Keep kits stocked, inspected, and clearly labelled.',
          'Ensure AEDs are accessible, with visible signage and regular checks.',
          'Run periodic drills to practise roles, communication, and handover to paramedics.',
        ],
      },
    ],
    crewDiscussion: [
      'Who knows the nearest first aid kit and AED locations right now?',
      'When did we last run a drill or practise using an AED trainer?',
    ],
    tags: ['OHS', 'First aid', 'AED', 'Emergency response'],
  },
  {
    id: makeId('primary', 40),
    focus: FOCUS,
    shortTitle: 'Community and public safety around worksites',
    fullTitle: 'Community and Public Safety Around Worksites – OHS',
    purpose:
      'Protect members of the public who may be exposed to workplace hazards near site boundaries, footpaths, and shared areas.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Member of public struck by falling object near boundary',
      body:
        'A small object fell from work being done near a boundary fence and struck a passer-by on the footpath.',
      lesson:
        'Our duty of care extends beyond the fence. Public protection measures must be part of planning, not an afterthought.',
    },
    keyFactsAndReferences: [
      'Public exposure can occur via falling objects, vehicles, noise, dust, and access to work areas.',
      'Barriers, signage, and safe traffic management are key public protection tools.',
      'Communication with neighbours and the community can reduce conflicts and risk.',
    ],
    sections: [
      {
        id: 'exposures',
        title: 'Public exposure scenarios',
        bullets: [
          'Work near footpaths, car parks, and building entrances.',
          'Vehicle movements crossing public roads or footpaths.',
          'Noise, dust, or vibration affecting neighbours.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Plan site boundaries, fencing, and controlled access points.',
          'Use spotters, traffic controllers, and signage where vehicles interact with the public.',
          'Respond promptly to community concerns or complaints about safety impacts.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do our activities come closest to the public or neighbours?',
      'What extra barriers, signage, or communication would improve safety?',
    ],
    tags: ['OHS', 'Public safety', 'Community', 'Boundary management'],
  },
];
