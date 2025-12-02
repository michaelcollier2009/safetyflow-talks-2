import type { TrainingTemplate, SafetyFocus } from '../trainingTypes';

const FOCUS: SafetyFocus = 'MSHA';

const makeMshaPrimaryId = (n: number): string =>
  `msha_primary_${String(n).padStart(2, '0')}`;

export const MSHA_PRIMARY_BATCH2: TrainingTemplate[] = [
  {
    id: makeMshaPrimaryId(11),
    focus: FOCUS,
    shortTitle: 'Electrical safety in mines and plants',
    fullTitle:
      'Electrical Safety in Mines and Processing Plants – MSHA',
    purpose:
      'Prevent shocks, arc flashes, and electrical fires by tightening basic electrical safety around substations, MCCs, trailing cables, and portable tools.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Electrician burned during troubleshooting',
      body:
        'A mine electrician opened an energized motor control center bucket to troubleshoot a conveyor problem. He was not wearing arc-rated PPE, and a fault in the circuit caused an arc flash, burning his hands and face.',
      lesson:
        'Electricity does not give second chances. If circuits are not de-energized and PPE is not right, a “quick check” can turn into a life-changing injury.',
    },
    keyFactsAndReferences: [
      'MSHA rules require electrical work to be performed by qualified persons.',
      'De-energizing, locking out, and testing are primary controls for most tasks.',
      'Arc-rated PPE and insulated tools are critical when exposure cannot be eliminated.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where electrical hazards show up',
        bullets: [
          'Open MCC buckets, junction boxes, and control panels.',
          'Damaged cords, plugs, and trailing cables.',
          'Improvised repairs or bypassed interlocks on equipment.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'De-energize, lock out, and verify zero energy where possible.',
          'Keep covers closed on energized equipment; no “live work” for convenience.',
          'Remove damaged cords and cables from service immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are you most likely to see exposed electrical parts or damaged cords on this site?',
      'Do we always de-energize first, or do “quick checks” sneak in?',
    ],
    tags: ['MSHA', 'Electrical', 'Arc flash', 'Lockout'],
  },
  {
    id: makeMshaPrimaryId(12),
    focus: FOCUS,
    shortTitle: 'Trailing cables and power centers',
    fullTitle:
      'Trailing Cables, Power Centers, and Grounding – MSHA',
    purpose:
      'Prevent shocks, fires, and equipment damage by improving inspections and handling of trailing cables and power centers.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Cable insulation damaged by equipment traffic',
      body:
        'A trailing cable was regularly run across a busy traffic path. Over time, heavy equipment rolled over it, crushing the jacket and exposing conductors.',
      lesson:
        'Cables are not designed to be speed bumps. Once insulation is compromised, the next step is often a shock, arc, or fire.',
    },
    keyFactsAndReferences: [
      'MSHA requires trailing cables to be properly protected, grounded, and maintained.',
      'Cable damage often occurs at pinch points, sharp corners, and crossing points.',
      'Ground-fault and ground-check systems provide critical protection.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Key cable hazard locations',
        bullets: [
          'Where cables cross roads, rails, or haul routes.',
          'Near corners, doors, and equipment where they are pinched or dragged.',
          'At splices, connectors, and couplers that see frequent handling.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Route and hang cables to avoid traffic and pinch points.',
          'Inspect cables regularly for cuts, flat spots, and exposed conductors.',
          'Remove and repair damaged cables instead of taping over defects.',
        ],
      },
    ],
    crewDiscussion: [
      'Which cable runs on this property worry you the most today?',
      'Do we have crossing protections and hangers where they are needed?',
    ],
    tags: ['MSHA', 'Trailing cables', 'Grounding', 'Power centers'],
  },
  {
    id: makeMshaPrimaryId(13),
    focus: FOCUS,
    shortTitle: 'Bins, hoppers, silos, and chutes',
    fullTitle:
      'Bins, Hoppers, Silos, and Chutes – Engulfment and Blockage Hazards – MSHA',
    purpose:
      'Prevent engulfment, entrapment, and unexpected releases of material from bins, hoppers, silos, and chutes.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Miner engulfed while trying to clear bridge in bin',
      body:
        'A miner entered a material bin to break up a bridge of product. The remaining material suddenly let go, engulfing him and causing a fatality.',
      lesson:
        'Free-flowing material can behave like water. You cannot outrun an avalanche inside a bin.',
    },
    keyFactsAndReferences: [
      'MSHA requires safe procedures for entering and working on bins, silos, and tanks.',
      'Engulfment can occur when bridged or hung-up material suddenly releases.',
      'Lockout, tagging, and fall protection are frequently required.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where bin hazards appear',
        bullets: [
          'Bridged or rat-holed material that looks stable but is not.',
          'Chutes and gates that can suddenly open or clear.',
          'Overhead buildup that can break loose without warning.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Lock out feeding and discharge equipment before unblocking.',
          'Use mechanical means from outside the bin whenever possible.',
          'Treat any entry into a bin, silo, or tank as a high-risk task with a permit-level approach.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we routinely fight plugged bins or chutes on this site?',
      'Do our procedures keep people out of the line of fire when material breaks loose?',
    ],
    tags: ['MSHA', 'Engulfment', 'Bins', 'Hoppers', 'Silos'],
  },
  {
    id: makeMshaPrimaryId(14),
    focus: FOCUS,
    shortTitle: 'Working around water, ponds, and slurry',
    fullTitle:
      'Working Around Water, Ponds, and Slurry Pits – MSHA',
    purpose:
      'Prevent drownings, equipment submersion, and slope failures around water impoundments, settling ponds, and slurry pits.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Dozer breaks through soft ground near pond',
      body:
        'A dozer worked along the edge of a settling pond pushing material. The ground near the water was softer than expected, and the machine broke through, partially submerging the cab.',
      lesson:
        'The ground near water is not as solid as it looks. If equipment is allowed too close, the first sign of a problem can be the machine sinking.',
    },
    keyFactsAndReferences: [
      'MSHA standards address dams, impoundments, and working around water.',
      'Soft ground, hidden voids, and unstable slopes increase risk near water.',
      'Personal flotation and rescue plans may be required in some operations.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Water-related mining hazards',
        bullets: [
          'Soft or undermined ground at the edge of ponds or pits.',
          'Steep or eroded banks around impoundments.',
          'Night work or low visibility near water surfaces.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Set and enforce stand-off distances for equipment near water.',
          'Inspect banks, dams, and spillways for erosion or damage.',
          'Have rescue equipment and plans ready where people regularly work near water.',
        ],
      },
    ],
    crewDiscussion: [
      'Which ponds or water areas on our site deserve extra respect right now?',
      'Are stand-off lines and berms clearly marked and followed?',
    ],
    tags: ['MSHA', 'Water hazards', 'Impoundments', 'Slurry'],
  },
  {
    id: makeMshaPrimaryId(15),
    focus: FOCUS,
    shortTitle: 'Shops, welding, and maintenance safety',
    fullTitle:
      'Shops, Welding, and Maintenance Safety in Mines – MSHA',
    purpose:
      'Reduce injuries in shops and maintenance areas from lifting, welding, grinding, and equipment repairs.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Mechanic injured when component slips from jack',
      body:
        'In a shop, a mechanic supported a heavy component with a single jack and wood blocking. The load shifted and fell, injuring his leg.',
      lesson:
        'Shops seem controlled, but gravity and stored energy are still waiting. Improvised supports are not the same as proper stands and rigging.',
    },
    keyFactsAndReferences: [
      'MSHA citations often involve shop housekeeping, lifting, and guarding issues.',
      'Hot work hazards include fire, fumes, and eye injuries.',
      'Ergonomic injuries are common when lifting or handling heavy parts.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Common shop hazard zones',
        bullets: [
          'Improvised supports under heavy components.',
          'Welding and grinding areas with poor shielding or ventilation.',
          'Cluttered floors and tangled cords around workbenches.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use rated stands, cribbing, and lifting equipment—not makeshift supports.',
          'Wear proper eye and face protection for welding and grinding.',
          'Keep shop floors clear and spills cleaned up promptly.',
        ],
      },
    ],
    crewDiscussion: [
      'What shop habits bother you the most from a safety perspective?',
      'Do we have the right lifting and support gear for the work we actually do?',
    ],
    tags: ['MSHA', 'Shops', 'Maintenance', 'Welding'],
  },
  {
    id: makeMshaPrimaryId(16),
    focus: FOCUS,
    shortTitle: 'Rigging, cranes, and lifting in plants',
    fullTitle:
      'Rigging, Cranes, and Lifting Operations in Mining Plants – MSHA',
    purpose:
      'Prevent dropped loads and struck-by incidents during lifting operations with cranes, hoists, and mobile equipment in plants and shops.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Load slips from improperly sized sling',
      body:
        'A plant crew used slings that were undersized and poorly choked around a large motor. The sling slipped and the load dropped, damaging equipment and narrowly missing a worker.',
      lesson:
        'Loads do not negotiate with physics. If capacity, angle, and rigging methods are not right, gravity will win.',
    },
    keyFactsAndReferences: [
      'Rigging hardware must be rated, inspected, and used within capacity.',
      'Load weight, center of gravity, and sling angle determine safe configuration.',
      'Communication between operator and rigger is critical.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Rigging hazard examples',
        bullets: [
          'Unknown load weights or centers of gravity.',
          'Damaged slings, hooks, or shackles with visible wear.',
          'People standing under or near suspended loads.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Inspect rigging before each use; remove damaged hardware from service.',
          'Calculate or verify load weight and sling configuration.',
          'Clear the fall zone and keep people out from under suspended loads.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we perform the most critical lifts on this property?',
      'Do we have a clear process for planning and reviewing those lifts?',
    ],
    tags: ['MSHA', 'Rigging', 'Cranes', 'Lifting'],
  },
  {
    id: makeMshaPrimaryId(17),
    focus: FOCUS,
    shortTitle: 'Contractor safety on mine property',
    fullTitle:
      'Contractor Safety Management on Mine Property – MSHA',
    purpose:
      'Ensure contractors working on mine property understand site hazards, rules, and expectations so their work does not create new risks.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Contractor injured while bypassing site procedures',
      body:
        'A contractor crew arrived to perform construction near an active plant. They were unfamiliar with the mine’s traffic plan and lockout expectations, and one worker was injured crossing a haul route without radio contact.',
      lesson:
        'Bringing in contractors brings in outside habits. If we do not align them to our rules, they will bring their own.',
    },
    keyFactsAndReferences: [
      'MSHA holds mine operators and contractors responsible for safety on site.',
      'Orientation, communication, and supervision must cover site-specific hazards.',
      'Contractors often work around unfamiliar equipment and traffic patterns.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Contractor risk points',
        bullets: [
          'Unfamiliarity with haul roads and traffic patterns.',
          'Different company practices for lockout, PPE, or hot work.',
          'Language barriers or incomplete orientation.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Provide clear orientation before work starts, not during the first emergency.',
          'Assign a point of contact for contractor coordination.',
          'Hold contractors to the same or higher standards as in-house crews.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are contractors working on our property right now?',
      'Do they clearly understand the hazards and rules in those areas?',
    ],
    tags: ['MSHA', 'Contractors', 'Site rules'],
  },
  {
    id: makeMshaPrimaryId(18),
    focus: FOCUS,
    shortTitle: 'PPE for miners – matching gear to hazards',
    fullTitle:
      'Personal Protective Equipment for Miners – Matching Gear to Hazards – MSHA',
    purpose:
      'Prevent head, eye, hand, and hearing injuries by selecting and using the right PPE for mining tasks.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Eye injury from flying metal fragment',
      body:
        'A mechanic used a hammer and punch on a seized pin without eye protection. A fragment of metal struck his eye, causing permanent vision loss on one side.',
      lesson:
        'In a mine, there is always another piece of PPE in the truck or locker. There is not another eye or finger in your back pocket.',
    },
    keyFactsAndReferences: [
      'PPE is a last line of defense, not a replacement for engineering controls.',
      'Common mining PPE includes hard hats, safety glasses, gloves, hearing protection, and high-visibility garments.',
      'Fit and condition matter as much as simply having the gear.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'High-risk tasks for PPE failure',
        bullets: [
          'Grinding, chipping, or hammering metal or rock.',
          'Working near mobile equipment with poor visibility.',
          'High-noise areas around crushers, mills, and drills.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Match PPE type and rating to the task (impact, chemical, noise).',
          'Replace damaged or worn PPE promptly.',
          'Keep high-visibility gear clean enough to actually be visible.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are we most likely to see shortcuts on PPE at this operation?',
      'Do new miners get specific guidance on PPE for their tasks, not just a generic list?',
    ],
    tags: ['MSHA', 'PPE', 'Head protection', 'Eye protection', 'Hearing'],
  },
  {
    id: makeMshaPrimaryId(19),
    focus: FOCUS,
    shortTitle: 'Fatigue, long shifts, and human performance',
    fullTitle:
      'Fatigue, Long Shifts, and Human Performance in Mining – MSHA',
    purpose:
      'Reduce fatigue-related mistakes and incidents during long shifts, night work, and extended operations.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Drowsy haul truck operator drifts off road',
      body:
        'A haul truck operator on a long night shift drifted toward the berm while momentarily dozing. The truck hit the berm hard and narrowly avoided going over the edge.',
      lesson:
        'Fatigue is not a character flaw. It is a physical state that changes how your brain and body work behind the wheel.',
    },
    keyFactsAndReferences: [
      'Long shifts, rotating schedules, and night work increase fatigue risk.',
      'Fatigue slows reaction time and decision-making similar to alcohol impairment.',
      'Breaks, sleep habits, and workload balancing are key controls.',
    ],
    sections: [
      {
        id: 'signs',
        title: 'Signs of fatigue in miners',
        bullets: [
          'Heavy eyelids, zoning out, or “missing” parts of a trip.',
          'Irritability, poor focus, or repeated small mistakes.',
          'Increased reliance on caffeine just to function.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use breaks to actually rest, hydrate, and move—not just check your phone.',
          'Speak up if you are too tired to operate safely.',
          'Supervisors watch for patterns of fatigue and adjust staffing and schedules where possible.',
        ],
      },
    ],
    crewDiscussion: [
      'Which tasks are most dangerous when someone is tired on our site?',
      'Do we have a real plan for speaking up about fatigue without being punished?',
    ],
    tags: ['MSHA', 'Fatigue', 'Human performance'],
  },
  {
    id: makeMshaPrimaryId(20),
    focus: FOCUS,
    shortTitle: 'Radios, mine phones, and communication discipline',
    fullTitle:
      'Radios, Mine Phones, and Communication Discipline – MSHA',
    purpose:
      'Improve safety-critical communication using radios, mine phones, and paging systems underground and on surface operations.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Critical message lost in casual radio chatter',
      body:
        'During a busy shift, a dispatcher tried to warn a truck operator about a hazard ahead. The radio was full of casual conversation, and the warning had to be repeated several times before it was understood.',
      lesson:
        'When radios are treated like social media, critical messages fight for space. In a mine, the airwaves are a lifeline, not a group chat.',
    },
    keyFactsAndReferences: [
      'Reliable communication is essential during haulage, blasting, and emergencies.',
      'Excessive or unclear radio traffic can delay life-saving messages.',
      'Standard call signs and message formats reduce confusion.',
    ],
    sections: [
      {
        id: 'basics',
        title: 'Communication basics',
        bullets: [
          'Keep radio traffic clear, brief, and work-related.',
          'Identify who you are calling and who you are.',
          'Repeat critical information back to confirm understanding.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Use agreed call signs and channels.',
          'Limit casual chatter, especially during busy periods or emergencies.',
          'Report non-functional radios or phones immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Is our current radio use disciplined enough for an emergency?',
      'Do new miners quickly learn our radio etiquette and call signs?',
    ],
    tags: ['MSHA', 'Radios', 'Communication', 'Emergency response'],
  },
];
