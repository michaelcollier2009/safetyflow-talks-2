import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'HSE';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const HSE_PRIMARY_BATCH3: TrainingTemplate[] = [
  {
    id: makeId('primary', 21),
    focus: FOCUS,
    shortTitle: 'Display screen equipment (DSE) and office ergonomics',
    fullTitle: 'Display Screen Equipment (DSE) and Office Ergonomics – HSE',
    purpose:
      'Prevent long term musculoskeletal issues and eye strain by setting up workstations correctly and taking sensible breaks.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Chronic neck pain from poor workstation layout',
      body:
        'An administrator worked for years with her monitor off to one side and a chair with no proper support. She often skipped breaks to keep up with workload. She developed persistent neck and shoulder pain and needed long term treatment.',
      lesson:
        'Small workstation issues add up over thousands of hours. DSE assessments and simple changes can prevent long term harm.',
    },
    keyFactsAndReferences: [
      'The Health and Safety (Display Screen Equipment) Regulations require assessment of workstations.',
      'Good posture, suitable chairs, and correct screen height reduce strain.',
      'Short, frequent breaks are more effective than occasional long ones.',
    ],
    sections: [
      {
        id: 'setup',
        title: 'Workstation set up',
        bullets: [
          'Top of the screen roughly at eye level and directly in front of you.',
          'Chair adjusted so feet are flat on the floor or on a footrest.',
          'Keyboard and mouse close enough to avoid reaching and hunching.',
        ],
      },
      {
        id: 'habits',
        title: 'Healthy working habits',
        bullets: [
          'Take short movement breaks every 30–60 minutes.',
          'Change tasks where possible to avoid long continuous keyboard work.',
          'Report discomfort early so adjustments can be made.',
        ],
      },
    ],
    crewDiscussion: [
      'What small change would make your workstation more comfortable today?',
      'How easy is it in practice to take short breaks from screen work here?',
    ],
    tags: ['HSE', 'DSE', 'Ergonomics', 'Office'],
  },
  {
    id: makeId('primary', 22),
    focus: FOCUS,
    shortTitle: 'Workplace transport and pedestrian safety',
    fullTitle: 'Workplace Transport and Pedestrian Safety – HSE',
    purpose:
      'Prevent people being struck by vehicles by designing and enforcing safe separation of vehicles and pedestrians.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Warehouse pedestrian struck by reversing truck',
      body:
        'A warehouse worker was struck by a reversing lift truck while walking through a shared traffic route. Markings were faded and there was no clear one way system.',
      lesson:
        'Where people and vehicles mix, design and discipline must work together. Layout that relies only on driver care is not enough.',
    },
    keyFactsAndReferences: [
      'HSE guidance on workplace transport stresses the need for safe site layout and management.',
      'Clear routes, speed control, and segregation are key controls.',
      'Reversing manoeuvres carry particular risk and should be minimised.',
    ],
    sections: [
      {
        id: 'layout',
        title: 'Safe layout principles',
        bullets: [
          'Separate pedestrian walkways from vehicle routes wherever practicable.',
          'Provide clear crossing points with good visibility.',
          'Use one way systems to reduce reversing where possible.',
        ],
      },
      {
        id: 'behaviour',
        title: 'Behaviour and expectations',
        bullets: [
          'Drivers follow set routes, speed limits, and use lights and horns appropriately.',
          'Pedestrians use marked walkways and do not cut across vehicle routes.',
          'Supervisors correct unsafe shortcuts immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are the biggest risks from vehicles and pedestrians mixing on our site?',
      'What simple change would most improve transport safety here?',
    ],
    tags: ['HSE', 'Workplace transport', 'Pedestrians', 'Vehicles'],
  },
  {
    id: makeId('primary', 23),
    focus: FOCUS,
    shortTitle: 'Loading, unloading, and securing vehicles',
    fullTitle: 'Loading, Unloading, and Securing Vehicles – HSE',
    purpose:
      'Prevent falls, crush injuries, and load shift incidents during loading and unloading operations.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Load falls during curtain side trailer unloading',
      body:
        'A pallet stacked above head height shifted as the curtain was opened, falling towards a worker standing alongside the trailer.',
      lesson:
        'Loading and unloading is a high risk activity. Poorly restrained loads and people in the wrong place create serious hazards.',
    },
    keyFactsAndReferences: [
      'Loads must be secured to withstand braking, cornering, and gradients.',
      'Safe systems of work are needed for sheeting, opening curtains, and accessing trailers.',
      'Edge protection or alternative systems may be needed to avoid falls from vehicles.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Common hazards',
        bullets: [
          'Workers standing in the line of fire when curtains are opened.',
          'Climbing on loads or trailer beds without protection.',
          'Inadequate restraints allowing loads to move in transit.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Design loading patterns so loads are stable and properly secured.',
          'Keep people clear of potential load movement when curtains or doors are opened.',
          'Use appropriate access equipment instead of climbing on vehicles.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we load or unload vehicles, and what are the main risks there?',
      'What improvement would make those activities safer and more controlled?',
    ],
    tags: ['HSE', 'Loading', 'Unloading', 'Load securing'],
  },
  {
    id: makeId('primary', 24),
    focus: FOCUS,
    shortTitle: 'Lone working and remote work risks',
    fullTitle: 'Lone Working and Remote Work Risks – HSE',
    purpose:
      'Protect people who work alone, off site, or outside normal hours by ensuring they have support and safe systems.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Lone worker injured with no effective check in system',
      body:
        'An engineer working alone in a remote plant slipped and injured his ankle. His phone battery was dead and there was no check in procedure. He remained on the floor for several hours before help arrived.',
      lesson:
        'Lone working is not automatically unsafe, but it requires specific controls for communication, supervision, and emergency response.',
    },
    keyFactsAndReferences: [
      'Employers must assess risks for lone workers and ensure they are not exposed to unacceptable risk.',
      'Suitable communication and monitoring arrangements are essential.',
      'Some tasks should never be done alone.',
    ],
    sections: [
      {
        id: 'risks',
        title: 'Typical lone work risks',
        bullets: [
          'Delayed response if someone is injured or taken ill.',
          'Aggression or violence during visits to unfamiliar locations.',
          'Loss of communication or navigation in remote areas.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use check in / check out procedures or lone worker devices.',
          'Set clear rules on which tasks cannot be carried out alone.',
          'Ensure lone workers know emergency contacts and routes.',
        ],
      },
    ],
    crewDiscussion: [
      'Who in our organisation spends time working alone or off site?',
      'Are our current check in arrangements strong enough for those roles?',
    ],
    tags: ['HSE', 'Lone working', 'Remote work'],
  },
  {
    id: makeId('primary', 25),
    focus: FOCUS,
    shortTitle: 'Working outdoors – weather and environmental exposure',
    fullTitle:
      'Working Outdoors – Weather, Environmental Exposure, and Seasonal Risks – HSE',
    purpose:
      'Prevent harm from heat, cold, sun exposure, and sudden weather changes when working outdoors.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Heat stress during outdoor summer work',
      body:
        'A worker collapsed from heat stress while labouring in direct sun without breaks or shade. The team underestimated the risk because the task was “just outside for a few hours.”',
      lesson:
        'Weather risks change through the year. Heat, cold, and UV exposure all need planning and simple protective measures.',
    },
    keyFactsAndReferences: [
      'HSE guidance covers heat stress, cold stress, and sun exposure as workplace hazards.',
      'Hydration, rest breaks, and suitable clothing are key controls.',
      'Weather can also affect ground conditions, visibility, and driving.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Outdoor hazards',
        bullets: [
          'Heat and sun leading to dehydration, heat stress, and sunburn.',
          'Cold and wet leading to hypothermia and reduced dexterity.',
          'Wind, rain, and ice affecting footing and vehicle control.',
        ],
      },
      {
        id: 'controls',
        title: 'Practical controls',
        bullets: [
          'Plan work to avoid the hottest part of the day where possible.',
          'Provide shade, warm rest areas, and appropriate clothing.',
          'Adjust work rate and break patterns when conditions are extreme.',
        ],
      },
    ],
    crewDiscussion: [
      'How do we currently adapt work to different weather conditions?',
      'What extra measures would make outdoor work safer in extreme heat or cold?',
    ],
    tags: ['HSE', 'Outdoor work', 'Weather', 'Heat', 'Cold'],
  },
  {
    id: makeId('primary', 26),
    focus: FOCUS,
    shortTitle: 'Respiratory protective equipment (RPE) and fit testing',
    fullTitle:
      'Respiratory Protective Equipment (RPE) and Fit Testing – HSE',
    purpose:
      'Ensure respiratory protection actually works by selecting the right type and making sure it fits the wearer.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Dust exposure despite wearing a tight fitting mask',
      body:
        'A worker developed breathing difficulties after years of exposure to fine dust. He wore a disposable mask but had never been fit tested and often had stubble.',
      lesson:
        'RPE that does not fit or is worn incorrectly offers little real protection. Fit testing and user checks are critical.',
    },
    keyFactsAndReferences: [
      'HSE expects fit testing for tight fitting RPE such as disposable and reusable half masks.',
      'RPE must be suitable for the substance, task, and wearer.',
      'Users must be clean shaven where the mask seals to the face.',
    ],
    sections: [
      {
        id: 'selection',
        title: 'Selecting RPE',
        bullets: [
          'Identify the hazard and use appropriate filter or supplied air system.',
          'Check the assigned protection factor is adequate for the task.',
          'Consider comfort and compatibility with other PPE.',
        ],
      },
      {
        id: 'fit_use',
        title: 'Fit testing and daily use',
        bullets: [
          'Carry out initial fit testing and repeat when there are changes.',
          'Perform a seal check every time the mask is donned.',
          'Store RPE clean and protected when not in use.',
        ],
      },
    ],
    crewDiscussion: [
      'Who here relies on tight fitting RPE and has been properly fit tested?',
      'What gets in the way of using RPE correctly on every exposure task?',
    ],
    tags: ['HSE', 'RPE', 'Fit testing', 'Respiratory'],
  },
  {
    id: makeId('primary', 27),
    focus: FOCUS,
    shortTitle: 'Contractor permits to work and isolations',
    fullTitle: 'Contractor Permits to Work and Isolations – HSE',
    purpose:
      'Prevent major incidents during non routine or high risk contractor work by using robust permit to work systems.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Hot work carried out without checking flammable atmosphere',
      body:
        'A contractor carried out hot work in an area where flammable vapours were present. There was no formal permit and checks were informal.',
      lesson:
        'Permits to work are essential for high risk tasks. Skipping them to “keep things moving” can have catastrophic consequences.',
    },
    keyFactsAndReferences: [
      'HSE guidance highlights permits for hot work, confined spaces, electrical work, and other high risk tasks.',
      'Permits are a formal written system, not just a signature.',
      'Isolation, gas testing, and fire watch may all form part of the permit controls.',
    ],
    sections: [
      {
        id: 'when',
        title: 'When permits apply',
        bullets: [
          'Hot work in or near flammable atmospheres or combustible materials.',
          'Confined space entry or work on high voltage systems.',
          'Complex work where multiple isolations are needed.',
        ],
      },
      {
        id: 'roles',
        title: 'Roles and expectations',
        bullets: [
          'Issuers must be competent and have authority to insist on controls.',
          'Contractors must follow permit conditions and stop if conditions change.',
          'Everyone involved must understand the scope and limits of the work.',
        ],
      },
    ],
    crewDiscussion: [
      'Which tasks on our site require a permit to work?',
      'Have we ever seen work start before a permit was fully in place?',
    ],
    tags: ['HSE', 'Permits to work', 'Contractors', 'Isolations'],
  },
  {
    id: makeId('primary', 28),
    focus: FOCUS,
    shortTitle: 'Emergency preparedness and drills',
    fullTitle: 'Emergency Preparedness and Drills – HSE',
    purpose:
      'Ensure that when alarms sound, people know what to do and critical roles are fulfilled without panic.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Confused evacuation slows response to real fire',
      body:
        'During a real fire alarm, some staff assumed it was another test and delayed evacuation. Fire wardens were unsure which areas they owned.',
      lesson:
        'Emergency plans must be simple, practiced, and understood. Drills should feel realistic enough that people take them seriously.',
    },
    keyFactsAndReferences: [
      'Fire safety law and HSE guidance expect planned emergency arrangements.',
      'Drills test not only evacuation time but clarity of roles and communication.',
      'Plans must consider visitors, contractors, and people with reduced mobility.',
    ],
    sections: [
      {
        id: 'plan',
        title: 'Key elements of a good plan',
        bullets: [
          'Clear alarm signals and assembly points.',
          'Named roles such as wardens, incident coordinators, and first aiders.',
          'Procedures for contacting emergency services and accounting for people.',
        ],
      },
      {
        id: 'drills',
        title: 'Making drills effective',
        bullets: [
          'Hold drills often enough that routes and actions are familiar.',
          'Review how well communication and accountability worked.',
          'Update plans when layouts, staffing, or risks change.',
        ],
      },
    ],
    crewDiscussion: [
      'When was our last realistic emergency drill and what did we learn?',
      'What part of our current plan feels most unclear to you?',
    ],
    tags: ['HSE', 'Emergency planning', 'Drills', 'Fire'],
  },
  {
    id: makeId('primary', 29),
    focus: FOCUS,
    shortTitle: 'Housekeeping, storage, and material stacking',
    fullTitle: 'Housekeeping, Storage, and Material Stacking – HSE',
    purpose:
      'Prevent trips, falling objects, and blocked escape routes by controlling housekeeping and storage discipline.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Collapse of poorly stacked materials in store',
      body:
        'A stack of boxes stored too high and uneven collapsed when a worker removed one from the bottom. He was struck and injured.',
      lesson:
        'Housekeeping is a core control, not an aesthetic issue. Poor storage often leads directly to injuries.',
    },
    keyFactsAndReferences: [
      'HSE guidance expects safe stacking, clear walkways, and unblocked exits.',
      'Poor housekeeping contributes to many slips, trips, and manual handling incidents.',
    ],
    sections: [
      {
        id: 'areas',
        title: 'Areas to watch',
        bullets: [
          'Main walkways, stairwells, and fire exits.',
          'Stores and racking areas where materials are stacked.',
          'Under desks, between machines, and informal “temporary” storage spots.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Keep routes clear and remove waste promptly.',
          'Stack materials stable, within rated heights and capacities.',
          'Treat housekeeping as part of the job, not an optional extra.',
        ],
      },
    ],
    crewDiscussion: [
      'Which areas of our site are most cluttered right now?',
      'What needs to change so that good housekeeping is possible every day?',
    ],
    tags: ['HSE', 'Housekeeping', 'Storage'],
  },
  {
    id: makeId('primary', 30),
    focus: FOCUS,
    shortTitle: 'Behavioural safety and speaking up',
    fullTitle: 'Behavioural Safety and Speaking Up – HSE',
    purpose:
      'Build a culture where people are willing and able to challenge unsafe situations and support each other.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Near miss not challenged becomes serious injury later',
      body:
        'A shortcut around a guardrail was seen several times but never challenged. Eventually a worker fell from the edge, suffering serious injuries.',
      lesson:
        'When people see unsafe acts and say nothing, habits form. Culture is the sum of what we walk past as well as what we enforce.',
    },
    keyFactsAndReferences: [
      'HSE emphasises leadership, worker involvement, and culture as foundations for safety.',
      'Behavioural programmes must focus on systems as well as individual choices.',
      'Peer to peer intervention can stop many incidents before they develop.',
    ],
    sections: [
      {
        id: 'principles',
        title: 'Principles',
        bullets: [
          'Everyone has the right and responsibility to stop unsafe work.',
          'Supervisors set the tone by how they react to bad news or challenge.',
          'Focus on fixing conditions and systems, not just blaming individuals.',
        ],
      },
      {
        id: 'practice',
        title: 'Practical behaviours',
        bullets: [
          'Thank people who raise concerns or near misses.',
          'Use calm, specific language when challenging unsafe behaviour.',
          'Follow up and feed back on actions taken so people see change.',
        ],
      },
    ],
    crewDiscussion: [
      'How easy does it feel to challenge unsafe situations here in reality?',
      'What one change from management or supervisors would make it easier to speak up?',
    ],
    tags: ['HSE', 'Behavioural safety', 'Culture', 'Speaking up'],
  },
];
