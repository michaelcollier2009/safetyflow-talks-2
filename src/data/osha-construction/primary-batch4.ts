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
 * Batch #4: topics 31–40 (indices 30–39 reserved for this batch)
 */

export const OSHA_CONSTRUCTION_PRIMARY_BATCH4: TrainingTemplate[] = [
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 30),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Mobile equipment and spotters',
    fullTitle:
      'Mobile Equipment, Spotters, and Blind Spots – OSHA Construction',
    purpose:
      'Prevent runovers, backovers, and pinch incidents from trucks, loaders, and other mobile equipment by tightening spotter use and traffic control.',
    openingStory: {
      heading: 'Field case',
      caseTitle: 'Laborer struck by backing dump truck in tight laydown',
      body:
        'On a busy morning in the laydown yard, a dump truck backed toward a stockpile while the driver watched mirrors and an onboard camera. A laborer stepped into the blind zone to grab a tool. There was no assigned spotter in the area. The driver never saw him and bumped him to the ground, causing serious leg injuries.',
      lesson:
        'Mirrors and cameras do not replace people staying out of blind spots and using dedicated spotters. If you cannot see the operator, they may not see you.',
    },
    keyFactsAndReferences: [
      'Struck-by incidents with mobile equipment are one of the leading causes of construction fatalities.',
      'Back-up alarms, mirrors, and cameras help, but they do not remove blind spots.',
      'Site traffic plans and trained spotters are key controls in high-traffic areas.',
    ],
    sections: [
      {
        id: 'risk_zones',
        title: 'High-risk zones and conditions',
        bullets: [
          'Tight laydown yards with trucks, forklifts, and pedestrians mixed.',
          'Backing operations near stockpiles, buildings, or noise sources.',
          'Night work or low-visibility conditions (dust, rain, fog).',
          'Areas where subcontractors park and stage without clear routes.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use spotters for backing or tight maneuvers where people may be present.',
          'Spotters maintain eye contact and clear line-of-sight with operators.',
          'Workers stay out of blind spots and never walk behind rolling equipment.',
          'Establish and enforce one-way routes and designated walk paths.',
        ],
      },
      {
        id: 'behavior',
        title: 'Behavior rules everyone owns',
        bullets: [
          'Make eye contact and get acknowledgment before crossing near equipment.',
          'Never assume the operator sees you because you hear an alarm.',
          'If a situation feels sketchy, stop and reset traffic and spotter roles.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are today’s worst mixed-traffic areas on this project?',
      'Do we have enough trained spotters, and are they actually being used?',
      'What change to routes or staging would cut down on close calls?',
    ],
    tags: ['Mobile equipment', 'Spotters', 'Struck-by'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 31),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Aerial lifts and MEWPs',
    fullTitle:
      'Aerial Lifts and MEWPs – Falls, Tipovers, and Contact Hazards – OSHA Construction',
    purpose:
      'Prevent falls, tipovers, and power-line contacts from scissor lifts, boom lifts, and other mobile elevating work platforms (MEWPs).',
    openingStory: {
      heading: 'Field case',
      caseTitle: 'Boom lift basket strikes beam and jolts worker out',
      body:
        'A worker used a boom lift to reach overhead ductwork. He drove at height with the boom extended and did not wear a lanyard. The basket struck a steel beam unexpectedly, and the jolt threw him from the platform to the deck below, causing multiple fractures.',
      lesson:
        'Driving at height, hitting fixed objects, and not tying off are a deadly combination. The basket is not a cage if you are not connected.',
    },
    keyFactsAndReferences: [
      'Many companies require full-body harness and lanyard for boom lifts; some also require it for scissors.',
      'Driving lifts on uneven surfaces or at excessive speed increases tipover risk.',
      'Minimum approach distances to overhead power lines must be respected.',
    ],
    sections: [
      {
        id: 'setup',
        title: 'Setup and surface checks',
        bullets: [
          'Verify ground conditions: no voids, trenches, or soft spots.',
          'Stay within manufacturer limits for slope or grade.',
          'Check guardrails, gates, and entry points for damage.',
        ],
      },
      {
        id: 'operation',
        title: 'Safe operation and tie-off',
        bullets: [
          'Wear required harness and lanyard; tie off to approved anchor in the basket.',
          'Do not climb or sit on guardrails to gain extra reach.',
          'Avoid driving at height when possible; move low, then raise.',
          'Watch for overhead obstructions, beams, and structures.',
        ],
      },
      {
        id: 'power_lines',
        title: 'Overhead power lines and other hazards',
        bullets: [
          'Identify power lines and maintain required clearance distances.',
          'Treat lines as energized unless confirmed otherwise by the utility.',
          'Stop work and re-evaluate if wind, swing, or reach brings you closer than planned.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are lifts being used on this project today?',
      'Do operators and occupants have the right harnesses and know tie-off expectations?',
      'What nearby beams, edges, or lines make those lifts higher risk?',
    ],
    tags: ['Aerial lifts', 'MEWPs', 'Fall protection'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 32),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Structural steel erection',
    fullTitle:
      'Structural Steel Erection – Connectors, Decking, and Fall Control – OSHA Construction',
    purpose:
      'Control falls, dropped objects, and collapse risks during structural steel erection and decking.',
    openingStory: {
      heading: 'Field case',
      caseTitle: 'Connector falls while walking beam without tie-off',
      body:
        'A connector walked a narrow beam to a column connection with no fall protection installed yet. A sudden wind gust and misstep caused him to lose balance and fall several stories. There was no fall plan in place for that sequence of work.',
      lesson:
        'Tradition does not outrank gravity. “Walking the iron” without a tie-off plan is no longer acceptable practice.',
    },
    keyFactsAndReferences: [
      'OSHA 29 CFR 1926 Subpart R covers steel erection.',
      'Controlled decking zones, fall protection triggers, and connector provisions are critical planning elements.',
      'Pre-planning sequences and connection points reduces chaos in the air.',
    ],
    sections: [
      {
        id: 'planning',
        title: 'Planning sequences and fall protection',
        bullets: [
          'Identify tie-off points and install lifelines as early as possible.',
          'Plan sequences so connectors and deckers can stay tied off.',
          'Use controlled decking zones only as allowed and with trained workers.',
        ],
      },
      {
        id: 'dropped_objects',
        title: 'Dropped objects and rigging',
        bullets: [
          'Secure tools and hardware at height to prevent falls.',
          'Use proper rigging for beams and bundles; inspect before each lift.',
          'Clear below-deck areas during critical picks and bolting.',
        ],
      },
      {
        id: 'communication',
        title: 'Communication and roles',
        bullets: [
          'Define who calls picks, who signals, and who is in the drop zone.',
          'Use radios or clear hand signals for crane communication.',
          'Stop work if sequences or connections do not match the plan.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are we erecting steel or decking on this project now or soon?',
      'Do we have a clear plan for tie-off, rigging, and controlled zones?',
      'What would make work at height feel more controlled and less rushed?',
    ],
    tags: ['Steel erection', 'Falls', 'Dropped objects'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 33),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Demolition and hidden hazards',
    fullTitle:
      'Demolition, Renovation, and Hidden Hazards – OSHA Construction',
    purpose:
      'Protect crews during demolition and renovation by managing unknowns: structural stability, utilities, and hazardous materials.',
    openingStory: {
      heading: 'Field case',
      caseTitle: 'Interior wall demo brings down hidden ceiling section',
      body:
        'A small crew began removing an interior masonry wall during a renovation. The wall turned out to be supporting part of the ceiling framing that was not shown on older drawings. As the wall was taken out, a section of ceiling collapsed, narrowly missing workers.',
      lesson:
        'In demolition, you are working on someone else’s mistakes and unknowns. Assuming a wall “isn’t structural” without verification is a gamble.',
    },
    keyFactsAndReferences: [
      'OSHA requires engineering surveys before demolition begins.',
      'Utilities (electric, gas, water) must be located, shut off, or controlled.',
      'Lead, asbestos, and other hazardous materials may be present in older structures.',
    ],
    sections: [
      {
        id: 'survey',
        title: 'Survey and planning',
        bullets: [
          'Perform an engineering survey to assess structural stability.',
          'Verify which walls, beams, and members are load-bearing.',
          'Identify and plan around hazardous materials and debris paths.',
        ],
      },
      {
        id: 'utilities',
        title: 'Utilities and hazardous materials',
        bullets: [
          'Locate and control electrical, gas, water, and sprinkler systems.',
          'Follow regulations and procedures for asbestos, lead, and silica.',
          'Use proper PPE and containment where required.',
        ],
      },
      {
        id: 'work_practices',
        title: 'Work practices and access',
        bullets: [
          'Maintain safe egress routes as demolition progresses.',
          'Do not remove bracing or supports without replacement plans.',
          'Keep only necessary workers in the active demo area.',
        ],
      },
    ],
    crewDiscussion: [
      'What unknowns exist in our current or upcoming demo areas?',
      'Have utilities and structural supports been fully verified?',
      'What would you do if you discovered an unexpected condition mid-demo?',
    ],
    tags: ['Demolition', 'Renovation', 'Hidden hazards'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 34),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Hand and power tools',
    fullTitle:
      'Hand and Power Tools – Guards, GFCIs, and Good Habits – OSHA Construction',
    purpose:
      'Prevent cuts, amputations, shocks, and eye injuries from everyday hand and power tools.',
    openingStory: {
      heading: 'Field case',
      caseTitle: 'Worker cuts fingers on saw with removed guard',
      body:
        'A carpenter removed the lower guard on a circular saw because it “kept hanging up.” While making a quick cut, the saw kicked back and his hand slid forward into the exposed blade, severing fingers.',
      lesson:
        'When guards are removed or disabled, the tool is no longer a safety device—it becomes a bare hazard in your hands.',
    },
    keyFactsAndReferences: [
      'OSHA requires guards on many rotating, cutting, and abrasive tools.',
      'GFCI protection is required for many cord-and-plug power tools outdoors or in damp locations.',
    ],
    sections: [
      {
        id: 'common_risks',
        title: 'Common tool risk points',
        bullets: [
          'Removed or taped-open guards on saws and grinders.',
          'Dull blades or bits that cause binding or kickback.',
          'Damaged cords, missing grounds, or taped splices.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Never bypass or remove guards; tag and remove defective tools.',
          'Use the right blade, disc, or bit for the tool and material.',
          'Keep cords out of water, pinch points, and sharp edges.',
          'Use GFCI protection where required and test regularly.',
        ],
      },
      {
        id: 'behavior',
        title: 'Good habits and mindset',
        bullets: [
          'Secure workpieces instead of holding them by hand near blades.',
          'Maintain a stable stance and two-handed grip when required.',
          'Stop and reassess if a tool starts behaving differently.',
        ],
      },
    ],
    crewDiscussion: [
      'Which tools on this job are most likely to hurt someone if misused?',
      'Do we have any tools in use today that should be tagged out?',
      'What “shortcuts” with tools have become normal that we need to stop?',
    ],
    tags: ['Hand tools', 'Power tools', 'Guards'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 35),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Rebar and impalement protection',
    fullTitle:
      'Rebar and Impalement Protection – Guarding the “Hidden Spears” – OSHA Construction',
    purpose:
      'Prevent impalement injuries from exposed reinforcing steel and similar protrusions.',
    openingStory: {
      heading: 'Field case',
      caseTitle: 'Laborer falls onto uncapped vertical rebar',
      body:
        'While walking across a cluttered deck, a laborer tripped on debris and fell toward an area of vertical rebar dowels. Several bars were uncapped and bent toward the walkway. He was fortunate to escape with deep puncture wounds instead of a fatal impalement.',
      lesson:
        'Exposed rebar near walk paths and work areas turns simple trips into life-threatening events. Guarding and bending are not cosmetic—they are lifesaving.',
    },
    keyFactsAndReferences: [
      'OSHA requires guarding of protruding rebar to prevent impalement where a worker could fall onto it.',
      'Mushroom-style caps or timber coverings are common controls.',
    ],
    sections: [
      {
        id: 'where',
        title: 'Where rebar hazards show up',
        bullets: [
          'Vertical dowels along edges of slabs and walls.',
          'Starter bars in footings, piers, and grade beams.',
          'Protruding anchor bolts or all-thread in walk paths.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Install approved impalement caps or timber coverings before work above begins.',
          'Bend rebar out of fall paths where possible and allowed by design.',
          'Keep housekeeping tight near rebar to reduce trip risks.',
        ],
      },
      {
        id: 'ownership',
        title: 'Ownership and verification',
        bullets: [
          'Assign responsibility for capping and maintaining protections.',
          'Replace missing or damaged caps immediately.',
          'Supervisors and safety staff verify high-traffic areas daily.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we have exposed rebar or similar protrusions on this project today?',
      'Who is responsible for keeping those areas guarded and verified?',
      'What would it take to make our rebar protections “always right” instead of “almost right”?',
    ],
    tags: ['Rebar', 'Impalement', 'Housekeeping'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 36),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Hazard communication and SDS',
    fullTitle:
      'Hazard Communication, Labels, and Safety Data Sheets – OSHA Construction',
    purpose:
      'Prevent chemical-related injuries and illnesses by ensuring workers understand labels, safety data sheets (SDS), and control measures.',
    openingStory: {
      heading: 'Field case',
      caseTitle: 'Painter burned mixing unknown hardener',
      body:
        'A painter mixed a two-part coating using leftover containers with faded labels. He did not review the SDS or wear chemical-resistant gloves. During mixing, the hardener splashed on his hands and forearms, causing chemical burns.',
      lesson:
        'If you do not know what a product is or what it can do to you, you cannot protect yourself. Clear labeling and SDS access are basic safety controls.',
    },
    keyFactsAndReferences: [
      'OSHA’s Hazard Communication Standard (HazCom) requires labels, SDS, and worker training.',
      'The Globally Harmonized System (GHS) uses standardized pictograms and signal words.',
    ],
    sections: [
      {
        id: 'labels',
        title: 'Labels and pictograms',
        bullets: [
          'Check product labels for signal words like “Danger” or “Warning.”',
          'Understand pictograms for flammables, corrosives, toxins, and other hazards.',
          'Never use chemicals from unmarked or relabeled containers.',
        ],
      },
      {
        id: 'sds',
        title: 'Safety Data Sheets and access',
        bullets: [
          'Know where SDS are stored on this project (digital or hard copy).',
          'Review sections on hazards, PPE, and first aid before use.',
          'Supervisors ensure SDS are available for all products on site.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls, PPE, and storage',
        bullets: [
          'Use the recommended gloves, eye/face protection, and respirators.',
          'Store chemicals in appropriate cabinets or areas and away from ignition sources.',
          'Do not mix leftovers or incompatible chemicals in the same container.',
        ],
      },
    ],
    crewDiscussion: [
      'Do you know where to find SDS for the products you use today?',
      'Which products on this site are most likely to burn skin, eyes, or lungs?',
      'What should you do if you find an unmarked or mystery container?',
    ],
    tags: ['Hazard communication', 'SDS', 'Chemicals'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 37),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Fire extinguishers and first response',
    fullTitle:
      'Fire Extinguishers and First Response – Knowing When and How to Use Them – OSHA Construction',
    purpose:
      'Prepare workers to respond correctly to small incipient fires without putting themselves at unnecessary risk.',
    openingStory: {
      heading: 'Field case',
      caseTitle: 'Worker tries to fight growing fire with wrong extinguisher',
      body:
        'A small flammable-liquid spill ignited near a piece of equipment. A worker grabbed the nearest extinguisher without checking the type and struggled to put out the flames. The fire grew, forcing an evacuation and causing more damage than if it had been handled correctly or the area cleared.',
      lesson:
        'Extinguishers only help if you know the type, the PASS method, and when to back away and evacuate instead of “being the hero.”',
    },
    keyFactsAndReferences: [
      'Portable fire extinguishers are for small incipient-stage fires only.',
      'Different classes of extinguishers handle ordinary combustibles, flammable liquids, and electrical fires.',
    ],
    sections: [
      {
        id: 'classes',
        title: 'Extinguisher classes and uses',
        bullets: [
          'Class A – ordinary combustibles (wood, paper).',
          'Class B – flammable liquids (fuel, solvents).',
          'Class C – energized electrical equipment.',
          'Many jobsite units are ABC-rated for multiple hazards.',
        ],
      },
      {
        id: 'pass',
        title: 'Using the PASS method',
        bullets: [
          'Pull the pin.',
          'Aim at the base of the fire.',
          'Squeeze the handle.',
          'Sweep side to side.',
        ],
      },
      {
        id: 'when_to_back_off',
        title: 'When not to fight the fire',
        bullets: [
          'If the fire is spreading rapidly or taller than you are.',
          'If you are unsure of the fuel or extinguisher type.',
          'If you do not have a clear escape route.',
          'In these cases: sound the alarm, evacuate, and call emergency services.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are fire extinguishers located on this project?',
      'Do you know which extinguisher to grab for your main work area?',
      'When would you choose to walk away and evacuate instead of fighting a fire?',
    ],
    tags: ['Fire extinguishers', 'Emergency response', 'Hot work'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 38),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Incident and near-miss reporting',
    fullTitle:
      'Incident and Near-Miss Reporting – Turning Close Calls into Controls – OSHA Construction',
    purpose:
      'Build a culture where injuries, property damage, and near-misses are reported and used to strengthen controls instead of being hidden.',
    openingStory: {
      heading: 'Field case',
      caseTitle: 'Unreported near-miss becomes serious injury a week later',
      body:
        'A worker almost slipped off a ladder that had a worn foot pad. He caught himself, said nothing, and kept working. A week later, another worker used the same ladder, the foot slipped again, and this time the worker fell and broke his arm.',
      lesson:
        'Near-misses are warning shots. When they stay hidden, the same hazard comes back later, often with worse results.',
    },
    keyFactsAndReferences: [
      'OSHA requires recording of certain injuries and illnesses, but companies can choose to track near-misses for prevention.',
      'Strong safety cultures treat near-miss reporting as normal, not as snitching.',
    ],
    sections: [
      {
        id: 'what_to_report',
        title: 'What should be reported',
        bullets: [
          'Injuries and first-aid cases.',
          'Property damage or equipment damage.',
          'Near-misses where someone almost got hurt or something almost failed.',
        ],
      },
      {
        id: 'how_to_report',
        title: 'How to report on this project',
        bullets: [
          'Know who to call or which form/app to use.',
          'Provide simple facts: what happened, where, when, and what could have happened.',
          'Include photos or sketches if allowed and helpful.',
        ],
      },
      {
        id: 'why_it_matters',
        title: 'Why reporting is a strength, not a weakness',
        bullets: [
          'Reports help supervisors fix hazards before someone else is hurt.',
          'Patterns in reports reveal weak controls or training gaps.',
          'No one should be punished for speaking up about hazards or near-misses.',
        ],
      },
    ],
    crewDiscussion: [
      'What keeps people from reporting near-misses on most jobs?',
      'How can we make it easier and more normal to speak up here?',
      'What near-miss have you seen in your career that changed how you work?',
    ],
    tags: ['Near-miss', 'Reporting', 'Safety culture'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'primary', 39),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Caught-in / caught-between hazards',
    fullTitle:
      'Caught-In and Caught-Between Hazards – Focus Four – OSHA Construction',
    purpose:
      'Reduce caught-in and caught-between injuries from equipment, materials, and structures by tightening controls around pinch points and crush zones.',
    openingStory: {
      heading: 'Field case',
      caseTitle: 'Worker pinned between loader and concrete wall',
      body:
        'While helping guide a skid-steer into a tight area, a worker stood between the machine and a concrete wall. The operator moved forward slightly faster than expected, pinning the worker and causing serious chest injuries.',
      lesson:
        'If you stand in a crush zone, you are betting your body on the operator’s perfect control. The safer move is to position yourself where you cannot be trapped.',
    },
    keyFactsAndReferences: [
      'Caught-in/between is one of OSHA’s construction Focus Four hazards.',
      'Common sources include rotating equipment, moving vehicles, and shifting loads.',
    ],
    sections: [
      {
        id: 'common_scenarios',
        title: 'Common caught-in/between scenarios',
        bullets: [
          'Standing between moving equipment and fixed objects.',
          'Reaching into running mixers, belts, or rotating parts.',
          'Working under suspended or poorly supported loads.',
          'Hands near pinch points on formwork, shoring, and doors.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Stay out of crush zones between equipment and structures.',
          'Guard moving parts and keep guards in place.',
          'Support and secure loads before working underneath or between.',
          'Use tools, not hands, to position materials near pinch points.',
        ],
      },
      {
        id: 'communication',
        title: 'Communication and planning',
        bullets: [
          'Plan high-risk moves with clear roles and escape paths.',
          'Use spotters to keep workers out of pinch zones.',
          'Stop work if you see someone in a position where they could be pinned.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are the worst crush or pinch zones on this project today?',
      'Have you ever had a close call getting caught between something?',
      'What practical changes can we make so people are never standing in those zones?',
    ],
    tags: ['Caught-in/between', 'Focus Four', 'Pinch points'],
  },
];
