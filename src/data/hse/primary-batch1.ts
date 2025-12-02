import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'HSE';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const HSE_PRIMARY_BATCH1: TrainingTemplate[] = [
  {
    id: makeId('primary', 1),
    focus: FOCUS,
    shortTitle: 'Legal duties and HSE framework',
    fullTitle: 'Legal Duties and the HSE Framework – UK / EU',
    purpose:
      'Give workers a clear, practical picture of who is legally responsible for what under health and safety law – and how that affects daily work.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Fine after fall from unguarded mezzanine',
      body:
        'In 2018, a UK manufacturer was fined after an employee fell from an unguarded mezzanine edge while moving stock. The investigation found no suitable risk assessment, poor supervision, and unclear responsibilities for checking guardrails.',
      lesson:
        'When duties are vague, controls fall through the cracks. The law expects clear responsibility, suitable risk assessment, and supervision – not “we thought someone was doing it.”',
    },
    keyFactsAndReferences: [
      'The Health and Safety at Work etc. Act 1974 places general duties on employers, employees, and others.',
      'The Management of Health and Safety at Work Regulations require suitable and sufficient risk assessments.',
      'Directors, managers, and supervisors can be personally prosecuted if serious failures occur.',
    ],
    sections: [
      {
        id: 'duties',
        title: 'Who is responsible for what?',
        bullets: [
          'Employers: provide safe plant, systems of work, information, training, and supervision.',
          'Managers / supervisors: implement controls, monitor standards, and intervene when things drift.',
          'Employees: take reasonable care, follow instructions, use PPE, and report defects or concerns.',
        ],
      },
      {
        id: 'practical_impact',
        title: 'What this means on the shop floor',
        bullets: [
          'If you see a hazard, you are part of the legal control system – not a bystander.',
          'Supervisors must challenge unsafe behaviour and missing controls immediately.',
          'Documents (risk assessments, permits, inspections) must match what actually happens in the field.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do roles and responsibilities feel unclear in our workplace?',
      'What kinds of problems do you think the HSE would look for first if they visited today?',
    ],
    tags: ['HSE', 'Legal duties', 'UK', 'EU'],
  },
  {
    id: makeId('primary', 2),
    focus: FOCUS,
    shortTitle: 'Risk assessment and hierarchy of control',
    fullTitle: 'Risk Assessment and the Hierarchy of Control – HSE',
    purpose:
      'Make risk assessment a living tool, not a file in a drawer, and focus on eliminating risk at source wherever possible.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: '“Generic” assessment misses real task hazard',
      body:
        'A warehouse used a generic manual handling risk assessment written years earlier. When a new product line arrived on oversized pallets, workers improvised to move loads. One employee suffered a serious back injury. The assessment had never been updated to match the actual loads and layout.',
      lesson:
        'Copy-and-paste assessments do not protect real people. They must be specific to the task, workplace, and current conditions.',
    },
    keyFactsAndReferences: [
      'The Management of Health and Safety at Work Regulations require “suitable and sufficient” risk assessments.',
      'The hierarchy of control: eliminate, substitute, engineer, administrate, and PPE as a last line of defence.',
      'Assessments must be reviewed when processes, equipment, or layouts change.',
    ],
    sections: [
      {
        id: '5_steps',
        title: 'Five steps to risk assessment (HSE approach)',
        bullets: [
          'Identify hazards – what could cause harm?',
          'Decide who might be harmed and how.',
          'Evaluate risks and decide on precautions using the hierarchy of control.',
          'Record your findings and implement the controls.',
          'Review and update as needed.',
        ],
      },
      {
        id: 'controls',
        title: 'Using the hierarchy of control in practice',
        bullets: [
          'Eliminate: remove the need for the task or the hazard entirely.',
          'Substitute: use safer materials, equipment, or methods.',
          'Engineering: physical changes like guarding, separation, or automation.',
          'Administrative: training, planning, permits, supervision, signage.',
          'PPE: last line of defence, never the only control for high risks.',
        ],
      },
    ],
    crewDiscussion: [
      'Which of our jobs most obviously need a better or updated risk assessment?',
      'Where are we relying too heavily on PPE instead of higher-level controls?',
    ],
    tags: ['HSE', 'Risk assessment', 'Hierarchy of control'],
  },
  {
    id: makeId('primary', 3),
    focus: FOCUS,
    shortTitle: 'Work at height – UK / EU focus',
    fullTitle: 'Work at Height – Controls and Planning – HSE',
    purpose:
      'Prevent falls from height by focusing on planning, selection of equipment, and avoiding work at height where possible.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Fall from ladder while changing light fitting',
      body:
        'A maintenance worker in a UK factory fell about 3 metres from a ladder while changing a light fitting. The ladder was the “usual way” to do the job, and no one had considered using a podium step or mobile scaffold. The worker suffered fractures and the employer was fined.',
      lesson:
        'Under Work at Height Regulations, you must avoid work at height where you can – and where you cannot, you must plan and use the right equipment.',
    },
    keyFactsAndReferences: [
      'The Work at Height Regulations 2005 require avoidance, prevention, and mitigation of falls.',
      'Ladders are for short-duration, low-risk tasks where three points of contact can be maintained.',
      'Fragile surfaces, edges, and openings need specific controls.',
    ],
    sections: [
      {
        id: 'planning',
        title: 'Planning work at height',
        bullets: [
          'Can the task be brought down to ground level instead?',
          'Is there a safer access method than a ladder (podium, MEWP, scaffold)?',
          'Who is competent to plan and supervise the job?',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and equipment',
        bullets: [
          'Use collective fall prevention first (guardrails, platforms) before personal systems.',
          'Inspect ladders, platforms, and harnesses before use.',
          'Control dropped-object risk – toe boards, tool lanyards, exclusion zones.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are we currently using ladders that might justify a safer access method?',
      'What are the most significant height risks in our workplace this month?',
    ],
    tags: ['HSE', 'Work at height', 'Falls', 'UK'],
  },
  {
    id: makeId('primary', 4),
    focus: FOCUS,
    shortTitle: 'Manual handling and musculoskeletal injury',
    fullTitle: 'Manual Handling and Musculoskeletal Injury Prevention – HSE',
    purpose:
      'Reduce back injuries and strains by changing how loads are handled, not just telling people to “lift correctly.”',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Repetitive lifting leads to long-term back damage',
      body:
        'An employee in a distribution centre developed chronic back problems after years of repetitively lifting awkward boxes from low pallets. The original assessment focused on a “training course” rather than redesigning the job.',
      lesson:
        'The law expects employers to avoid hazardous manual handling where reasonably practicable – not just train people to lift the same bad loads.',
    },
    keyFactsAndReferences: [
      'The Manual Handling Operations Regulations 1992 require avoiding hazardous manual handling where reasonably practicable.',
      'Risk factors include load weight, shape, frequency, posture, and environment.',
      'Mechanical aids and job redesign are often more effective than training alone.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where manual handling risks hide',
        bullets: [
          'Frequent lifting, pushing, or pulling tasks.',
          'Loads stored on the floor, above shoulder height, or deep inside racking.',
          'Twisting while carrying, or carrying over long distances.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and improvements',
        bullets: [
          'Use pallet lifters, conveyors, and mechanical aids where possible.',
          'Change storage heights and layout to keep loads between mid-thigh and shoulder height.',
          'Rotate tasks and allow recovery time for high-strain work.',
        ],
      },
    ],
    crewDiscussion: [
      'Which tasks here cause the most “aches and pains” for people?',
      'What simple changes could reduce the amount or severity of lifting we do?',
    ],
    tags: ['HSE', 'Manual handling', 'Musculoskeletal disorders'],
  },
  {
    id: makeId('primary', 5),
    focus: FOCUS,
    shortTitle: 'Workplace transport and reversing vehicles',
    fullTitle: 'Workplace Transport and Reversing Vehicles – HSE',
    purpose:
      'Prevent run-overs and collisions by separating people and vehicles and controlling reversing.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Pedestrian struck by reversing lorry in yard',
      body:
        'A worker was fatally struck by a reversing lorry in a busy UK yard. There were no physical barriers and pedestrians routinely walked through vehicle routes. The investigation highlighted poor layout and lack of a clear traffic management plan.',
      lesson:
        'HSE repeatedly finds that poor yard design, mixed traffic, and uncontrolled reversing are at the heart of serious transport incidents.',
    },
    keyFactsAndReferences: [
      'HSE guidance on workplace transport stresses “safe site, safe vehicle, safe driver.”',
      'Segregation of vehicles and pedestrians is a primary control, not an optional extra.',
      'Reversing should be minimised; where unavoidable, use one-way systems, turning circles, or trained banksmen.',
    ],
    sections: [
      {
        id: 'layout',
        title: 'Safe site – layout and segregation',
        bullets: [
          'Provide dedicated pedestrian walkways with barriers where possible.',
          'Keep loading and reversing areas free of unnecessary foot traffic.',
          'Use clear markings, signage, and lighting in traffic routes.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and behaviour',
        bullets: [
          'Plan vehicle movements to minimise reversing.',
          'Use trained banksmen and standard signals where reversing cannot be eliminated.',
          'Prohibit mobile phone use by drivers when vehicles are moving on site.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do people and vehicles mix most dangerously on our site?',
      'What practical changes would make our traffic routes feel obviously safer?',
    ],
    tags: ['HSE', 'Workplace transport', 'Reversing', 'Struck-by'],
  },
  {
    id: makeId('primary', 6),
    focus: FOCUS,
    shortTitle: 'Machinery safety and guarding (PUWER)',
    fullTitle: 'Machinery Safety and Guarding – PUWER Focus – HSE',
    purpose:
      'Prevent entanglement, contact, and crushing injuries on machinery through proper guarding and isolation.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Hand trapped in unguarded conveyor nip point',
      body:
        'A worker attempted to clear a minor jam on a conveyor while it was running. A missing guard allowed his hand into a nip point, causing severe injuries. The company had removed the guard to “make cleaning easier.”',
      lesson:
        'Under PUWER, guards cannot be removed or bypassed for convenience. Cleaning and maintenance must be designed to be safe.',
    },
    keyFactsAndReferences: [
      'The Provision and Use of Work Equipment Regulations 1998 (PUWER) require guarding of dangerous parts of machinery.',
      'Guards should be fixed or interlocked; trip devices and emergency stops are additional safeguards.',
      'Isolation and lock-off are required before clearing jams or carrying out maintenance.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Dangerous parts and common failures',
        bullets: [
          'Nip points on rollers, belts, and chains.',
          'Rotating shafts, chucks, and cutting tools.',
          'Unprotected in-running nips at feed points or transfer areas.',
        ],
      },
      {
        id: 'controls',
        title: 'Practical controls',
        bullets: [
          'Never remove or defeat a guard or interlock to “get the job done.”',
          'Use isolation and lock-off before clearing blockages.',
          'Report damaged or missing guards immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we have guards that are regularly removed or propped open?',
      'How could we redesign cleaning or maintenance to keep guards in place?',
    ],
    tags: ['HSE', 'PUWER', 'Machinery guarding'],
  },
  {
    id: makeId('primary', 7),
    focus: FOCUS,
    shortTitle: 'Hazardous substances and COSHH basics',
    fullTitle: 'Hazardous Substances and COSHH Basics – HSE',
    purpose:
      'Prevent illness from chemicals, dusts, and fumes by using COSHH controls properly, not just storing data sheets.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Isocyanate exposure leads to asthma',
      body:
        'A sprayer working with isocyanate-based paint developed occupational asthma after repeated exposure in poorly ventilated conditions. COSHH assessments existed but had not been translated into practical controls on the shop floor.',
      lesson:
        'COSHH is about controlling real exposures, not just filling in forms. Ventilation, process changes, and PPE must actually match the risk.',
    },
    keyFactsAndReferences: [
      'The Control of Substances Hazardous to Health Regulations (COSHH) require assessment and control of exposure.',
      'Controls might include substitution, containment, local exhaust ventilation, and PPE.',
      'Monitoring and health surveillance may be required for some substances.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where hazardous substances show up',
        bullets: [
          'Solvents, paints, cleaning agents, and adhesives.',
          'Dusts from cutting, grinding, sanding, and handling powders.',
          'Fumes from welding, soldering, and thermal processes.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls that actually work',
        bullets: [
          'Use safer products where possible (low VOC, less hazardous substances).',
          'Keep lids on containers and use local exhaust ventilation where provided.',
          'Wear the right RPE/respirators and maintain a good face seal (no beards where tight-fitting RPE is required).',
        ],
      },
    ],
    crewDiscussion: [
      'Which jobs here create the most dust, fumes, or vapours?',
      'What COSHH controls do we rely on that could be strengthened or better explained?',
    ],
    tags: ['HSE', 'COSHH', 'Chemicals', 'Dust'],
  },
  {
    id: makeId('primary', 8),
    focus: FOCUS,
    shortTitle: 'Fire safety and emergency routes',
    fullTitle: 'Fire Safety, Alarms, and Emergency Routes – HSE',
    purpose:
      'Keep people able to escape quickly by maintaining clear routes, working alarms, and realistic drills.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Fire exits blocked by stored pallets',
      body:
        'During an inspection after a small fire in a production area, investigators found multiple fire exits blocked by pallets and waste. Staff reported they “never used those doors anyway.”',
      lesson:
        'Blocked exits turn small fires into major incidents. Fire safety is about what happens in the first few minutes.',
    },
    keyFactsAndReferences: [
      'The Regulatory Reform (Fire Safety) Order 2005 places duties on the “responsible person” to ensure safe means of escape.',
      'Fire risk assessments must be in place and kept up to date.',
      'Escape routes must be clear, signed, and adequate for the number of people.',
    ],
    sections: [
      {
        id: 'routes',
        title: 'Routes, doors, and alarms',
        bullets: [
          'Keep escape routes and fire doors clear at all times.',
          'Check that emergency lighting and signage are visible and working.',
          'Know the sound of the fire alarm and the nearest exit from your work area.',
        ],
      },
      {
        id: 'behaviour',
        title: 'Behaviour during alarms and drills',
        bullets: [
          'Do not ignore alarms or assume “it’s just a test.”',
          'Walk quickly to your assembly point – do not stop to collect belongings.',
          'Report anyone missing or mobility issues to your fire marshal or supervisor.',
        ],
      },
    ],
    crewDiscussion: [
      'Which exits or escape routes are most at risk of being blocked here?',
      'How confident are you that everyone knows where to go if the alarm sounds?',
    ],
    tags: ['HSE', 'Fire safety', 'Emergency routes'],
  },
  {
    id: makeId('primary', 9),
    focus: FOCUS,
    shortTitle: 'Display screen equipment and ergonomics',
    fullTitle: 'Display Screen Equipment and Ergonomics – HSE',
    purpose:
      'Prevent long-term discomfort and musculoskeletal problems in office and control-room work through better ergonomic setups and habits.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Neck and shoulder pain in control room operator',
      body:
        'A control room operator reported severe neck and shoulder pain after years of working with screens mounted too high and a chair that could not be adjusted properly. A simple workstation assessment made a major difference.',
      lesson:
        'Display screen work can cause significant harm if workstations and habits are poor. Small changes in layout and posture pay off long-term.',
    },
    keyFactsAndReferences: [
      'The Health and Safety (Display Screen Equipment) Regulations require assessment and control of DSE risks.',
      'Key controls include adjustable chairs, screen position, lighting, and break patterns.',
      'Users should be trained to set up their own workstations correctly.',
    ],
    sections: [
      {
        id: 'setup',
        title: 'Good workstation basics',
        bullets: [
          'Screen top roughly at eye level; screen at arm’s length distance.',
          'Feet flat on the floor or on a footrest, thighs roughly horizontal.',
          'Keyboard and mouse close to the body; wrists in a neutral position.',
        ],
      },
      {
        id: 'habits',
        title: 'Healthy work habits',
        bullets: [
          'Take regular microbreaks – change posture, stand, or stretch.',
          'Avoid cradling phones between ear and shoulder; use headsets where needed.',
          'Report discomfort early – do not wait until pain is severe.',
        ],
      },
    ],
    crewDiscussion: [
      'What parts of your workstation feel most uncomfortable after a long day?',
      'What simple adjustments or equipment could help you work more comfortably?',
    ],
    tags: ['HSE', 'DSE', 'Ergonomics', 'Office'],
  },
  {
    id: makeId('primary', 10),
    focus: FOCUS,
    shortTitle: 'Work-related stress, fatigue, and mental health',
    fullTitle: 'Work-Related Stress, Fatigue, and Mental Health – HSE',
    purpose:
      'Address stress and fatigue as real safety risks that can lead to mistakes, incidents, and long-term health problems.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Near-miss after long shift pattern',
      body:
        'A worker on an intensive shift pattern nearly drove a forklift into racking at the end of a 12-hour night shift. He reported feeling exhausted and unfocused for days.',
      lesson:
        'Fatigue and stress reduce concentration, reaction time, and judgement. They are safety issues, not just personal problems.',
    },
    keyFactsAndReferences: [
      'HSE identifies demands, control, support, relationships, role, and change as key stress factors.',
      'Fatigue increases the likelihood of errors and accidents, especially in safety-critical roles.',
      'Employers should assess and manage psychosocial risks as part of overall health and safety.',
    ],
    sections: [
      {
        id: 'signs',
        title: 'Signs of stress and fatigue',
        bullets: [
          'Difficulty concentrating, memory lapses, or increased mistakes.',
          'Irritability, withdrawal, or conflict with colleagues.',
          'Physical symptoms: headaches, poor sleep, stomach issues.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and support',
        bullets: [
          'Design shift patterns and workloads to allow adequate rest.',
          'Encourage early conversations about stress and fatigue without blame.',
          'Signpost support: occupational health, employee assistance, or GP.',
        ],
      },
    ],
    crewDiscussion: [
      'Which parts of our work or shift pattern feel most draining or stressful?',
      'What practical changes would help reduce stress or fatigue risk for this team?',
    ],
    tags: ['HSE', 'Stress', 'Fatigue', 'Mental health'],
  },
];
