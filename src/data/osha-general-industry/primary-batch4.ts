import type { TrainingTemplate, SafetyFocus } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OSHA_GENERAL_INDUSTRY';

const makeGiPrimaryId = (n: number): string =>
  `osha_gi_primary_${String(n).padStart(2, '0')}`;

export const OSHA_GENERAL_INDUSTRY_PRIMARY_BATCH4: TrainingTemplate[] = [
  {
    id: makeGiPrimaryId(31),
    focus: FOCUS,
    shortTitle: 'Hearing conservation and noise',
    fullTitle:
      'Hearing Conservation and Workplace Noise – OSHA General Industry',
    purpose:
      'Prevent permanent hearing loss by controlling noise at the source and using hearing protection correctly.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Long-time operator with “normal” hearing loss',
      body:
        'A press operator worked 20 years in a high-noise area around 96–100 dBA. He wore earplugs sometimes, but often removed them to “hear the machine better.” His annual audiograms showed a slow shift, but he didn’t feel any pain. In his mid-40s he needed hearing aids and struggled with conversations at home.',
      lesson:
        'Noise-induced hearing loss is permanent and painless. By the time you notice it, the damage is done.',
    },
    keyFactsAndReferences: [
      '29 CFR 1910.95 – Occupational noise exposure (hearing conservation).',
      'OSHA action level for an 8-hour time-weighted average is 85 dBA.',
      'Correct fit and consistent use of hearing protection are critical.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where noise is highest in our facility',
        bullets: [
          'Presses, stamping, and forging operations.',
          'Hammering, impact tools, and grinding.',
          'Compressor rooms and mechanical spaces.',
          'Areas where multiple loud processes run together.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Wear required hearing protection in posted high-noise areas – no exceptions.',
          'Use proper insertion technique for earplugs; ask for help if unsure.',
          'Report changes in noise levels or unusually loud conditions.',
          'Participate in audiogram testing and take results seriously.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you find the loudest areas on your normal route?',
      'What makes people take their hearing protection off, and how do we fix that?',
    ],
    tags: ['Noise', 'Hearing conservation', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(32),
    focus: FOCUS,
    shortTitle: 'Ergonomics – manual material handling',
    fullTitle:
      'Ergonomics – Manual Material Handling and Back Injury Prevention – OSHA General Industry',
    purpose:
      'Reduce strains, sprains, and back injuries from lifting, carrying, pushing, and pulling tasks.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Single heavy lift leads to long-term back pain',
      body:
        'A warehouse worker lifted a 90-pound box alone from floor level to chest height to “save time.” He felt a sharp pain but finished the shift. Over the next week the pain worsened, and he eventually required surgery and months off work.',
      lesson:
        'Most serious back injuries come from a handful of bad lifts, not just “old age.” Planning and using help change the outcome.',
    },
    keyFactsAndReferences: [
      'Back injuries are among the most common recordable injuries in general industry.',
      'Risk increases with heavy loads, awkward postures, and repetitive movements.',
      'Engineering and administrative controls can reduce manual handling risks.',
    ],
    sections: [
      {
        id: 'risk_factors',
        title: 'Where manual handling risk shows up',
        bullets: [
          'Lifting from the floor or from deep pallets.',
          'Reaching overhead to place or pull items.',
          'Twisting while carrying or setting loads.',
          'Repetitive small lifts over an entire shift.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use carts, pallet jacks, conveyors, and lifts when available.',
          'Break heavy loads into smaller ones whenever practical.',
          'Keep loads close to the body and avoid twisting while lifting.',
          'Ask for team lifts instead of “toughing it out” on marginal loads.',
        ],
      },
    ],
    crewDiscussion: [
      'Which tasks on your job are hardest on your back or shoulders?',
      'What simple change would make a high-risk manual task safer this week?',
    ],
    tags: ['Ergonomics', 'Material handling', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(33),
    focus: FOCUS,
    shortTitle: 'Respirable dust and silica',
    fullTitle:
      'Respirable Dust and Silica – Lung Protection – OSHA General Industry',
    purpose:
      'Prevent long-term lung disease by controlling respirable dust and crystalline silica exposures.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Mixer operator develops silicosis',
      body:
        'A worker spent years loading silica-containing powders into mixers with poor ventilation. He often skipped his respirator because the task felt “short.” In his 50s he developed shortness of breath, and doctors diagnosed silicosis related to years of exposure.',
      lesson:
        'Respirable dust hazards are often invisible in the moment, but damage lungs over time. Controls and PPE must be consistent, not occasional.',
    },
    keyFactsAndReferences: [
      'OSHA has specific standards for respirable crystalline silica (e.g., 29 CFR 1910.1053).',
      'Silica and other fine dusts can cause silicosis, COPD, and lung cancer.',
      'Engineering controls (ventilation, enclosure) are preferred over sole reliance on respirators.',
    ],
    sections: [
      {
        id: 'sources',
        title: 'Where fine dust exposures occur here',
        bullets: [
          'Mixing, pouring, or bagging dry powders.',
          'Cutting, grinding, or polishing stone, concrete, or ceramics.',
          'Handling dusty scrap or filter media during cleanout.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use local exhaust ventilation and dust collection where installed.',
          'Keep doors, hoods, and covers closed during dusty operations.',
          'Wear assigned respiratory protection and complete medical fit/testing.',
          'Wet methods or pre-mixed materials can reduce airborne dust where feasible.',
        ],
      },
    ],
    crewDiscussion: [
      'Which tasks in your area create visible or lingering dust?',
      'Are we using all of the ventilation or wet methods available to us?',
    ],
    tags: ['Silica', 'Respirable dust', 'Industrial hygiene', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(34),
    focus: FOCUS,
    shortTitle: 'Combustible dust and housekeeping',
    fullTitle:
      'Combustible Dust – Housekeeping and Explosion Prevention – OSHA General Industry',
    purpose:
      'Prevent fires and explosions by controlling combustible dust accumulations on surfaces and overheads.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Dust explosion in production area',
      body:
        'In a facility handling organic powders, dust accumulated on overhead beams and cable trays. A small equipment fire lofted dust into the air, which ignited and caused a flash fire that burned several workers.',
      lesson:
        'Dust that looks like “just a thin layer” on overheads can become fuel for a major explosion under the right conditions.',
    },
    keyFactsAndReferences: [
      'Many materials form combustible dusts: wood, grain, sugar, metals, plastics, and more.',
      'Dust explosions require fuel, dispersion, confinement, and ignition.',
      'NFPA standards and OSHA guidance emphasize housekeeping and ignition control.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where combustible dust can build up',
        bullets: [
          'Overhead beams, lights, and cable trays near process equipment.',
          'Inside ductwork, dust collectors, and baghouses.',
          'Hidden spaces above ceilings or in corners of packaging areas.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Follow the facility’s cleaning schedule for floors and overheads.',
          'Use approved cleaning methods; avoid dry sweeping if it creates clouds.',
          'Control ignition sources – hot work, open flames, and sparking tools.',
          'Report unusual dust build-up or “off-normal” conditions immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you see the most dust accumulation in your areas?',
      'What would make it easier to stay ahead of dust in those locations?',
    ],
    tags: ['Combustible dust', 'Housekeeping', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(35),
    focus: FOCUS,
    shortTitle: 'Flammable liquids and storage',
    fullTitle:
      'Flammable and Combustible Liquids – Storage and Handling – OSHA General Industry',
    purpose:
      'Prevent fires and explosions from improper storage, transfer, and use of flammable and combustible liquids.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Improperly stored solvent ignites in shop',
      body:
        'Multiple 5-gallon cans of solvent were stored on an open shelf near a space heater. A leak developed, vapors accumulated, and an ignition from the heater started a fire that spread quickly through the shop.',
      lesson:
        'Flammable liquids stored like regular supplies turn small leaks into big fires. Cabinets, containers, and distance matter.',
    },
    keyFactsAndReferences: [
      '29 CFR 1910.106 – Flammable liquids.',
      'Containers and cabinets are designed to limit fire spread and vapor release.',
      'Static, spills, and open containers increase ignition risk.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Key liquid hazards',
        bullets: [
          'Open containers left uncapped in work areas.',
          'Storage of flammables near ignition sources (heaters, panels, welding).',
          'Using makeshift containers not rated for flammables.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Keep flammables in approved containers and cabinets when not in active use.',
          'Ground and bond containers during larger transfers as required.',
          'Clean up spills promptly and dispose of rags in metal cans with self-closing lids.',
          'Never store flammables in electrical rooms or escape routes.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are flammable liquids stored in your work areas?',
      'Do you see any containers or storage spots that should be upgraded?',
    ],
    tags: ['Flammable liquids', 'Fire prevention', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(36),
    focus: FOCUS,
    shortTitle: 'Electrical safe work practices',
    fullTitle:
      'Electrical Safe Work Practices – Shock and Arc Flash Prevention – OSHA General Industry',
    purpose:
      'Reduce electrical shock and arc flash risk by enforcing boundaries, qualified work, and basic safe practices.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Unqualified worker reset breaker in damaged panel',
      body:
        'A production employee opened an electrical panel door to reset a tripped breaker. The panel had visible damage and missing covers. When he touched the breaker, an arc occurred, burning his hands and face.',
      lesson:
        'Electrical panels are not just big light switches. Only qualified persons should work inside, especially when there is visible damage.',
    },
    keyFactsAndReferences: [
      '29 CFR 1910 Subpart S – Electrical; NFPA 70E provides detailed guidance on safe work practices.',
      'Shock and arc flash can occur even at standard facility voltages when equipment is damaged or misused.',
      'Boundaries, PPE, and de-energizing before work are key controls.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where electrical risks show up for non-electricians',
        bullets: [
          'Resetting breakers or starters after repeated trips.',
          'Using damaged cords, plugs, or tools.',
          'Working around open panels or junction boxes.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Only qualified personnel work inside electrical panels.',
          'Report tripped breakers, buzzing, or damage instead of “just resetting.”',
          'Do not use cords or tools with exposed wires, missing grounds, or taped repairs.',
          'Respect posted approach boundaries and arc-flash labels.',
        ],
      },
    ],
    crewDiscussion: [
      'Have you ever seen someone reset a breaker repeatedly without reporting it?',
      'What do you look for to spot unsafe electrical equipment in your area?',
    ],
    tags: ['Electrical safety', 'Arc flash', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(37),
    focus: FOCUS,
    shortTitle: 'Overhead cranes and hoists',
    fullTitle:
      'Overhead Cranes and Hoists – Loads, Rigging, and Exclusion Zones – OSHA General Industry',
    purpose:
      'Prevent dropped loads and struck-by incidents by controlling crane operations, rigging, and pedestrian exposure.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Load swings into worker under overhead crane',
      body:
        'During a lift with an overhead crane, the operator traveled with the load too fast. The load swung out of the intended path and struck a worker who had walked under the hoist, causing serious injuries.',
      lesson:
        'Even “small” overhead moves can become dangerous when people walk under or near the load. Exclusion zones must be enforced.',
    },
    keyFactsAndReferences: [
      'OSHA 1910.179 and related standards cover overhead and gantry cranes.',
      'Key hazards include dropped loads, pinch points, and line-of-sight issues.',
      'Rigging condition and communication are critical for safe lifts.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Crane and hoist risk areas',
        bullets: [
          'Main production bays with frequent lifts.',
          'Maintenance areas where unusual or awkward loads are handled.',
          'Areas where pedestrians routinely walk under crane paths.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'No one walks or stands under a suspended load, ever.',
          'Only trained and authorized personnel operate cranes and rig loads.',
          'Use taglines where appropriate to control swing.',
          'Inspect hooks, slings, and hardware before each use; remove damaged gear.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you see the highest overlap of crane activity and pedestrians?',
      'What’s one thing we can change this week to tighten crane/hoist safety?',
    ],
    tags: ['Overhead cranes', 'Hoists', 'Rigging', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(38),
    focus: FOCUS,
    shortTitle: 'Portable tools and grinders',
    fullTitle:
      'Portable Power Tools and Grinders – Guards and Good Practices – OSHA General Industry',
    purpose:
      'Prevent cuts, eye injuries, and kickback by using portable tools and grinders with proper guards and techniques.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Cutoff wheel shatters and strikes worker',
      body:
        'A worker used a handheld grinder with a cutoff wheel rated below the grinder’s RPM and with the guard removed for “better access.” The wheel shattered, sending fragments into his face and arm.',
      lesson:
        'Wheel ratings and guards exist for a reason. Removing or bypassing them turns normal work into high-risk work.',
    },
    keyFactsAndReferences: [
      '29 CFR 1910 Subpart P – Hand and portable powered tools and other hand-held equipment.',
      'Abrasive wheels must be properly rated, mounted, and guarded.',
      'Eye and face protection is mandatory for grinding and cutting.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Common tool and grinder issues',
        bullets: [
          'Missing or removed guards.',
          'Wrong wheel or accessory for the tool RPM.',
          'Damaged cords or improvised repairs.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use only wheels and accessories rated for the tool and task.',
          'Keep guards installed and adjusted correctly.',
          'Wear safety glasses plus a face shield for grinding and cutting.',
          'Tag out and remove damaged tools from service.',
        ],
      },
    ],
    crewDiscussion: [
      'What grinder or handheld tool in your area concerns you the most?',
      'Have you seen guards removed or modified “just for one cut”?',
    ],
    tags: ['Portable tools', 'Grinders', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(39),
    focus: FOCUS,
    shortTitle: 'Contractors and visitors in the plant',
    fullTitle:
      'Contractor and Visitor Safety – Controlling Non-Employee Risk – OSHA General Industry',
    purpose:
      'Prevent incidents involving contractors and visitors by controlling access, briefings, and oversight.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Contractor injured entering restricted area',
      body:
        'A contractor unfamiliar with the site layout walked through a production cell to shortcut between areas. He entered a robot cell during maintenance and was struck by moving equipment when the line restarted.',
      lesson:
        'People who do not know the facility, the hazards, or the signals are at high risk. We have to protect them from our normal.',
    },
    keyFactsAndReferences: [
      'Host employers share responsibility for contractor safety on site.',
      'Contractors may not recognize site-specific alarms, signage, or local rules.',
      'Clear orientation and escort expectations reduce confusion and risk.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Key risks for contractors and visitors',
        bullets: [
          'Walking into restricted or automated areas.',
          'Not understanding PIT traffic patterns or alarms.',
          'Performing work without full knowledge of local hazards.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Provide clear safety orientations and work-area briefings before work starts.',
          'Use escorts or check-in/check-out where required by procedure.',
          'Report unsafe contractor behaviors immediately so they can be corrected.',
          'Ensure contractors know how to report emergencies and who to contact.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you see contractors or visitors most often in your work area?',
      'What information do you wish every contractor knew before starting here?',
    ],
    tags: ['Contractors', 'Visitor safety', 'OSHA General Industry'],
  },
  {
    id: makeGiPrimaryId(40),
    focus: FOCUS,
    shortTitle: 'Near-miss reporting and learning',
    fullTitle:
      'Near-Miss Reporting and Learning Culture – OSHA General Industry Context',
    purpose:
      'Catch problems early by treating near-misses and minor events as opportunities to improve, not to blame.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Near-miss forklift strike ignored',
      body:
        'A pedestrian stepped out of an aisle just as a forklift passed, missing him by inches. Both laughed it off and said, “That was close,” but no report was made. Two months later, a similar situation led to a serious injury in the same area.',
      lesson:
        'When a near-miss is ignored, the same conditions usually repeat. The next person may not be as lucky.',
    },
    keyFactsAndReferences: [
      'Near-misses often share the same root causes as serious incidents.',
      'Strong safety programs track and respond to near-miss trends.',
      'Blame and punishment discourage honest reporting.',
    ],
    sections: [
      {
        id: 'value',
        title: 'Why near-misses matter',
        bullets: [
          'They reveal weak spots in procedures, layout, or training.',
          'Fixing them early prevents injuries and damage later.',
          'Patterns in reports point to systemic issues, not “one-offs.”',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Report near-misses and unsafe conditions, even if no one was hurt.',
          'Focus on “what failed” instead of “who failed” when reviewing events.',
          'Share lessons learned so the whole team gets smarter, not just one person.',
        ],
      },
    ],
    crewDiscussion: [
      'Have you seen a near-miss recently that never got reported?',
      'What would make it easier and more comfortable to report near-misses here?',
    ],
    tags: ['Near-miss', 'Reporting', 'Safety culture', 'OSHA General Industry'],
  },
];
