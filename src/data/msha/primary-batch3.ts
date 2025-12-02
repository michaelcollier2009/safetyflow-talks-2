import type { TrainingTemplate, SafetyFocus } from '../trainingTypes';

const FOCUS: SafetyFocus = 'MSHA';

const makeMshaPrimaryId = (n: number): string =>
  `msha_primary_${String(n).padStart(2, '0')}`;

export const MSHA_PRIMARY_BATCH3: TrainingTemplate[] = [
  {
    id: makeMshaPrimaryId(21),
    focus: FOCUS,
    shortTitle: 'Surface haul roads and berms',
    fullTitle:
      'Surface Haul Roads and Berms – Line-of-Travel Controls – MSHA',
    purpose:
      'Prevent haulage rollovers and collisions by tightening standards for road design, berms, and visibility.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Truck backs through low berm at dump point',
      body:
        'A 100-ton truck was backing to a dump. The berm was worn down and lower than axle height. As the driver backed, the rear tire climbed over the berm and the truck rolled partially over the edge.',
      lesson:
        'Berms are not decorations. If they are lower than the tire, they will not stop a haul truck.',
    },
    keyFactsAndReferences: [
      'MSHA requires berms or guardrails at dumping locations and sharp curves.',
      'Berm height and condition must be inspected and maintained.',
      'Road design, grades, and curves impact stopping distance and control.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where road hazards show up',
        bullets: [
          'Dump points with low or broken berms.',
          'Tight curves with poor sight lines.',
          'Soft shoulders, drop-offs, and hidden ruts.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Keep berms at least mid-axle height of the largest equipment.',
          'Routinely blade and maintain haul roads, not just in emergencies.',
          'Report road defects and berm damage immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Which section of haul road worries you most today?',
      'Are berms at our dumps consistently high and solid enough?',
    ],
    tags: ['MSHA', 'Haul roads', 'Berms', 'Surface mining'],
  },
  {
    id: makeMshaPrimaryId(22),
    focus: FOCUS,
    shortTitle: 'Dumping, stockpiles, and edges',
    fullTitle:
      'Dumping, Stockpiles, and Working Near Edges – MSHA',
    purpose:
      'Prevent trucks and loaders from going over edges at dumps, stockpiles, and highwalls.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Truck backs over concealed void in stockpile',
      body:
        'A truck backed onto a stockpile that had an unseen void below the surface. The pile collapsed and the truck went over the edge.',
      lesson:
        'Stockpiles are not solid ground. Hidden voids and soft spots can swallow machines.',
    },
    keyFactsAndReferences: [
      'Dumping locations must be maintained to prevent overtravel.',
      'Spotters and policies are critical when backing near edges.',
      'Changing material conditions can undermine apparent stability.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'High-risk dump locations',
        bullets: [
          'Freshly built stockpiles with unknown internal voids.',
          'Dump points near highwalls or steep slopes.',
          'Night shifts with limited visibility to edges.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use berms, spotters, or physical markers where needed.',
          'Do not back beyond marked or designated dump limits.',
          'Stop work if material movement or cracks are seen at the dump point.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our most critical dump points today?',
      'Is backing control at those points tight enough, or are shortcuts creeping in?',
    ],
    tags: ['MSHA', 'Dumping', 'Stockpiles', 'Edges'],
  },
  {
    id: makeMshaPrimaryId(23),
    focus: FOCUS,
    shortTitle: 'Drilling and blasting coordination',
    fullTitle:
      'Drilling and Blasting Coordination – MSHA',
    purpose:
      'Prevent misfires, flyrock, and unplanned entries into blast areas through better planning and communication.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Loader enters blast area too soon after shot',
      body:
        'After a blast, a loader operator entered the blast area before the all-clear was given. A previously undetected misfire detonated while he was in the pattern.',
      lesson:
        'When blast discipline breaks down, misfires and re-entries become deadly traps.',
    },
    keyFactsAndReferences: [
      'MSHA requires strict controls for blast design, guarding, and post-blast inspections.',
      'Only authorized persons may enter blast areas after shots.',
      'Clear signals and timing reduce confusion and premature entries.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Blast-related hazards',
        bullets: [
          'Misfires and undetonated charges.',
          'Flyrock impacting roads or buildings.',
          'Unauthorized people in or near the blast area.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Follow written blast procedures, including guard assignments.',
          'No one enters the blast area until cleared by the blaster in charge.',
          'Report suspected misfires immediately and secure the area.',
        ],
      },
    ],
    crewDiscussion: [
      'How do we ensure everyone knows blast times and exclusion zones?',
      'Have we ever felt pressure to rush re-entry after a shot?',
    ],
    tags: ['MSHA', 'Drilling', 'Blasting', 'Misfires'],
  },
  {
    id: makeMshaPrimaryId(24),
    focus: FOCUS,
    shortTitle: 'Overhead power lines and clearance',
    fullTitle:
      'Overhead Power Lines and Equipment Clearance – MSHA',
    purpose:
      'Prevent electrical contact with overhead lines by controlling equipment heights and travel paths.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Dump body contacts overhead line while raising',
      body:
        'A truck raised its body under an overhead power line. The raised bed contacted the line, energizing the truck and injuring the driver attempting to exit.',
      lesson:
        'If you can raise a bed or boom under a line, you can reach it. Clearance must be physically controlled.',
    },
    keyFactsAndReferences: [
      'Minimum clearances are required between equipment and energized lines.',
      'Arcing can occur without direct contact at high voltages.',
      'Line locations must be clearly marked and considered in route planning.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where overhead line risk exists',
        bullets: [
          'Dumping beneath or near energized lines.',
          'Cranes, drills, or loaders operating close to lines.',
          'Temporary lines strung across haul roads or yards.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Design haul routes and dumps to avoid working under lines.',
          'Use signage and barricades to mark no-raise zones.',
          'Stop work and evaluate if any equipment can encroach on minimum clearance.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our overhead line pinch points on this property?',
      'Do operators clearly know where they cannot raise beds or booms?',
    ],
    tags: ['MSHA', 'Overhead lines', 'Electrical', 'Clearance'],
  },
  {
    id: makeMshaPrimaryId(25),
    focus: FOCUS,
    shortTitle: 'Noise, hearing conservation, and communication',
    fullTitle:
      'Noise, Hearing Conservation, and Communication – MSHA',
    purpose:
      'Protect hearing and improve communication in high-noise mining environments.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Missed warning in high-noise crusher area',
      body:
        'In a crusher building, ambient noise was so high that a shouted warning was not heard. A worker walked into a hazardous area before the conveyor was shut down.',
      lesson:
        'When you cannot hear each other, you also cannot hear alarms or warnings.',
    },
    keyFactsAndReferences: [
      'Long-term noise exposure can cause permanent hearing loss.',
      'MSHA requires hearing conservation programs above certain noise levels.',
      'Noise also interferes with communication and situational awareness.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'High-noise locations',
        bullets: [
          'Crushers, mills, and screens.',
          'Drilling and blasting prep areas.',
          'Plant rooms with fans, blowers, and compressors.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use hearing protection matched to the noise level, not just “something in the ear.”',
          'Use radios, hand signals, or visual alarms in high-noise zones.',
          'Rotate tasks where possible to reduce time in extreme noise.',
        ],
      },
    ],
    crewDiscussion: [
      'Where is it hardest to hear warnings on our site?',
      'Do we rely only on shouting in areas where it clearly does not work?',
    ],
    tags: ['MSHA', 'Noise', 'Hearing conservation'],
  },
  {
    id: makeMshaPrimaryId(26),
    focus: FOCUS,
    shortTitle: 'Ground support, roof bolts, and scaling',
    fullTitle:
      'Ground Support, Roof Bolts, and Scaling – MSHA',
    purpose:
      'Prevent falls of ground by maintaining effective support systems and safe scaling practices.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Loose rock falls during unsupported scaling',
      body:
        'An underground miner tried to knock down loose rock without sufficient support in place. A larger-than-expected slab detached and struck him.',
      lesson:
        'If rock is loose enough to knock down, it is loose enough to fall on you before you finish.',
    },
    keyFactsAndReferences: [
      'Ground conditions change with time, water, and blasting.',
      'Support systems must be installed and maintained according to plans.',
      'Scaling must be done from a position of safety with proper tools.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Ground control red flags',
        bullets: [
          'Cracks, drummy sounds, or visible movement in the back or ribs.',
          'Water infiltration and sloughing.',
          'Deteriorating or damaged bolts, straps, or mesh.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Follow the ground control plan; do not improvise support patterns.',
          'Scale from protected positions using long-handled tools or mechanized scalers.',
          'Barricade and report unstable areas immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you see ground conditions changing on this property?',
      'Do we ever “just work under it for a minute” instead of scaling or supporting?',
    ],
    tags: ['MSHA', 'Ground control', 'Roof bolts', 'Scaling'],
  },
  {
    id: makeMshaPrimaryId(27),
    focus: FOCUS,
    shortTitle: 'Mobile equipment fire prevention',
    fullTitle:
      'Mobile Equipment Fire Prevention – MSHA',
    purpose:
      'Prevent fires on trucks, loaders, and other mobile equipment through inspection and housekeeping.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Engine fire from oil-soaked debris',
      body:
        'A loader caught fire when oily rags and debris trapped around the engine compartment ignited on a hot manifold.',
      lesson:
        'Engines are designed to run hot. If fuel, oil, and trash are stored nearby, a fire is only a matter of time.',
    },
    keyFactsAndReferences: [
      'Leaks, poor housekeeping, and electrical faults are common fire sources.',
      'On-board suppression systems require inspection and maintenance.',
      'Escape routes must be clear if fire breaks out in the cab or engine bay.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Mobile equipment fire hazards',
        bullets: [
          'Fuel, oil, or hydraulic leaks near hot surfaces.',
          'Trash, rags, and spilled product accumulating in engine bays.',
          'Overloaded electrical circuits and damaged wiring.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Include leak and debris checks in pre-operational inspections.',
          'Clean equipment regularly to remove combustible buildup.',
          'Know how to use fire extinguishers or suppression systems on your unit.',
        ],
      },
    ],
    crewDiscussion: [
      'Which machines on site are most likely to suffer a fire based on their condition?',
      'Do operators feel empowered to tag equipment out for leaks and fire hazards?',
    ],
    tags: ['MSHA', 'Mobile equipment', 'Fires'],
  },
  {
    id: makeMshaPrimaryId(28),
    focus: FOCUS,
    shortTitle: 'Rail, conveyor, and transfer point safety',
    fullTitle:
      'Rail, Conveyor, and Transfer Point Safety – MSHA',
    purpose:
      'Prevent runovers, entanglements, and struck-by incidents around rail tracks, conveyors, and transfer points.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Worker struck while crossing active rail spur',
      body:
        'A worker stepped over a plant rail spur without checking. A slowly moving car, pushed by a locomotive around a blind curve, struck him from behind.',
      lesson:
        'Rails and conveyors often move quietly. If we stop hearing them, we stop respecting them.',
    },
    keyFactsAndReferences: [
      'Conveyor and rail crossings must be controlled and clearly marked.',
      'Guarding is required at nip points and moving parts.',
      'Lockout is critical for maintenance and cleanup tasks.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Rail and conveyor hazard locations',
        bullets: [
          'Unmarked pedestrian crossings across tracks or belts.',
          'Transfer points with spillage and poor housekeeping.',
          'Nip points at pulleys, rollers, and chain drives.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Cross only at designated, visible points.',
          'Lock out and verify zero energy before working on or under conveyors.',
          'Keep guards in place and report missing guards immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you personally cross tracks or conveyors most often?',
      'Are those crossings well controlled or mostly based on habit and luck?',
    ],
    tags: ['MSHA', 'Rail', 'Conveyors', 'Transfer points'],
  },
  {
    id: makeMshaPrimaryId(29),
    focus: FOCUS,
    shortTitle: 'Explosives storage and transport',
    fullTitle:
      'Explosives Storage, Transport, and Handling – MSHA',
    purpose:
      'Reduce risk during storage, transport, and day-to-day handling of explosives and detonators.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Detonators carried loose in pocket',
      body:
        'An employee was found carrying detonators loosely in a jacket pocket rather than in approved containers. A minor impact could have had serious consequences.',
      lesson:
        'Explosives-related tasks demand absolute discipline. Shortcuts in handling are never “small.”',
    },
    keyFactsAndReferences: [
      'Explosives and detonators must be stored in approved magazines.',
      'Transport rules cover separation, quantities, and vehicle conditions.',
      'Only trained and authorized persons may handle explosives.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Explosives hazard points',
        bullets: [
          'Improper storage or magazine security.',
          'Rough handling or dropping containers.',
          'Mixing detonators and explosives in pockets or tool bags.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Follow written explosive handling and transport procedures.',
          'Inspect magazines and vehicles regularly for compliance.',
          'Stop work if you see any explosives outside of approved containers or locations.',
        ],
      },
    ],
    crewDiscussion: [
      'Are our explosive storage and transport practices as tight as they should be?',
      'How do we challenge unsafe handling behaviors when we see them?',
    ],
    tags: ['MSHA', 'Explosives', 'Storage', 'Transport'],
  },
  {
    id: makeMshaPrimaryId(30),
    focus: FOCUS,
    shortTitle: 'Emergency planning and mine-specific drills',
    fullTitle:
      'Emergency Planning and Mine-Specific Drills – MSHA',
    purpose:
      'Improve response to fires, roof falls, inundations, and medical emergencies through realistic, mine-specific drills.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Confusion during underground evacuation drill',
      body:
        'During a planned drill, several miners did not know which refuge station to report to or how to communicate their location to the surface.',
      lesson:
        'A drill that exposes confusion is a gift. The real emergency will not give time to read the plan.',
    },
    keyFactsAndReferences: [
      'MSHA requires emergency plans appropriate to each mine.',
      'Drills must be frequent and realistic enough to build muscle memory.',
      'Communication and accountability are core goals of any drill.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Emergency planning gaps',
        bullets: [
          'People unsure of routes, codes, or meeting points.',
          'Out-of-date call lists and notification trees.',
          'Equipment or refuge areas not maintained or accessible.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Treat drills as serious practice, not inconvenience.',
          'Debrief after drills to fix real weaknesses.',
          'Ensure new miners understand emergency roles and locations from day one.',
        ],
      },
    ],
    crewDiscussion: [
      'If we had to evacuate right now, do you know exactly what to do?',
      'What did our last drill reveal that we still have not fixed?',
    ],
    tags: ['MSHA', 'Emergency response', 'Drills', 'Planning'],
  },
];
