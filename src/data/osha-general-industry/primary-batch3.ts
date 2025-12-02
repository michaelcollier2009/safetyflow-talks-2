import type { TrainingTemplate, SafetyFocus } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OSHA_GENERAL_INDUSTRY';

const makeGiPrimaryId = (n: number): string =>
  `osha_gi_primary_${String(n).padStart(2, '0')}`;

export const OSHA_GENERAL_INDUSTRY_PRIMARY_BATCH3: TrainingTemplate[] = [
  {
    id: makeGiPrimaryId(21),
    focus: FOCUS,
    shortTitle: 'Machine guarding – nip points & rotors',
    fullTitle:
      'Machine Guarding – Nip Points and Rotating Parts – OSHA General Industry',
    purpose:
      'Prevent amputations and crush injuries by keeping hands, clothing, and tools out of inrunning nip points and rotating parts.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Finger amputated at unguarded nip point',
      body:
        'A maintenance tech reached near an unguarded belt and pulley to clear a mis-tracked belt. His glove was caught at the inrunning nip point and his index finger was amputated. The guard had been removed during troubleshooting a week earlier and never reinstalled.',
      lesson:
        'If a guard is off, the hazard is live. Reaching into nip points or near exposed rotating parts, even for “just a second,” can cost fingers or hands.',
    },
    keyFactsAndReferences: [
      '29 CFR 1910.212 – General requirements for all machines (one of OSHA’s most-cited standards).',
      'Inrunning nip points are created where two rotating parts meet or where a rotating part meets a fixed object.',
      'Loose clothing, gloves, jewelry, and long hair can be pulled into rotating parts in a fraction of a second.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where nip point hazards live in our facility',
        bullets: [
          'Belt and pulley systems on fans, conveyors, and mixers.',
          'Chains and sprockets on drive systems.',
          'Rollers on printing, laminating, or forming equipment.',
          'Rotating shafts with keys, set screws, or projections.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Guards must be in place and secure before normal operation.',
          'If a guard is removed for maintenance, the equipment stays locked/tagged out until the guard is reinstalled.',
          'No bypassing, tying up, or propping open interlocked guards.',
          'Report missing, loose, or damaged guards immediately and stop using the machine.',
        ],
      },
    ],
    crewDiscussion: [
      'Which machines in your work area have the highest nip point risk?',
      'Have you ever seen a guard missing or removed for “just a minute”? What happened?',
    ],
    tags: ['Machine guarding', 'Nip points', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(22),
    focus: FOCUS,
    shortTitle: 'Walking-working surfaces – slips, trips, falls',
    fullTitle:
      'Walking-Working Surfaces – Slips, Trips, and Same-Level Falls – OSHA General Industry',
    purpose:
      'Reduce same-level falls by tightening up housekeeping, floor conditions, and inspection of walking-working surfaces.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Slip on small oil spill near machine',
      body:
        'An operator stepped back from a control panel, slipped on a thin film of hydraulic oil, and fell against the machine frame, fracturing his elbow. The leak had been noticed earlier in the shift, but “wasn’t bad enough yet” to shut down.',
      lesson:
        'Even a small, known leak can turn into a serious slip hazard. If you know about it and walk past it, you own part of the risk.',
    },
    keyFactsAndReferences: [
      '29 CFR 1910 Subpart D – Walking-working surfaces covers floor, aisle, stair, and ladder conditions.',
      'Slips and trips are among the top causes of recordable injuries in most facilities.',
      'Good housekeeping and prompt cleanup drastically reduce fall events.',
    ],
    sections: [
      {
        id: 'hotspots',
        title: 'Typical hotspot areas',
        bullets: [
          'Around production equipment (oil, coolant, scrap).',
          'Loading docks, ramps, and exterior walkways.',
          'Stairs and platforms, especially metal grating in wet weather.',
          'Aisles where cords, hoses, or pallets are routed.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Clean up or barricade spills immediately; do not leave “for later.”',
          'Keep aisles clear of cords, hoses, banding, and trash.',
          'Report recurring leaks so root causes can be fixed, not just mopped.',
          'Use appropriate slip-resistant footwear if required by the site.',
        ],
      },
    ],
    crewDiscussion: [
      'Where is the most likely slip or trip hazard on your normal walking route today?',
      'What is our process when we see a small leak or spill that “doesn’t look bad yet”?',
    ],
    tags: ['Walking-working surfaces', 'Slips trips falls', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(23),
    focus: FOCUS,
    shortTitle: 'Compressed gas cylinders',
    fullTitle:
      'Compressed Gas Cylinders – Storage, Handling, and Use – OSHA General Industry',
    purpose:
      'Prevent cylinder tip-overs, valve damage, and releases by tightening up securing, storage, and handling practices.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Cylinder knocked over and valve sheared',
      body:
        'A CO₂ cylinder was left free-standing near a doorway. A pallet jack bumped it, the cylinder fell, and the unprotected valve hit a steel edge and sheared off. The cylinder became a high-speed projectile and destroyed equipment before hitting a wall.',
      lesson:
        'An unsecured cylinder is a missile waiting for an excuse. Valve protection and proper securing are non-negotiable.',
    },
    keyFactsAndReferences: [
      '29 CFR 1910.101 – Compressed gases (general requirements).',
      'Cylinders must be secured from falling at all times (chains, straps, racks).',
      'Valve protection caps must be in place when cylinders are not in use.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Key cylinder hazards',
        bullets: [
          'Tip-over from being left free-standing.',
          'Valve damage during handling or impacts.',
          'Mixing incompatible gases in storage areas.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Secure cylinders with chains or straps whether full, partial, or empty.',
          'Keep valve caps on when cylinders are stored or moved.',
          'Use cylinder carts with proper securing; never drag or roll cylinders on their side.',
          'Segregate oxidizers from flammables as required by policy and codes.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are cylinders currently stored in your area, and are they properly secured?',
      'Have you ever seen a cylinder left free-standing “just for a minute”?',
    ],
    tags: ['Compressed gas', 'Cylinders', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(24),
    focus: FOCUS,
    shortTitle: 'Permit-required confined spaces',
    fullTitle:
      'Permit-Required Confined Spaces – Awareness and Controls – OSHA General Industry',
    purpose:
      'Prevent toxic exposures, engulfments, and asphyxiation by recognizing permit spaces and following the entry program.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Unplanned entry into tank with low oxygen',
      body:
        'A worker entered a hold tank to retrieve a dropped tool without testing or ventilation. He collapsed from oxygen deficiency within minutes. A co-worker attempted a rescue without PPE and also lost consciousness. Fire department rescued both, but one suffered permanent brain injury.',
      lesson:
        'Most confined space fatalities involve unplanned entries and untrained rescuers. If you are not on a permit entry team, you do not enter.',
    },
    keyFactsAndReferences: [
      '29 CFR 1910.146 – Permit-required confined spaces.',
      'Hazards include low oxygen, toxic atmospheres, engulfment, and entrapment.',
      'Rescue attempts by co-workers are a common factor in multiple fatalities.',
    ],
    sections: [
      {
        id: 'recognition',
        title: 'Recognizing permit-required confined spaces',
        bullets: [
          'Tanks, pits, sumps, silos, large ductwork, and some process equipment.',
          'Limited entry/exit, not designed for continuous occupancy.',
          'Potential for hazardous atmosphere or engulfment.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'No entry into labeled permit spaces without an authorized entry permit.',
          'Only trained, authorized entrants, attendants, and supervisors participate in entries.',
          'Never attempt a “buddy rescue” without proper training and equipment.',
          'Report missing signs or unmarked potential spaces to supervision.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are the known or potential confined spaces in this facility?',
      'What would you do if you saw someone about to enter a tank or pit without a permit?',
    ],
    tags: ['Confined spaces', 'Permit spaces', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(25),
    focus: FOCUS,
    shortTitle: 'Lockout/tagout – complex energy',
    fullTitle:
      'Lockout/Tagout – Complex Energy Control – OSHA General Industry',
    purpose:
      'Prevent unexpected start-up and stored-energy releases during service by following written energy control procedures.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Worker injured during partial lockout',
      body:
        'A mechanic locked out the main electrical disconnect but did not control a secondary hydraulic power source on a large press. While he worked inside the press, hydraulic pressure bled through a bypass line and moved the ram, pinning his arm.',
      lesson:
        'If all energy sources are not identified and controlled, the machine is not safe. Partial lockout is no lockout.',
    },
    keyFactsAndReferences: [
      '29 CFR 1910.147 – The control of hazardous energy (lockout/tagout).',
      'Complex equipment often has multiple energy sources: electrical, hydraulic, pneumatic, gravity, and more.',
      'Written procedures must identify each source and the steps to isolate and dissipate energy.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where complex energy lives here',
        bullets: [
          'Large presses, mixers, conveyors, and automated lines.',
          'Equipment with multiple disconnects or remote power feeds.',
          'Systems with stored hydraulic or pneumatic energy.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Follow the written energy control procedure for that specific machine.',
          'Verify zero energy by trying the start control after lockout.',
          'Use personal locks and tags; never share locks.',
          'If a step is unclear in the procedure, stop and get clarification before continuing.',
        ],
      },
    ],
    crewDiscussion: [
      'Which equipment you work on has the most complex energy control?',
      'Have you ever seen a “shortcut” on lockout/tagout? What risk did it create?',
    ],
    tags: ['Lockout/tagout', 'Hazardous energy', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(26),
    focus: FOCUS,
    shortTitle: 'Hot work and welding safety',
    fullTitle:
      'Hot Work and Welding Safety – Fire, Fumes, and Eye Hazards – OSHA General Industry',
    purpose:
      'Prevent fires, explosions, and exposure to welding fumes and arc flash during hot work.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Fire in overhead space during hot work',
      body:
        'Contractors performed cutting on a mezzanine without a hot work permit. Sparks traveled through an opening into an overhead cable tray with accumulated dust and debris, starting a hidden fire that spread along the tray.',
      lesson:
        'Sparks travel farther than most people realize. If you cannot see all ignition paths, you need a permit, fire watch, and controls.',
    },
    keyFactsAndReferences: [
      '29 CFR 1910 Subpart Q – Welding, cutting, and brazing.',
      'Hot work permits are required where fire hazards cannot be eliminated.',
      'Fume exposure and eye/face hazards are major health and safety concerns.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Hot work hazards in this facility',
        bullets: [
          'Ignition of combustible materials or dust.',
          'Fume generation from coated or galvanized metals.',
          'Arc flash to eyes and skin.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Obtain a hot work permit when required by facility rules.',
          'Move combustibles or shield them; protect openings and cable trays.',
          'Wear proper PPE: helmet/shield, gloves, FR clothing, and eye protection.',
          'Provide a trained fire watch where needed and keep extinguishers available.',
        ],
      },
    ],
    crewDiscussion: [
      'Where is hot work most likely to be performed in your area?',
      'What is the process here for obtaining and closing out a hot work permit?',
    ],
    tags: ['Hot work', 'Welding', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(27),
    focus: FOCUS,
    shortTitle: 'Chemical splash & eyewash',
    fullTitle:
      'Chemical Splash Protection and Emergency Eyewash – OSHA General Industry',
    purpose:
      'Protect eyes and skin from corrosive or irritant chemicals and ensure eyewash/showers are ready for emergencies.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Delayed eyewash after chemical splash',
      body:
        'An operator splashed caustic solution into his face while opening a line. The nearest eyewash was blocked by stored drums, and it took over two minutes to reach another unit. He suffered permanent eye damage.',
      lesson:
        'Eyewash units that are blocked, dry, or unknown are almost as bad as having none. Access and familiarity save eyes.',
    },
    keyFactsAndReferences: [
      '1910.151(c) requires suitable facilities for quick drenching or flushing where corrosive materials are used.',
      'ANSI Z358.1 provides guidance on eyewash and shower performance and location.',
      'Immediate flushing for at least 15 minutes is critical after exposure.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where splash hazards exist here',
        bullets: [
          'Chemical transfer and mixing points.',
          'Cleaning and sanitation stations.',
          'Battery charging areas (acid).',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Wear required eye and face protection when working with liquids under pressure or agitation.',
          'Keep eyewash and showers clear, labeled, and tested per facility schedule.',
          'Know the location of the nearest eyewash before starting the task.',
          'In a splash event, go straight to eyewash and flush; do not “tough it out.”',
        ],
      },
    ],
    crewDiscussion: [
      'Where is the nearest eyewash and safety shower from your normal work area?',
      'Are any units partially blocked, hard to access, or not clearly labeled?',
    ],
    tags: ['Chemical splash', 'Eyewash', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(28),
    focus: FOCUS,
    shortTitle: 'Battery charging & electrical rooms',
    fullTitle:
      'Battery Charging and Electrical Rooms – Ventilation and Access Control – OSHA General Industry',
    purpose:
      'Reduce fire, explosion, and electrical shock risks in battery charging and electrical distribution areas.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Hydrogen gas ignition in battery room',
      body:
        'A lead-acid battery charging area had poor ventilation. Hydrogen accumulated near the ceiling and was ignited when a worker unplugged a charger, causing an explosion and injuries.',
      lesson:
        'Charging areas that are treated like storage closets can quietly accumulate explosive atmospheres. Ventilation and housekeeping matter.',
    },
    keyFactsAndReferences: [
      'Lead-acid battery charging releases hydrogen gas, which can ignite at low concentrations.',
      'NFPA and company standards limit storage of combustibles and ignition sources in these rooms.',
      'Electrical rooms must maintain clear working space around panels and equipment.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Key risks in these areas',
        bullets: [
          'Hydrogen accumulation from charging batteries.',
          'Acid splash during maintenance.',
          'Blocked access to electrical disconnects and panels.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Maintain required clearance in front of electrical panels and disconnects.',
          'Keep combustibles and unnecessary items out of battery and electrical rooms.',
          'Ensure ventilation systems for charging areas are working as designed.',
          'Use proper PPE when checking or adding electrolyte.',
        ],
      },
    ],
    crewDiscussion: [
      'What do our battery charging and electrical rooms look like today?',
      'Are any rooms being used as general storage that should be cleared out?',
    ],
    tags: ['Battery charging', 'Electrical rooms', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(29),
    focus: FOCUS,
    shortTitle: 'Fatigue, shift work & performance',
    fullTitle:
      'Fatigue, Shift Work, and Human Performance – OSHA General Industry Context',
    purpose:
      'Reduce errors and incidents linked to fatigue by recognizing signs and adjusting work practices and supervision.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Near-miss after 12-hour night shift',
      body:
        'After working multiple 12-hour night shifts, a warehouse employee drove a forklift through a stop sign at an aisle intersection, nearly striking a pedestrian. He reported “not even seeing the sign” due to fatigue.',
      lesson:
        'Fatigue quietly erodes attention and reaction time. People do not realize how impaired they are until an incident or near-miss occurs.',
    },
    keyFactsAndReferences: [
      'Fatigue contributes to slowed reaction time, poor decision-making, and reduced situational awareness.',
      'Night shifts and rotating shifts increase fatigue risk.',
      'High-risk tasks under fatigue (driving, operating PITs, line clearance) need extra controls.',
    ],
    sections: [
      {
        id: 'signs',
        title: 'Recognizing fatigue in the field',
        bullets: [
          'Microsleeps, heavy eyelids, and difficulty focusing on tasks.',
          'Irritability, forgetfulness, and repeated small mistakes.',
          'Relying on caffeine or energy drinks just to function.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Speak up if you are too tired to safely perform a high-risk task.',
          'Supervisors adjust work or staffing when multiple fatigue signs are present.',
          'Use job rotation or extra verification steps on critical tasks during night shifts.',
          'Encourage reporting of fatigue-related near-misses without blame.',
        ],
      },
    ],
    crewDiscussion: [
      'Have you ever noticed yourself making “dumb mistakes” when tired?',
      'What are realistic ways our team can manage fatigue risk on this shift?',
    ],
    tags: ['Fatigue', 'Shift work', 'Human performance', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(30),
    focus: FOCUS,
    shortTitle: 'Powered industrial trucks – pedestrians',
    fullTitle:
      'Powered Industrial Trucks – Pedestrian Safety and Aisle Management – OSHA General Industry',
    purpose:
      'Prevent struck-by incidents between forklifts and pedestrians through clear rules, visibility, and aisle discipline.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Pedestrian struck at blind aisle intersection',
      body:
        'A pedestrian walked through a warehouse shortcut between racks. A forklift turned into the same aisle with a tall load blocking forward view. The operator did not sound the horn. The pedestrian was struck and seriously injured.',
      lesson:
        'Shortcuts and blocked sightlines turn warehouses into mazes. If pedestrians and PITs share space without clear rules, someone eventually gets hit.',
    },
    keyFactsAndReferences: [
      '29 CFR 1910.178 – Powered industrial trucks.',
      'Key risks include limited visibility with elevated loads and high mixing of people and vehicles.',
      'Facilities must establish and enforce traffic patterns, speed, and right-of-way rules.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where PIT–pedestrian conflicts occur',
        bullets: [
          'Aisle intersections and doorways.',
          'Shipping/receiving docks.',
          'Areas where pedestrians cut between racks or through staging zones.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Pedestrians stay in designated walkways where provided.',
          'Operators slow down, use horns at intersections, and keep loads low for visibility.',
          'No walking or standing under raised forks or loads.',
          'Report blind spots or missing mirrors, signs, or floor markings.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are the worst blind spots or conflict points between PITs and pedestrians here?',
      'What simple change would make our PIT traffic safer this week?',
    ],
    tags: ['Powered industrial trucks', 'Pedestrians', 'OSHA General Industry'],
  },
];
