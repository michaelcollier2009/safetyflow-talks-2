import type { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const makeId = (
  focus: SafetyFocus,
  kind: 'primary' | 'secondary',
  index: number,
): string => {
  const num = String(index + 1).padStart(2, '0');
  return `${focus.toLowerCase()}_${kind}_${num}`;
};

/**
 * OSHA CONSTRUCTION — PRIMARY ELITE TOPICS
 * Batch #3: topics 21–30 (indices 20–29 reserved, but IDs here continue sequence)
 */

export const OSHA_CONSTRUCTION_PRIMARY_BATCH3: TrainingTemplate[] = [
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 10),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Trenching and excavation – cave-in prevention',
    fullTitle:
      'Trenching and Excavation – Cave-In Prevention – OSHA Construction',
    purpose:
      'Prevent cave-ins, engulfment, and struck-by incidents in trenches by controlling soil type, depth, access, and protection systems.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Utility worker buried in 10-foot trench collapse',
      body:
        'On a street improvement project, a laborer was installing pipe in a 10-foot-deep trench with near-vertical walls. There was no shoring, shielding, or benching. After overnight rain, the trench wall sloughed and collapsed, burying the worker to his chest and pinning him against the pipe. Coworkers dug him out but he suffered crush injuries and permanent lung damage.',
      lesson:
        'Trenches do not give warnings. Once soil starts to move, a worker can be buried in seconds. No one enters an unprotected trench that is 5 feet deep or more.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926 Subpart P covers excavations and trenching requirements.',
      'Protective systems (sloping, benching, shoring, shielding) are required in most excavations 5 feet deep or more.',
      'A competent person must inspect excavations and adjacent areas daily and after any event that could increase hazards.',
    ],
    sections: [
      {
        id: 'high_risk_areas',
        title: 'High-risk trenches and conditions',
        bullets: [
          'Depths of 5 feet or more with near-vertical walls and no protection.',
          'Previously disturbed soil, utility corridors, and backfilled areas.',
          'Heavy equipment or spoil piles placed too close to the edge.',
          'Water in the trench from rain, groundwater, or broken lines.',
        ],
      },
      {
        id: 'protection_systems',
        title: 'Protection systems and controls',
        bullets: [
          'Use trench boxes or shoring systems sized for the depth and soil type.',
          'Slope or bench the sides where allowed and engineered.',
          'Keep spoil piles and equipment at least 2 feet back from the edge.',
          'Provide safe access (ladders, ramps) within 25 feet of workers.',
        ],
      },
      {
        id: 'entry_rules',
        title: 'Entry rules and inspections',
        bullets: [
          'No entry into any trench 5 feet or deeper without a protective system in place.',
          'The competent person inspects before each shift and after rain, vibrations, or changes.',
          'Workers leave immediately if they see cracks, bulges, sloughing, or water changes.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our active trenches today and who is the competent person?',
      'Do all workers know the rule about entering unprotected trenches?',
      'What signs of soil movement would you look for before stepping down?',
    ],
    tags: ['Trenching', 'Excavation', 'Cave-in'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 11),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Cranes, rigging, and lifted loads – basics',
    fullTitle:
      'Cranes, Rigging, and Lifted Loads – Core Controls – OSHA Construction',
    purpose:
      'Prevent dropped loads, tip-overs, and struck-by incidents by tightening crane setup, rigging selection, and lift communication.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Precast panel swings into building frame',
      body:
        'During a precast panel pick, a tower crane lifted a load close to capacity. The rigging was choked unevenly and wind gusts were not considered. As the panel came off the truck, it rotated and swung into the structural frame, damaging steel and narrowly missing two workers in the landing zone.',
      lesson:
        'Every lift is a planned event. Poor rigging choices and weak communication can turn routine picks into high-energy strikes in seconds.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926 Subpart CC covers cranes and derricks in construction.',
      'Only qualified riggers and signal persons should handle critical lifts.',
      'Lift plans are required for complex or high-risk picks by many companies and jurisdictions.',
    ],
    sections: [
      {
        id: 'setup',
        title: 'Crane setup and environment',
        bullets: [
          'Confirm ground bearing capacity and outrigger pad size and placement.',
          'Check for overhead power lines and maintain required clearances.',
          'Verify swing radius controls and barricades in the rotation area.',
          'Account for wind, weather, and visibility before starting work.',
        ],
      },
      {
        id: 'rigging',
        title: 'Rigging selection and use',
        bullets: [
          'Use slings, shackles, and hardware with visible tags and capacity markings.',
          'Match rigging to the load weight, center of gravity, and lift points.',
          'Avoid sharp edges or crushing points that can damage rigging.',
          'Inspect all rigging before each use; remove damaged gear from service.',
        ],
      },
      {
        id: 'communication',
        title: 'Communication and exclusion zones',
        bullets: [
          'Assign a single qualified signal person for each lift when needed.',
          'Use standard hand signals or clear radio protocols with repeat-backs.',
          'Keep workers out from under and beside suspended loads.',
          'Stop the lift if anyone is in the drop or swing zone.',
        ],
      },
    ],
    crewDiscussion: [
      'Who are our qualified riggers and signal persons on this project?',
      'Where are today’s lifts taking place and what are the no-go zones?',
      'How do we stop work if communication breaks down mid-lift?',
    ],
    tags: ['Cranes', 'Rigging', 'Lift planning'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 12),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Confined spaces – construction',
    fullTitle:
      'Confined Spaces in Construction – Recognition and Controls – OSHA Construction',
    purpose:
      'Prevent fatalities from oxygen deficiency, toxic atmospheres, engulfment, and entrapment by properly managing confined spaces.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Two workers overcome in valve vault',
      body:
        'A small crew entered an underground valve vault to repair piping. There was no testing or ventilation, and they assumed the space was safe because it was “open for years.” The first worker collapsed shortly after entry due to low oxygen. A second worker rushed in without protection and was also overcome. Both required rescue and extended hospitalization.',
      lesson:
        'Many confined-space fatalities happen in pairs when a second worker goes in to help. If the atmosphere is not tested and controlled, the space is not safe.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926 Subpart AA covers confined spaces in construction.',
      'A confined space has limited entry or exit, is large enough to enter, and is not designed for continuous occupancy.',
      'Permit-required confined spaces have additional serious hazards such as hazardous atmospheres or engulfment.',
    ],
    sections: [
      {
        id: 'recognition',
        title: 'Recognizing confined spaces',
        bullets: [
          'Pits, vaults, tanks, manholes, and some crawl spaces.',
          'Spaces with limited openings and poor natural ventilation.',
          'Newly created spaces during construction such as interior of large pipes.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls for permit-required spaces',
        bullets: [
          'Identify and mark permit spaces in the project confined-space plan.',
          'Test the atmosphere before entry and continuously when required.',
          'Ventilate the space and control sources of hazardous atmospheres.',
          'Use entry permits, attendants, and retrieval systems where required.',
        ],
      },
      {
        id: 'no_entry',
        title: 'No-entry rules and rescue',
        bullets: [
          'No one enters a suspected confined space without following the plan.',
          'Rescue is planned in advance; no unprotected “rescue attempts.”',
          'If any alarm or symptom appears, exit immediately and call for help.',
        ],
      },
    ],
    crewDiscussion: [
      'What spaces on this project could meet the confined-space definition?',
      'Do we have a clear plan and competent person for confined-space work?',
      'How would you get help if someone in a space showed distress?',
    ],
    tags: ['Confined space', 'Atmospheric hazards', 'Rescue'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 13),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Temporary power and electrical safety',
    fullTitle:
      'Temporary Power and Electrical Safety – OSHA Construction',
    purpose:
      'Reduce shocks, burns, and arc-flash incidents from temporary power by controlling panels, cords, and lockout practices.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Worker shocked while resetting temp breaker',
      body:
        'A worker opened a temporary panel to reset a breaker while standing on a damp slab in worn boots. The panel had missing knockouts and exposed energized parts. When his hand slipped, he contacted a live component and received a severe shock.',
      lesson:
        'Temporary power is still real power. Open panels, missing covers, and casual reset habits expose workers to serious electrical hazards.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926 Subpart K covers electrical safety in construction.',
      'Only qualified persons should work on or inside energized electrical equipment.',
      'Lockout and tagout principles apply when de-energizing circuits and equipment for work.',
    ],
    sections: [
      {
        id: 'temp_power_risks',
        title: 'Temporary power risk points',
        bullets: [
          'Open or damaged panels with missing covers or knockouts.',
          'Overloaded spider boxes and daisy-chained power strips.',
          'Cords routed through water, mud, or sharp edges.',
        ],
      },
      {
        id: 'basic_controls',
        title: 'Basic electrical controls',
        bullets: [
          'Keep panel doors closed and covers in place; report damage immediately.',
          'Use only approved cords and devices for temp power setups.',
          'Maintain GFCI protection on required circuits and test as specified.',
          'Do not reset breakers repeatedly without finding the cause.',
        ],
      },
      {
        id: 'deenergize',
        title: 'De-energizing and lockout principles',
        bullets: [
          'De-energize circuits before working on equipment whenever practical.',
          'Use lockout and tagout procedures where required by company policy.',
          'Verify absence of voltage with proper test instruments.',
          'Only qualified electricians remove panel covers or work on live parts.',
        ],
      },
    ],
    crewDiscussion: [
      'Where is our main temp power distribution today and who maintains it?',
      'What panels or boxes on this project concern you right now?',
      'How do you report and correct damaged cords, receptacles, or panels?',
    ],
    tags: ['Electrical', 'Temporary power', 'Lockout/tagout'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 14),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Work zones and traffic control',
    fullTitle:
      'Work Zones and Traffic Control – Protecting Workers and the Public – OSHA Construction',
    purpose:
      'Prevent struck-by and runover incidents in roadway and site work zones by tightening traffic control and worker positioning.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Flagger struck in night work zone',
      body:
        'During a night paving job, a driver entered the work zone at high speed, confused by inadequate advance warning signs and poor lighting. The vehicle struck a flagger who was standing in the lane without a clear escape path.',
      lesson:
        'If traffic control is confusing for drivers, workers in the lane are at risk. Clear signage, lighting, and worker positioning save lives.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926.200 and the MUTCD (Manual on Uniform Traffic Control Devices) guide temporary traffic control.',
      'High-visibility garments are required for workers exposed to public traffic or construction equipment.',
      'Work zone planning must consider sight distance, speed, lighting, and escape routes.',
    ],
    sections: [
      {
        id: 'planning',
        title: 'Planning the work zone',
        bullets: [
          'Use approved traffic control plans that match project conditions.',
          'Provide advance warning signs, tapers, and channelizing devices.',
          'Consider night visibility, curves, hills, and drive approaches.',
        ],
      },
      {
        id: 'worker_positioning',
        title: 'Worker positioning and visibility',
        bullets: [
          'Wear high-visibility garments that meet required performance class.',
          'Flaggers stand in safe locations with clear escape paths.',
          'Keep workers out of live lanes whenever possible by using barriers and closures.',
        ],
      },
      {
        id: 'equipment_and_public',
        title: 'Equipment, public traffic, and communication',
        bullets: [
          'Coordinate movements of trucks and equipment entering and exiting the work zone.',
          'Use spotters where visibility is limited or traffic is heavy.',
          'Maintain communication between flaggers, operators, and supervisors.',
          'Shut down work if traffic control becomes ineffective or unsafe.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are workers closest to live traffic or moving equipment today?',
      'Do our current signs, cones, and lights make the work zone clear to drivers?',
      'What changes would make this work zone feel safer to you right now?',
    ],
    tags: ['Work zones', 'Traffic control', 'Struck-by'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 15),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Manual material handling and ergonomics',
    fullTitle:
      'Manual Material Handling and Ergonomics – Protecting Backs and Shoulders – OSHA Construction',
    purpose:
      'Reduce soft-tissue injuries by improving how crews lift, carry, and stage materials.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Carpenter blows out back lifting form panel alone',
      body:
        'On a foundation job, a carpenter decided to “save time” by lifting a heavy form panel by himself instead of asking for help or using equipment. As he twisted to set the panel, he felt a sharp pain in his lower back. The injury led to surgery and months off work.',
      lesson:
        'Most back injuries happen fast and last a long time. Using team lifts, carts, and equipment is not a sign of weakness; it is how pros stay in the game.',
    },
    keyFactsAndReferences: [
      'OSHA requires employers to provide a workplace free from recognized serious hazards, including ergonomic risks.',
      'Repeated heavy lifting, twisting, and awkward postures increase injury risk.',
    ],
    sections: [
      {
        id: 'risk_tasks',
        title: 'High-risk manual handling tasks',
        bullets: [
          'Lifting and carrying form panels, bundles of rebar, or drywall.',
          'Handling awkward objects like doors, windows, and long studs.',
          'Frequent lifts from ground level or above shoulder height.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and better methods',
        bullets: [
          'Use equipment (forklifts, pallet jacks, dollies) whenever possible.',
          'Plan material staging to reduce long carries and awkward turns.',
          'Use team lifts for heavy or awkward loads.',
          'Bend at the hips and knees, keep the load close, and avoid twisting.',
        ],
      },
      {
        id: 'behavior',
        title: 'Behavior expectations',
        bullets: [
          'Workers speak up when a lift is too heavy or awkward.',
          'Supervisors set the tone by planning safe staging and lifts.',
          'Stop and re-stage rather than “just muscling through” a bad lift.',
        ],
      },
    ],
    crewDiscussion: [
      'What is the heaviest or most awkward thing you lift on this project?',
      'Where could we stage materials smarter to cut down on long carries?',
      'What is one lift today you will do differently after this talk?',
    ],
    tags: ['Ergonomics', 'Manual handling', 'Strains'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 16),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Hot work and fire prevention',
    fullTitle:
      'Hot Work and Fire Prevention – Cutting, Welding, and Grinding – OSHA Construction',
    purpose:
      'Prevent fires and explosions from cutting, welding, and grinding operations on active jobsites.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Roof fire from welding slag in concealed void',
      body:
        'A welder performing rooftop work failed to use fire blankets or a fire watch. Slag fell into a concealed void with dry debris. Smoldering went unnoticed for nearly an hour before flames broke through, causing a major roof fire and evacuation.',
      lesson:
        'Hot work can light fires in places you cannot see. Controlling sparks, slag, and nearby combustibles is non-negotiable.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926 Subpart J and NFPA 51B provide requirements and guidance for hot work.',
      'Many facilities require written hot work permits for any flame or spark-producing task.',
    ],
    sections: [
      {
        id: 'hot_work_scope',
        title: 'What counts as hot work',
        bullets: [
          'Welding, cutting, and brazing.',
          'Using torches to remove roofing or heat materials.',
          'Grinding that produces significant sparks.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls before and during hot work',
        bullets: [
          'Remove or cover combustibles within the required radius.',
          'Use fire blankets, shields, and non-combustible barriers.',
          'Have an extinguisher nearby, sized for the task.',
          'Assign a fire watch during work and for the required cool-down period.',
        ],
      },
      {
        id: 'permits',
        title: 'Permits and coordination',
        bullets: [
          'Follow the site hot work permit process where required.',
          'Coordinate with building management, alarms, and suppression systems.',
          'Stop work immediately if conditions change or controls cannot be maintained.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we have hot work planned today or this week?',
      'What combustibles or hidden voids concern you near hot work areas?',
      'Who is responsible for the fire watch on those tasks?',
    ],
    tags: ['Hot work', 'Fire prevention', 'Welding'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 17),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Respirable silica and dust control',
    fullTitle:
      'Respirable Crystalline Silica and Dust Control – OSHA Construction',
    purpose:
      'Prevent lung disease and silicosis from cutting, grinding, and drilling concrete, masonry, and stone.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Concrete finisher diagnosed with silicosis',
      body:
        'After years of dry cutting and grinding concrete without proper controls or respirators, a finisher in his 40s developed a persistent cough and shortness of breath. He was diagnosed with silicosis and could no longer perform heavy work.',
      lesson:
        'Silica exposure damage builds quietly over time. Today’s dust clouds become tomorrow’s breathing problems if controls are ignored.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926.1153 covers respirable crystalline silica in construction.',
      'Using water delivery systems or local exhaust ventilation greatly reduces airborne silica.',
      'Respirators may be required when engineering controls alone cannot keep exposure below limits.',
    ],
    sections: [
      {
        id: 'tasks',
        title: 'Tasks that create silica dust',
        bullets: [
          'Dry cutting, grinding, or drilling concrete and masonry.',
          'Jackhammering and chipping on slabs and walls.',
          'Mixing dry cement, mortar, or grout in enclosed areas.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use tools with integrated water or vacuum systems per manufacturer instructions.',
          'Keep vacuum filters maintained and bags changed before they overload.',
          'Use required respirators and fit-testing where specified by the exposure plan.',
        ],
      },
      {
        id: 'housekeeping',
        title: 'Housekeeping and cleanup',
        bullets: [
          'No dry sweeping or using compressed air on dusty surfaces.',
          'Use wet cleanup methods or HEPA vacuums.',
          'Keep bystanders and other trades out of heavy dust zones.',
        ],
      },
    ],
    crewDiscussion: [
      'Where on this project do we routinely create heavy dust?',
      'Do we have the right tools, water hookups, and vacuums for those tasks?',
      'What needs to change so we are not working in visible dust clouds?',
    ],
    tags: ['Silica', 'Dust control', 'Respiratory'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 18),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Lockout / tagout basics for construction equipment',
    fullTitle:
      'Lockout / Tagout Basics for Construction Equipment – OSHA Construction',
    purpose:
      'Prevent unexpected startup and release of stored energy during repair, maintenance, and setup.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Worker crushed when conveyor restarts during service',
      body:
        'A mechanic climbed onto a conveyor to clear a jam while it was only “shut off at the switch.” Another worker, unaware of the work, restarted the conveyor from a remote control station, pinning the mechanic between the belt and structure.',
      lesson:
        'If equipment is not locked out, it can restart. Simple switches and verbal warnings are not enough to control hazardous energy.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926 references lockout / tagout principles from general industry standards.',
      'Hazardous energy includes electrical, mechanical, hydraulic, pneumatic, and gravity.',
    ],
    sections: [
      {
        id: 'when',
        title: 'When lockout / tagout applies',
        bullets: [
          'When servicing or maintaining equipment where unexpected startup could occur.',
          'When clearing jams, performing adjustments, or removing guards.',
          'When working near moving parts that could shift or drop.',
        ],
      },
      {
        id: 'steps',
        title: 'Basic steps',
        bullets: [
          'Shut down the equipment using normal controls.',
          'Isolate all energy sources (breakers, valves, disconnects).',
          'Apply locks and tags with the worker’s name and contact.',
          'Verify zero energy by trying the start control and checking for movement.',
        ],
      },
      {
        id: 'rules',
        title: 'Rules and behavior',
        bullets: [
          'Only the person who applied the lock removes it, following company policy.',
          'Never bypass or remove someone else’s lock or tag.',
          'Communicate lockout status in pre-task meetings and shift handoffs.',
        ],
      },
    ],
    crewDiscussion: [
      'What equipment on this project could seriously hurt someone if it started unexpectedly?',
      'Do we have lockout devices and procedures for that equipment?',
      'How do we make sure everyone knows when something is locked out?',
    ],
    tags: ['Lockout/tagout', 'Hazardous energy', 'Maintenance'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 19),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Weather extremes – heat, cold, and storms',
    fullTitle:
      'Weather Extremes – Heat, Cold, and Storms – OSHA Construction',
    purpose:
      'Protect crews from heat stress, cold stress, lightning, and severe weather on outdoor projects.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Roofer collapses from heat stress in mid-afternoon',
      body:
        'On a summer roofing job, a worker pushing hard to finish a section stopped sweating, became confused, and then collapsed. He had been working in direct sun with minimal water breaks and no shade nearby.',
      lesson:
        'Heat illness sneaks up on workers who are tough and motivated. Planning breaks, water, and shade is as critical as planning materials and equipment.',
    },
    keyFactsAndReferences: [
      'OSHA highlights heat stress and cold stress as serious recognized hazards.',
      'Lightning and high winds require stopping certain elevated and crane operations.',
    ],
    sections: [
      {
        id: 'heat',
        title: 'Heat stress controls',
        bullets: [
          'Provide cool water, shade, and rest breaks on hot and humid days.',
          'Acclimatize new or returning workers to heat gradually.',
          'Watch for symptoms: headache, dizziness, confusion, nausea, and lack of sweat.',
        ],
      },
      {
        id: 'cold',
        title: 'Cold stress controls',
        bullets: [
          'Layer clothing and protect hands, feet, and head.',
          'Limit exposure in extreme cold and wind; use warm-up areas.',
          'Watch for shivering, numbness, clumsiness, or slurred speech.',
        ],
      },
      {
        id: 'storms',
        title: 'Storms, wind, and lightning',
        bullets: [
          'Secure materials and stop work at height in high winds as required.',
          'Lower crane booms and follow manufacturer / site severe-weather procedures.',
          'At signs of lightning nearby, stop work and move to safe shelter.',
        ],
      },
    ],
    crewDiscussion: [
      'What is today’s biggest weather risk on this project – heat, cold, or storms?',
      'Do we have a clear plan for water, shade, and warm-up or shelter?',
      'Who has authority to call a stop for weather and how will they do it?',
    ],
    tags: ['Heat stress', 'Cold stress', 'Weather', 'Storms'],
  },
];
