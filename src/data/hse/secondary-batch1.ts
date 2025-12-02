import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'HSE';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const HSE_SECONDARY_BATCH1: TrainingTemplate[] = [
  {
    id: makeId('secondary', 1),
    focus: FOCUS,
    shortTitle: 'Dynamic risk assessment on the job',
    fullTitle: 'Dynamic Risk Assessment on the Job – HSE',
    purpose:
      'Reinforce the habit of pausing to reassess risk when conditions change, not just relying on written assessments.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Weather change turns routine task into high risk',
      body:
        'A simple roof inspection became dangerous when wind speeds picked up. One worker stopped and asked to postpone the work; the others had not considered how quickly the risk had changed.',
      lesson:
        'Conditions change faster than paperwork. Workers must be empowered to reassess and stop work when risk increases.',
    },
    keyFactsAndReferences: [
      'Dynamic risk assessment complements, not replaces, formal risk assessments.',
      'Supervisors should support stop-work decisions when conditions change.',
    ],
    sections: [
      {
        id: 'steps',
        title: 'Quick dynamic assessment steps',
        bullets: [
          'Pause: has anything changed since the job was planned?',
          'Scan: new hazards – weather, traffic, other trades, equipment faults.',
          'Decide: is it still safe as planned, or do we need extra controls or to stop?',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Speak up if something feels wrong or different.',
          'Supervisors listen and respond – not punish – when concerns are raised.',
        ],
      },
    ],
    crewDiscussion: [
      'When have you seen a job become riskier halfway through?',
      'What would make it easier for you to call a stop and reassess?',
    ],
    tags: ['HSE', 'Risk assessment', 'Dynamic'],
  },
  {
    id: makeId('secondary', 2),
    focus: FOCUS,
    shortTitle: 'Near-miss reporting and RIDDOR mindset',
    fullTitle: 'Near-Miss Reporting and RIDDOR Mindset – HSE',
    purpose:
      'Encourage honest reporting of near-misses so serious incidents are prevented, and clarify what needs formal notification.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Repeated near-misses at same doorway',
      body:
        'Several close calls involving pallet trucks and pedestrians at a busy doorway went unreported. Only after a minor collision did the layout get reviewed.',
      lesson:
        'Near-misses are early warning signals. If they stay informal stories, nothing changes.',
    },
    keyFactsAndReferences: [
      'RIDDOR sets out when certain incidents must be reported to enforcing authorities.',
      'Internal near-miss reporting helps identify trends long before RIDDOR thresholds are reached.',
    ],
    sections: [
      {
        id: 'what',
        title: 'What to report internally',
        bullets: [
          'Any event where harm almost occurred – slips, trips, struck-by, equipment failures.',
          'Repeated “close shaves” in the same area or task.',
        ],
      },
      {
        id: 'culture',
        title: 'Culture and follow-up',
        bullets: [
          'Focus on fixing systems and layouts, not blaming individuals.',
          'Share key lessons from near-misses across teams.',
        ],
      },
    ],
    crewDiscussion: [
      'What stops people from reporting near-misses in our workplace?',
      'What would a “no-blame” near-miss system look like for this team?',
    ],
    tags: ['HSE', 'Near-miss', 'RIDDOR', 'Reporting'],
  },
  {
    id: makeId('secondary', 3),
    focus: FOCUS,
    shortTitle: 'Slip, trip, and housekeeping spot check',
    fullTitle: 'Slip, Trip, and Housekeeping Spot Check – HSE',
    purpose:
      'Tighten housekeeping in high-traffic areas to prevent slips and trips.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Trip on loose cable during routine walk-through',
      body:
        'A supervisor tripped on a temporary cable left across a walkway, suffering minor injuries but highlighting a wider culture issue.',
      lesson:
        'Small housekeeping defects show how seriously we take basic safety. They often predict bigger problems.',
    },
    keyFactsAndReferences: [
      'Slips and trips remain one of the most common causes of workplace injury in HSE statistics.',
      'Simple housekeeping rules and ownership make a big difference.',
    ],
    sections: [
      {
        id: 'areas',
        title: 'Today’s focus areas',
        bullets: [
          'Main walkways, stairs, and access routes.',
          'Temporary leads, hoses, and materials in corridors.',
          'Spills around machines, sinks, and fuel points.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls',
        bullets: [
          'Route or protect cables and hoses; avoid trailing across walkways.',
          'Clean spills immediately and mark wet floors.',
          'Assign clear responsibility for housekeeping zones.',
        ],
      },
    ],
    crewDiscussion: [
      'Where is housekeeping weakest on your normal route to work?',
      'What small change would make it easier to keep those areas tidy?',
    ],
    tags: ['HSE', 'Slips', 'Trips', 'Housekeeping'],
  },
  {
    id: makeId('secondary', 4),
    focus: FOCUS,
    shortTitle: 'PPE quick audit – right kit for the job',
    fullTitle: 'PPE Quick Audit – Right Kit for the Job – HSE',
    purpose:
      'Check that PPE being worn actually matches the hazards present, not just a default “one size fits all.”',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Safety glasses but no face shield for grinding',
      body:
        'A worker used only safety glasses while grinding, suffering a facial injury when a fragment bypassed the lenses.',
      lesson:
        'PPE must match the energy and direction of the hazard. “Something” is not always enough.',
    },
    keyFactsAndReferences: [
      'Under the Personal Protective Equipment at Work Regulations, PPE must be suitable for the risk.',
      'PPE sits at the bottom of the hierarchy of control and should not replace better controls.',
    ],
    sections: [
      {
        id: 'check',
        title: 'Today’s quick check',
        bullets: [
          'Look at your current tasks – what are the main hazards (impact, chemical, noise, dust)?',
          'Does your PPE actually cover those hazards (e.g. face shield plus glasses, not glasses alone)?',
          'Is PPE in good condition and fitted correctly?',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Ask for better PPE if what you have is not suitable.',
          'Report damaged or missing PPE so it can be replaced.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we most often see “almost right” PPE being used?',
      'What PPE issues do people hesitate to raise with supervisors?',
    ],
    tags: ['HSE', 'PPE', 'Audit'],
  },
  {
    id: makeId('secondary', 5),
    focus: FOCUS,
    shortTitle: 'Permit-to-work refresher',
    fullTitle: 'Permit-to-Work Refresher – HSE',
    purpose:
      'Reinforce when permits are required and what they should actually control.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Confusion over hot work permit boundaries',
      body:
        'A contractor believed his hot work permit covered an adjacent area; sparks ignited combustible material just outside the “understood” boundary.',
      lesson:
        'Permits must be clear on scope, area, and duration. Assumptions lead to blind spots.',
    },
    keyFactsAndReferences: [
      'Permits are used for high-risk, non-routine tasks like hot work, confined space entry, or work on live systems.',
      'They should define who, what, where, when, and how the job is controlled.',
    ],
    sections: [
      {
        id: 'when',
        title: 'When permits are needed here',
        bullets: [
          'Hot work that could ignite combustibles or flammable atmospheres.',
          'Confined space entry or breaking into process lines.',
          'Work on live electrical or pressure systems, where applicable.',
        ],
      },
      {
        id: 'quality',
        title: 'What good permits include',
        bullets: [
          'Clear description of task, location, and time window.',
          'Specified isolations, tests, and controls to be in place.',
          'Sign-offs before, during (if extended), and at hand-back.',
        ],
      },
    ],
    crewDiscussion: [
      'Which tasks on our site most often require permits?',
      'What problems have you seen with permits – unclear scope, missing isolations, or time pressure?',
    ],
    tags: ['HSE', 'Permit-to-work', 'High-risk work'],
  },
  {
    id: makeId('secondary', 6),
    focus: FOCUS,
    shortTitle: 'Lone working and communication checks',
    fullTitle: 'Lone Working and Communication Checks – HSE',
    purpose:
      'Highlight the added risk when people work alone and the need for robust communication and check-in systems.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Maintenance worker out of contact in plant room',
      body:
        'A lone worker performing routine checks in a plant room lost radio contact. Luckily, nothing went wrong, but the incident exposed gaps in the check-in process.',
      lesson:
        'Lone workers need reliable ways to call for help and planned check-ins. Hope is not a control.',
    },
    keyFactsAndReferences: [
      'Lone working is not banned but must be properly risk assessed and controlled.',
      'Communication, medical fitness, and emergency arrangements are key factors.',
    ],
    sections: [
      {
        id: 'risks',
        title: 'Risks for lone workers',
        bullets: [
          'No immediate help if injured or taken ill.',
          'Pressure to “fix it alone” without assistance.',
          'Inability to raise alarm if communication fails.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls',
        bullets: [
          'Check-in / check-out systems with defined times.',
          'Reliable communications (radio, phone, alarms) and clear protocols.',
          'Limits on what tasks can be done alone.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we currently allow lone working, and is it justified?',
      'What would a better check-in system look like for our team?',
    ],
    tags: ['HSE', 'Lone working', 'Communication'],
  },
  {
    id: makeId('secondary', 7),
    focus: FOCUS,
    shortTitle: 'Banksman hand signal reminder',
    fullTitle: 'Banksman and Hand Signal Reminder – HSE',
    purpose:
      'Revisit standard banksman signals so drivers and signallers are aligned.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Mixed signals cause confusion during reversing',
      body:
        'Two different banksmen used slightly different hand signals, leaving the driver confused and causing a near-miss with a fixed object.',
      lesson:
        'Standardised signals prevent guesswork. “My way” is not enough when multiple people work together.',
    },
    keyFactsAndReferences: [
      'HSE guidance expects clear communication between drivers and signallers for reversing and manoeuvring.',
      'Hand signals should be standard, taught, and practised.',
    ],
    sections: [
      {
        id: 'review',
        title: 'Signal review',
        bullets: [
          'Review stop, start, left, right, and emergency stop signals.',
          'Agree which signals will be used on this site – no improvisation.',
        ],
      },
      {
        id: 'discipline',
        title: 'Discipline',
        bullets: [
          'If a driver loses sight of the banksman, they must stop immediately.',
          'Only one person should give signals to a driver at any time.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we rely most on banksmen today?',
      'Have you ever been unsure what a signal meant while operating?',
    ],
    tags: ['HSE', 'Banksman', 'Signals', 'Transport'],
  },
  {
    id: makeId('secondary', 8),
    focus: FOCUS,
    shortTitle: 'Microbreaks for screen and repetitive work',
    fullTitle: 'Microbreaks for Screen and Repetitive Work – HSE',
    purpose:
      'Encourage very short, frequent breaks for DSE and repetitive tasks to reduce strain and fatigue.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Small habit change reduces discomfort',
      body:
        'An office worker started taking 30-second stretch breaks every 20–30 minutes and reported a noticeable reduction in neck and shoulder pain.',
      lesson:
        'Microbreaks are powerful and cost little. The challenge is remembering to take them.',
    },
    keyFactsAndReferences: [
      'HSE recommends regular changes of activity for DSE users.',
      'Short, frequent breaks are more effective than occasional long ones.',
    ],
    sections: [
      {
        id: 'ideas',
        title: 'Microbreak ideas',
        bullets: [
          'Stand up, roll shoulders, and change posture.',
          'Look away from the screen to a distant point to relax eye muscles.',
          'Alternate between keyboard work, reading, and short walk-and-talk discussions where possible.',
        ],
      },
      {
        id: 'habits',
        title: 'Making it a habit',
        bullets: [
          'Use natural pauses (loading screens, phone calls) as prompts to move.',
          'Supervisors support short microbreaks rather than “staring at the screen.”',
        ],
      },
    ],
    crewDiscussion: [
      'What stops you from taking microbreaks now?',
      'Which microbreak idea could you realistically adopt today?',
    ],
    tags: ['HSE', 'DSE', 'Microbreaks', 'Fatigue'],
  },
  {
    id: makeId('secondary', 9),
    focus: FOCUS,
    shortTitle: 'Hot surfaces and burn prevention',
    fullTitle: 'Hot Surfaces and Burn Prevention – HSE',
    purpose:
      'Draw attention to hidden burn risks from hot surfaces, steam, and liquids.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Hand burned on unmarked hot pipe',
      body:
        'A contractor brushed against an uninsulated, unlabelled hot pipe and suffered a serious burn.',
      lesson:
        'Heat hazards are often “out of sight, out of mind” until contact happens. Labelling, guarding, and awareness are key.',
    },
    keyFactsAndReferences: [
      'Thermal hazards are part of general risk assessment duties.',
      'Insulation, guarding, and warning signs reduce contact risk.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where heat hazards live',
        bullets: [
          'Steam lines, hot water pipes, and process vessels.',
          'Engine parts, exhausts, and heated tools.',
          'Cleaning or sterilising processes using hot fluids.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls',
        bullets: [
          'Insulate or guard hot surfaces where people could contact them.',
          'Use clear labelling and signage for hot areas.',
          'Wear appropriate gloves or PPE when contact is possible.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are the least obvious hot surfaces in our workplace?',
      'What quick improvements could we make to reduce burn risk?',
    ],
    tags: ['HSE', 'Burns', 'Hot surfaces'],
  },
  {
    id: makeId('secondary', 10),
    focus: FOCUS,
    shortTitle: 'New starter and visitor briefing check',
    fullTitle: 'New Starter and Visitor Briefing Check – HSE',
    purpose:
      'Make sure new starters and visitors actually understand key site rules before they start moving around.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Visitor walks through vehicle route unescorted',
      body:
        'A visitor unfamiliar with the site walked through an active vehicle route, assuming it was a pedestrian path.',
      lesson:
        'Briefings must be simple, clear, and focused on the biggest risks. Overloading people with information is almost as bad as giving none.',
    },
    keyFactsAndReferences: [
      'Employers must provide information, instruction, and supervision for new starters and visitors.',
      'Inductions should focus on site-specific risks and controls.',
    ],
    sections: [
      {
        id: 'essentials',
        title: 'Essential briefing topics',
        bullets: [
          'How to raise an alarm and what to do if one sounds.',
          'Where pedestrians can and cannot walk.',
          'Basic PPE requirements and key site rules.',
        ],
      },
      {
        id: 'quality',
        title: 'Quality check',
        bullets: [
          'Ask new starters or visitors to repeat key points back in their own words.',
          'Walk them through critical areas (routes, muster points) where possible.',
        ],
      },
    ],
    crewDiscussion: [
      'What do we currently do well – and badly – in new starter briefings?',
      'What one change would make our inductions more memorable and useful?',
    ],
    tags: ['HSE', 'Induction', 'Visitors', 'Briefing'],
  },
];
