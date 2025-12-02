import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'HSE';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const HSE_PRIMARY_BATCH4: TrainingTemplate[] = [
  {
    id: makeId('primary', 31),
    focus: FOCUS,
    shortTitle: 'Low-voltage electrical safety',
    fullTitle: 'Low-Voltage Electrical Safety – HSE',
    purpose:
      'Prevent shocks, burns, and fires from everyday electrical equipment, panels, and installations.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Electrician burned while working live on control panel',
      body:
        'A maintenance electrician was asked to “quickly fault find” on a live control panel to avoid downtime. A tool slipped, creating a short circuit and arc flash. He suffered burns to hands and face.',
      lesson:
        'Most serious electrical incidents involve work on or near live parts that could have been isolated. Pressure to keep equipment running must not override safe isolation.',
    },
    keyFactsAndReferences: [
      'HSE guidance stresses avoiding live work wherever reasonably practicable.',
      'Safe isolation procedures must be followed before work on electrical systems.',
      'Portable appliances should be visually checked and, where needed, tested.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Common electrical hazards',
        bullets: [
          'Working on equipment that has not been properly isolated and proved dead.',
          'Damaged cables, plugs, and sockets on portable tools and extension leads.',
          'Overloaded multi-way adaptors and makeshift wiring.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use formal lock-off and prove-dead procedures before work.',
          'Remove damaged leads and equipment from service immediately.',
          'Never bypass covers, interlocks, or guards to “get by”.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we have the greatest risk from low-voltage electrical work here?',
      'How robust are our isolation and prove-dead practices in reality?',
    ],
    tags: ['HSE', 'Electrical safety', 'Low voltage', 'Isolation'],
  },
  {
    id: makeId('primary', 32),
    focus: FOCUS,
    shortTitle: 'Asbestos awareness for maintenance tasks',
    fullTitle: 'Asbestos Awareness for Maintenance and Small Works – HSE',
    purpose:
      'Prevent accidental disturbance of asbestos-containing materials during maintenance and minor works.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Ceiling tiles disturbed during unplanned cabling job',
      body:
        'A small team cut into old ceiling tiles to route new cabling. No asbestos survey was checked beforehand. Later analysis showed the tiles contained asbestos.',
      lesson:
        'Many exposures occur during minor works when people assume “it’s just a small job”. Asbestos surveys and controls must be checked every time.',
    },
    keyFactsAndReferences: [
      'HSE requires duty holders to manage asbestos in non-domestic premises.',
      'Work with asbestos-containing materials may require licensed contractors.',
      'Awareness training helps workers recognise possible asbestos materials.',
    ],
    sections: [
      {
        id: 'recognition',
        title: 'Recognising potential asbestos',
        bullets: [
          'Common in older insulating boards, ceiling tiles, pipe lagging, and cement products.',
          'Presence cannot be confirmed by eye – surveys and records must be checked.',
          'Treat unknown, suspect materials with caution until confirmed.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Check asbestos survey information before drilling, cutting, or disturbing fabric.',
          'Stop work and seek advice if you encounter suspect materials.',
          'Do not sweep, vacuum, or break up material that may contain asbestos.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are we most likely to encounter asbestos-containing materials on our sites?',
      'How easy is it for you to access the latest survey information before starting work?',
    ],
    tags: ['HSE', 'Asbestos', 'Maintenance', 'Refurbishment'],
  },
  {
    id: makeId('primary', 33),
    focus: FOCUS,
    shortTitle: 'Legionella and water systems basics',
    fullTitle: 'Legionella and Water Systems – Basic Controls – HSE',
    purpose:
      'Prevent Legionella growth in building water systems through design, maintenance, and monitoring.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Legionnaires’ disease linked to poorly controlled cooling tower',
      body:
        'A cluster of Legionnaires’ disease cases in a town was traced to a cooling tower with inadequate biocide dosing and poor record keeping.',
      lesson:
        'Legionella control requires consistent management and records. It cannot be left as an occasional task.',
    },
    keyFactsAndReferences: [
      'HSE’s Approved Code of Practice (L8) sets out duties for managing Legionella risks.',
      'Legionella bacteria grow best in warm, stagnant water systems.',
      'High risk systems include cooling towers, evaporative condensers, and some hot and cold water systems.',
    ],
    sections: [
      {
        id: 'risk_systems',
        title: 'Systems at risk',
        bullets: [
          'Cooling towers and evaporative condensers.',
          'Large or complex hot and cold water systems with dead legs.',
          'Spa pools and similar aerosol-generating systems.',
        ],
      },
      {
        id: 'controls',
        title: 'Key control measures',
        bullets: [
          'Appoint a competent person to manage the scheme.',
          'Maintain correct water temperatures and biocide dosing.',
          'Flush little-used outlets and maintain up to date records.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we operate or work near any systems that could present a Legionella risk?',
      'Who is the responsible person for Legionella control in our organisation?',
    ],
    tags: ['HSE', 'Legionella', 'Water systems'],
  },
  {
    id: makeId('primary', 34),
    focus: FOCUS,
    shortTitle: 'Warehouse racking and storage safety',
    fullTitle: 'Warehouse Racking and Storage Safety – HSE',
    purpose:
      'Prevent collapse, falling objects, and struck-by incidents in warehouses and storage areas.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Racking collapse after repeated minor impacts',
      body:
        'Racking uprights in a warehouse were struck several times by lift trucks without being repaired. Eventually, a section failed, causing a partial collapse and injuring a worker.',
      lesson:
        'Minor impacts and visible damage to racking must not be ignored. Early repair and protection prevent major failures.',
    },
    keyFactsAndReferences: [
      'Racking should be designed, installed, and used in line with manufacturer guidance and HSE advice.',
      'Damage categories and inspection regimes help manage risk.',
      'Safe loading patterns and clear signage reduce overloading.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Racking hazards',
        bullets: [
          'Damaged uprights, beams, and bracing from vehicle impact.',
          'Overloaded bays or unevenly distributed pallets.',
          'Items stored over walkways without adequate protection.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Report and mark damaged racking and isolate if necessary.',
          'Follow safe loading limits and patterns for each bay.',
          'Use rack protection and good vehicle discipline to prevent impact.',
        ],
      },
    ],
    crewDiscussion: [
      'Where is racking used in our operation and how often is it inspected?',
      'Have you ever seen damaged racking that was left in service too long?',
    ],
    tags: ['HSE', 'Warehouse', 'Racking', 'Storage'],
  },
  {
    id: makeId('primary', 35),
    focus: FOCUS,
    shortTitle: 'Pressure systems and stored energy',
    fullTitle: 'Pressure Systems and Stored Energy – HSE',
    purpose:
      'Prevent catastrophic failures and projectile hazards from compressed air, steam, and other pressure systems.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Air receiver failure injures nearby worker',
      body:
        'An air receiver that had not been inspected in many years ruptured, sending fragments across the workshop and injuring a worker.',
      lesson:
        'Pressure systems require formal examination and maintenance. Corrosion and overpressure can build unnoticed until sudden failure.',
    },
    keyFactsAndReferences: [
      'The Pressure Systems Safety Regulations set duties for certain systems.',
      'Written schemes of examination are required for relevant pressure equipment.',
      'Stored energy also exists in hydraulics, springs, and suspended loads.',
    ],
    sections: [
      {
        id: 'hazards',
        title: 'Where stored energy hides',
        bullets: [
          'Air receivers, steam boilers, and gas systems.',
          'Hydraulic lines, accumulators, and rams.',
          'Mechanical springs and tensioned or suspended components.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Ensure statutory inspections and maintenance are up to date.',
          'Depressurise and isolate systems before maintenance.',
          'Treat all stored energy systems with caution – verify zero energy state.',
        ],
      },
    ],
    crewDiscussion: [
      'Which pressure or stored energy systems do you work around most often?',
      'How do we confirm that a system is safely isolated before work starts?',
    ],
    tags: ['HSE', 'Pressure systems', 'Stored energy'],
  },
  {
    id: makeId('primary', 36),
    focus: FOCUS,
    shortTitle: 'Process safety and loss of containment basics',
    fullTitle: 'Process Safety and Loss of Containment – Basics – HSE',
    purpose:
      'Introduce key process safety concepts for sites handling significant quantities of hazardous substances.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Major fire after flammable vapour release',
      body:
        'A process line leaked flammable vapour due to a failed seal. Ignition led to a major fire affecting the plant and nearby community.',
      lesson:
        'Process safety incidents often have low personal injury frequency but very high potential consequences. They require systematic management beyond task level PPE and procedures.',
    },
    keyFactsAndReferences: [
      'HSE’s COMAH and process safety guidance emphasise barriers and layers of protection.',
      'Design, engineering, and management systems all contribute to preventing loss of containment.',
      'Learning from near misses and minor leaks is crucial.',
    ],
    sections: [
      {
        id: 'principles',
        title: 'Key principles',
        bullets: [
          'Know your hazardous inventories and worst credible scenarios.',
          'Identify safety critical equipment and maintain it rigorously.',
          'Avoid normalisation of small leaks, alarms, and overrides.',
        ],
      },
      {
        id: 'roles',
        title: 'Roles and behaviours',
        bullets: [
          'Operators report and challenge abnormal conditions promptly.',
          'Engineers manage changes through formal management of change processes.',
          'Leaders track process safety indicators, not just personal injury rates.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we operate any processes where a loss of containment could have serious off-site effects?',
      'How are process deviations and small leaks treated and followed up here?',
    ],
    tags: ['HSE', 'Process safety', 'Loss of containment'],
  },
  {
    id: makeId('primary', 37),
    focus: FOCUS,
    shortTitle: 'Contractor induction and coordination',
    fullTitle: 'Contractor Induction and Coordination – HSE',
    purpose:
      'Ensure contractors understand site risks and that work is coordinated safely with in-house operations.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Overlapping work leads to exposure to unrecognised hazard',
      body:
        'A contractor started work near an unguarded drop because their induction had not covered restricted areas. In-house staff assumed the contractors had been fully briefed.',
      lesson:
        'Bringing contractors on site introduces new interfaces. Poor induction and coordination are common root causes in serious incidents.',
    },
    keyFactsAndReferences: [
      'HSE stresses the need for cooperation and coordination between employers sharing a workplace.',
      'Clients must ensure contractors are competent and properly managed.',
      'Inductions should be specific to the site and the job.',
    ],
    sections: [
      {
        id: 'induction',
        title: 'Effective contractor induction',
        bullets: [
          'Cover key risks, restricted areas, and emergency arrangements.',
          'Explain site rules on PPE, permits, and supervision.',
          'Check understanding, not just signatures.',
        ],
      },
      {
        id: 'coordination',
        title: 'Coordinating work',
        bullets: [
          'Plan interfaces between contractor work and ongoing operations.',
          'Hold regular coordination meetings for higher risk projects.',
          'Ensure changes in schedule or scope are communicated clearly.',
        ],
      },
    ],
    crewDiscussion: [
      'How do we currently induct and brief contractors coming onto our sites?',
      'Where have you seen confusion between contractor and in-house responsibilities?',
    ],
    tags: ['HSE', 'Contractors', 'Induction', 'Coordination'],
  },
  {
    id: makeId('primary', 38),
    focus: FOCUS,
    shortTitle: 'Temporary and agency workers',
    fullTitle: 'Temporary and Agency Workers – HSE Responsibilities',
    purpose:
      'Protect temporary and agency workers by ensuring they receive the same level of training, supervision, and protection as permanent staff.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Agency worker injured on first day without proper briefing',
      body:
        'An agency worker was asked to operate machinery on their first day with only a brief demonstration. They suffered a hand injury within hours.',
      lesson:
        'Temporary status must never mean reduced protection. Induction and supervision must match the risk, not the contract type.',
    },
    keyFactsAndReferences: [
      'HSE guidance states that host employers and agencies share responsibilities for worker safety.',
      'Temporary workers may be less familiar with hazards and less likely to speak up.',
      'Induction, training, and supervision are critical during early shifts.',
    ],
    sections: [
      {
        id: 'risks',
        title: 'Specific risks for temporary workers',
        bullets: [
          'Lack of familiarity with site, equipment, and procedures.',
          'Reluctance to raise concerns or admit lack of understanding.',
          'Being assigned to high risk or undesirable tasks.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Provide full site and task-specific induction before work starts.',
          'Pair new workers with experienced mentors where possible.',
          'Check understanding regularly, especially in the first weeks.',
        ],
      },
    ],
    crewDiscussion: [
      'How do we integrate agency or temporary workers into our teams safely?',
      'What more could we do to encourage them to ask questions and speak up?',
    ],
    tags: ['HSE', 'Temporary workers', 'Agency', 'Induction'],
  },
  {
    id: makeId('primary', 39),
    focus: FOCUS,
    shortTitle: 'Incident investigation and learning',
    fullTitle: 'Incident Investigation and Learning – HSE',
    purpose:
      'Turn accidents and near misses into real improvements by investigating effectively and sharing learning.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Repeat incident after superficial investigation',
      body:
        'A minor injury from a slip on a spill was investigated only as “worker not paying attention”. Months later, a second worker was injured in the same area where pipework was still leaking.',
      lesson:
        'Investigations that stop at “human error” miss the real causes. Systems, equipment, and supervision must all be examined.',
    },
    keyFactsAndReferences: [
      'HSE expects investigations to identify immediate, underlying, and root causes.',
      'Learning should be shared and actions tracked to completion.',
      'Near misses offer particularly valuable opportunities to learn without harm.',
    ],
    sections: [
      {
        id: 'approach',
        title: 'A better investigation approach',
        bullets: [
          'Gather facts from people, equipment, and records promptly.',
          'Look for system and organisational contributors, not just individual mistakes.',
          'Ask “why?” several times to reach deeper causes.',
        ],
      },
      {
        id: 'learning',
        title: 'Embedding learning',
        bullets: [
          'Share key findings with affected teams in clear language.',
          'Assign owners and deadlines to corrective actions.',
          'Check later whether changes actually worked.',
        ],
      },
    ],
    crewDiscussion: [
      'How do we currently investigate and share learning from incidents?',
      'What would make our investigations feel more useful and less about blame?',
    ],
    tags: ['HSE', 'Incident investigation', 'Learning', 'Root cause'],
  },
  {
    id: makeId('primary', 40),
    focus: FOCUS,
    shortTitle: 'Safety leadership for supervisors',
    fullTitle: 'Safety Leadership for Frontline Supervisors – HSE',
    purpose:
      'Equip supervisors to lead by example, manage risk, and build a positive safety culture day to day.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Supervisor’s mixed messages undermine standards',
      body:
        'A supervisor spoke strongly about safety in meetings but regularly allowed shortcuts in production. Over time, crews followed the shortcuts, leading to a serious injury.',
      lesson:
        'People believe what they see more than what they hear. Supervisors’ everyday decisions and reactions define the real safety standard.',
    },
    keyFactsAndReferences: [
      'HSE guidance on leadership highlights visible commitment and consistent actions.',
      'Supervisors are the key link between management policies and frontline reality.',
      'Positive reinforcement of safe behaviours is as important as correcting unsafe ones.',
    ],
    sections: [
      {
        id: 'behaviours',
        title: 'Core leadership behaviours',
        bullets: [
          'Walk the talk – follow the same rules you expect from others.',
          'Respond constructively when people raise concerns or bad news.',
          'Balance production and safety, even under time pressure.',
        ],
      },
      {
        id: 'tools',
        title: 'Practical tools',
        bullets: [
          'Use brief, focused toolbox talks tied to real tasks.',
          'Carry out informal safety conversations, not just formal inspections.',
          'Recognise and thank people for doing the right thing, especially when it is inconvenient.',
        ],
      },
    ],
    crewDiscussion: [
      'What behaviours from supervisors make you feel that safety is genuinely important?',
      'Which leadership habits do we want to strengthen on our site this month?',
    ],
    tags: ['HSE', 'Leadership', 'Supervisors', 'Culture'],
  },
];
