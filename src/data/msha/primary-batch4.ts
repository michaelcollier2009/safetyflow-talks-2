import type { TrainingTemplate, SafetyFocus } from '../trainingTypes';

const FOCUS: SafetyFocus = 'MSHA';

const makeMshaPrimaryId = (n: number): string =>
  `msha_primary_${String(n).padStart(2, '0')}`;

export const MSHA_PRIMARY_BATCH4: TrainingTemplate[] = [
  {
    id: makeMshaPrimaryId(31),
    focus: FOCUS,
    shortTitle: 'Tailings dams and water impoundments',
    fullTitle:
      'Tailings Dams and Water Impoundments – Integrity and Inspections – MSHA',
    purpose:
      'Prevent catastrophic releases and slope failures at tailings dams and water impoundments through disciplined inspection and control.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Erosion channel discovered during routine patrol',
      body:
        'During a daily walk-down, a technician noticed a shallow erosion channel developing on the downstream face of a tailings embankment after heavy rain. The area was repaired before it could deepen and compromise the structure.',
      lesson:
        'Small erosion features and seepage stains are early alarm bells for big failures. Patrols and quick repairs matter.',
    },
    keyFactsAndReferences: [
      'Impoundment failures can have severe life-safety and environmental impacts.',
      'Inspections must follow a defined route and checklist, not just a casual drive-by.',
      'Storm events and operational changes can rapidly alter dam conditions.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where tailings and impoundment risks show up',
        bullets: [
          'Erosion rills or gullies on the downstream face or abutments.',
          'New or increasing seepage, wet spots, or muddy areas below the dam.',
          'Cracks, settlement, or sloughing along the crest or slopes.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Follow a documented inspection route at required frequencies.',
          'Photograph and record any changes, even if they seem minor.',
          'Escalate concerns immediately to engineering and management – no “wait and see.”',
        ],
      },
    ],
    crewDiscussion: [
      'What features on our dams or ponds are you most concerned about today?',
      'How quickly do we react when someone reports seepage or erosion?',
    ],
    tags: ['MSHA', 'Tailings', 'Impoundments', 'Water management'],
  },
  {
    id: makeMshaPrimaryId(32),
    focus: FOCUS,
    shortTitle: 'Slope stability and highwall monitoring',
    fullTitle:
      'Slope Stability and Highwall Monitoring – MSHA',
    purpose:
      'Reduce rock falls and slope failures by recognizing warning signs and respecting stand-off distances.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Loader narrowly missed by highwall slough',
      body:
        'A loader was working close to a highwall when a slab released without warning. The machine was struck by falling rock but the operator survived with minor injuries.',
      lesson:
        'Highwalls rarely fail “out of nowhere.” Cracks, water, and over-steepening often warn us – if we are looking.',
    },
    keyFactsAndReferences: [
      'Highwall design must consider geology, water, and benching.',
      'Loose material and undercutting increase risk of sudden failure.',
      'Monitoring and stand-off zones are critical controls.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Highwall hazard indicators',
        bullets: [
          'New cracks or offsets at the crest.',
          'Bulging, sloughing, or overhangs on the face.',
          'Water seeping from joints or bedding planes.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Maintain minimum stand-off distances – no crowding the wall.',
          'Barricade and flag off areas under suspect ground.',
          'Report changes in wall conditions immediately and adjust the mine plan if needed.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you see the highest risk highwalls or slopes on our property?',
      'Do operators ever feel pressured to “get a little closer” for production?',
    ],
    tags: ['MSHA', 'Highwalls', 'Slope stability'],
  },
  {
    id: makeMshaPrimaryId(33),
    focus: FOCUS,
    shortTitle: 'Refuge chambers and escapeways underground',
    fullTitle:
      'Refuge Chambers and Escapeways – Knowing Your Options – MSHA',
    purpose:
      'Increase survival chances during underground fires, explosions, or inundations by ensuring miners know routes and refuge locations.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Confusion over closest refuge chamber during drill',
      body:
        'During an underground evacuation drill, several miners went the long way around to a refuge chamber because they were unsure of the nearest safe route.',
      lesson:
        'In smoke and chaos, you will not be able to “figure it out.” Muscle memory about escapeways and refuge locations saves lives.',
    },
    keyFactsAndReferences: [
      'MSHA requires escapeways and refuge alternatives in many underground mines.',
      'Routes and refuge locations can change as mining advances.',
      'Training must include practical familiarization, not just maps on the wall.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Underground emergency challenges',
        bullets: [
          'Limited visibility due to smoke or dust.',
          'Rapid changes in air quality and direction of airflow.',
          'Disorientation when familiar routes are blocked.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Know at least two escapeways from your primary work area.',
          'Physically visit refuge chambers and understand how to use their systems.',
          'Treat drills as serious practice and ask questions when unsure.',
        ],
      },
    ],
    crewDiscussion: [
      'If something went wrong right now, where is your nearest refuge chamber?',
      'Have we actually walked both your primary and secondary escapeways recently?',
    ],
    tags: ['MSHA', 'Underground', 'Refuge chambers', 'Escapeways'],
  },
  {
    id: makeMshaPrimaryId(34),
    focus: FOCUS,
    shortTitle: 'Diesel equipment underground – exhaust and ventilation',
    fullTitle:
      'Diesel Equipment Underground – Exhaust, Ventilation, and Exposure – MSHA',
    purpose:
      'Control diesel exhaust exposure and maintain air quality around underground equipment.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Headaches and irritation from poor diesel ventilation',
      body:
        'A crew working behind a diesel loader experienced headaches and eye irritation. Ventilation controls were not adjusted for the additional equipment in the heading.',
      lesson:
        'When we add equipment but do not adjust air, we quietly raise exposure for everyone in the heading.',
    },
    keyFactsAndReferences: [
      'Diesel exhaust contains gases and particulates that can harm health.',
      'Ventilation plans must reflect actual equipment in use.',
      'Exhaust and intake locations affect local air quality.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Diesel exposure hotspots',
        bullets: [
          'Dead-end headings or blind drifts with limited airflow.',
          'Areas where multiple diesel units operate together.',
          'Places where exhaust is recirculated toward workers.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Follow the ventilation plan and adjust airflow when adding equipment.',
          'Limit idling and avoid parking machines in fresh-air intake paths.',
          'Report symptoms like headaches or irritation – they are warning signs.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you notice diesel fumes the most underground?',
      'Do we slow or stop work when ventilation clearly is not keeping up?',
    ],
    tags: ['MSHA', 'Diesel', 'Ventilation', 'Underground'],
  },
  {
    id: makeMshaPrimaryId(35),
    focus: FOCUS,
    shortTitle: 'Mine ventilation controls and air measurements',
    fullTitle:
      'Mine Ventilation Controls and Air Measurements – MSHA',
    purpose:
      'Ensure that ventilation controls and measurements keep contaminants below limits and provide adequate oxygen.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Curtain damage causes reduced airflow in heading',
      body:
        'A damaged ventilation curtain allowed contaminated air to short-circuit around a heading. It was discovered only when gas readings crept upward during routine checks.',
      lesson:
        'Small tears or gaps in ventilation controls can quietly defeat the entire plan.',
    },
    keyFactsAndReferences: [
      'Ventilation systems must maintain required air quantities and quality.',
      'Curtains, doors, and regulators must match the written plan.',
      'Regular measurements verify that design and reality match.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Ventilation weak points',
        bullets: [
          'Loose or torn curtains and doors.',
          'Unplanned openings or shortcuts in stoppings.',
          'Fans operating outside of intended settings or directions.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Inspect ventilation controls as part of routine workplace checks.',
          'Take and record air measurements at required locations and frequencies.',
          'Repair or report damage immediately rather than working “for a while” in marginal air.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our most fragile ventilation controls on this property?',
      'Do we ever “make do” with damaged curtains or doors for convenience?',
    ],
    tags: ['MSHA', 'Ventilation', 'Air quality'],
  },
  {
    id: makeMshaPrimaryId(36),
    focus: FOCUS,
    shortTitle: 'Respirable dust and silica – high-risk tasks',
    fullTitle:
      'Respirable Dust and Silica – Recognizing High-Risk Tasks – MSHA',
    purpose:
      'Protect miners from lung disease by controlling respirable dust and silica at the tasks with highest exposure.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Long-term miner diagnosed with lung disease',
      body:
        'A miner with decades of work on drills and crushers was diagnosed with severe lung disease. Controls and respirator use had been inconsistent early in his career.',
      lesson:
        'Dust exposures today become lung damage years from now. There is no quick fix after the fact.',
    },
    keyFactsAndReferences: [
      'Silica-containing dust can cause silicosis and other lung diseases.',
      'Drilling, blasting, crushing, and dry sweeping can generate high dust levels.',
      'Controls include water, ventilation, enclosure, and appropriate respirators.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'High-dust tasks and locations',
        bullets: [
          'Dry drilling without effective water or dust collectors.',
          'Crusher and screen areas with visible dust clouds.',
          'Roadways without adequate watering or surfacing.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use water sprays, curtains, and dust collectors as designed.',
          'Avoid dry sweeping; use wet methods or vacuums when possible.',
          'Wear assigned respirators correctly and keep them clean and maintained.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you personally see the heaviest dust on your shift?',
      'Are engineering controls and respirators used every time, or only “when convenient”?',
    ],
    tags: ['MSHA', 'Dust', 'Silica', 'Health'],
  },
  {
    id: makeMshaPrimaryId(37),
    focus: FOCUS,
    shortTitle: 'Contractors, vendors, and visitors at mines',
    fullTitle:
      'Contractors, Vendors, and Visitors – Controlling Non-Routine Risk – MSHA',
    purpose:
      'Prevent injuries involving contractors and visitors by controlling access, orientation, and supervision.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Delivery driver wanders into active loading area',
      body:
        'A delivery driver unfamiliar with the mine’s traffic patterns parked in a blind spot near a loading area. A haul truck barely stopped in time.',
      lesson:
        'People who do not live in the mine’s system cannot see the invisible rules. We must show them clearly and tightly control their movement.',
    },
    keyFactsAndReferences: [
      'Mine operators are responsible for ensuring contractors and visitors understand site-specific hazards.',
      'Non-routine work often introduces unusual equipment and tasks.',
      'Clear instructions and escorts reduce confusion in high-risk areas.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where contractor risk spikes',
        bullets: [
          'Loading and dumping areas with heavy mobile equipment.',
          'Maintenance shutdowns with many outside crews on site.',
          'After-hours work with limited supervision and lighting.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Provide concise, focused orientation that covers traffic, radios, and emergency procedures.',
          'Control access with badges, escorts, and clear signage.',
          'Verify that contractors follow mine rules, not just their company norms.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do contractors or visitors most often appear unexpectedly on our site?',
      'How can we tighten the handoff between gate, supervisor, and work area?',
    ],
    tags: ['MSHA', 'Contractors', 'Visitors', 'Traffic'],
  },
  {
    id: makeMshaPrimaryId(38),
    focus: FOCUS,
    shortTitle: 'Lockout/tagout for mobile and plant equipment',
    fullTitle:
      'Lockout/Tagout for Mobile and Plant Equipment – MSHA',
    purpose:
      'Prevent unexpected movement or energization during maintenance on both plant and mobile equipment.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Mechanic injured by unexpected movement of raised bed',
      body:
        'A mechanic worked under a raised dump bed supported only by its hydraulic system. A control was activated, the bed dropped, and he was pinned.',
      lesson:
        'Hydraulic pressure is energy just like electricity or rotation. If it can move, it must be controlled and blocked.',
    },
    keyFactsAndReferences: [
      'Hazardous energy includes electrical, mechanical, hydraulic, pneumatic, and stored energy.',
      'MSHA requires procedures and devices to prevent unexpected start-up.',
      'Mobile equipment must be blocked against motion before work under raised components.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Common LOTO failures',
        bullets: [
          'Relying only on switches instead of locks and tags.',
          'Working under raised components with no mechanical blocking.',
          'Multiple people working without clear lockout coordination.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Follow written lockout procedures every time, not just “big” jobs.',
          'Use lockable disconnects, valves, and blocks – not tape or notes.',
          'Verify zero energy (try start) before starting work.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we see the most lockout complacency – plant equipment or mobile?',
      'Do mechanics and operators share the same understanding of “zero energy”?',
    ],
    tags: ['MSHA', 'Lockout/tagout', 'Maintenance'],
  },
  {
    id: makeMshaPrimaryId(39),
    focus: FOCUS,
    shortTitle: 'Water hazards, sumps, and inundation risk',
    fullTitle:
      'Water Hazards, Sumps, and Inundation Risk – MSHA',
    purpose:
      'Prevent drownings, vehicle submersion, and inundation incidents by managing water on the property.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Truck stuck in concealed water-filled pit',
      body:
        'A truck drove across what appeared to be solid ground in low light and broke through into a water-filled pit. The operator escaped but the vehicle was submerged to the cab.',
      lesson:
        'Water hides holes and unstable ground. If you have not verified the surface, you cannot trust it.',
    },
    keyFactsAndReferences: [
      'Inundation can occur from surface water, underground water, or failures of impoundments.',
      'Sumps and ponds can conceal unstable bottoms and steep drop-offs.',
      'Traffic patterns must consider seasonal and storm-related water changes.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Water-related risks',
        bullets: [
          'Driving through standing water on unverified surfaces.',
          'Working near sumps and pits without barriers.',
          'Underground areas with rising water and limited exits.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Barricade and mark water-filled pits, sumps, and soft areas.',
          'Do not drive through deep or murky water unless the route is confirmed safe.',
          'Monitor water levels and have plans for pumping and evacuation.',
        ],
      },
    ],
    crewDiscussion: [
      'Where have water levels surprised us on this property in the past?',
      'Do operators feel allowed to stop and question unknown water crossings?',
    ],
    tags: ['MSHA', 'Water', 'Inundation', 'Traffic'],
  },
  {
    id: makeMshaPrimaryId(40),
    focus: FOCUS,
    shortTitle: 'Leadership, supervision, and safety culture',
    fullTitle:
      'Leadership, Supervision, and Safety Culture in Mining – MSHA',
    purpose:
      'Strengthen supervisor and crew leader influence so that safe work is the default, not the exception.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Crew behavior changes after leadership shift',
      body:
        'A new supervisor consistently backed up stop-work decisions and insisted on pre-task planning. Over time, near-miss reports increased and serious incidents declined.',
      lesson:
        'When leaders reward honest reporting and careful work, crews stop hiding problems and start fixing them.',
    },
    keyFactsAndReferences: [
      'Supervisors shape what crews believe is truly important.',
      'Safety culture is built on what gets repeated, praised, and corrected.',
      'High-hazard industries need strong, visible safety leadership.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Leadership failure signals',
        bullets: [
          'People afraid to report near-misses or mistakes.',
          'Production praised while safe choices are ignored.',
          'Supervisors looking the other way on obvious rule violations.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Supervisors model procedures, not shortcuts, especially under pressure.',
          'Stop-work authority is real and backed by management.',
          'Near-miss reports are treated as opportunities, not blame.',
        ],
      },
    ],
    crewDiscussion: [
      'What messages do our daily decisions send about safety priorities?',
      'How can we make it easier for miners to speak up early about problems?',
    ],
    tags: ['MSHA', 'Leadership', 'Safety culture', 'Supervision'],
  },
];
