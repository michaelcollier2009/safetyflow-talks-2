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
 * Batch #5: topics 41–52 (indices 40–51 reserved for this batch)
 */

export const OSHA_CONSTRUCTION_PRIMARY_BATCH5: TrainingTemplate[] = [
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 40),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Confined spaces in construction',
    fullTitle:
      'Confined Spaces in Construction – Entry, Monitoring, and Rescue Readiness',
    purpose:
      'Prevent fatalities and serious injuries in confined spaces by controlling entry, monitoring atmospheres, and planning rescue before work begins.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Three workers overcome by fumes in manhole',
      body:
        'A crew entered a sanitary manhole to repair piping. There was no pre-entry air test, no ventilation, and no attendant at the surface. One worker collapsed from toxic gas. A second and third entered to “help” and were also overcome. All three died before responders could safely enter.',
      lesson:
        'Most confined-space deaths are would-be rescuers. If the atmosphere is not tested, ventilated, and controlled, the space is not safe for anyone.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926 Subpart AA covers confined spaces in construction.',
      'Many spaces on construction sites can become confined spaces as conditions change.',
      'Air testing, ventilation, entry permits, and attendants are core controls.',
    ],
    sections: [
      {
        id: 'what_is_confined',
        title: 'What makes a space “confined” and dangerous',
        bullets: [
          'Limited entry/exit, not designed for continuous occupancy.',
          'Potential for low oxygen, toxic gases, or flammable vapors.',
          'Examples: manholes, tanks, vaults, pits, some crawl spaces.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls before anyone goes in',
        bullets: [
          'Identify confined spaces in planning and pre-task meetings.',
          'Test atmosphere from outside with a calibrated meter.',
          'Ventilate when needed and verify safe levels are maintained.',
          'Assign an attendant and ensure communication and retrieval gear.',
        ],
      },
      {
        id: 'rescue',
        title: 'Rescue and “do not enter” rule',
        bullets: [
          'Never enter to rescue without proper training, equipment, and plan.',
          'Use retrieval systems where feasible to avoid entry rescues.',
          'Call emergency services early if readings or conditions change.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we have potential confined spaces on this project?',
      'Do we know who to call and what procedure to follow before entering?',
      'What is our plan if something goes wrong in a confined space?',
    ],
    tags: ['Confined space', 'Atmospheric hazards', 'Rescue'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 41),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Cranes – basic controls and planning',
    fullTitle:
      'Cranes on Site – Lift Planning, Setup, and Communication Basics',
    purpose:
      'Prevent crane tipovers, dropped loads, and contact incidents through better planning, setup, and communication.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Mobile crane tips while swinging near soft edge',
      body:
        'A mobile crane was set up close to the edge of a backfilled excavation to reach a distant load. No engineered lift plan was completed, and soil conditions near the edge were not evaluated. During a long-radius swing, the ground under one outrigger failed and the crane tipped, dropping the load and damaging adjacent structures. No one was hurt, but the event could have been fatal.',
      lesson:
        'Crane safety starts days before the pick. Outrigger setup, ground conditions, and lift planning matter as much as operator skill.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926 Subpart CC covers cranes and derricks in construction.',
      'Ground bearing capacity and outrigger setup are critical for stability.',
      'Communication between operator, signalperson, and riggers must be clear and controlled.',
    ],
    sections: [
      {
        id: 'planning',
        title: 'Lift planning basics',
        bullets: [
          'Identify maximum radius, load weights, and obstructions.',
          'Verify crane capacity from load charts at planned radius.',
          'Plan swing path clear of people, power lines, and structures.',
        ],
      },
      {
        id: 'setup',
        title: 'Setup and ground conditions',
        bullets: [
          'Use mats or cribbing where needed to spread outrigger loads.',
          'Stay clear of trench edges, manholes, and underground utilities.',
          'Level the crane per manufacturer requirements before lifting.',
        ],
      },
      {
        id: 'communication',
        title: 'Signals and zones',
        bullets: [
          'Use a dedicated, trained signalperson when operator’s view is limited.',
          'Agree on hand signals or radio protocols before lifting.',
          'Keep non-essential personnel out of the swing and load path.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are cranes or boom trucks operating on this site?',
      'Do we have a clear plan for today’s critical picks?',
      'Who is the designated signalperson, and how do we keep others out of the swing radius?',
    ],
    tags: ['Cranes', 'Rigging', 'Lift planning'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 42),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Rigging and signalperson basics',
    fullTitle:
      'Rigging and Signalperson Basics – Keeping Loads Under Control',
    purpose:
      'Prevent dropped loads and line-of-fire injuries by tightening rigging practices and clearly defining signalperson duties.',
    openingStory: {
      heading: 'Field case',
      caseTitle: 'Load slips from improperly choked slings',
      body:
        'A steel beam was lifted using two choker hitches placed too close together. As the crane slewed, the beam rolled, the slings slipped, and the beam dropped several feet, narrowly missing workers guiding the load by hand.',
      lesson:
        'Rigging is engineering done in the field. Poor hitch choice or sling placement can turn a routine pick into a near-miss or fatality.',
    },
    keyFactsAndReferences: [
      'Rigging hardware and slings must be rated, inspected, and used within capacity.',
      'Signalpersons must be qualified and use standardized signals.',
    ],
    sections: [
      {
        id: 'rigging_basics',
        title: 'Rigging basics to respect',
        bullets: [
          'Use appropriate slings (wire rope, synthetic, chain) for the load and environment.',
          'Check tags for capacity and remove damaged slings from service.',
          'Choose hitches (vertical, choker, basket) that control load balance.',
        ],
      },
      {
        id: 'signalperson',
        title: 'Signalperson responsibilities',
        bullets: [
          'Maintain line-of-sight with operator or use reliable radios.',
          'Use agreed, standardized hand signals.',
          'Stop the lift immediately if communication is lost.',
        ],
      },
      {
        id: 'no_hands',
        title: 'Hands-off and exclusion zones',
        bullets: [
          'Use tag lines instead of hands on the load when possible.',
          'Keep workers out from under suspended loads.',
          'Stop and re-rig if the load starts to spin, roll, or behave unpredictably.',
        ],
      },
    ],
    crewDiscussion: [
      'Who is qualified to rig and signal on this project?',
      'Do we have any slings or hardware in use today that should be removed?',
      'How do we keep helpers and other trades out of the load path?',
    ],
    tags: ['Rigging', 'Signalperson', 'Dropped loads'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 43),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Excavations and trenching',
    fullTitle:
      'Excavations and Trenching – Soil, Shoring, and Safe Access',
    purpose:
      'Prevent cave-ins, engulfment, and struck-by incidents in and around excavations.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Worker buried in unshored trench collapse',
      body:
        'A crew hand-dug a utility tie-in in a five-foot-deep trench with near-vertical sides. The soil appeared dry and “hard.” As a worker knelt to connect piping, one wall suddenly collapsed, burying him to the chest and pinning his legs. He survived but suffered permanently damaged knees and back.',
      lesson:
        'Soil that looks stable can fail without warning. Sloping, shoring, or shielding are not optional once depth and conditions require protection.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926 Subpart P covers excavations.',
      'Cave-ins are a leading cause of fatalities in trench work.',
      'Safe access, spoil placement, and inspection by a competent person are required.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Key trench hazards',
        bullets: [
          'Cave-ins from unstable or previously disturbed soil.',
          'Spoil piles or equipment too close to the edge adding load.',
          'Water, utilities, and underground structures weakening walls.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and protection',
        bullets: [
          'Use sloping, benching, shoring, or trench boxes as required.',
          'Keep spoil and equipment at least 2 feet back from the edge.',
          'Provide ladders or ramps for access in trenches 4 feet deep or more.',
        ],
      },
      {
        id: 'competent_person',
        title: 'Competent person and inspections',
        bullets: [
          'Designate a competent person to classify soil and inspect trenches.',
          'Inspect at the start of each shift and after rain or changes.',
          'Stop work and clear the trench if any signs of distress appear.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are we digging today, and who is the competent person?',
      'Do our current trenches have proper protection and access?',
      'What signs of soil distress should everyone watch for?',
    ],
    tags: ['Excavations', 'Trenching', 'Cave-ins'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 44),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Silica dust – cutting and grinding',
    fullTitle:
      'Silica Dust – Cutting, Grinding, and Drilling Concrete and Masonry',
    purpose:
      'Prevent lung disease and long-term health damage from respirable crystalline silica on the jobsite.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Long-time finisher diagnosed with silicosis',
      body:
        'A concrete finisher who spent decades dry-cutting joints and grinding edges without consistent dust control developed severe shortness of breath. He was later diagnosed with silicosis and could no longer work or climb stairs without stopping to breathe.',
      lesson:
        'Silica exposure builds up over years. Every uncontrolled cut or grind today adds to tomorrow’s disease risk.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926.1153 addresses respirable crystalline silica in construction.',
      'Dry cutting and grinding concrete without controls can generate extreme dust levels.',
      'Controls include water delivery systems, shrouds, and HEPA vacuums.',
    ],
    sections: [
      {
        id: 'where_silica',
        title: 'Where silica shows up on site',
        bullets: [
          'Cutting, grinding, or drilling concrete, block, and masonry.',
          'Demolition of concrete structures and slabs.',
          'Chipping, jackhammering, and concrete sawing indoors.',
        ],
      },
      {
        id: 'controls',
        title: 'Dust control and protection',
        bullets: [
          'Use wet methods or tools with integrated water delivery.',
          'Use shrouds and HEPA-filter vacuums on saws and grinders.',
          'Wear appropriate respirators when required by the exposure plan.',
        ],
      },
      {
        id: 'work_practices',
        title: 'Work practices that reduce exposure',
        bullets: [
          'Position yourself upwind and out of the heaviest dust cloud.',
          'Limit dry sweeping; use wet cleanup or HEPA vacuums.',
          'Follow the company’s written exposure control plan.',
        ],
      },
    ],
    crewDiscussion: [
      'What silica-generating tasks are planned today?',
      'Do we have the right controls and respirators available?',
      'How can we set up work so bystanders do not “eat” dust all day?',
    ],
    tags: ['Silica', 'Respiratory', 'Dust control'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 45),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Welding, cutting, and hot work',
    fullTitle:
      'Welding, Cutting, and Hot Work – Fire, Fumes, and Eye Protection',
    purpose:
      'Manage fire, explosion, and fume hazards from welding, cutting, and hot work activities.',
    openingStory: {
      heading: 'Field case',
      caseTitle: 'Hot slag ignites hidden combustibles behind wall',
      body:
        'A worker used a torch to cut steel near an existing framed wall. No fire watch was assigned, and no one checked the other side. Hot slag dropped into a hidden void with stored cardboard, smoldered, and ignited a fire 30 minutes after the crew left for lunch.',
      lesson:
        'Hot work can start fires where you cannot see them. Shields, fire watch, and housekeeping matter as much as PPE.',
    },
    keyFactsAndReferences: [
      'Hot work permits and fire watches are standard controls in many facilities.',
      'Welding fumes can contain metal oxides and other harmful substances.',
      'Eye and face protection must match the process (shade, impact, and splash).',
    ],
    sections: [
      {
        id: 'fire_control',
        title: 'Fire control around hot work',
        bullets: [
          'Remove or shield combustibles within the work radius.',
          'Use fire-resistant blankets or curtains where needed.',
          'Assign a fire watch during and after work, per policy.',
        ],
      },
      {
        id: 'fumes',
        title: 'Fumes and ventilation',
        bullets: [
          'Use local exhaust or general ventilation in enclosed areas.',
          'Know when respiratory protection is required.',
          'Avoid welding on painted, coated, or unknown metals without evaluation.',
        ],
      },
      {
        id: 'ppe',
        title: 'PPE and body protection',
        bullets: [
          'Wear proper shade lenses for process and amperage.',
          'Use gloves, sleeves, and clothing that resist sparks and heat.',
          'Protect bystanders from arc flash and flying sparks.',
        ],
      },
    ],
    crewDiscussion: [
      'Where is hot work happening on site today?',
      'Do we have a clear plan for fire watch and post-work checks?',
      'How do we keep non-welders from breathing fumes or catching sparks?',
    ],
    tags: ['Hot work', 'Welding', 'Fire prevention'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 46),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Concrete formwork and shoring',
    fullTitle:
      'Concrete Formwork and Shoring – Stability, Pressures, and Stripping',
    purpose:
      'Prevent formwork blowouts and shoring failures by respecting loads, cure times, and engineering requirements.',
    openingStory: {
      heading: 'Field case',
      caseTitle: 'Deck formwork collapses during pour',
      body:
        'During a large elevated slab pour, crews noticed some shoring posts slightly out of plumb but continued placing concrete. As the load increased, a bay of shoring buckled and the deck sagged, sending workers and fresh concrete to the floor below.',
      lesson:
        'Formwork and shoring are temporary structures that must be built and inspected like permanent ones. Small misalignments can become catastrophic under load.',
    },
    keyFactsAndReferences: [
      'Formwork must be designed, erected, supported, and maintained to safely support all loads.',
      'Stripping time and reshoring must follow engineering or manufacturer guidance.',
    ],
    sections: [
      {
        id: 'pre_pour',
        title: 'Before the pour',
        bullets: [
          'Verify shoring layout matches plans or standard designs.',
          'Check posts and frames for plumb, bracing, and proper bearing.',
          'Confirm hardware (clips, wedges, hangers) is correctly installed.',
        ],
      },
      {
        id: 'during_pour',
        title: 'During the pour',
        bullets: [
          'Place concrete in lifts and maintain balanced loading.',
          'Watch for unusual sounds, deflection, or movement.',
          'Stop the pour immediately if any instability is suspected.',
        ],
      },
      {
        id: 'stripping',
        title: 'Stripping and reshoring',
        bullets: [
          'Strip only when concrete has reached required strength.',
          'Follow reshoring plans; do not remove “extra” posts on your own.',
          'Keep non-essential personnel out from under heavily loaded decks.',
        ],
      },
    ],
    crewDiscussion: [
      'What concrete pours or formwork activities are scheduled this week?',
      'Who is responsible for inspecting shoring and hardware before pours?',
      'What is our plan if we see deflection or hear cracking during a pour?',
    ],
    tags: ['Formwork', 'Shoring', 'Concrete'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 47),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Roofing work and edges',
    fullTitle:
      'Roofing Work – Edges, Openings, and Material Handling',
    purpose:
      'Prevent falls and material blow-offs during roofing work through better edge protection and housekeeping.',
    openingStory: {
      heading: 'Field case',
      caseTitle: 'Roofer steps backward into unguarded skylight',
      body:
        'While rolling out roofing membrane, a roofer walked backward to straighten a wrinkle and stepped into an unguarded skylight opening. He fell to the floor below and suffered severe injuries. The crew had focused on the perimeter edge but had not guarded the skylights.',
      lesson:
        'Roof edges and openings are equal fall hazards. Guardrails, covers, and warning lines must work together, not in isolation.',
    },
    keyFactsAndReferences: [
      'Fall protection is typically required at 6 feet or more on roofs unless specific exceptions apply.',
      'Skylights and roof openings must be guarded or covered.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Roof-specific hazards',
        bullets: [
          'Unprotected edges, parapet gaps, and roof hatches.',
          'Skylights, curb openings, and fragile roof sections.',
          'Loose materials that can blow or roll toward edges.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Install guardrails, covers, or warning lines per plan.',
          'Tie off when required and verify anchor points.',
          'Stage materials away from edges and secure in windy conditions.',
        ],
      },
      {
        id: 'weather',
        title: 'Weather and housekeeping',
        bullets: [
          'Watch for slick membranes, frost, or rain making surfaces slippery.',
          'Stop work when wind makes handling large sheets or panels unsafe.',
          'Keep walk paths clear to reduce trip hazards near edges.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our active roof edges and openings today?',
      'Do we have enough anchors, lines, or guardrails for the planned work?',
      'How do we respond when wind suddenly picks up during a lift or sheet install?',
    ],
    tags: ['Roofing', 'Falls', 'Skylights'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 48),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Temporary power, cords, and panels',
    fullTitle:
      'Temporary Power, Cords, and Panels – Shock and Fire Prevention',
    purpose:
      'Prevent electrical shocks, burns, and fires from temporary power systems and extension cords.',
    openingStory: {
      heading: 'Field case',
      caseTitle: 'Worker shocked by damaged cord in wet area',
      body:
        'A worker used a portable saw connected to a long extension cord that had multiple taped splices. The cord lay in a wet area near a washdown station. When he picked it up with wet gloves, he received an electrical shock and collapsed. The breaker did not trip immediately.',
      lesson:
        'Damaged cords and wet environments are a bad mix. GFCI protection and cord inspection are basic life-protection steps.',
    },
    keyFactsAndReferences: [
      'Temporary wiring must meet OSHA and NEC requirements for construction sites.',
      'GFCIs are required for many 120-volt, cord-and-plug tools in construction.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Common temporary power hazards',
        bullets: [
          'Damaged cords, missing grounds, or taped splices.',
          'Overloaded multi-taps and daisy-chained cords.',
          'Open panel covers or exposed live parts.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and good practices',
        bullets: [
          'Inspect cords daily; remove damaged ones from service.',
          'Use GFCIs and test them regularly.',
          'Keep cords off wet surfaces and away from sharp edges.',
          'Keep panel doors closed and labeled; only qualified persons open live panels.',
        ],
      },
      {
        id: 'planning',
        title: 'Planning power distribution',
        bullets: [
          'Provide enough circuits and receptacles to avoid overloads.',
          'Use proper cable ramps or overhead routes in traffic areas.',
          'Coordinate with electricians for any temporary changes.',
        ],
      },
    ],
    crewDiscussion: [
      'What condition are our cords and temporary panels in today?',
      'Where are we most likely to have cords in wet or high-traffic areas?',
      'Who has the authority to tag and remove unsafe electrical gear?',
    ],
    tags: ['Temporary power', 'Electric shock', 'GFCI'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 49),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Heat stress, cold stress, and hydration',
    fullTitle:
      'Heat and Cold Stress – Hydration, Clothing, and Work-Rest Cycles',
    purpose:
      'Prevent heat illness and cold-related injuries by managing hydration, clothing, and workload in extreme conditions.',
    openingStory: {
      heading: 'Field case',
      caseTitle: 'Crew leader collapses from heat exhaustion on roof',
      body:
        'On a humid summer afternoon, a crew leader pushed to finish roof work before a storm. He had skipped breaks, drank mostly energy drinks, and began to feel dizzy. He collapsed and required IV fluids and hospital monitoring for heat exhaustion.',
      lesson:
        'Toughness does not stop heat illness. Planning breaks, shade, and hydration is a leadership responsibility, not a personal preference.',
    },
    keyFactsAndReferences: [
      'Heat illness can progress quickly from cramps to exhaustion to heat stroke.',
      'Cold stress can cause frostbite and hypothermia, especially with wind and wet clothing.',
    ],
    sections: [
      {
        id: 'heat_signs',
        title: 'Signs of heat and cold stress',
        bullets: [
          'Heat: heavy sweating, dizziness, headache, confusion.',
          'Cold: numbness, shivering, clumsy movements, slurred speech.',
          'Workers may under-report symptoms to “push through.”',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Provide shade, cool water, and scheduled breaks in hot weather.',
          'Layer clothing and provide wind/water protection in cold.',
          'Rotate heavy tasks and adjust pace on extreme days.',
        ],
      },
      {
        id: 'crew_checks',
        title: 'Crew checks and buddy system',
        bullets: [
          'Supervisors watch for early signs and intervene.',
          'Pair workers to check on each other periodically.',
          'Encourage speaking up early—no penalty for asking for a break when conditions are severe.',
        ],
      },
    ],
    crewDiscussion: [
      'What are today’s weather risks: heat, cold, wind, or a mix?',
      'Where can crews cool down or warm up on this project?',
      'How do we make it normal—not weak—to speak up about heat or cold symptoms?',
    ],
    tags: ['Heat stress', 'Cold stress', 'Weather'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 50),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Fatigue, focus, and decision-making',
    fullTitle:
      'Fatigue, Focus, and Decision-Making – The Human Side of Safety',
    purpose:
      'Reduce errors, shortcuts, and incidents linked to fatigue, distraction, and stress on the job.',
    openingStory: {
      heading: 'Field case',
      caseTitle: 'Night-shift operator backs over barrier after long week',
      body:
        'After multiple 12-hour night shifts, an equipment operator misjudged distance while backing near a barrier. He clipped the edge, damaging equipment and narrowly missing a coworker walking nearby. He later admitted he was exhausted and had “zoned out” at the end of the shift.',
      lesson:
        'Fatigue quietly erodes judgment, reaction time, and attention. Safe decisions require a rested brain, not just a strong work ethic.',
    },
    keyFactsAndReferences: [
      'Long hours, shift work, and stress increase error rates and incident risk.',
      'Distraction from phones, noise, or personal issues can break situational awareness.',
    ],
    sections: [
      {
        id: 'risks',
        title: 'How fatigue and distraction show up',
        bullets: [
          'Forgetting steps in routine tasks.',
          'Missing obvious hazards or alarms.',
          'Increasing reliance on “autopilot” instead of double-checks.',
        ],
      },
      {
        id: 'controls',
        title: 'Practical controls on site',
        bullets: [
          'Rotate high-focus tasks when possible.',
          'Limit non-essential phone use in active work zones.',
          'Use pre-task huddles to reset focus at key points in the day.',
        ],
      },
      {
        id: 'speak_up',
        title: 'Making it safe to speak up',
        bullets: [
          'Encourage workers to say something if they feel too tired to do a high-risk task safely.',
          'Supervisors lead by example by taking breaks and not glorifying exhaustion.',
          'Debrief close calls honestly to see where fatigue played a role.',
        ],
      },
    ],
    crewDiscussion: [
      'How many hours and how many days in a row have you worked this week?',
      'Where does fatigue show up most on this project—equipment, heights, or detail work?',
      'What can we change today to reduce tired-brain mistakes?',
    ],
    tags: ['Fatigue', 'Human factors', 'Safety culture'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 51),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'New workers and mentoring',
    fullTitle:
      'New Workers and Mentoring – Bringing People Home Safe from Day One',
    purpose:
      'Protect new and short-service workers by pairing them with experienced mentors and giving clear expectations from day one.',
    openingStory: {
      heading: 'Field case',
      caseTitle: 'New hire injured on first week by unknown hazard',
      body:
        'A new laborer on a large project was assigned to help near a material hoist. He had a brief orientation but no specific mentoring. While stacking materials, he stepped into the hoist travel path just as a load descended, striking his shoulder and head.',
      lesson:
        'The first days and weeks on a site are the most dangerous for new workers. They do not yet know the “unwritten rules” or hazard patterns.',
    },
    keyFactsAndReferences: [
      'Short-service workers often have higher incident rates than experienced workers.',
      'Structured orientation and mentoring reduce early injuries.',
    ],
    sections: [
      {
        id: 'risks',
        title: 'Why new workers are at risk',
        bullets: [
          'Unfamiliar with site layout, traffic, and routines.',
          'Less comfortable speaking up or saying “I don’t know.”',
          'May copy shortcuts they see instead of best practices.',
        ],
      },
      {
        id: 'mentoring',
        title: 'Mentoring and supervision',
        bullets: [
          'Pair new workers with experienced, safety-minded mentors.',
          'Keep new workers away from highest-risk tasks until trained.',
          'Check in frequently during the first days and weeks.',
        ],
      },
      {
        id: 'orientation',
        title: 'Orientation and expectations',
        bullets: [
          'Explain critical rules: fall protection, equipment exclusion zones, PPE.',
          'Walk the site and physically show high-hazard areas.',
          'Make it clear that questions and stop-work calls are welcome.',
        ],
      },
    ],
    crewDiscussion: [
      'Who on this crew is newest to the site or trade?',
      'What hazards would be hardest for a new person to recognize here?',
      'How can experienced workers make it easier for new people to learn safely?',
    ],
    tags: ['New workers', 'Training', 'Mentoring'],
  },
];
