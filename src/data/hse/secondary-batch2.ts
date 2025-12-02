import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'HSE';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const HSE_SECONDARY_BATCH2: TrainingTemplate[] = [
  {
    id: makeId('secondary', 11),
    focus: FOCUS,
    shortTitle: 'Noise mapping walk and ear protection check',
    fullTitle: 'Noise Mapping Walk and Ear Protection Check – HSE',
    purpose:
      'Carry out a quick walk through to identify the loudest areas and check that hearing protection is used where required.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Operators accept high noise as normal',
      body:
        'A short noise mapping exercise showed that operators had become used to very loud conditions in one corner of the shop. Hearing protection rules were not being followed there.',
      lesson:
        'When noise becomes normal, controls often slip. Short focused checks help reset expectations.',
    },
    keyFactsAndReferences: [
      'Simple mapping can highlight where formal noise assessment should focus.',
      'If people raise their voice to be heard at one metre, noise may be high enough to need controls.',
    ],
    sections: [
      {
        id: 'steps',
        title: 'Noise walk steps',
        bullets: [
          'Walk key routes and note areas where voices must be raised.',
          'Check whether hearing protection rules are clear and followed.',
          'List follow up actions for formal assessment or controls.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Challenge missing hearing protection in clearly noisy areas.',
          'Feed findings back to supervisors and health and safety teams.',
        ],
      },
    ],
    crewDiscussion: [
      'Which areas on site are obviously the loudest today?',
      'What gets in the way of wearing hearing protection consistently?',
    ],
    tags: ['HSE', 'Noise', 'Hearing protection'],
  },
  {
    id: makeId('secondary', 12),
    focus: FOCUS,
    shortTitle: 'Daily vibration points check',
    fullTitle: 'Daily Vibration Points Check – HSE',
    purpose:
      'Encourage workers to know the vibration rating of their tools and keep daily exposure within limits.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Nobody knew the vibration score for common tools',
      body:
        'When asked, a team of workers could not say how many points their main tools added in a day. Trigger times were never recorded.',
      lesson:
        'Control relies on knowing both the vibration magnitude and how long tools are used. Estimation alone is unreliable.',
    },
    keyFactsAndReferences: [
      'Tool data and trigger time records are used to calculate daily exposure points.',
      'Simple charts or apps can help keep exposure under action levels.',
    ],
    sections: [
      {
        id: 'check',
        title: 'Today’s check',
        bullets: [
          'Look up vibration values for your main tools.',
          'Review typical trigger times against simple exposure charts.',
          'Identify any tasks that push people close to or above action values.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls',
        bullets: [
          'Plan job rotation where high vibration tools are needed.',
          'Raise concerns if exposure is likely to exceed company limits.',
        ],
      },
    ],
    crewDiscussion: [
      'Do you know the vibration values for the tools you use most often?',
      'What would make tracking trigger time easier for you?',
    ],
    tags: ['HSE', 'Vibration', 'HAVS'],
  },
  {
    id: makeId('secondary', 13),
    focus: FOCUS,
    shortTitle: 'Spill response and reporting drill',
    fullTitle: 'Spill Response and Reporting Drill – HSE',
    purpose:
      'Rehearse what to do when a chemical or fuel spill occurs so the first response is calm and controlled.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Small spill spreads while people argue about who owns it',
      body:
        'A small solvent spill grew larger while staff debated who should clean it and whether to report it.',
      lesson:
        'Clear simple spill procedures reduce hesitation and allow quick containment.',
    },
    keyFactsAndReferences: [
      'Spill response is part of COSHH and environmental management duties.',
      'Preparedness reduces both safety and environmental impact.',
    ],
    sections: [
      {
        id: 'procedure',
        title: 'Basic spill response steps',
        bullets: [
          'Protect yourself first – use appropriate PPE.',
          'Stop or contain the source if it is safe to do so.',
          'Use spill kits to contain and absorb, and report according to site rules.',
        ],
      },
      {
        id: 'practice',
        title: 'Practical drill',
        bullets: [
          'Identify where spill kits are located.',
          'Walk through who would be contacted for larger or dangerous spills.',
        ],
      },
    ],
    crewDiscussion: [
      'If a spill happened right now in your area, what would you do first?',
      'Where is the nearest spill kit to your normal work location?',
    ],
    tags: ['HSE', 'Spills', 'COSHH'],
  },
  {
    id: makeId('secondary', 14),
    focus: FOCUS,
    shortTitle: 'Safe storage of gas cylinders',
    fullTitle: 'Safe Storage of Gas Cylinders – HSE',
    purpose:
      'Reduce fire and explosion risk from poorly stored gas cylinders.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Cylinders left unsecured in mixed storage area',
      body:
        'Several gas cylinders were found standing loose in a corner, mixed with flammable materials and not secured against falling.',
      lesson:
        'Cylinders need dedicated, secure storage areas with clear separation. Improvised corners are not acceptable.',
    },
    keyFactsAndReferences: [
      'Gas cylinders are pressurised vessels and must be stored upright and secured.',
      'Oxidising gases and flammables need segregation.',
    ],
    sections: [
      {
        id: 'rules',
        title: 'Storage rules',
        bullets: [
          'Store cylinders upright and secure them to prevent toppling.',
          'Separate full and empty cylinders and label clearly.',
          'Keep ignition sources and combustibles away from cylinder stores.',
        ],
      },
      {
        id: 'checks',
        title: 'Checks',
        bullets: [
          'Inspect storage areas regularly for leaks, damage, or poor housekeeping.',
          'Ensure valves are closed and caps fitted when not in use.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our main cylinder storage areas and who checks them?',
      'What improvements could make those areas safer or clearer?',
    ],
    tags: ['HSE', 'Gas cylinders', 'Storage'],
  },
  {
    id: makeId('secondary', 15),
    focus: FOCUS,
    shortTitle: 'Step ladder quick review',
    fullTitle: 'Step Ladder Quick Review – HSE',
    purpose:
      'Refresh safe use of step ladders for short duration work at low height.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Fall from standing on top step',
      body:
        'A worker fell when standing on the top step of a step ladder to reach a cable tray.',
      lesson:
        'Step ladders have clear limits. Pushing beyond them for convenience leads to falls.',
    },
    keyFactsAndReferences: [
      'Work at Height guidance allows ladders for low risk, short duration tasks.',
      'Users must maintain stability and three points of contact as far as possible.',
    ],
    sections: [
      {
        id: 'do',
        title: 'Do',
        bullets: [
          'Check the ladder is in good condition and fully opened with braces locked.',
          'Use the right length so you do not stand on the top steps.',
          'Face the ladder and keep your body centred between the sides.',
        ],
      },
      {
        id: 'do_not',
        title: 'Do not',
        bullets: [
          'Do not overreach or lean sideways.',
          'Do not move the ladder while still on it.',
          'Do not place it on boxes, pallets, or uneven makeshift bases.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we still use step ladders regularly?',
      'Are there tasks where a small podium or platform would be safer?',
    ],
    tags: ['HSE', 'Step ladders', 'Work at height'],
  },
  {
    id: makeId('secondary', 16),
    focus: FOCUS,
    shortTitle: 'COSHH labels and pictogram quiz',
    fullTitle: 'COSHH Labels and Pictogram Quiz – HSE',
    purpose:
      'Make sure workers recognise key hazard pictograms and basic label information.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Worker unsure what symbol on container meant',
      body:
        'A worker handling a product with a respiratory sensitiser symbol could not explain what the pictogram meant or what precautions were needed.',
      lesson:
        'If people do not understand labels, they cannot control exposures properly.',
    },
    keyFactsAndReferences: [
      'CLP regulation sets standard pictograms for many hazards.',
      'Labels give key information on risks and basic precautions.',
    ],
    sections: [
      {
        id: 'review',
        title: 'Review',
        bullets: [
          'Look at actual containers in use and identify pictograms.',
          'Discuss what each symbol means in simple terms.',
          'Check that label instructions match current controls.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Ask if any symbol or phrase is unclear before using a product.',
          'Report unlabelled or poorly labelled containers immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Which pictograms do people find most confusing or easy to forget?',
      'How could we make label information more visible at the point of use?',
    ],
    tags: ['HSE', 'COSHH', 'Labels', 'Pictograms'],
  },
  {
    id: makeId('secondary', 17),
    focus: FOCUS,
    shortTitle: 'Fire extinguisher types reminder',
    fullTitle: 'Fire Extinguisher Types Reminder – HSE',
    purpose:
      'Remind staff which extinguisher types match which classes of fire and when to prioritise evacuation instead.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Wrong extinguisher used on electrical fire',
      body:
        'A worker grabbed the nearest water extinguisher for a small electrical fire, increasing the risk of shock.',
      lesson:
        'Extinguishers must be matched to the fire type and used by trained people. For many fires, evacuation is the safer choice.',
    },
    keyFactsAndReferences: [
      'Extinguishers are typically colour coded and labelled for class of fire.',
      'Company fire procedures set out when to fight a small fire and when to evacuate only.',
    ],
    sections: [
      {
        id: 'types',
        title: 'Main extinguisher types',
        bullets: [
          'Water and foam: general solid material fires.',
          'CO2: mainly electrical equipment fires.',
          'Powder or specialist agents: certain liquid or gas fires.',
        ],
      },
      {
        id: 'rules',
        title: 'Simple rules',
        bullets: [
          'Only attempt to fight very small fires if you are trained and have a clear escape route.',
          'Never turn your back on a fire and always raise the alarm first.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are the nearest extinguishers to your workstation and what types are they?',
      'When would you choose only to raise the alarm and evacuate rather than use an extinguisher?',
    ],
    tags: ['HSE', 'Fire', 'Extinguishers'],
  },
  {
    id: makeId('secondary', 18),
    focus: FOCUS,
    shortTitle: 'Managing contractors on site',
    fullTitle: 'Managing Contractors on Site – HSE',
    purpose:
      'Reinforce simple do and do not rules for workers interacting with contractors.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Site rules not explained to small contractor',
      body:
        'A small contractor arrived on site and started work without a full briefing on local rules. Several near misses followed.',
      lesson:
        'Even small or short duration contractors must be brought under site rules and controls.',
    },
    keyFactsAndReferences: [
      'Clients and site controllers must ensure contractors receive information on hazards and rules.',
      'Contractors must cooperate and share information on their own risks.',
    ],
    sections: [
      {
        id: 'do',
        title: 'Do for host employees',
        bullets: [
          'Direct contractors to induction and site contact on arrival.',
          'Report any unsafe contractor behaviour through agreed channels.',
        ],
      },
      {
        id: 'do_not',
        title: 'Do not',
        bullets: [
          'Do not assume contractors know local hazards or rules.',
          'Do not give informal permission to bypass site controls.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we see contractors working close to our tasks?',
      'What problems have you seen with contractor control here?',
    ],
    tags: ['HSE', 'Contractors', 'Site rules'],
  },
  {
    id: makeId('secondary', 19),
    focus: FOCUS,
    shortTitle: 'Stress and workload check in',
    fullTitle: 'Stress and Workload Check In – HSE',
    purpose:
      'Create a short space to talk about workload and stress as part of safety, not separate from it.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Errors increase during peak workload period',
      body:
        'Error rates in a processing area rose sharply during a busy season. Staff reported feeling under constant time pressure.',
      lesson:
        'Stress and workload directly affect safety performance. Talking about them is part of prevention.',
    },
    keyFactsAndReferences: [
      'HSE stress management standards highlight workload and support as key factors.',
      'Early discussion can prevent more serious problems later.',
    ],
    sections: [
      {
        id: 'topics',
        title: 'Check in topics',
        bullets: [
          'Are workloads and deadlines realistic at the moment?',
          'Are there tasks where pressure is leading to shortcuts?',
          'Is support from supervisors and colleagues adequate?',
        ],
      },
      {
        id: 'actions',
        title: 'Possible actions',
        bullets: [
          'Reprioritise tasks or bring in additional help in peak periods.',
          'Encourage use of support services where available.',
        ],
      },
    ],
    crewDiscussion: [
      'What parts of our work feel most pressured or stressful right now?',
      'What small practical change would help reduce that pressure?',
    ],
    tags: ['HSE', 'Stress', 'Workload'],
  },
  {
    id: makeId('secondary', 20),
    focus: FOCUS,
    shortTitle: 'Shift handover and communication',
    fullTitle: 'Shift Handover and Communication – HSE',
    purpose:
      'Improve shift handover quality so critical information is not lost between teams.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Important plant condition not passed to next shift',
      body:
        'A developing fault on a pump was noted but not clearly handed over to the next shift. The pump later failed, causing unplanned downtime and risk.',
      lesson:
        'Good handovers are structured and factual. Informal chats alone are not enough for critical information.',
    },
    keyFactsAndReferences: [
      'HSE guidance highlights communication failures as a common factor in incidents.',
      'Structured handover forms or logs support consistent transfer of information.',
    ],
    sections: [
      {
        id: 'content',
        title: 'What a good handover covers',
        bullets: [
          'Status of key equipment and any outstanding defects.',
          'Ongoing permits, isolations, or non standard conditions.',
          'Unusual events, alarms, or near misses from the last shift.',
        ],
      },
      {
        id: 'practice',
        title: 'Good practice',
        bullets: [
          'Allow overlap time for verbal handover where possible.',
          'Avoid distractions and side conversations during handover.',
        ],
      },
    ],
    crewDiscussion: [
      'What information has been missed or misunderstood in past handovers here?',
      'How could we improve our handover process without adding too much paperwork?',
    ],
    tags: ['HSE', 'Shift handover', 'Communication'],
  },
];
