import type { TrainingTemplate, SafetyFocus } from '../trainingTypes';

const FOCUS: SafetyFocus = 'MSHA';

const makeMshaPrimaryId = (n: number): string =>
  `msha_primary_${String(n).padStart(2, '0')}`;

export const MSHA_PRIMARY_BATCH1: TrainingTemplate[] = [
  {
    id: makeMshaPrimaryId(1),
    focus: FOCUS,
    shortTitle: 'Ground control and highwall stability – surface',
    fullTitle:
      'Ground Control and Highwall Stability – Surface Mines – MSHA',
    purpose:
      'Prevent highwall failures and falling rock incidents by tightening inspections, stand-off distances, and blasting coordination at surface mines and quarries.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Loader operator buried by unexpected highwall failure',
      body:
        'At a surface stone quarry, a loader operator worked close to the base of a weathered highwall. The wall had visible cracks and overhangs but no recent scaling. A section of rock suddenly broke free, striking the machine and partially burying the cab.',
      lesson:
        'Highwalls do not fail on a schedule. If cracks, overhangs, and water are ignored, one normal workday can turn into a rescue scene in seconds.',
    },
    keyFactsAndReferences: [
      'MSHA requires ground conditions to be inspected and unsafe areas corrected or barricaded before work begins.',
      'Signs of instability include cracking, sloughing, overhangs, and water seepage.',
      'Safe stand-off distances and controlled digging patterns reduce exposure.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Key highwall and slope hazards',
        bullets: [
          'Overhangs and loose rock at the crest or face.',
          'Water cutting into the wall, freezing, or softening material.',
          'Working or parking equipment too close to the toe.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Conduct pre-shift ground inspections and document unsafe conditions.',
          'Scale or trim back loose material where practical.',
          'Establish and enforce stand-off distances for equipment and traffic.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our highest-risk highwalls or slopes today?',
      'Do operators and spotters agree on safe stand-off lines at those locations?',
    ],
    tags: ['MSHA', 'Ground control', 'Highwall', 'Surface mine'],
  },
  {
    id: makeMshaPrimaryId(2),
    focus: FOCUS,
    shortTitle: 'Powered haulage – traffic plans and blind spots',
    fullTitle:
      'Powered Haulage – Traffic Plans, Blind Spots, and Communication – MSHA',
    purpose:
      'Reduce runovers, collisions, and edge incidents by tightening traffic patterns, communication, and seatbelt use on haul trucks, loaders, and support equipment.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Mechanic struck while walking through haul road curve',
      body:
        'A mechanic crossed an active haul road on foot at a curve where a loaded truck was descending. The driver did not see him in the blind spot in front of the truck. The miner was struck and fatally injured.',
      lesson:
        'Large equipment creates large blind spots. If pedestrians and trucks share the same space without clear rules, someone will eventually disappear from view.',
    },
    keyFactsAndReferences: [
      'Powered haulage remains a leading cause of fatalities in mining.',
      'Traffic control plans reduce unexpected interactions between people and equipment.',
      'Seatbelts and cab design are critical last lines of defense in rollovers.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Common powered haulage hazards',
        bullets: [
          'Pedestrians crossing blind curves or driving lanes.',
          'Trucks backing without spotters or technology aids.',
          'Parking too close to edges, drop-offs, or soft shoulders.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Follow designated travel paths, one-way routes, and speed limits.',
          'Use radios, horns, and eye contact at intersections and dumps.',
          'Seatbelts on anytime mobile equipment is moving.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are the worst blind spots or tight areas on our haul routes?',
      'What habits do we need to tighten up on radios, horns, or speed?',
    ],
    tags: ['MSHA', 'Powered haulage', 'Traffic control', 'Blind spots'],
  },
  {
    id: makeMshaPrimaryId(3),
    focus: FOCUS,
    shortTitle: 'Underground roof and rib control – basics',
    fullTitle:
      'Underground Roof and Rib Control – Fundamentals – MSHA',
    purpose:
      'Prevent roof and rib falls in underground mines through consistent examinations, support installation, and entry practices.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Miner pinned by sudden rib burst',
      body:
        'In an underground section, a miner worked near a coal rib that had visible sloughing and cracking. A sudden burst of rib material broke loose and pinned him against equipment.',
      lesson:
        'Roof and ribs often “talk” before they fail—cracks, drummy sounds, and sloughing. When warnings are ignored, people end up under the rock.',
    },
    keyFactsAndReferences: [
      'MSHA requires certified persons to examine working places for hazards.',
      'Roof bolts, mesh, and supplemental supports are designed to control specific conditions.',
      'No one should work or travel under unsupported or visibly unstable roof or ribs.',
    ],
    sections: [
      {
        id: 'signs',
        title: 'Signs of roof and rib trouble',
        bullets: [
          'New cracks, popping or “drummy” sounds.',
          'Sloughing or spalling at the rib or roof line.',
          'Broken, loose, or missing roof supports.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Conduct pre-shift and on-shift exams; mark and correct hazards.',
          'Install support according to approved plans; do not short-bolt.',
          'Stay out of areas with unsupported or questionable ground.',
        ],
      },
    ],
    crewDiscussion: [
      'Where have you seen roof or rib conditions changing lately?',
      'Do we stop and fix, or do we work “just one more load” under bad ground?',
    ],
    tags: ['MSHA', 'Underground', 'Roof control', 'Rib control'],
  },
  {
    id: makeMshaPrimaryId(4),
    focus: FOCUS,
    shortTitle: 'Lockout/tagout in mines and plants',
    fullTitle:
      'Lockout/Tagout of Mining and Plant Equipment – MSHA',
    purpose:
      'Prevent unexpected startup and stored-energy releases on crushers, screens, conveyors, and plant equipment through disciplined lockout and verification.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Worker caught in crusher after unplanned start',
      body:
        'A worker was performing maintenance near a crusher. The circuit was believed to be off, but power was not locked out and verified. Another employee started the equipment, causing fatal injuries.',
      lesson:
        '“I thought it was off” is not a control. Locks, tags, and tests are the only proof that energy is really controlled.',
    },
    keyFactsAndReferences: [
      'MSHA requires locking out and tagging machinery before repairs or maintenance.',
      'Stored energy includes mechanical, hydraulic, pneumatic, and gravity hazards.',
      'Verification (“test and try”) confirms that controls are effective.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where mining lockout failures happen',
        bullets: [
          'Crushers, screens, and feeders during cleanup or liner changes.',
          'Conveyors during jam clearing or belt tracking.',
          'Pumps and fans with residual pressure or stored energy.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use personal locks on energy-isolating devices, not just control switches.',
          'Release stored energy and block moving parts against gravity.',
          'Try the start controls to confirm zero movement before entering danger zones.',
        ],
      },
    ],
    crewDiscussion: [
      'Which pieces of equipment on this site absolutely require strict lockout?',
      'Where have you seen “shortcut lockout” behaviors that must stop?',
    ],
    tags: ['MSHA', 'Lockout/tagout', 'Energy isolation', 'Crushers'],
  },
  {
    id: makeMshaPrimaryId(5),
    focus: FOCUS,
    shortTitle: 'Conveyor belt safety for miners',
    fullTitle:
      'Conveyor Belt Safety for Mines and Processing Plants – MSHA',
    purpose:
      'Prevent entanglement, caught-in, and fire incidents on belt systems through guarding, housekeeping, and lockout.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Miner pulled into return roller',
      body:
        'A miner attempted to remove spillage from under a running belt near a return roller. His clothing became entangled, pulling him into the moving components.',
      lesson:
        'Spillage and carryback invite shortcuts. If the belt is running, hands, tools, and clothing must stay away from pinch points.',
    },
    keyFactsAndReferences: [
      'MSHA standards address guarding of moving machine parts and safe belt handling.',
      'Return rollers, drive pulleys, and take-ups are common high-risk locations.',
      'Accumulated spillage increases both mechanical and fire risk.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Belt line hazard zones',
        bullets: [
          'Moving pinch points at rollers, pulleys, and take-ups.',
          'Crossovers where people step over or near moving belts.',
          'Areas with heavy spillage, coal fines, or combustible material.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Guard moving parts and keep guards in place.',
          'Lock out and test before cleaning under or near belts.',
          'Control spillage and heat sources to reduce belt fire risk.',
        ],
      },
    ],
    crewDiscussion: [
      'Where along our belts are you most concerned about entanglement or fire?',
      'Are guards and access points in those areas in good shape?',
    ],
    tags: ['MSHA', 'Conveyors', 'Machine guarding', 'Belts'],
  },
  {
    id: makeMshaPrimaryId(6),
    focus: FOCUS,
    shortTitle: 'Explosives and blasting coordination',
    fullTitle:
      'Explosives and Blasting – Communication and Exclusion Zones – MSHA',
    purpose:
      'Prevent blasting-related injuries by enforcing clearance zones, signal systems, and misfire procedures at surface and underground operations.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Equipment left within blast radius',
      body:
        'During a surface blast, a service vehicle remained closer to the blast area than planned. Flyrock damaged the vehicle and narrowly missed the operator shelter.',
      lesson:
        'Blasting plans protect people and equipment only if everyone actually follows distances, signals, and timing.',
    },
    keyFactsAndReferences: [
      'Blasting work must be directed by qualified personnel.',
      'Warning signals, clearance zones, and guarding of entries are critical controls.',
      'Misfires must be handled only by trained, authorized persons.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Blasting hazard types',
        bullets: [
          'Flyrock striking people, equipment, or public areas.',
          'Airblast overpressure affecting nearby structures.',
          'Misfires or unexploded charges left in the ground.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Respect blasting signals and posted times; clear out as directed.',
          'Do not enter blast areas until the blaster in charge gives the all-clear.',
          'Report any unusual sounds, misfires, or remnants immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Do you know the meaning of each blasting signal used on this site?',
      'How do we verify that all people and equipment are clear before firing a shot?',
    ],
    tags: ['MSHA', 'Blasting', 'Explosives', 'Surface mine'],
  },
  {
    id: makeMshaPrimaryId(7),
    focus: FOCUS,
    shortTitle: 'Dump points, stockpiles, and edge safety',
    fullTitle:
      'Dump Points, Stockpiles, and Edge Safety – MSHA',
    purpose:
      'Prevent truck overtravel, stockpile collapse, and engulfment by tightening dump point design, berms, and spotter practices.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Truck backs over weak edge on stockpile',
      body:
        'A haul truck was backing to dump on a coal stockpile. The edge broke away under the truck’s weight, and the machine overturned down the slope.',
      lesson:
        'Edges and stockpiles may look solid but can fail suddenly. Berms, distances, and spotters are the only warning before gravity takes over.',
    },
    keyFactsAndReferences: [
      'Dump points and stockpiles must be designed and maintained to support loads.',
      'Berms help define edges but are not enough without good backing practices.',
      'Spotters and technology aids reduce backing risks.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'High-risk dump and stockpile conditions',
        bullets: [
          'Soft ground, voids, or feeders under stockpiles.',
          'Low or damaged berms at dumps and load-out points.',
          'Poor visibility during night or bad weather.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Approach and dump perpendicular to edges where possible.',
          'Use spotters or cameras when backing near drop-offs.',
          'Maintain berms to required height and repair damage promptly.',
        ],
      },
    ],
    crewDiscussion: [
      'Which dumps or stockpiles on our site worry you the most?',
      'Are berms and backing practices at those locations where they need to be?',
    ],
    tags: ['MSHA', 'Dump points', 'Stockpiles', 'Mobile equipment'],
  },
  {
    id: makeMshaPrimaryId(8),
    focus: FOCUS,
    shortTitle: 'Underground ventilation and gas checks',
    fullTitle:
      'Underground Ventilation and Gas Monitoring – MSHA',
    purpose:
      'Protect miners from harmful gases, oxygen deficiency, and dust by respecting ventilation controls and completing required gas checks.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Poor airflow in dead-end entry',
      body:
        'In an underground section, a worker entered a poorly ventilated dead-end entry to retrieve tools. The area had not been examined recently, and airflow was weak.',
      lesson:
        'You cannot see or smell all dangerous atmospheres. Ventilation controls and gas checks are the only way to know conditions are safe.',
    },
    keyFactsAndReferences: [
      'Ventilation systems control methane, diesel exhaust, and other contaminants.',
      'MSHA requires examinations and tests in certain areas before work.',
      'Opening doors, changing curtains, or blocking airways changes airflow.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Ventilation weak spots',
        bullets: [
          'Dead-end entries and crosscuts with limited airflow.',
          'Areas behind curtains or doors left open.',
          'Zones near diesel equipment or blasting fumes.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Perform required gas checks before entering designated areas.',
          'Keep stoppings, curtains, and doors in proper position.',
          'Report changes in airflow, odors, or visibility immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Where have you noticed weak airflow or lingering fumes underground?',
      'Do we fix ventilation problems quickly or work “just for a minute” anyway?',
    ],
    tags: ['MSHA', 'Underground', 'Ventilation', 'Gas monitoring'],
  },
  {
    id: makeMshaPrimaryId(9),
    focus: FOCUS,
    shortTitle: 'Respirable dust and silica control',
    fullTitle:
      'Respirable Dust and Silica Control in Mining – MSHA',
    purpose:
      'Reduce long-term lung disease risk by controlling respirable dust and silica exposures around drilling, crushing, and loading.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Veteran miner diagnosed with severe lung disease',
      body:
        'A miner with decades of service was diagnosed with serious lung disease linked to long-term dust exposure. For years, he had worked around drills and crushers without consistent use of controls.',
      lesson:
        'Dust exposure is a slow injury. The lungs remember every shift, even when you do not feel it day to day.',
    },
    keyFactsAndReferences: [
      'MSHA sets limits for respirable dust and silica.',
      'Controls include water sprays, ventilation, enclosures, and respirators where needed.',
      'Sampling programs and medical surveillance identify trends and issues.',
    ],
    sections: [
      {
        id: 'sources',
        title: 'Where dust exposures spike',
        bullets: [
          'Drilling, blasting, and mucking in dry rock.',
          'Crushing, screening, and transfer points without water or enclosures.',
          'Cleanup of dry dust with brooms or blowers instead of wet methods.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use and maintain water sprays and dust suppression systems.',
          'Stay inside cabs with good filtration when possible.',
          'Wear required respiratory protection correctly when controls are not enough.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you see the most dust on this operation?',
      'Are the controls in those areas working as intended, or do they need adjustment?',
    ],
    tags: ['MSHA', 'Respirable dust', 'Silica', 'Health'],
  },
  {
    id: makeMshaPrimaryId(10),
    focus: FOCUS,
    shortTitle: 'Mine emergencies, escapeways, and refuge',
    fullTitle:
      'Mine Emergency Preparedness – Escapeways, Refuge, and Communication – MSHA',
    purpose:
      'Ensure miners know how to react during fires, explosions, and other emergencies, including use of escapeways, refuge, and communications.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Confusion during underground fire event',
      body:
        'When smoke entered a working section from a fire outby, some miners were unsure which escapeway to use or where refuge options were located. Time was lost while trying to confirm the plan by radio.',
      lesson:
        'Emergency plans cannot live only in binders. In a smoke-filled entry, you act on what you have practiced, not what you once read.',
    },
    keyFactsAndReferences: [
      'MSHA requires escape and evacuation plans and training.',
      'Primary and secondary escapeways must be known and maintained.',
      'Self-rescuers, refuge areas, and communication tools are critical resources.',
    ],
    sections: [
      {
        id: 'routes',
        title: 'Know your ways out',
        bullets: [
          'Primary escapeway route from your normal work area.',
          'Secondary route if the primary is blocked or unsafe.',
          'Location of refuge chambers or safe waiting areas, if used.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions in an emergency',
        bullets: [
          'Don self-rescuer as required when smoke or toxic gases are present.',
          'Stay with your crew and follow the plan—do not freelance.',
          'Report to designated muster or refuge points for headcount.',
        ],
      },
    ],
    crewDiscussion: [
      'From where you normally work, can you describe your primary and secondary escapeways?',
      'How often do we practice emergency scenarios realistically?',
    ],
    tags: ['MSHA', 'Emergency response', 'Escapeways', 'Refuge'],
  },
];
