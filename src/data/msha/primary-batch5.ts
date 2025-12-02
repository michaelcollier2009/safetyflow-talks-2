import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'MSHA';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const MSHA_PRIMARY_BATCH5: TrainingTemplate[] = [
  {
    id: makeId('primary', 41),
    focus: FOCUS,
    shortTitle: 'Underground escapeways and lifelines',
    fullTitle: 'Underground Escapeways and Lifelines – MSHA',
    purpose:
      'Ensure every miner can locate, inspect, and use designated escapeways and lifelines during smoke, fire, or loss of power.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Confused evacuation during belt fire',
      body:
        'In 2015 at an underground coal mine in Kentucky, smoke from a belt fire quickly spread through entries. Several miners became disoriented trying to evacuate because lifelines were not continuous and markings were inconsistent. Two workers took a wrong turn toward the source of smoke before finally finding the correct escapeway.',
      lesson:
        'Escapeways and lifelines must be continuous, clearly marked, and familiar before an emergency. Confusion in smoke costs precious seconds.',
      },
    keyFactsAndReferences: [
      'MSHA 30 CFR Part 75 Subpart D covers escapeways and belt air at underground coal mines.',
      'Primary and alternate escapeways must be clearly marked and maintained for travel.',
      'Lifelines must be continuous with tactile indicators for obstacles and doors.',
    ],
    sections: [
      {
        id: 'field_overview',
        title: 'Escapeway basics underground',
        bullets: [
          'Primary and alternate escapeways identified on current mine maps.',
          'Lifelines installed in intake escapeways and maintained in good condition.',
          'Obstructions, water, or damaged roof support promptly corrected.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Every crew periodically walks escapeways in normal light to learn routes.',
          'Report missing lifeline sections or unclear markings immediately.',
          'Include escapeway review in pre-shift and new miner orientation.',
        ],
      },
    ],
    crewDiscussion: [
      'If the air turned smoky right now, which direction would you go from this location?',
      'Where have you seen damaged or hard-to-follow lifelines in our mine?',
    ],
    tags: ['MSHA', 'Escapeways', 'Lifelines', 'Underground'],
  },
  {
    id: makeId('primary', 42),
    focus: FOCUS,
    shortTitle: 'Self-contained self-rescuers (SCSRs)',
    fullTitle: 'Self-Contained Self-Rescuers – Inspection and Donning – MSHA',
    purpose:
      'Build confidence in inspecting, donning, and traveling with SCSRs under stress.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Delayed donning during smoke migration',
      body:
        'After a methane ignition in a U.S. underground mine, several miners hesitated to don their SCSRs because they were unsure about activation and feared “wasting” units. One worker collapsed from smoke inhalation before reaching a fresh air base.',
      lesson:
        'SCSRs are only useful if miners can don them quickly without hesitation. Practice and familiarity must be built before an event.',
      },
    keyFactsAndReferences: [
      'MSHA requires approved self-rescuers to be available and readily accessible to underground miners.',
      'Miners must be trained to don and use SCSRs in simulated emergencies.',
      'SCSRs require regular inspection for tampering, damage, and expiration dates.',
    ],
    sections: [
      {
        id: 'inspection',
        title: 'Inspection and readiness',
        bullets: [
          'Check case integrity, seals, and indicators per manufacturer instructions.',
          'Verify service life and any required inspection tags or logs.',
          'Report damaged or questionable units and obtain replacements immediately.',
        ],
      },
      {
        id: 'donning_travel',
        title: 'Donning and traveling under oxygen',
        bullets: [
          'Practice donning in low-visibility drills so steps are automatic.',
          'Keep respirator properly seated; do not remove prematurely.',
          'Use lifelines and follow escapeway markers while wearing SCSR.',
        ],
      },
    ],
    crewDiscussion: [
      'When was the last time you practiced donning an SCSR start-to-finish?',
      'What parts of SCSR inspection are still confusing or easy to skip?',
    ],
    tags: ['MSHA', 'SCSR', 'Emergency response', 'Respiratory protection'],
  },
  {
    id: makeId('primary', 43),
    focus: FOCUS,
    shortTitle: 'Mobile equipment fire prevention',
    fullTitle: 'Mobile Equipment Fire Prevention and Response – MSHA',
    purpose:
      'Reduce the risk of equipment fires and improve first response when a fire starts.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Loader fire spreads to mine entries',
      body:
        'At an underground metal mine in 2018, a load-haul-dump vehicle developed a hydraulic leak near hot engine components. The leak was not corrected after previous reports. A fire started and burned through hoses, releasing more fuel. The operator escaped, but smoke blocked a nearby travelway and forced a section to evacuate.',
      lesson:
        'Small leaks and poor housekeeping on equipment can escalate into large fires that threaten entire workings.',
      },
    keyFactsAndReferences: [
      'MSHA regulations require mobile equipment to be maintained in safe operating condition, including fuel and hydraulic systems.',
      'Onboard fire suppression systems must be inspected and maintained.',
      'Fire extinguishers must be accessible, charged, and appropriate for fuel types.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Common fire hazards on equipment',
        bullets: [
          'Hydraulic or fuel leaks near hot surfaces or electrical components.',
          'Oil-soaked debris accumulating in engine compartments.',
          'Improperly routed wiring, damaged insulation, or overloaded circuits.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Tag out equipment with unresolved fuel or hydraulic leaks.',
          'Clean engine bays and undercarriages regularly; remove combustible buildup.',
          'Verify fire suppression and extinguishers during pre-op inspections.',
        ],
      },
    ],
    crewDiscussion: [
      'Which machines on this site are most prone to leaks or overheating?',
      'What is our process if a pre-op finds a leak on a production-critical unit?',
    ],
    tags: ['MSHA', 'Mobile equipment', 'Fire prevention'],
  },
  {
    id: makeId('primary', 44),
    focus: FOCUS,
    shortTitle: 'Slope and shaft work controls',
    fullTitle: 'Slope and Shaft Work – Special Controls – MSHA',
    purpose:
      'Highlight unique risks and required controls during slope and shaft sinking operations.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Worker struck by falling tool in shaft',
      body:
        'During shaft sinking at a new mine development, a wrench slipped from a worker\'s hand near the collar and fell several hundred feet, striking a miner working on a stage below. The injured worker suffered severe head trauma despite wearing a hard hat.',
      lesson:
        'Slope and shaft work magnify falling-object and hoisting risks. Strict controls and exclusion zones are non-negotiable.',
      },
    keyFactsAndReferences: [
      'MSHA has specific requirements for shaft and slope construction, including hoisting, communication, and fall protection.',
      'Falling-object protection and securement of tools and materials is critical.',
      'Clear communication between collar and shaft crews must be maintained.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Key hazards in slopes and shafts',
        bullets: [
          'Falling tools, materials, and rock from above.',
          'Hoist failures, miscommunication, or unexpected movement of stages.',
          'Limited escape options and difficult rescue conditions.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Use tool lanyards, toe boards, and overhead protection where possible.',
          'Enforce exclusion zones when hoisting or lowering stages and loads.',
          'Use standard radio and bell signals; no improvisation or casual chatter.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our current pinch points for falling objects in the shaft or slope?',
      'How do new workers learn hoist signals and shaft communication rules here?',
    ],
    tags: ['MSHA', 'Slope', 'Shaft', 'Hoisting', 'Falling objects'],
  },
  {
    id: makeId('primary', 45),
    focus: FOCUS,
    shortTitle: 'Groundwater, inflow, and inundation',
    fullTitle: 'Groundwater Inflow and Inundation Hazards – MSHA',
    purpose:
      'Prevent inundation incidents by recognizing water hazards and enforcing barrier and dewatering controls.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Section flooded after drilling into old workings',
      body:
        'At an underground coal mine, a crew cut into old water-filled workings that were not correctly shown on maps. Water rushed in, flooding entries and trapping miners until they could reach higher ground.',
      lesson:
        'Water hazards must be identified, mapped, and controlled. Uncertainty about old workings is a serious risk, not a paperwork issue.',
      },
    keyFactsAndReferences: [
      'MSHA requires operators to identify and control water hazards, including adjacent mines and aquifers.',
      'Probe drilling and barrier pillars are key controls when working near potential water.',
      'Dewatering systems must be maintained and monitored.',
    ],
    sections: [
      {
        id: 'field_overview',
        title: 'Recognizing water risks',
        bullets: [
          'Old mine maps, abandoned workings, and historical records.',
          'Surface water bodies above workings (ponds, rivers, impoundments).',
          'Signs of water inflow: wet spots, increased seepage, changes in sound.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Follow probe drilling plans when approaching suspected water.',
          'Maintain pumps, sumps, and alarms; report changes immediately.',
          'Treat unknown areas with caution; verify maps and conditions before advancing.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are the known water hazards in our mine or pit?',
      'What changes in water conditions should trigger immediate notification?',
    ],
    tags: ['MSHA', 'Water', 'Inundation', 'Ground control'],
  },
  {
    id: makeId('primary', 46),
    focus: FOCUS,
    shortTitle: 'Explosive atmospheres in non-coal mines',
    fullTitle: 'Explosive Atmospheres in Metal/Nonmetal Mines – MSHA',
    purpose:
      'Address gas, dust, and vapor explosion risks in non-coal mining environments.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Dust explosion in underground salt operation',
      body:
        'In an underground salt mine, dust accumulated in a poorly ventilated heading. An ignition source from equipment started a brief flash fire and explosion, injuring several miners.',
      lesson:
        'Explosion risks are not limited to coal. Dust and vapors in nonmetal mines can create explosive atmospheres if not controlled.',
      },
    keyFactsAndReferences: [
      'MSHA standards require control of combustible dust and adequate ventilation.',
      'Ignition sources include electrical equipment, hot surfaces, and welding.',
      'Housekeeping and dust suppression are critical controls.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where explosive atmospheres may appear',
        bullets: [
          'Dusty headings and transfer points in underground operations.',
          'Storage or handling areas for flammable fuels and reagents.',
          'Enclosed shops or rooms with poor ventilation.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Use dust suppression and exhaust ventilation in high-dust areas.',
          'Control ignition sources and follow hot work permits where required.',
          'Clean dust accumulations on ledges, cables, and equipment surfaces.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we see the heaviest dust build-up in our operation?',
      'What ignition sources exist near dusty or vapor-prone areas?',
    ],
    tags: ['MSHA', 'Dust', 'Explosion', 'Ventilation'],
  },
  {
    id: makeId('primary', 47),
    focus: FOCUS,
    shortTitle: 'Maintenance shop safety and lockout',
    fullTitle: 'Maintenance Shop Safety and Lockout/Tagout – MSHA',
    purpose:
      'Prevent injuries in maintenance shops through energy control, housekeeping, and safe layouts.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Mechanic injured by unexpected movement of loader arm',
      body:
        'A mechanic worked under a raised loader arm supported only by the hydraulic system. Another worker started the machine to move it, causing the arm to drop and pin the mechanic\'s shoulder.',
      lesson:
        'Maintenance shops are full of stored energy. Lockout and support devices are essential, not optional.',
      },
    keyFactsAndReferences: [
      'MSHA requires control of hazardous energy during maintenance and repair.',
      'Mechanical supports (safety props) must be used when working under raised components.',
      'Shops must be kept free of tripping hazards, clutter, and flammable buildup.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Common shop hazards',
        bullets: [
          'Raised equipment without mechanical supports.',
          'Uncontrolled electrical, hydraulic, or pneumatic energy.',
          'Cluttered floors, spills, and welding sparks near combustibles.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Apply lockout/tagout and verify zero energy state before working.',
          'Install and verify mechanical supports under raised components.',
          'Maintain clear walkways and proper storage for tools and parts.',
        ],
      },
    ],
    crewDiscussion: [
      'Which shop tasks here are most at risk from unexpected movement?',
      'What are our biggest housekeeping or clutter problems in the shop today?',
    ],
    tags: ['MSHA', 'Maintenance', 'Lockout/tagout', 'Shops'],
  },
  {
    id: makeId('primary', 48),
    focus: FOCUS,
    shortTitle: 'Overhead powerlines and high-reach equipment',
    fullTitle: 'Overhead Powerlines and High-Reach Equipment – MSHA',
    purpose:
      'Prevent electrocutions and arcing incidents from contact with overhead powerlines.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Truck bed contacts 7,200-volt line at loadout',
      body:
        'A haul truck raised its bed near a surface loadout and contacted a 7,200-volt overhead line. The driver survived but received serious burns, and power was knocked out across part of the mine.',
      lesson:
        'Line-of-fire includes electricity overhead. Safe approach distances and clearly marked hazards must be enforced.',
      },
    keyFactsAndReferences: [
      'MSHA requires identification and control of overhead powerline hazards.',
      'Contact with energized lines can cause fatal shock and arc flash.',
      'Spotters, signage, and physical barriers are key controls.',
    ],
    sections: [
      {
        id: 'field_overview',
        title: 'Where powerline risks exist',
        bullets: [
          'Loadouts, dumps, and maintenance areas near overhead lines.',
          'Roads where trucks travel with raised beds or equipment in transit.',
          'Crane, boom truck, and excavator operations near lines.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Map and mark powerline locations on site drawings and in the field.',
          'Enforce no-raise zones and safe approach distances.',
          'Use spotters and signage where equipment could reach lines.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our highest-risk overhead powerline locations right now?',
      'How do operators know when they are entering a no-raise zone?',
    ],
    tags: ['MSHA', 'Electricity', 'Powerlines', 'Mobile equipment'],
  },
  {
    id: makeId('primary', 49),
    focus: FOCUS,
    shortTitle: 'Worker onboarding and task training',
    fullTitle: 'Worker Onboarding and Task Training Quality – MSHA',
    purpose:
      'Strengthen task training so new and transferred workers understand hazards and safe methods before starting work.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'New hire injured on first week operating haul truck',
      body:
        'A newly hired haul truck operator received only informal training and a brief ride-along. On his third solo shift, he misjudged a berm and backed partially over an edge, tipping the truck and suffering serious injuries.',
      lesson:
        'Task training must be structured and documented. “Follow someone for a day” is not enough for high-risk tasks.',
      },
    keyFactsAndReferences: [
      'MSHA requires new miner training, experienced miner training, and task training for new assignments.',
      'Training must cover site-specific hazards, procedures, and equipment limits.',
      'Documentation of training is required and must be accurate.',
    ],
    sections: [
      {
        id: 'training_scope',
        title: 'What good task training includes',
        bullets: [
          'Clear outline of tasks, hazards, and controls.',
          'Hands-on practice under supervision until competence is demonstrated.',
          'Review of emergency procedures and communication protocols.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Do not assign miners to operate equipment without documented task training.',
          'Encourage new workers to speak up about tasks they do not understand.',
          'Supervisors verify understanding, not just completion of paperwork.',
        ],
      },
    ],
    crewDiscussion: [
      'Which tasks here are most critical for structured task training?',
      'How can experienced workers better support new hires on this crew?',
    ],
    tags: ['MSHA', 'Training', 'Onboarding', 'Task training'],
  },
  {
    id: makeId('primary', 50),
    focus: FOCUS,
    shortTitle: 'Contractor management and communication',
    fullTitle: 'Contractor Management and Safety Communication – MSHA',
    purpose:
      'Prevent incidents involving contractors by clarifying expectations, communication, and supervision.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Contractor injured entering restricted area',
      body:
        'A contractor electrician at a surface mine entered a highwall area posted as restricted. He was struck by falling rock from a loose bench. The contractor had not been fully briefed on ground control plans or exclusion zones.',
      lesson:
        'Contractors must be integrated into the site safety system. Assumptions about what they know are dangerous.',
      },
    keyFactsAndReferences: [
      'Mine operators are responsible for ensuring contractors follow MSHA standards on their property.',
      'Site-specific hazard training must include contractors.',
      'Clear lines of supervision and communication reduce confusion.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where contractor risk is high',
        bullets: [
          'Short-duration jobs with rushed planning or orientation.',
          'Specialty work in high-risk areas (highwalls, electrical rooms, shops).',
          'Complex jobs where multiple contractors interact with mine crews.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Provide thorough site-specific hazard training to all contractors.',
          'Assign a mine contact person for each contractor crew.',
          'Hold pre-job meetings to review plans, hazards, and stop-work authority.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are contractors working on site this week, and what hazards do they face?',
      'How do we make sure contractors understand our exclusion zones and procedures?',
    ],
    tags: ['MSHA', 'Contractors', 'Communication'],
  },
  {
    id: makeId('primary', 51),
    focus: FOCUS,
    shortTitle: 'Safety culture and reporting without fear',
    fullTitle: 'Safety Culture and Reporting Without Fear – MSHA',
    purpose:
      'Encourage a culture where miners report hazards, near-misses, and concerns without fear of retaliation.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Unreported near-miss precedes serious accident',
      body:
        'At a large surface mine, haul truck operators experienced repeated near-misses at a tight corner near a dump. Several operators discussed it among themselves but did not report it formally. Weeks later, a truck collided with a light vehicle in the same area, seriously injuring the driver.',
      lesson:
        'When near-misses stay “on the radio” and do not reach supervision, the mine loses chances to fix systemic problems.',
      },
    keyFactsAndReferences: [
      'MSHA protects miners who exercise their rights to report hazards and refuse unsafe work.',
      'Near-miss reporting helps identify weaknesses before injuries occur.',
      'Leaders must respond visibly to reports to build trust.',
    ],
    sections: [
      {
        id: 'culture',
        title: 'Elements of a strong safety culture',
        bullets: [
          'Workers feel safe speaking up about hazards and mistakes.',
          'Supervisors listen and act, not minimize or blame.',
          'Lessons from incidents are shared across crews.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations on this site',
        bullets: [
          'Report hazards, near-misses, and concerns immediately.',
          'Use formal reporting channels, not just informal chatter.',
          'Supervisors close the loop by sharing fixes and feedback.',
        ],
      },
    ],
    crewDiscussion: [
      'What keeps people from reporting hazards or near-misses here?',
      'How can we make it easier and safer to speak up about concerns?',
    ],
    tags: ['MSHA', 'Safety culture', 'Reporting', 'Near-miss'],
  },
  {
    id: makeId('primary', 52),
    focus: FOCUS,
    shortTitle: 'Emergency command, control, and accountability',
    fullTitle: 'Emergency Command, Control, and Accountability – MSHA',
    purpose:
      'Clarify how command, communication, and personnel accountability work during mine emergencies.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Confusion over headcount during evacuation',
      body:
        'During a fire response at a surface mine, conflicting radio traffic and unclear muster procedures led supervisors to believe two miners were missing when they were actually at an alternate assembly point. Rescue teams were nearly dispatched into a non-existent search.',
      lesson:
        'Emergency plans must define clear command structure and accountability procedures. Practices and drills are critical.',
      },
    keyFactsAndReferences: [
      'MSHA requires mine emergency evacuation and firefighting programs of instruction.',
      'Emergency command centers or designated leaders coordinate response.',
      'Accurate accountability prevents unnecessary risk to rescuers.',
    ],
    sections: [
      {
        id: 'structure',
        title: 'Command and control basics',
        bullets: [
          'Who is in charge during different types of emergencies.',
          'How communication flows between field, dispatch, and command.',
          'How conflicting information is resolved and documented.',
        ],
      },
      {
        id: 'accountability',
        title: 'Accountability and muster points',
        bullets: [
          'Primary and alternate assembly points for each crew.',
          'How headcounts are performed and reported.',
          'Procedures when someone is unaccounted for.',
        ],
      },
    ],
    crewDiscussion: [
      'Where is your primary and alternate muster point for this crew?',
      'Who would you contact first in a serious emergency right now?',
    ],
    tags: ['MSHA', 'Emergency response', 'Accountability', 'Command'],
  },
];
