import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'HSE';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const HSE_PRIMARY_BATCH2: TrainingTemplate[] = [
  {
    id: makeId('primary', 11),
    focus: FOCUS,
    shortTitle: 'Noise at work and hearing protection',
    fullTitle: 'Noise at Work and Hearing Protection – HSE',
    purpose:
      'Prevent long term hearing damage by controlling noise at its source and using hearing protection correctly.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Permanent hearing loss in fabrication shop',
      body:
        'A metal fabrication worker spent years around grinders, hammers, and cutting tools in a noisy shop. Hearing protection was available but rarely worn and the company had no formal noise assessment. He developed significant hearing loss and tinnitus.',
      lesson:
        'Once hearing is damaged it does not recover. The law expects employers to assess noise, control it, and ensure hearing protection is worn where needed.',
    },
    keyFactsAndReferences: [
      'The Control of Noise at Work Regulations 2005 set exposure action values and limit values.',
      'Engineering controls and job design come before PPE in the hierarchy of control.',
      'Audiometry (hearing checks) may be required for high risk roles.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where noise risks exist here',
        bullets: [
          'Grinding, cutting, hammering, and impact tools.',
          'Compressed air use and high speed machinery.',
          'Forklifts, yard operations, and loading activities in echoing spaces.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use quieter tools and processes where possible.',
          'Keep hearing protection at points of use and wear it in designated zones.',
          'Report ringing in the ears or difficulty hearing conversations early.',
        ],
      },
    ],
    crewDiscussion: [
      'Which tasks or areas are uncomfortably loud in your day?',
      'What would make it easier to use hearing protection consistently?',
    ],
    tags: ['HSE', 'Noise', 'Hearing protection'],
  },
  {
    id: makeId('primary', 12),
    focus: FOCUS,
    shortTitle: 'Hand arm vibration and tool use',
    fullTitle: 'Hand Arm Vibration and Tool Use – HSE',
    purpose:
      'Prevent hand arm vibration syndrome by controlling exposure to vibrating tools and monitoring trigger times.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Worker develops vibration white finger from daily tool use',
      body:
        'A maintenance technician used impact wrenches and breakers for many years with no tracking of exposure times. He developed numbness and blanching in his fingers, eventually diagnosed as hand arm vibration syndrome.',
      lesson:
        'Hand arm vibration exposure must be measured, limited, and managed. Relying on people to guess whether they have had too much exposure is not acceptable.',
    },
    keyFactsAndReferences: [
      'The Control of Vibration at Work Regulations 2005 set exposure action and limit values.',
      'Tool vibration data and trigger times are used to estimate daily exposure.',
      'Health surveillance is often required where there is a risk of hand arm vibration syndrome.',
    ],
    sections: [
      {
        id: 'sources',
        title: 'Where vibration exposure comes from',
        bullets: [
          'Percussive and rotary tools such as breakers, grinders, and impact wrenches.',
          'Hand guided saws and sanders.',
          'Long duration use of older or poorly maintained tools.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and good practice',
        bullets: [
          'Select low vibration tools and maintain them properly.',
          'Limit trigger times and rotate tasks between workers.',
          'Keep hands warm and dry and report early signs of tingling or numbness.',
        ],
      },
    ],
    crewDiscussion: [
      'Which tools here create the most vibration exposure?',
      'How could we realistically reduce trigger times for those tasks?',
    ],
    tags: ['HSE', 'Vibration', 'HAVS', 'Tools'],
  },
  {
    id: makeId('primary', 13),
    focus: FOCUS,
    shortTitle: 'Asbestos awareness for non specialists',
    fullTitle: 'Asbestos Awareness for Non Specialists – HSE',
    purpose:
      'Help workers recognise where asbestos may be present and avoid disturbing it during routine tasks.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Ceiling tiles disturbed during small refurbishment',
      body:
        'During a minor refurbishment, a contractor drilled through old ceiling tiles to install new lighting. No asbestos survey had been checked. Later analysis showed the tiles contained asbestos, leading to an expensive clean up and potential exposure.',
      lesson:
        'Many routine tasks can disturb asbestos if it is not identified and managed. Workers must know when to stop and check.',
    },
    keyFactsAndReferences: [
      'The Control of Asbestos Regulations 2012 require identification and management of asbestos containing materials.',
      'Asbestos may be present in older buildings in insulation, boards, floor tiles, and textured coatings.',
      'Only trained and licensed specialists may work on higher risk asbestos materials.',
    ],
    sections: [
      {
        id: 'where',
        title: 'Where asbestos may be found',
        bullets: [
          'Lagging on pipes and boilers in older plant rooms.',
          'Insulating boards, ceiling tiles, and partition panels.',
          'Sprayed coatings, textured finishes, and some floor tiles.',
        ],
      },
      {
        id: 'controls',
        title: 'Practical rules for non specialists',
        bullets: [
          'Check asbestos surveys or registers before drilling, cutting, or fixing to the fabric of older buildings.',
          'If in doubt, stop work and ask for confirmation.',
          'Do not break, sand, or disturb suspect materials.',
        ],
      },
    ],
    crewDiscussion: [
      'Which of our buildings or areas are most likely to have asbestos present?',
      'What would you do if you damaged a suspect panel or tile by mistake?',
    ],
    tags: ['HSE', 'Asbestos', 'Awareness'],
  },
  {
    id: makeId('primary', 14),
    focus: FOCUS,
    shortTitle: 'Legionella and water system control',
    fullTitle: 'Legionella and Water System Control – HSE',
    purpose:
      'Prevent Legionnaires disease by controlling water systems that can support bacterial growth.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Cooling tower outbreak linked to poor maintenance',
      body:
        'A community outbreak of Legionnaires disease was traced to a poorly maintained cooling tower with inadequate dosing and cleaning. Multiple people became seriously ill.',
      lesson:
        'Water systems that generate aerosols must be risk assessed, maintained, and monitored. Failure can affect the wider public, not only employees.',
    },
    keyFactsAndReferences: [
      'HSE Approved Code of Practice L8 gives guidance on Legionella control.',
      'Risk factors include water temperature, stagnation, and nutrients like scale and biofilm.',
      'Duties include appointing a competent responsible person, risk assessment, and control programme.',
    ],
    sections: [
      {
        id: 'systems',
        title: 'Systems of concern',
        bullets: [
          'Cooling towers and evaporative condensers.',
          'Hot and cold water systems, especially with dead legs and little used outlets.',
          'Spa pools, fountains, and other aerosol generating systems.',
        ],
      },
      {
        id: 'controls',
        title: 'Key controls',
        bullets: [
          'Maintain hot and cold water temperatures within controlled ranges.',
          'Flush little used outlets and remove dead legs.',
          'Follow dosing, cleaning, and inspection schedules.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we have water systems that could create aerosols?',
      'Who is responsible for Legionella control in our organisation and how do we contact them?',
    ],
    tags: ['HSE', 'Legionella', 'Water systems'],
  },
  {
    id: makeId('primary', 15),
    focus: FOCUS,
    shortTitle: 'Electrical safety and isolation',
    fullTitle: 'Electrical Safety and Isolation – HSE',
    purpose:
      'Prevent electric shock, burns, and arc flash incidents through safe systems of work and proper isolation.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Electric shock during unauthorised panel work',
      body:
        'A maintenance worker received an electric shock while working in a live distribution panel without proper isolation or authorisation. He believed he was only tightening loose terminals.',
      lesson:
        'The Electricity at Work Regulations expect systems to be dead when work is carried out, unless there is a clear and justified reason and strict precautions are in place.',
    },
    keyFactsAndReferences: [
      'The Electricity at Work Regulations 1989 require systems to be constructed and maintained to prevent danger.',
      'Live working should be avoided where reasonably practicable.',
      'Isolation and lock off procedures are central to safe electrical work.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Electrical hazards',
        bullets: [
          'Electric shock from contact with live parts.',
          'Burns and arc flash from short circuits.',
          'Fires caused by faulty wiring or overloaded circuits.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Only competent authorised persons may work on electrical systems.',
          'Follow formal isolation, lock off, and test before touch procedures.',
          'Report damaged plugs, leads, and equipment immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we have the greatest electrical risks on site?',
      'How confident are you that isolation and lock off are always used correctly here?',
    ],
    tags: ['HSE', 'Electrical safety', 'Isolation'],
  },
  {
    id: makeId('primary', 16),
    focus: FOCUS,
    shortTitle: 'Contractor management and CDM duties',
    fullTitle: 'Contractor Management and CDM Duties – HSE',
    purpose:
      'Clarify how clients, principal contractors, and contractors must coordinate health and safety under CDM style duties.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Injury during poorly coordinated contractor work',
      body:
        'A contractor was injured when working in an area where another contractor had isolated guarding and removed barriers. There was no clear principal contractor or coordination of method statements.',
      lesson:
        'Bringing multiple contractors onto a site without clear roles and coordination is a common route to serious incidents and enforcement.',
    },
    keyFactsAndReferences: [
      'The Construction (Design and Management) Regulations 2015 set out duties for clients, designers, and contractors on construction projects.',
      'Even outside formal CDM projects, HSE expects effective coordination of contractors.',
      'Information, cooperation, and communication are legal expectations, not optional extras.',
    ],
    sections: [
      {
        id: 'roles',
        title: 'Key roles and expectations',
        bullets: [
          'Client: ensure arrangements are in place and suitable people are appointed.',
          'Principal contractor: plan, manage, and monitor construction work and coordination.',
          'Contractors: follow the plan, cooperate with others, and manage their own workers.',
        ],
      },
      {
        id: 'practical',
        title: 'Practical on site controls',
        bullets: [
          'Shared inductions and clear site rules for all contractors.',
          'Coordination of permits, isolations, and access control.',
          'Daily briefings where tasks interact or change quickly.',
        ],
      },
    ],
    crewDiscussion: [
      'Where have we seen confusion between different contractors on this site?',
      'What would improve coordination and communication between organisations here?',
    ],
    tags: ['HSE', 'Contractors', 'CDM', 'Coordination'],
  },
  {
    id: makeId('primary', 17),
    focus: FOCUS,
    shortTitle: 'Young workers and new starters',
    fullTitle: 'Young Workers and New Starters – HSE',
    purpose:
      'Protect young and inexperienced workers who may not recognise hazards or feel able to speak up.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'New starter injured during first week',
      body:
        'A young worker was injured when asked to help with a task involving unguarded machinery. He had not been fully inducted and did not realise he should refuse.',
      lesson:
        'New and young workers need more supervision, clearer instructions, and extra checks. They are at higher risk of harm.',
    },
    keyFactsAndReferences: [
      'HSE guidance highlights young workers as a vulnerable group needing particular protection.',
      'Risk assessments must consider age, inexperience, and lack of awareness.',
      'Training, mentoring, and supervision are critical early on.',
    ],
    sections: [
      {
        id: 'risks',
        title: 'Why risk is higher',
        bullets: [
          'Less experience to recognise when something is wrong.',
          'More likely to want to impress and less likely to challenge instructions.',
          'May not know how to use reporting routes or who to ask.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Structured inductions and clear task limits for new and young workers.',
          'Named mentors or buddies to support them.',
          'Supervisors to check understanding and observe work regularly.',
        ],
      },
    ],
    crewDiscussion: [
      'How do we currently look after new starters here?',
      'What one improvement would make it easier for new workers to ask questions?',
    ],
    tags: ['HSE', 'Young workers', 'New starters'],
  },
  {
    id: makeId('primary', 18),
    focus: FOCUS,
    shortTitle: 'Violence, aggression, and lone front line work',
    fullTitle: 'Violence, Aggression, and Lone Front Line Work – HSE',
    purpose:
      'Protect staff who face members of the public or clients where there is a risk of aggression or violence.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Reception worker assaulted by angry visitor',
      body:
        'A reception worker was assaulted by a visitor upset about a decision. There were no physical barriers and no clear procedure for calling help.',
      lesson:
        'Violence at work is a health and safety issue. Controls must be designed, not improvised in the moment.',
    },
    keyFactsAndReferences: [
      'HSE recognises work related violence as any incident where a person is abused, threatened, or assaulted in circumstances related to their work.',
      'Risk assessment should cover layout, staffing levels, training, and emergency response.',
      'Lone working in public facing roles needs particular control.',
    ],
    sections: [
      {
        id: 'risks',
        title: 'Where violence risk exists',
        bullets: [
          'Reception areas and front desks.',
          'Home visits and lone outreach work.',
          'Cash handling or enforcement roles.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and support',
        bullets: [
          'Panic alarms, CCTV, and physical barriers where appropriate.',
          'Clear procedures for refusing service and summoning assistance.',
          'Training in de escalation and conflict management.',
        ],
      },
    ],
    crewDiscussion: [
      'Which roles here have the greatest risk of dealing with aggressive behaviour?',
      'What changes would make those roles feel safer and better supported?',
    ],
    tags: ['HSE', 'Violence', 'Aggression', 'Public'],
  },
  {
    id: makeId('primary', 19),
    focus: FOCUS,
    shortTitle: 'Occupational health and surveillance basics',
    fullTitle: 'Occupational Health and Surveillance Basics – HSE',
    purpose:
      'Explain why health surveillance is carried out and how it helps protect workers from long term harm.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Lung condition detected early by surveillance',
      body:
        'A worker exposed to welding fume had early signs of respiratory problems picked up in routine health surveillance. Controls were reviewed and improved, reducing further harm.',
      lesson:
        'Health surveillance is not only a tick box. It can detect harm early, protect individuals, and highlight where controls are failing.',
    },
    keyFactsAndReferences: [
      'HSE expects health surveillance where there is a risk of disease and valid techniques exist for detecting it.',
      'Examples include hearing tests, lung function checks, and skin examinations.',
      'Surveillance does not replace the need for proper controls at source.',
    ],
    sections: [
      {
        id: 'when',
        title: 'When health surveillance applies',
        bullets: [
          'Exposure to noise, vibration, respiratory sensitizers, or certain chemicals.',
          'Work with substances that cause skin disease.',
          'Other tasks identified in risk assessments as needing regular checks.',
        ],
      },
      {
        id: 'role',
        title: 'Role of workers and employers',
        bullets: [
          'Attend surveillance appointments and give honest information.',
          'Treat findings as a trigger to improve controls, not blame individuals.',
          'Ensure confidentiality is respected and results are acted on.',
        ],
      },
    ],
    crewDiscussion: [
      'Which of our tasks already have health surveillance associated with them?',
      'What concerns do people have about health surveillance that we should address?',
    ],
    tags: ['HSE', 'Occupational health', 'Health surveillance'],
  },
  {
    id: makeId('primary', 20),
    focus: FOCUS,
    shortTitle: 'Incident investigation and learning',
    fullTitle: 'Incident Investigation and Learning – HSE',
    purpose:
      'Turn incidents and near misses into learning by focusing on root causes and system improvements.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Blame focused investigation misses root causes',
      body:
        'After a manual handling injury, the investigation report blamed the injured worker for poor technique. No one considered the weight, layout, or pressure to hurry. Similar injuries continued.',
      lesson:
        'Investigations that focus only on who failed miss the system weaknesses that allow repeat events.',
    },
    keyFactsAndReferences: [
      'HSE expects investigations that identify immediate, underlying, and root causes.',
      'Effective investigations involve workers, supervisors, and management.',
      'Actions should be tracked and reviewed for effectiveness.',
    ],
    sections: [
      {
        id: 'principles',
        title: 'Principles of good investigation',
        bullets: [
          'Gather facts quickly while memories and evidence are fresh.',
          'Look at procedures, training, equipment, and supervision.',
          'Avoid assumptions and focus on what actually happened.',
        ],
      },
      {
        id: 'learning',
        title: 'Turning findings into learning',
        bullets: [
          'Share key lessons with all affected teams.',
          'Check that corrective actions are implemented and effective.',
          'Watch for repeat patterns in incident and near miss data.',
        ],
      },
    ],
    crewDiscussion: [
      'How do our investigations feel to front line staff now?',
      'What change would make people more willing to report incidents and take part in investigations?',
    ],
    tags: ['HSE', 'Incident investigation', 'Learning'],
  },
];
