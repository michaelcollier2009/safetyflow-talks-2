import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OHS';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const OHS_PRIMARY_BATCH1: TrainingTemplate[] = [
  {
    id: makeId('primary', 1),
    focus: FOCUS,
    shortTitle: 'Due diligence and legal duties',
    fullTitle: 'Due Diligence and Legal Duties – OHS (Canada/AUS)',
    purpose:
      'Clarify the legal duties of employers, supervisors, and workers, and what “due diligence” really means in practice.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Supervisor charged after predictable injury',
      body:
        'In a Canadian warehouse, a worker suffered a serious crush injury on a pallet truck with known brake issues. The supervisor had accepted repeated verbal complaints but never logged them or removed the unit from service. After the incident, both the company and the supervisor faced charges for failing to exercise due diligence.',
      lesson:
        'Due diligence is not about paperwork after the fact. It is about being able to show that hazards were identified, controls were implemented, and concerns were acted on in a timely way.',
    },
    keyFactsAndReferences: [
      'OHS laws in Canada and Australia impose duties on employers, supervisors, and workers to take every reasonable precaution to protect health and safety.',
      'Due diligence means being able to demonstrate that reasonable steps were taken to foresee, prevent, and respond to hazards.',
      'Verbal complaints, known defects, and repeated near misses all increase the duty to act.',
    ],
    sections: [
      {
        id: 'roles',
        title: 'Who is responsible for what',
        bullets: [
          'Employers: provide safe systems of work, equipment, training, and supervision.',
          'Supervisors/leaders: enforce procedures, correct unsafe acts, and act on reports.',
          'Workers: follow procedures, use PPE, and report hazards and incidents.',
        ],
      },
      {
        id: 'due_diligence',
        title: 'Due diligence in real life',
        bullets: [
          'Identify foreseeable hazards and document how they are controlled.',
          'Respond to concerns, defects, and near misses and record actions taken.',
          'Verify that controls (training, guarding, permits) are actually used on the floor.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we rely heavily on “common sense” instead of clear controls?',
      'What kinds of issues get talked about informally but never recorded or fixed?',
    ],
    tags: ['OHS', 'Due diligence', 'Legal duties', 'Canada', 'Australia'],
  },
  {
    id: makeId('primary', 2),
    focus: FOCUS,
    shortTitle: 'Worker rights: know, participate, refuse',
    fullTitle: 'Worker Rights: Know, Participate, Refuse Unsafe Work – OHS',
    purpose:
      'Reinforce core worker rights under Canadian and Australian OHS law and how to use them without fear of reprisal.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Refusal stops exposure to hidden atmospheric hazard',
      body:
        'A worker in a food processing plant was asked to enter a small starch silo to clear a blockage. He felt uncomfortable, knew little about confined spaces, and exercised his right to refuse. A proper assessment showed low oxygen in the space. The entry would likely have been fatal.',
      lesson:
        'The right to refuse unsafe work is a legal protection, not an inconvenience. Using it correctly prevents serious harm.',
    },
    keyFactsAndReferences: [
      'Workers generally have three rights: the right to know about hazards, the right to participate in health and safety, and the right to refuse unsafe work.',
      'Employers must investigate refusals and cannot penalise workers for raising concerns in good faith.',
      'Health and safety representatives (HSRs) and committees are key channels for raising issues.',
    ],
    sections: [
      {
        id: 'rights',
        title: 'Your core rights',
        bullets: [
          'Right to know: receive information, instruction, and training on hazards.',
          'Right to participate: join inspections, committees, and improvement efforts.',
          'Right to refuse: stop work you believe is dangerous and trigger an investigation.',
        ],
      },
      {
        id: 'using_rights',
        title: 'Using rights properly',
        bullets: [
          'Raise the issue with your supervisor and explain the specific concern.',
          'Follow the local refusal process so the situation is assessed and documented.',
          'Stay available for alternative safe work while the issue is investigated.',
        ],
      },
    ],
    crewDiscussion: [
      'How comfortable do people feel about challenging unsafe work here?',
      'What would make it easier to use the refusal process appropriately if needed?',
    ],
    tags: ['OHS', 'Worker rights', 'Refusing unsafe work'],
  },
  {
    id: makeId('primary', 3),
    focus: FOCUS,
    shortTitle: 'Hierarchy of control in OHS',
    fullTitle: 'Hierarchy of Control – OHS (Canada/AUS)',
    purpose:
      'Shift thinking away from PPE-only fixes by using the hierarchy of control to design stronger solutions.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Noise hazard solved by substitution, not earplugs alone',
      body:
        'In a fabrication shop, high noise levels were managed mainly with hearing protection. After a review, older grinders were replaced with quieter models and noisy tasks moved to a booth. Reliance on PPE alone dropped significantly.',
      lesson:
        'When the hierarchy of control is applied properly, many “PPE problems” are actually engineering or design problems.',
    },
    keyFactsAndReferences: [
      'The hierarchy of control: elimination, substitution, engineering controls, administrative controls, and PPE.',
      'Laws and codes of practice expect higher-level controls where reasonably practicable.',
      'PPE is important but should not be the only control for high-risk hazards.',
    ],
    sections: [
      {
        id: 'levels',
        title: 'Understanding the hierarchy',
        bullets: [
          'Elimination: remove the hazard (e.g., stop using a toxic solvent).',
          'Substitution/engineering: change the process or isolate people from the hazard.',
          'Administrative/PPE: change how people work, provide training and protective gear.',
        ],
      },
      {
        id: 'application',
        title: 'Applying it on this site',
        bullets: [
          'Ask “Can we eliminate or engineer this hazard out?” before jumping to PPE.',
          'Use risk assessments and SWPs to document chosen controls and why.',
          'Review high-risk tasks regularly to look for higher-level control options.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are we relying heavily on admin controls or PPE today?',
      'Could any of those hazards be engineered out or reduced by design changes?',
    ],
    tags: ['OHS', 'Hierarchy of control', 'Risk control'],
  },
  {
    id: makeId('primary', 4),
    focus: FOCUS,
    shortTitle: 'HSRs and safety committees',
    fullTitle: 'Health and Safety Representatives and Committees – OHS',
    purpose:
      'Clarify the roles of Health and Safety Representatives (HSRs) and joint committees, and how they help prevent incidents.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Committee-led change cuts manual handling injuries',
      body:
        'At a distribution centre, the joint health and safety committee analysed strain injuries and led a project to introduce height-adjustable tables and redesigned picking routes. Manual handling injuries dropped significantly over the following year.',
      lesson:
        'When HSRs and committees have real influence and data, they can drive practical changes that protect people and improve productivity.',
    },
    keyFactsAndReferences: [
      'OHS systems in Canada and Australia rely on worker participation through HSRs and joint committees.',
      'HSRs have specific powers, including inspecting workplaces and making recommendations.',
      'Committees should meet regularly, review data, and follow through on actions.',
    ],
    sections: [
      {
        id: 'roles',
        title: 'Roles and powers',
        bullets: [
          'HSRs: represent designated work groups, raise concerns, and participate in investigations.',
          'Committees: review incidents, inspections, and changes to processes or equipment.',
          'Management: respond to recommendations and provide information in good faith.',
        ],
      },
      {
        id: 'engagement',
        title: 'Making them effective',
        bullets: [
          'Provide HSRs with time, training, and access to information.',
          'Track committee recommendations and visibly close actions.',
          'Encourage workers to bring practical suggestions through their HSR.',
        ],
      },
    ],
    crewDiscussion: [
      'Do people know who their HSR or worker representative is?',
      'How can we make our committee discussions more focused on real risks and outcomes?',
    ],
    tags: ['OHS', 'HSR', 'Joint committee', 'Worker participation'],
  },
  {
    id: makeId('primary', 5),
    focus: FOCUS,
    shortTitle: 'Safe work procedures and SWMS',
    fullTitle: 'Safe Work Procedures and SWMS – OHS',
    purpose:
      'Ensure safe work procedures (SWPs) and Safe Work Method Statements (SWMS) actually guide field work, not just sit in folders.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'SWMS ignored during rushed maintenance task',
      body:
        'A maintenance team bypassed several steps in the SWMS to “save time” during a shutdown. A worker was nearly electrocuted when isolation steps were skipped.',
      lesson:
        'If SWMS and procedures are too vague, long, or ignored, they do not control risk. They must be realistic, known, and followed.',
    },
    keyFactsAndReferences: [
      'SWPs and SWMS document how to do tasks safely, including controls and PPE.',
      'High-risk construction work often requires SWMS under WHS regulations.',
      'Workers should be involved in developing and reviewing procedures.',
    ],
    sections: [
      {
        id: 'quality',
        title: 'What good SWPs/SWMS look like',
        bullets: [
          'Clear, step-by-step, and specific to the task and site.',
          'Identify hazards and controls at each step.',
          'Written in plain language that workers actually use.',
        ],
      },
      {
        id: 'use',
        title: 'Using them in practice',
        bullets: [
          'Review SWPs/SWMS in pre-starts and toolbox talks.',
          'Stop and update documents when tasks or conditions change.',
          'Challenge procedures that no longer match the way work is done.',
        ],
      },
    ],
    crewDiscussion: [
      'Which of our procedures or SWMS feel most out of date or unrealistic?',
      'How can we make it easier for crews to follow and improve them?',
    ],
    tags: ['OHS', 'SWMS', 'Safe work procedures'],
  },
  {
    id: makeId('primary', 6),
    focus: FOCUS,
    shortTitle: 'Manual handling and musculoskeletal risk',
    fullTitle: 'Manual Handling and Musculoskeletal Risk – OHS',
    purpose:
      'Reduce strains and sprains by redesigning tasks and using mechanical aids, not just “lift with your legs” messages.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Long-term injury from repetitive lifting',
      body:
        'A worker in a retail warehouse developed chronic back pain after years of manually lifting heavy cartons from floor level to high shelves. No formal assessment or redesign of the task had been done.',
      lesson:
        'Slow injuries from repetitive or awkward manual handling are just as serious as sudden accidents and must be managed systematically.',
    },
    keyFactsAndReferences: [
      'OHS regulations require identification and control of hazardous manual tasks.',
      'Risk factors include force, repetition, awkward postures, and duration.',
      'Mechanical aids, layout changes, and team lifts often provide better control than training alone.',
    ],
    sections: [
      {
        id: 'risk_factors',
        title: 'Key manual handling risks',
        bullets: [
          'Heavy or awkward loads, especially lifted from floor or above shoulder height.',
          'Twisting while carrying or placing loads.',
          'High repetition without enough recovery time.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use trolleys, pallet jacks, and lift tables where available.',
          'Store heavy items between knee and shoulder height where possible.',
          'Plan team lifts and avoid rushing or lifting alone “to get it done.”',
        ],
      },
    ],
    crewDiscussion: [
      'Which tasks here are hardest on backs, shoulders, or wrists?',
      'What practical changes could we make to reduce those loads?',
    ],
    tags: ['OHS', 'Manual handling', 'MSD'],
  },
  {
    id: makeId('primary', 7),
    focus: FOCUS,
    shortTitle: 'Contractor management and shared sites',
    fullTitle: 'Contractor Management and Shared Worksites – OHS',
    purpose:
      'Prevent confusion and gaps by clarifying responsibilities and communication with contractors and other PCBUs/employers.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Confusion over who controls the work area',
      body:
        'On a shared industrial site, a contractor assumed the host company was responsible for isolations. The host assumed the opposite. A line was opened while workers were still in the area, resulting in a chemical exposure.',
      lesson:
        'On shared sites, assumptions kill. Roles for planning, isolations, and supervision must be agreed clearly in writing.',
    },
    keyFactsAndReferences: [
      'Under WHS/OHS laws, duties are shared and overlapping; multiple duty holders must consult, cooperate, and coordinate.',
      'Pre-qualification, inductions, and clear scopes of work are critical.',
      'Permit, isolation, and emergency arrangements must be aligned across parties.',
    ],
    sections: [
      {
        id: 'planning',
        title: 'Planning with contractors',
        bullets: [
          'Agree who controls each work area and system.',
          'Share relevant risk assessments, SWMS, and procedures.',
          'Align permit-to-work and isolation processes.',
        ],
      },
      {
        id: 'oversight',
        title: 'Oversight on site',
        bullets: [
          'Verify that contractor work matches agreed methods.',
          'Stop work if unsafe practices or misunderstandings appear.',
          'Hold regular coordination meetings on complex jobs.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do contractors and in-house staff interact most on our sites?',
      'How do we make sure everyone understands who is in control of what?',
    ],
    tags: ['OHS', 'Contractors', 'Shared duties'],
  },
  {
    id: makeId('primary', 8),
    focus: FOCUS,
    shortTitle: 'Psychological hazards and bullying',
    fullTitle: 'Psychological Hazards, Bullying, and Harassment – OHS',
    purpose:
      'Address psychosocial risks such as bullying, harassment, and excessive job demands as real safety issues, not “soft” extras.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Bullying culture drives stress and turnover',
      body:
        'In a small maintenance department, a supervisor regularly shouted at staff, used insults, and changed rosters to punish people who raised concerns. Stress claims rose and experienced workers left. Regulators later issued orders and the company faced reputational damage.',
      lesson:
        'Bullying and harassment are health and safety issues. Allowing them to continue creates real psychological and sometimes physical harm.',
    },
    keyFactsAndReferences: [
      'Psychological hazards are recognised in OHS laws and codes of practice.',
      'Bullying is repeated unreasonable behaviour that creates risk to health and safety.',
      'Leaders have a duty to prevent and address these behaviours, not just react to extreme cases.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Psychosocial hazard examples',
        bullets: [
          'Bullying, harassment, or discrimination.',
          'Unmanageable workloads and unreasonable deadlines.',
          'Lack of role clarity, support, or fairness.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Set clear behavioural standards for all, including leaders.',
          'Provide confidential reporting channels and timely investigation.',
          'Address root causes (e.g., staffing, workload) as well as individual behaviour.',
        ],
      },
    ],
    crewDiscussion: [
      'Do people feel safe raising concerns about behaviour at work?',
      'What positive behaviours do we want to see more of in our teams?',
    ],
    tags: ['OHS', 'Psychosocial', 'Bullying', 'Harassment'],
  },
  {
    id: makeId('primary', 9),
    focus: FOCUS,
    shortTitle: 'Fit for duty, drugs, alcohol, fatigue',
    fullTitle: 'Fit for Duty – Drugs, Alcohol, and Fatigue – OHS',
    purpose:
      'Prevent incidents caused by impairment from substances or fatigue through clear expectations and support.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Fatigued driver rolls vehicle after long shift',
      body:
        'After working multiple 12-hour shifts with overtime, a worker fell asleep while driving home from a remote site. The vehicle rolled and he suffered serious injuries.',
      lesson:
        'Fatigue is a form of impairment. It must be managed like any other critical risk factor, not left to individual judgement alone.',
    },
    keyFactsAndReferences: [
      'OHS duties include managing risks from impairment due to drugs, alcohol, and fatigue.',
      'Policies should include clear expectations, testing where appropriate, and access to support.',
      'Shift patterns, commuting time, and workload influence fatigue risk.',
    ],
    sections: [
      {
        id: 'impairment',
        title: 'Types of impairment',
        bullets: [
          'Alcohol and illicit drugs.',
          'Medication side effects.',
          'Fatigue from long hours, poor sleep, or long commutes.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Clear fit-for-duty policy communicated and applied fairly.',
          'Manage rosters, overtime, and breaks to reduce fatigue.',
          'Provide confidential support channels (EAP, medical) for those seeking help.',
        ],
      },
    ],
    crewDiscussion: [
      'Where is fatigue most likely to affect safety in our operations?',
      'What would make it easier for someone to speak up if they were not fit for duty?',
    ],
    tags: ['OHS', 'Fit for duty', 'Fatigue', 'Substances'],
  },
  {
    id: makeId('primary', 10),
    focus: FOCUS,
    shortTitle: 'Traffic management and mobile plant',
    fullTitle: 'Traffic Management and Mobile Plant – OHS',
    purpose:
      'Prevent struck-by and crush incidents involving forklifts, trucks, and other mobile plant in yards and warehouses.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Pedestrian struck by reversing forklift in loading bay',
      body:
        'A storeperson walked behind a reversing forklift in a noisy loading bay. There were no marked pedestrian routes and mirrors were poorly positioned. The worker suffered serious leg injuries.',
      lesson:
        'Pedestrians and mobile plant cannot safely share space without deliberate separation and clear rules.',
    },
    keyFactsAndReferences: [
      'Traffic management is a major focus area for OHS regulators in both Canada and Australia.',
      'Controls include physical separation, designated walkways, visibility, and clear right-of-way rules.',
      'Spotters, alarms, and mirrors support but do not replace good layout and separation.',
    ],
    sections: [
      {
        id: 'risk_zones',
        title: 'High-risk areas',
        bullets: [
          'Loading docks and dispatch areas.',
          'Narrow aisles in warehouses.',
          'Blind corners and doorways used by both people and vehicles.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use barriers, bollards, and marked walkways to separate people and plant.',
          'Enforce low speed limits and “no ride” rules on forklifts.',
          'Ban use of phones or distractions when walking or driving in traffic areas.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are pedestrians and vehicles most likely to cross paths on our sites?',
      'Which low-cost changes (signs, mirrors, markings) would give the biggest safety gain?',
    ],
    tags: ['OHS', 'Traffic management', 'Mobile plant'],
  },
];
