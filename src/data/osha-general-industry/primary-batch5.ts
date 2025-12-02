import type { TrainingTemplate, SafetyFocus } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OSHA_GENERAL_INDUSTRY';

const makeGiPrimaryId = (n: number): string =>
  `osha_gi_primary_${String(n).padStart(2, '0')}`;

export const OSHA_GENERAL_INDUSTRY_PRIMARY_BATCH5: TrainingTemplate[] = [
  {
    id: makeGiPrimaryId(41),
    focus: FOCUS,
    shortTitle: 'Process safety basics for operators',
    fullTitle:
      'Process Safety Management Basics for Frontline Operators – OSHA General Industry',
    purpose:
      'Give frontline workers a clear, practical understanding of why high-hazard process safety controls exist and how their daily choices protect the facility.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Bypassed alarm during normal shift',
      body:
        'Operators in a chemical unit became used to a nuisance high-level alarm and occasionally silenced it to keep production running. One day, a real high-level event occurred. The alarm was bypassed, and material overfilled a vessel, leading to a release that triggered an emergency shutdown.',
      lesson:
        'High-hazard processes depend on multiple layers of protection. When one layer is routinely bypassed “just to keep running,” the entire system becomes fragile.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1910.119 covers Process Safety Management (PSM) for certain highly hazardous chemicals.',
      'Frontline workers are a critical layer in preventing releases and major incidents.',
      'Procedures, alarms, interlocks, and permits are controls, not suggestions.',
    ],
    sections: [
      {
        id: 'layers',
        title: 'Layers of protection you influence',
        bullets: [
          'Following written operating procedures and limits.',
          'Responding quickly and correctly to alarms and annunciators.',
          'Reporting abnormal trends or equipment behavior early.',
        ],
      },
      {
        id: 'expectations',
        title: 'Controls and expectations',
        bullets: [
          'Do not bypass critical alarms or interlocks without following formal procedures.',
          'Stop and escalate when operations drift outside normal limits.',
          'Participate in PHA reviews, procedure updates, and drills when requested.',
        ],
      },
    ],
    crewDiscussion: [
      'Which alarms or limits do you see as most important in your area?',
      'Where have we become “too comfortable” with nuisance alarms or workarounds?',
    ],
    tags: ['Process safety', 'PSM', 'High-hazard operations', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(42),
    focus: FOCUS,
    shortTitle: 'Elevated work platforms and MEWPs',
    fullTitle:
      'Safe Use of Elevated Work Platforms and MEWPs – OSHA General Industry',
    purpose:
      'Prevent falls, tip-overs, and contact incidents when using scissor lifts, boom lifts, and other mobile elevating work platforms in indoor and outdoor facilities.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Scissor lift driven into overhead obstruction',
      body:
        'A worker raised a scissor lift to work on ductwork in a warehouse. While repositioning at height, he did not see a low structural beam. The platform struck the beam, jolting the worker and damaging guardrails.',
      lesson:
        'Even in flat, smooth-floored warehouses, overhead line-of-fire hazards can turn a routine lift into a serious incident.',
    },
    keyFactsAndReferences: [
      'Elevating work platforms require stable surfaces, proper guarding, and fall protection as specified by manufacturer and policy.',
      'Driving at height should be limited and performed at very low speed with clear visibility.',
      'Pre-use inspections catch many mechanical and control issues before lift.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Common MEWP hazards in general industry',
        bullets: [
          'Striking overhead beams, piping, or sprinklers.',
          'Driving into floor openings or off dock edges.',
          'Using outriggers or stabilizers incorrectly, or not at all.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Complete pre-use inspections and document them as required.',
          'Stay within rated platform capacity and avoid leaning outside rails.',
          'Use a spotter when moving near overhead hazards, racking, or docks.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you most often use lifts in this facility?',
      'What overhead or floor hazards worry you most when using MEWPs here?',
    ],
    tags: ['MEWP', 'Scissor lift', 'Boom lift', 'Falls', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(43),
    focus: FOCUS,
    shortTitle: 'Warehouse racking and storage stability',
    fullTitle:
      'Warehouse Racking Integrity and Storage Stability – OSHA General Industry',
    purpose:
      'Prevent collapses, falling loads, and struck-by injuries by protecting rack structures and loading them correctly.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Partial rack collapse after repeated impacts',
      body:
        'A pallet rack upright had been struck multiple times by forklifts without formal inspection or repair. One day, a loaded bay buckled, dropping pallets and injuring a nearby worker.',
      lesson:
        'Racking systems are engineered structures. Once damaged and left unrepaired, they quietly move closer to sudden failure.',
    },
    keyFactsAndReferences: [
      'Rack systems are designed with specific load capacities and beam configurations.',
      'Column damage and missing components seriously weaken structural capacity.',
      'Housekeeping and clear labeling support safe loading and retrieval.',
    ],
    sections: [
      {
        id: 'damage',
        title: 'Signs of rack trouble',
        bullets: [
          'Bent or twisted uprights and beams.',
          'Missing beam locks, braces, or footplates.',
          'Lean, sway, or gaps where components should be tight.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Report impact damage immediately; do not reload seriously damaged bays.',
          'Follow posted capacities and loading patterns.',
          'Keep lower levels clear so damage is visible during inspections.',
        ],
      },
    ],
    crewDiscussion: [
      'Where have you seen rack damage or questionable repairs?',
      'What gets in the way of quickly reporting and tagging out damaged racks?',
    ],
    tags: ['Racking', 'Storage', 'Struck-by', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(44),
    focus: FOCUS,
    shortTitle: 'Conveyor safety and guarding',
    fullTitle:
      'Conveyor Safety, Guarding, and Lockout – OSHA General Industry',
    purpose:
      'Prevent caught-in, entanglement, and struck-by injuries on powered conveyors by controlling access, guarding, and lockout.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Arm caught while clearing jam',
      body:
        'A worker reached into a running conveyor to clear a jam by hand. A moving roller caught his sleeve and pulled his arm into the nip point, causing serious injuries.',
      lesson:
        'Conveyors do not forgive shortcuts. Anytime hands or tools go near moving parts, lockout must come first.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1910.212 and 1910.219 address machine guarding and power transmission.',
      'Conveyors include many pinch points, shear points, and in-running nip points.',
      'Lockout/tagout procedures are required before removing guards or clearing jams.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where conveyors hurt people',
        bullets: [
          'Nip points at rollers and belt transitions.',
          'Under guards removed “temporarily” for access or visibility.',
          'At transfer points where material builds up.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Keep guards in place; do not defeat interlocks or propped-open doors.',
          'Use lockout, test, and try before clearing jams or performing maintenance.',
          'Use tools designed for jam clearing when permitted by procedure.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are the highest-risk conveyors in this facility?',
      'Do we have clear, accessible procedures for lockout on those systems?',
    ],
    tags: ['Conveyors', 'Machine guarding', 'Lockout/tagout', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(45),
    focus: FOCUS,
    shortTitle: 'Loading dock and trailer safety',
    fullTitle:
      'Loading Dock and Trailer Safety – OSHA General Industry',
    purpose:
      'Prevent falls, trailer creep, and crush injuries at loading docks through disciplined dock procedures and controls.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Forklift falls between dock and trailer',
      body:
        'A trailer was not properly restrained at the dock. As a forklift entered, the trailer rolled forward slightly. The forklift’s front wheels dropped into the gap, throwing the operator forward.',
      lesson:
        'Docks can be unforgiving. A few inches of unexpected movement can flip equipment and change lives.',
    },
    keyFactsAndReferences: [
      'Trailer restraint, chocks, and communication lights reduce movement risk.',
      'Dock edges and open doors create serious fall hazards.',
      'Communication with drivers is critical to prevent pull-away incidents.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Key dock hazards',
        bullets: [
          'Trailer creep and early pull-away.',
          'Falls from open dock edges.',
          'Struck-by incidents in congested dock areas.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use dock locks, restraints, or chocks according to procedure.',
          'Confirm status lights or signage before entering a trailer.',
          'Keep edges clear and use barriers or chains where required.',
        ],
      },
    ],
    crewDiscussion: [
      'What near-misses have you seen or heard about at our docks?',
      'Are restraints, lights, and procedures working smoothly here?',
    ],
    tags: ['Loading docks', 'Forklifts', 'Falls', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(46),
    focus: FOCUS,
    shortTitle: 'Flammable liquid storage and handling',
    fullTitle:
      'Flammable and Combustible Liquid Storage and Handling – OSHA General Industry',
    purpose:
      'Control fire and explosion risk by storing, dispensing, and handling flammable liquids using cabinets, rooms, and bonding/grounding.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Improperly stored flammable cans feed fire',
      body:
        'Several gasoline and solvent cans were left on the floor instead of inside a cabinet. A small electrical fire ignited nearby combustibles, and the cans helped intensify the blaze.',
      lesson:
        'Flammable liquids belong in the right place, in the right container, or they become fuel waiting for an ignition source.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1910.106 covers flammable and combustible liquids.',
      'Approved containers and cabinets are engineered to reduce fire spread.',
      'Bonding and grounding control static during transfers.',
    ],
    sections: [
      {
        id: 'storage',
        title: 'Storage basics',
        bullets: [
          'Keep flammable cans closed and stored in approved cabinets when not in use.',
          'Do not store incompatible chemicals together in the same cabinet.',
          'Maintain clear access and do not overload cabinets beyond rating.',
        ],
      },
      {
        id: 'handling',
        title: 'Handling and transfer expectations',
        bullets: [
          'Use approved pumps and funnels; avoid open pouring when possible.',
          'Bond and ground containers during larger transfers as required.',
          'Clean up drips and spills immediately, disposing of rags properly.',
        ],
      },
    ],
    crewDiscussion: [
      'Are flammable cabinets and rooms used correctly in your area?',
      'Where have you seen “temporary” storage of flammables become permanent?',
    ],
    tags: ['Flammable liquids', 'Fire protection', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(47),
    focus: FOCUS,
    shortTitle: 'Robotics and automated cells',
    fullTitle:
      'Robotics and Automated Equipment Cell Safety – OSHA General Industry',
    purpose:
      'Prevent unexpected movement and line-of-fire incidents in robotic and automated cells through guarding, interlocks, and lockout.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Worker enters robot cell through propped gate',
      body:
        'To save time, a guard gate interlock on a robot cell was overridden. A worker entered to clear a jam while the robot remained energized. The robot arm moved unexpectedly, striking the worker.',
      lesson:
        'Automation moves fast and does not see you like a human coworker does. Guarding and interlocks are non-negotiable.',
    },
    keyFactsAndReferences: [
      'Robotic cells must be guarded with physical barriers and interlocks.',
      'Bypassing safety devices can lead to serious injury or death.',
      'Lockout procedures must cover stored energy and control circuits.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Automation hazard zones',
        bullets: [
          'Robot reach envelopes and pinch points.',
          'Conveyors and tooling inside guarded areas.',
          'Unexpected restarts after faults or jams.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Never bypass, prop, or override gate switches or light curtains.',
          'Use lockout procedures before entering guarded areas for non-routine tasks.',
          'Report any safety device fault or bypass immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you work near robots or automated cells?',
      'Have you seen any practices that weaken guarding or interlocks?',
    ],
    tags: ['Robotics', 'Machine guarding', 'Automation', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(48),
    focus: FOCUS,
    shortTitle: 'Combustible dust awareness and control',
    fullTitle:
      'Combustible Dust Awareness and Housekeeping Controls – OSHA General Industry',
    purpose:
      'Reduce explosion and fire risk from combustible dust by controlling accumulation, ignition sources, and cleanup methods.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Secondary explosion fueled by dust layers',
      body:
        'In a processing plant, a small equipment explosion disturbed dust layers on overhead surfaces. Suspended dust ignited, creating a secondary explosion that caused severe damage and injuries.',
      lesson:
        'Dust you cannot see from the floor can still fuel major explosions. Accumulation control is as important as visible housekeeping.',
    },
    keyFactsAndReferences: [
      'Many organic and metal dusts can be explosible when suspended in air.',
      'Layers of dust on beams, ducts, and equipment increase risk.',
      'Improper cleaning (like dry sweeping or blowing) can create airborne clouds.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where dust builds up',
        bullets: [
          'On flat overhead surfaces such as beams and ductwork.',
          'Inside equipment housings and dust collection systems.',
          'On floors, ledges, and around bagging or transfer points.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Follow approved cleaning methods (vacuuming with suitable equipment, wet methods where allowed).',
          'Control ignition sources in dusty areas (hot work, sparks, static).',
          'Report unusual dust accumulations or changes in dust behavior.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you see dust accumulation in your area?',
      'Are our current cleaning methods controlling dust or spreading it?',
    ],
    tags: ['Combustible dust', 'Housekeeping', 'Explosions', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(49),
    focus: FOCUS,
    shortTitle: 'Refrigeration and ammonia leak awareness',
    fullTitle:
      'Industrial Refrigeration and Ammonia Leak Awareness – OSHA General Industry',
    purpose:
      'Equip workers near ammonia or industrial refrigerant systems with basic awareness of leak indicators, alarm responses, and safe egress.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Delayed response to ammonia odor',
      body:
        'Employees noticed a strong ammonia smell near a refrigerated area but assumed it was “normal.” Minutes later, an alarm activated and concentrations increased, forcing an emergency evacuation.',
      lesson:
        'Treat unusual odors from refrigerant systems as a warning, not background noise. Early action keeps small leaks from becoming big events.',
    },
    keyFactsAndReferences: [
      'Anhydrous ammonia is toxic and corrosive and can displace oxygen.',
      'Facilities with large systems may fall under PSM and RMP requirements.',
      'Alarm systems, ventilation, and emergency procedures must be followed.',
    ],
    sections: [
      {
        id: 'signs',
        title: 'Signs of a potential leak',
        bullets: [
          'Stronger-than-normal ammonia odor.',
          'Visible vapor clouds near equipment or piping.',
          'Irritation of eyes, nose, or throat.',
        ],
      },
      {
        id: 'response',
        title: 'Response expectations',
        bullets: [
          'Do not attempt to locate or fix leaks unless you are trained and authorized.',
          'Follow alarm instructions: move upwind or to designated muster points.',
          'Report any unusual odor or frost buildup on lines early.',
        ],
      },
    ],
    crewDiscussion: [
      'Do you know exactly what to do if an ammonia alarm sounds here?',
      'Where is your designated muster or safe area?',
    ],
    tags: ['Ammonia', 'Refrigeration', 'Emergency response', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(50),
    focus: FOCUS,
    shortTitle: 'Contractor safety in your facility',
    fullTitle:
      'Contractor Safety and Coordination in General Industry Facilities',
    purpose:
      'Prevent conflicts, exposures, and incidents when outside contractors work alongside facility employees by tightening coordination and controls.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Contractor hot work near unknown hazard',
      body:
        'A contractor performed hot work on piping without full understanding of what it carried. The facility did not clearly communicate process hazards. Residual flammable vapors ignited, causing an explosion.',
      lesson:
        'Contractors bring skills but not local knowledge. If we do not share hazard information and enforce permits, we own the risk.',
    },
    keyFactsAndReferences: [
      'Host employers must inform contractors of known hazards and applicable safety rules.',
      'Contractors must follow site procedures, including permits and PPE requirements.',
      'Poor coordination during shutdowns and turnarounds increases risk.',
    ],
    sections: [
      {
        id: 'coordination',
        title: 'Where coordination breaks down',
        bullets: [
          'Assuming contractors “already know” our chemicals or equipment.',
          'Multiple employers working in the same area with no common plan.',
          'Incomplete handoffs between shifts or project phases.',
        ],
      },
      {
        id: 'expectations',
        title: 'Controls and expectations',
        bullets: [
          'Use formal pre-job briefs that include hazards, controls, and contacts.',
          'Ensure contractors understand permit systems (hot work, confined space, LOTO).',
          'Stop work if contractor activities create unexpected hazards to employees.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are contractors currently working in your area?',
      'What information do they need from us to work safely around our processes?',
    ],
    tags: ['Contractor safety', 'Host employer', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(51),
    focus: FOCUS,
    shortTitle: 'Laboratory and small-scale chemical work',
    fullTitle:
      'Laboratory and Small-Scale Chemical Work Safety – OSHA General Industry',
    purpose:
      'Protect technicians and support staff in labs and test areas through ventilation, PPE, and chemical handling fundamentals.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Splash outside the fume hood',
      body:
        'A technician performed a mixing step on an open bench instead of in the fume hood because “it was just a small quantity.” A splash hit exposed skin and caused a chemical burn.',
      lesson:
        'Scale does not erase hazard. Ventilation, PPE, and good setup matter even for small volumes.',
    },
    keyFactsAndReferences: [
      'Laboratory work often involves concentrated chemicals and reaction hazards.',
      'Fume hoods and local exhaust systems protect against inhalation.',
      'Lab-specific SOPs and training are required for many procedures.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Key lab hazard types',
        bullets: [
          'Corrosive and toxic liquids and vapors.',
          'Exothermic reactions and pressure buildup.',
          'Glassware breakage and sharp hazards.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Perform hazardous procedures in functioning fume hoods or ventilated enclosures.',
          'Wear lab-appropriate PPE: coat, eye/face protection, gloves selected for the chemical.',
          'Label all containers clearly and store chemicals by compatibility.',
        ],
      },
    ],
    crewDiscussion: [
      'Which lab tasks here absolutely require use of the hood?',
      'Are lab PPE, eyewash, and spill response supplies in good shape?',
    ],
    tags: ['Laboratory safety', 'Chemicals', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(52),
    focus: FOCUS,
    shortTitle: 'Office and support-area safety',
    fullTitle:
      'Office and Support-Area Safety in Industrial Facilities – OSHA General Industry',
    purpose:
      'Address real injury patterns in offices and support areas, including ergonomics, slips, trips, and emergency egress.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Office worker falls on wet entry floor',
      body:
        'On a rainy morning, an office worker walked through an entryway where mats were saturated and water had spread onto the tile. She slipped, fell, and suffered a serious back injury.',
      lesson:
        'Even in “low hazard” spaces, simple conditions like wet floors and cluttered walkways can cause life-changing injuries.',
    },
    keyFactsAndReferences: [
      'Most office injuries involve slips, trips, falls, and ergonomic strains.',
      'Good housekeeping and matting control water and debris.',
      'Workstation design affects long-term comfort and injury risk.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Key office and support-area hazards',
        bullets: [
          'Wet or uneven entryways and lobby floors.',
          'Cords, boxes, and bags blocking walkways or exits.',
          'Poor chair adjustment and screen/keyboard placement.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use mats and quick cleanup to control water and debris at entries.',
          'Keep walkways, stairs, and exits clear of storage.',
          'Adjust chairs, screens, and keyboards to neutral postures and report persistent discomfort.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are slips or clutter most likely in our office and support areas?',
      'Do people feel comfortable reporting ergonomic issues before they become injuries?',
    ],
    tags: ['Office safety', 'Ergonomics', 'Slips trips falls', 'OSHA General Industry'],
  },
];
