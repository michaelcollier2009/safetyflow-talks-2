import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OHS';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const OHS_PRIMARY_BATCH3: TrainingTemplate[] = [
  {
    id: makeId('primary', 21),
    focus: FOCUS,
    shortTitle: 'Contractor and visitor management',
    fullTitle: 'Contractor and Visitor Management – OHS (Canada/AUS)',
    purpose:
      'Prevent incidents involving contractors and visitors by clarifying responsibilities, inductions, and communication.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Visitor walks into forklift lane',
      body:
        'A client representative arrived on site without an escort and followed the shortest route to an office. They walked directly through an active forklift lane and were nearly struck.',
      lesson:
        'Without clear sign-in, escorts, and traffic controls, visitors and contractors can be exposed to hazards they do not understand.',
    },
    keyFactsAndReferences: [
      'PCBU/employer maintains overall duty of care for everyone on site.',
      'Contractors and visitors must receive information about key site hazards and rules.',
      'Roles and responsibilities should be documented in contracts and procedures.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Common risks for contractors and visitors',
        bullets: [
          'Unfamiliar traffic routes and pedestrian controls.',
          'Unclear PPE requirements or restricted areas.',
          'Assumptions about who is in charge of safety for contractor tasks.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use sign-in, inductions, and escort requirements for non-routine visitors.',
          'Ensure contractor SWMS/JHAs and permits are reviewed and understood.',
          'Clarify who stops work if conditions change or become unsafe.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do contractors or visitors face the highest risk in our workplace?',
      'How can we make it obvious where they may and may not go?',
    ],
    tags: ['OHS', 'Contractors', 'Visitors', 'Traffic management'],
  },
  {
    id: makeId('primary', 22),
    focus: FOCUS,
    shortTitle: 'Isolation and lockout/tagout',
    fullTitle: 'Isolation and Lockout/Tagout – OHS',
    purpose:
      'Control hazardous energy during maintenance, cleaning, and troubleshooting so machinery cannot start unexpectedly.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Unexpected start-up during cleaning',
      body:
        'A worker was cleaning inside a machine when another employee restarted it from a remote panel. The only control in place was a verbal “don’t start it yet.”',
      lesson:
        'If a machine can move, rotate, fall, or pressure-up, it must be properly isolated and locked out before people enter danger zones.',
    },
    keyFactsAndReferences: [
      'All energy sources (electrical, pneumatic, hydraulic, gravity, stored energy) must be identified and controlled.',
      'Personal locks and tags help ensure no one removes isolation without consultation.',
      'Group lockout systems are useful when multiple workers are involved.',
    ],
    sections: [
      {
        id: 'steps',
        title: 'Basic isolation steps',
        bullets: [
          'Identify all energy sources and potential stored energy.',
          'Shut down equipment following the standard procedure.',
          'Apply locks/tags and verify zero energy before starting work.',
        ],
      },
      {
        id: 'expectations',
        title: 'Behaviour expectations',
        bullets: [
          'Never bypass or work around established lockout procedures.',
          'Use your own lock where required; do not share keys.',
          'Stop work if you are unsure whether something is fully isolated.',
        ],
      },
    ],
    crewDiscussion: [
      'Which equipment in our workplace requires formal lockout/tagout?',
      'Have we ever relied on “it should be off” instead of verified isolation?',
    ],
    tags: ['OHS', 'Lockout/tagout', 'Hazardous energy'],
  },
  {
    id: makeId('primary', 23),
    focus: FOCUS,
    shortTitle: 'Machine guarding and interlocks',
    fullTitle: 'Machine Guarding and Interlocks – OHS',
    purpose:
      'Prevent contact with moving parts and nip points using effective guards and interlocks.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Guard removed “just for a moment”',
      body:
        'To clear a jam, a worker removed a fixed guard from a conveyor and left it off “for now.” Another person later reached across the unguarded area and was caught in a nip point.',
      lesson:
        'When guards are removed, incidents are rarely immediate – they often injure the next person who assumes the machine is properly protected.',
    },
    keyFactsAndReferences: [
      'Guards, interlocks, and light curtains are primary controls for many machines.',
      'Defeating or bypassing guards is a serious breach of OHS duties.',
      'Only competent persons should modify or repair guarding systems.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Typical guarding failures',
        bullets: [
          'Fixed guards removed and not replaced after maintenance.',
          'Interlocks defeated with tape, magnets, or tools.',
          'Homemade guards that still allow reach into danger zones.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Stop and report missing or defeated guards immediately.',
          'Do not restart equipment if safety devices are bypassed.',
          'Schedule repairs quickly so production pressure does not drive unsafe workarounds.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our most dangerous moving parts and nip points?',
      'Have we ever seen guards or interlocks bypassed to “keep things running”?',
    ],
    tags: ['OHS', 'Machine guarding', 'Interlocks'],
  },
  {
    id: makeId('primary', 24),
    focus: FOCUS,
    shortTitle: 'Confined space in utilities and facilities',
    fullTitle: 'Confined Space in Utilities and Facilities – OHS',
    purpose:
      'Manage the unique risks of confined spaces such as tanks, pits, and utility vaults.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Two would-be rescuers overcome in pit',
      body:
        'A worker collapsed in a pit with low oxygen. Two co-workers attempted an immediate rescue without testing or breathing apparatus and were also overcome.',
      lesson:
        'Confined space hazards can overcome people in seconds, and unplanned rescues often multiply the number of victims.',
    },
    keyFactsAndReferences: [
      'Confined spaces can have toxic, flammable, or oxygen-deficient atmospheres.',
      'Entry permits, atmospheric testing, and rescue plans are mandatory controls.',
      'Not every tight space is a confined space, but the risk must be assessed.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Typical confined space hazards',
        bullets: [
          'Low oxygen from corrosion, biological activity, or inert gases.',
          'Toxic gases from previous contents or cleaning chemicals.',
          'Engulfment or flooding from liquids and loose materials.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use formal entry permits and atmospheric testing where required.',
          'Isolate lines and equipment that could introduce hazards.',
          'Plan and practice rescue procedures; never enter spontaneously for rescue.',
        ],
      },
    ],
    crewDiscussion: [
      'What spaces in our operations might qualify as confined spaces?',
      'Do we have clear rules about who may authorise and perform entries?',
    ],
    tags: ['OHS', 'Confined space', 'Permits'],
  },
  {
    id: makeId('primary', 25),
    focus: FOCUS,
    shortTitle: 'Biological hazards in healthcare and labs',
    fullTitle: 'Biological Hazards in Healthcare and Laboratories – OHS',
    purpose:
      'Protect workers from infectious materials, sharps injuries, and laboratory biological risks.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Needlestick during hurried procedure',
      body:
        'A nurse rushing between patients recapped a used needle and stuck their finger, requiring blood-borne pathogen follow-up.',
      lesson:
        'Sharps and biological hazards require calm, deliberate technique – rushing can have lifelong consequences.',
    },
    keyFactsAndReferences: [
      'Standard precautions assume all blood and certain body fluids may be infectious.',
      'Sharps containers must be available and used correctly.',
      'Vaccination, training, and post-exposure protocols are key program elements.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Biological risk scenarios',
        bullets: [
          'Needlesticks and cuts from contaminated sharps.',
          'Splashes to eyes, nose, mouth, or broken skin.',
          'Poorly managed waste and contaminated surfaces.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use engineered sharps devices where available.',
          'Do not recap needles unless procedure requires it and controls are in place.',
          'Follow hand hygiene, PPE, and waste disposal protocols every time.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we see the greatest risk of sharps or biological exposure?',
      'Are disposal containers, PPE, and handwashing facilities always close at hand?',
    ],
    tags: ['OHS', 'Biological hazards', 'Healthcare', 'Sharps'],
  },
  {
    id: makeId('primary', 26),
    focus: FOCUS,
    shortTitle: 'Violence and aggression in the workplace',
    fullTitle: 'Violence and Aggression in the Workplace – OHS',
    purpose:
      'Reduce risks of violence, threats, and harassment from customers, clients, or members of the public.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Front-line worker assaulted over service delay',
      body:
        'A customer became abusive over a perceived delay and physically shoved a staff member. The worker had no clear procedures for seeking help or withdrawing from the situation.',
      lesson:
        'Front-line staff must be equipped with training, support, and authority to disengage from unsafe interactions.',
    },
    keyFactsAndReferences: [
      'OHS responsibilities extend to psychological and physical harm from violence.',
      'Risk assessments should cover customer-facing roles and environments.',
      'Clear incident reporting and follow-up are essential.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Situations with higher risk',
        bullets: [
          'Handling complaints or enforcing rules (payments, entry, restrictions).',
          'Working alone with members of the public.',
          'High-stress environments such as emergency departments or crisis services.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Provide training in de-escalation and safe communication.',
          'Use physical controls: barriers, duress alarms, secure rooms.',
          'Support staff to withdraw or call for help when they feel unsafe.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do our people face the highest risk of aggression?',
      'Do staff feel confident that management will back them if they disengage?',
    ],
    tags: ['OHS', 'Violence', 'Aggression', 'Psychosocial risk'],
  },
  {
    id: makeId('primary', 27),
    focus: FOCUS,
    shortTitle: 'Driving, fleet, and journey management',
    fullTitle: 'Driving, Fleet, and Journey Management – OHS',
    purpose:
      'Address road risks for workers who drive as part of their job, including fatigue, distraction, and vehicle condition.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Fatigue-related crash after long day',
      body:
        'A worker drove several hours home after a long shift and veered off the road, resulting in serious injuries.',
      lesson:
        'If work schedules create fatigue, “the drive home” is part of the workplace risk, not just personal time.',
    },
    keyFactsAndReferences: [
      'Driving work must be included in risk assessments and fatigue management plans.',
      'Vehicle condition, weather, and road environment all contribute to risk.',
      'Mobile phone use while driving is a major hazard and often illegal.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Driving risk factors',
        bullets: [
          'Long shifts followed by long drives.',
          'Night driving and poor weather conditions.',
          'Distraction from phones, devices, or in-vehicle systems.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Plan journeys with realistic timeframes and rest breaks.',
          'Prohibit mobile phone use while driving except hands-free where lawful.',
          'Ensure vehicles are maintained and inspected regularly.',
        ],
      },
    ],
    crewDiscussion: [
      'Who in our team drives most for work or commuting?',
      'What changes could reduce fatigue or pressure to rush on the road?',
    ],
    tags: ['OHS', 'Driving', 'Fleet', 'Fatigue'],
  },
  {
    id: makeId('primary', 28),
    focus: FOCUS,
    shortTitle: 'Hot surfaces, steam, and burns',
    fullTitle: 'Hot Surfaces, Steam, and Burns – OHS',
    purpose:
      'Prevent thermal burns in kitchens, plants, and maintenance work.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Cook burned by hidden steam release',
      body:
        'A cook opened a lid on a large kettle without standing back, and a rush of steam caused facial burns.',
      lesson:
        'Hot surfaces and steam often look harmless until contact or release occurs – procedures and PPE must be followed every time.',
    },
    keyFactsAndReferences: [
      'Burns can result from direct contact, splashes, and steam releases.',
      'Protective clothing and face/hand protection are key controls.',
      'Clear signage and guarding around hot plant reduce accidental contact.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Common burn scenarios',
        bullets: [
          'Opening pressurised vessels or kettles too quickly.',
          'Contact with hot pipes, tanks, or exhaust surfaces.',
          'Hot oil splashes in kitchens and maintenance shops.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use procedures that allow gradual pressure/steam release.',
          'Wear appropriate PPE for hot work and cooking tasks.',
          'Mark and guard hot surfaces that workers might brush against.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our highest burn risks – kitchen, boiler room, maintenance areas?',
      'Do workers have the right PPE and tools to handle hot items safely?',
    ],
    tags: ['OHS', 'Burns', 'Hot work', 'Steam'],
  },
  {
    id: makeId('primary', 29),
    focus: FOCUS,
    shortTitle: 'Change management and new processes',
    fullTitle: 'Change Management and New Processes – OHS',
    purpose:
      'Ensure safety is considered whenever equipment, processes, or staffing arrangements change.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Shortcut introduced during process change',
      body:
        'A new production line was added under time pressure. Safety procedures were not fully updated, and workers created informal shortcuts that bypassed guards.',
      lesson:
        'If safety is not built into change, new systems can quietly introduce serious hazards.',
    },
    keyFactsAndReferences: [
      'Management of change (MOC) processes help identify new hazards before implementation.',
      'Worker input is critical for understanding real-world impacts of changes.',
      'Temporary arrangements can become permanent without formal review.',
    ],
    sections: [
      {
        id: 'triggers',
        title: 'When to apply change management',
        bullets: [
          'New or modified equipment or processes.',
          'Changes in layout, traffic flows, or building use.',
          'Significant staffing changes or new contractors.',
        ],
      },
      {
        id: 'controls',
        title: 'Effective change controls',
        bullets: [
          'Include safety staff and front-line workers in planning.',
          'Update risk assessments, procedures, and training before go-live.',
          'Monitor early operations and fix issues quickly.',
        ],
      },
    ],
    crewDiscussion: [
      'What recent changes have we made, and were they formally risk-assessed?',
      'How can we make sure safety is always part of future change discussions?',
    ],
    tags: ['OHS', 'Management of change', 'Processes'],
  },
  {
    id: makeId('primary', 30),
    focus: FOCUS,
    shortTitle: 'Psychosocial risks and workload',
    fullTitle: 'Psychosocial Risks and Workload – OHS',
    purpose:
      'Address psychosocial risks such as excessive workload, bullying, and lack of support that can harm mental and physical health.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Burnout and error after sustained overload',
      body:
        'A small team absorbed extra duties after restructures. Over months, long hours and constant pressure led to burnout and a serious error that harmed a client relationship.',
      lesson:
        'Psychosocial risks are real safety issues. Chronic stress and overload eventually show up as mistakes, illness, and turnover.',
    },
    keyFactsAndReferences: [
      'Modern OHS laws increasingly recognise psychosocial risks.',
      'Work design, workload, and support from leaders are key influences.',
      'Early intervention and open communication can prevent escalation.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Examples of psychosocial risks',
        bullets: [
          'Unrealistic workloads and deadlines.',
          'Bullying, harassment, or exclusion.',
          'Low control over work combined with high responsibility.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Monitor workload and staffing and adjust before burnout occurs.',
          'Set clear standards against bullying and harassment with trusted reporting paths.',
          'Encourage supportive leadership conversations and peer check-ins.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do people feel the most pressure or lack of control?',
      'What changes would make our work more sustainable and supportive?',
    ],
    tags: ['OHS', 'Psychosocial', 'Workload', 'Mental health'],
  },
];
