import type { TrainingTemplate, SafetyFocus } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OSHA_GENERAL_INDUSTRY';

const makeGiSecondaryId = (n: number): string =>
  `osha_gi_secondary_${String(n).padStart(2, '0')}`;

export const OSHA_GENERAL_INDUSTRY_SECONDARY_BATCH3: TrainingTemplate[] = [
  {
    id: makeGiSecondaryId(21),
    focus: FOCUS,
    shortTitle: 'Forklift blind-corner drill',
    fullTitle:
      'Short Drill – Forklift Blind Corners and Pedestrian Awareness – OSHA General Industry',
    purpose:
      'Reinforce slow approach, horn use, and eye contact at blind corners to prevent forklift–pedestrian collisions.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Pedestrian and PIT meet at blind corner',
      body:
        'A pedestrian walking with paperwork stepped into an aisle from behind a pallet stack just as a forklift turned the corner. The operator braked hard and missed the pedestrian by inches. Neither had used their mirrors or slowed enough for conditions.',
      lesson:
        'Blind corners are designed ambush points. Speed, line-of-sight, and habits decide whether it’s a near-miss or a life-changing event.',
    },
    keyFactsAndReferences: [
      'Most forklift–pedestrian incidents occur at intersections and blind corners.',
      'Mirrors and mirrors alone are not enough – speed and horn use matter.',
      'Pedestrians share responsibility: stop, look, and make eye contact.',
    ],
    sections: [
      {
        id: 'field_overview',
        title: 'Today’s blind-corner hot spots',
        bullets: [
          'Intersections with stacked pallets or racks blocking view.',
          'Doorways and tunnel-like aisles near docks or shipping.',
          'Areas where pedestrians exit offices into PIT traffic.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Operators slow, sound the horn, and cover the brake at all blind corners.',
          'Pedestrians stop at aisle edges, look both ways, and wait for acknowledgment.',
          'Report any blocked mirror, broken mirror, or blocked line-of-sight.',
        ],
      },
    ],
    crewDiscussion: [
      'Where is the worst blind corner on your normal route?',
      'What one change would make that corner safer this week?',
    ],
    tags: ['Forklift', 'Blind corners', 'Pedestrians', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(22),
    focus: FOCUS,
    shortTitle: 'Hand safety and glove choices',
    fullTitle:
      'Toolbox Focus – Hand Safety and Glove Selection – OSHA General Industry',
    purpose:
      'Reduce hand injuries by matching gloves to hazards and avoiding line-of-fire pinch points.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Finger crushed while guiding load by hand',
      body:
        'An operator used his bare hand to “steady” a pallet as it entered a rack bay. His finger was caught between the pallet and upright, resulting in a crush injury.',
      lesson:
        'Hands follow habits. If the habit is to guide, catch, or clear with bare hands, pinch-point injuries are only a matter of time.',
    },
    keyFactsAndReferences: [
      'Hand injuries are among the most frequent recordable injuries in industry.',
      'Different hazards require different glove types (cut, chemical, impact).',
      'Gloves are not a substitute for good body positioning and awareness.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Hand and finger danger zones',
        bullets: [
          'Between loads and racking while loading or unloading.',
          'Around rollers, gears, and moving machine parts.',
          'Under suspended or partially supported parts and tooling.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Keep hands off moving loads – use taglines, push sticks, or tools.',
          'Choose gloves based on the primary hazard (cut, puncture, impact, chemical).',
          'Pull hands and body out of the line-of-fire before starting motion.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are your hands at the most risk during a normal shift?',
      'Do you have the right gloves for your top task hazards?',
    ],
    tags: ['Hand safety', 'Gloves', 'Pinch points', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(23),
    focus: FOCUS,
    shortTitle: 'Walkway housekeeping micro-check',
    fullTitle:
      'Quick Check – Walkway Housekeeping and Trip Hazards – OSHA General Industry',
    purpose:
      'Prevent slips and trips by tightening housekeeping in high-traffic walkways and around workstations.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Trip over small banding strap in main aisle',
      body:
        'A worker carrying a small box tripped over a thin metal band left in the main aisle. The fall led to a fractured wrist.',
      lesson:
        'The floor does not care how small the object is. A thin strap or stray bolt in the wrong spot can put someone on the ground.',
    },
    keyFactsAndReferences: [
      'Most workplace falls on the same level start with simple housekeeping issues.',
      'Main aisles and exits must be kept clear for egress and PIT traffic.',
      'Small, routine cleanup prevents large, time-consuming cleanup later.',
    ],
    sections: [
      {
        id: 'trouble_spots',
        title: 'Where trip hazards gather',
        bullets: [
          'Main aisles near dock doors and staging areas.',
          'Around workbenches, packing tables, and parts bins.',
          'Transitions between floor types (smooth to rough, wet to dry).',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Pick up one obvious trip hazard every time you walk an aisle.',
          'Use designated scrap and trash containers, not “temporary” piles.',
          'Address small leaks and spills immediately, not “when it’s bigger.”',
        ],
      },
    ],
    crewDiscussion: [
      'Which aisle or walkway looks the worst today?',
      'What quick actions can we take right after this talk to improve it?',
    ],
    tags: ['Housekeeping', 'Slips trips falls', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(24),
    focus: FOCUS,
    shortTitle: 'Eyewash and emergency shower drill',
    fullTitle:
      'Short Drill – Eyewash and Emergency Shower Readiness – OSHA General Industry',
    purpose:
      'Ensure workers know the location, operation, and expectations for emergency eyewash and shower use.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Confusion during chemical splash event',
      body:
        'A worker splashed a corrosive cleaner on his face. He knew there was an eyewash “somewhere” in the area but lost time looking for it and fumbling with the covers, increasing the severity of the injury.',
      lesson:
        'Emergencies do not give you time to read instructions. Muscle memory and clear access matter.',
    },
    keyFactsAndReferences: [
      'Eyewash units should be within the required distance of hazard areas (refer to ANSI Z358.1 guidance).',
      'Units must be accessible, tested, and not blocked by storage.',
      'Flushing time is typically 15 minutes for many chemical exposures.',
    ],
    sections: [
      {
        id: 'readiness',
        title: 'Quick readiness check',
        bullets: [
          'Can you walk to the nearest eyewash with eyes closed from your station?',
          'Is access clear – no boxes, pallets, or carts blocking it?',
          'Do you know how to activate and keep it running, hands-free?',
        ],
      },
      {
        id: 'expectations',
        title: 'Controls and expectations',
        bullets: [
          'Call for help and go straight to eyewash/shower after a splash – do not “tough it out.”',
          'Report any blocked, damaged, or non-functioning unit immediately.',
          'Do not store items on or around emergency equipment.',
        ],
      },
    ],
    crewDiscussion: [
      'Where is the nearest eyewash or shower from where you stand right now?',
      'What would slow you down in an actual emergency?',
    ],
    tags: ['Eyewash', 'Emergency shower', 'Chemicals', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(25),
    focus: FOCUS,
    shortTitle: 'SDS and label quick review',
    fullTitle:
      'Micro-Review – Safety Data Sheets and Hazard Labels – OSHA General Industry',
    purpose:
      'Refresh how to quickly pull key information from SDS and container labels before using chemicals.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Worker mixes incompatible cleaners',
      body:
        'A worker mixed two cleaning products in the same bucket without checking labels. The mixture gave off irritating fumes and caused respiratory distress.',
      lesson:
        'Labels and SDS exist to answer “What happens if…?” questions before you experiment.',
    },
    keyFactsAndReferences: [
      'Hazard Communication (29 CFR 1910.1200) requires SDS access and proper labeling.',
      'Pictograms and signal words give fast clues about hazard level.',
      'Sections on first-aid, PPE, and reactivity are critical for users.',
    ],
    sections: [
      {
        id: 'label_basics',
        title: 'Label and SDS basics',
        bullets: [
          'Signal words: “Danger” vs “Warning” indicate severity.',
          'Pictograms show main hazard types (corrosive, flammable, etc.).',
          'SDS sections list PPE, safe handling, and incompatibilities.',
        ],
      },
      {
        id: 'expectations',
        title: 'Controls and expectations',
        bullets: [
          'Check the label and SDS before first use or when you change how you use a product.',
          'Never mix chemicals unless the procedure and SDS explicitly allow it.',
          'Know where SDSs are stored and how to access them quickly.',
        ],
      },
    ],
    crewDiscussion: [
      'Do you know how to access SDS from your work area?',
      'Which products in your area deserve a quick SDS refresh today?',
    ],
    tags: ['Hazard communication', 'SDS', 'Labels', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(26),
    focus: FOCUS,
    shortTitle: 'Small spill response basics',
    fullTitle:
      'Toolbox Focus – Small Spill Response Basics – OSHA General Industry',
    purpose:
      'Clarify expectations for safely containing and cleaning small spills versus evacuating and escalating.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Slip in unattended oil spill near machine',
      body:
        'A small oil leak from a machine pooled on the floor. Multiple people noticed but assumed “maintenance will get it.” A worker later slipped, resulting in a back injury.',
      lesson:
        'A small spill ignored becomes a big incident. Everyone owns the hazard they see.',
    },
    keyFactsAndReferences: [
      'Spills can be slip hazards, fire hazards, or exposure hazards.',
      'Facilities differentiate between incidental spills and emergencies.',
      'Spill kits must be stocked, accessible, and used correctly.',
    ],
    sections: [
      {
        id: 'when_to_handle',
        title: 'When a spill is “incidental” for local cleanup',
        bullets: [
          'Small volume, known material, and worker trained/authorized.',
          'No immediate threat of fire, explosion, or serious exposure.',
          'Adequate PPE and spill kit are available.',
        ],
      },
      {
        id: 'expectations',
        title: 'Controls and expectations',
        bullets: [
          'Place barriers or signs immediately to warn others.',
          'Use the right absorbents and dispose per procedure.',
          'If in doubt about the material or hazard, stop and escalate.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are spill kits located relative to your work area?',
      'What material spills would you handle yourself, and which would you escalate?',
    ],
    tags: ['Spill response', 'Housekeeping', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(27),
    focus: FOCUS,
    shortTitle: 'Extension cords and power strips',
    fullTitle:
      'Quick Check – Extension Cords, Power Strips, and Temporary Power – OSHA General Industry',
    purpose:
      'Reduce electrical and fire hazards from damaged cords, daisy-chained strips, and improper use.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Overloaded power strip starts small fire',
      body:
        'Multiple high-load devices were plugged into a cheap power strip feeding another strip. The strip overheated and started a small fire, triggering sprinkler activation.',
      lesson:
        'Temporary power setups often outlive their “temporary” label and quietly collect risk.',
    },
    keyFactsAndReferences: [
      'Damaged cords and overloaded strips are common fire and shock hazards.',
      'Power strips are not designed to be chained or used for high-load equipment.',
      'Cords must be protected from pinch, abrasion, and water.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'What to look for on your walk',
        bullets: [
          'Cracked insulation, exposed conductors, or taped repairs.',
          'Power strips plugged into other strips or extension cords.',
          'Cords run through doorways, windows, or under wheels.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Remove and tag out damaged cords and strips immediately.',
          'Use permanent outlets for high-load or permanent equipment.',
          'Keep cords away from water, pinch points, and hot surfaces.',
        ],
      },
    ],
    crewDiscussion: [
      'How many “temporary” cord setups in your area have become permanent?',
      'What is one unsafe cord arrangement we can remove today?',
    ],
    tags: ['Extension cords', 'Electrical', 'Fire prevention', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(28),
    focus: FOCUS,
    shortTitle: 'Hand truck and cart use',
    fullTitle:
      'Micro-Training – Safe Use of Hand Trucks and Carts – OSHA General Industry',
    purpose:
      'Prevent strains and tip-overs when moving materials with manual carts and hand trucks.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Load tips off cart on ramp',
      body:
        'A worker pushed an overloaded cart down a small ramp. The load shifted, the cart veered, and boxes fell, striking his leg.',
      lesson:
        'Manual carts still carry enough energy to hurt people. Load, path, and speed all matter.',
    },
    keyFactsAndReferences: [
      'Overloaded or top-heavy carts are prone to tipping.',
      'Push carts whenever possible; pulling increases trip and strain risk.',
      'Good wheel condition and clear paths reduce effort and risk.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Common cart and hand truck issues',
        bullets: [
          'Loads stacked too high to see over.',
          'Heavy items placed high instead of low.',
          'Using damaged wheels or carts that pull to one side.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Place heavy items low and keep the load within the cart footprint.',
          'Push rather than pull whenever feasible.',
          'Slow down on slopes and at intersections; ask for a spotter if needed.',
        ],
      },
    ],
    crewDiscussion: [
      'Which routes are hardest to navigate with carts or hand trucks?',
      'Do we have the right carts for the loads we move most often?',
    ],
    tags: ['Ergonomics', 'Material handling', 'Carts', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(29),
    focus: FOCUS,
    shortTitle: 'Simple lockout verification habit',
    fullTitle:
      'Short Focus – Simple Lockout/Tagout Verification Habit – OSHA General Industry',
    purpose:
      'Reinforce the habit of trying the start control after lockout to verify zero-energy state.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Machine starts unexpectedly during cleaning',
      body:
        'Maintenance locked a disconnect but did not test the start button. A second energy source fed the control circuit, and the machine cycled when a coworker bumped the start switch.',
      lesson:
        'Lock applied does not always equal energy controlled. Verification closes the loop.',
    },
    keyFactsAndReferences: [
      'OSHA’s LOTO standard requires verification that energy control is effective.',
      'Multiple energy sources (electrical, pneumatic, hydraulic) may exist.',
      'Testing the start control after lockout catches many hidden issues.',
    ],
    sections: [
      {
        id: 'verification',
        title: 'The simple “push the button” step',
        bullets: [
          'After applying locks and tags, attempt to start the equipment from the normal controls.',
          'Verify no motion, noise, or indication of power.',
          'If anything responds, stop and reassess energy sources.',
        ],
      },
      {
        id: 'expectations',
        title: 'Controls and expectations',
        bullets: [
          'Use written procedures for complex equipment with multiple sources.',
          'Never bypass, remove, or defeat another person’s lock or tag.',
          'Report any unexpected motion during verification immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you work with equipment that has more than one energy source?',
      'Do you always verify after lockout, or have you seen this step skipped?',
    ],
    tags: ['Lockout/tagout', 'Hazardous energy', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(30),
    focus: FOCUS,
    shortTitle: 'Operator–pedestrian eye-contact rule',
    fullTitle:
      'Micro-Rule – Operator–Pedestrian Eye-Contact Rule – OSHA General Industry',
    purpose:
      'Prevent PIT and vehicle incidents by standardizing the expectation of clear eye contact and acknowledgment.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Assumption at crosswalk nearly leads to strike',
      body:
        'A pedestrian assumed a forklift would stop at a painted crosswalk. The operator assumed the pedestrian would wait. Both moved at the same time, narrowly avoiding a collision.',
      lesson:
        'Paint does not stop vehicles. People and communication do.',
    },
    keyFactsAndReferences: [
      'Shared spaces between PITs and pedestrians rely on communication cues.',
      'Eye contact and clear hand signals reduce assumption-based movement.',
      'Designated walkways help, but behavior decides the outcome.',
    ],
    sections: [
      {
        id: 'rule',
        title: 'The eye-contact and acknowledgment rule',
        bullets: [
          'Pedestrian stops at aisle edge and looks for the operator’s eyes.',
          'Operator stops or slows enough to acknowledge and signal the pedestrian.',
          'No one moves until both parties clearly understand who goes first.',
        ],
      },
      {
        id: 'expectations',
        title: 'Controls and expectations',
        bullets: [
          'Treat every crossing like a busy street – no phone use or distraction.',
          'Operators maintain a speed that allows them to stop for surprises.',
          'Report areas where eye contact is hard due to layout or visibility.',
        ],
      },
    ],
    crewDiscussion: [
      'Do you see eye-contact and hand signals used consistently here?',
      'Where do you think this rule would have the biggest impact in our facility?',
    ],
    tags: ['Forklift', 'Pedestrians', 'Communication', 'OSHA General Industry'],
  },
];
