import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'HSE';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const HSE_PRIMARY_BATCH5: TrainingTemplate[] = [
  {
    id: makeId('primary', 41),
    focus: FOCUS,
    shortTitle: 'Work-related stress and mental health',
    fullTitle: 'Work-Related Stress and Mental Health – HSE',
    purpose:
      'Reduce harm from unmanaged work-related stress by recognising early signs and controlling core stressors.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Supervisor signed off after prolonged overload',
      body:
        'A supervisor quietly absorbed extra workload for months as vacancies went unfilled. Long hours, constant pressure, and lack of control over priorities eventually led to sickness absence with severe stress.',
      lesson:
        'Stress injuries build over time. Issues with workload, control, and support must be addressed early, not after someone “burns out.”',
    },
    keyFactsAndReferences: [
      'HSE identifies six key stressors: demands, control, support, relationships, role, and change.',
      'Work-related stress can lead to anxiety, depression, and increased physical health risks.',
      'Early conversations and adjustments often prevent more serious outcomes.',
    ],
    sections: [
      {
        id: 'signs',
        title: 'Signs of harmful stress',
        bullets: [
          'Changes in behaviour – withdrawal, irritability, or uncharacteristic errors.',
          'Increased sickness absence or frequent minor health complaints.',
          'Staff reporting constant pressure, conflict, or unclear expectations.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Regularly review workload, priorities, and staffing levels.',
          'Encourage honest conversations about pressure without stigma.',
          'Make reasonable adjustments to duties, deadlines, or support.',
        ],
      },
    ],
    crewDiscussion: [
      'What work-related pressures have the highest impact on people here?',
      'How easy is it to raise concerns about stress or mental health in our team?',
    ],
    tags: ['HSE', 'Stress', 'Mental health', 'Wellbeing'],
  },
  {
    id: makeId('primary', 42),
    focus: FOCUS,
    shortTitle: 'Violence and aggression at work',
    fullTitle: 'Managing Violence and Aggression at Work – HSE',
    purpose:
      'Protect staff from verbal and physical abuse when dealing with the public, clients, or service users.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Frontline worker assaulted during home visit',
      body:
        'A lone worker visited a client at home without full background information. During a disagreement over service eligibility, the client became violent and assaulted the worker.',
      lesson:
        'Violence risks must be assessed and controlled like any other hazard. Information sharing, planning, and clear withdrawal procedures are essential.',
    },
    keyFactsAndReferences: [
      'HSE recognises violence and aggression as significant risks in certain sectors.',
      'Control measures include training, information, environment design, and reporting.',
      'Workers must know when and how to disengage and seek support.',
    ],
    sections: [
      {
        id: 'risk_situations',
        title: 'High-risk situations',
        bullets: [
          'Handling complaints, debt collection, enforcement, or refusals.',
          'Working with distressed, intoxicated, or unpredictable individuals.',
          'Home visits, late shifts, or isolated service points.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Share relevant risk information before visits or appointments.',
          'Provide training in de-escalation and conflict management.',
          'Support staff to withdraw from unsafe situations without blame.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our main risks of violence or aggression from others?',
      'Do people feel supported when they report aggressive behaviour?',
    ],
    tags: ['HSE', 'Violence', 'Aggression', 'Lone working'],
  },
  {
    id: makeId('primary', 43),
    focus: FOCUS,
    shortTitle: 'Lone working and remote visits',
    fullTitle: 'Lone Working and Remote Visits – HSE',
    purpose:
      'Prevent harm to people working alone or in remote locations by tightening planning, communication, and emergency arrangements.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Engineer trapped after fall while working alone',
      body:
        'A service engineer working alone in a remote plant slipped, injured his ankle, and was unable to reach his vehicle. He was found only when he failed to check in as planned.',
      lesson:
        'Lone working is not automatically unsafe, but it demands deliberate planning for communication and rescue.',
    },
    keyFactsAndReferences: [
      'HSE requires employers to think about risks of lone working and how people can be kept safe.',
      'Key issues include medical emergencies, violence, breakdowns, and getting trapped.',
      'Simple controls like check-in systems and clear boundaries greatly reduce risk.',
    ],
    sections: [
      {
        id: 'assessment',
        title: 'Assessing lone work',
        bullets: [
          'Identify tasks unsuitable for lone working (high risk, complex, or unstable).',
          'Consider travel routes, time of day, and reliability of communications.',
          'Review health and competence of lone workers for specific roles.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use structured check-in and escalation procedures.',
          'Provide reliable communication devices and power.',
          'Set clear rules on when work must stop or be postponed.',
        ],
      },
    ],
    crewDiscussion: [
      'Who works alone or in remote areas in our operations?',
      'Are our check-in and emergency arrangements strong enough in practice?',
    ],
    tags: ['HSE', 'Lone working', 'Remote work'],
  },
  {
    id: makeId('primary', 44),
    focus: FOCUS,
    shortTitle: 'DSE and office ergonomics',
    fullTitle: 'Display Screen Equipment and Office Ergonomics – HSE',
    purpose:
      'Reduce eye strain, musculoskeletal problems, and fatigue from extended computer and office work.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Chronic neck pain from poorly set workstation',
      body:
        'An office worker developed chronic neck and shoulder pain after years using a laptop on a low desk with no separate monitor or keyboard.',
      lesson:
        'Small adjustments to posture, equipment, and work pattern can make the difference between comfort and chronic pain.',
    },
    keyFactsAndReferences: [
      'HSE’s DSE guidance covers workstation assessment, breaks, and training.',
      'Poor posture and static positions contribute to long-term discomfort.',
      'Breaks and changes of activity are as important as equipment.',
    ],
    sections: [
      {
        id: 'layout',
        title: 'Good workstation basics',
        bullets: [
          'Screen roughly at eye height, about arm’s length away.',
          'Chair adjusted so feet are flat on the floor or a footrest.',
          'Keyboard and mouse positioned to keep wrists straight and shoulders relaxed.',
        ],
      },
      {
        id: 'habits',
        title: 'Healthy working habits',
        bullets: [
          'Take short breaks or changes of activity regularly.',
          'Avoid long periods working only on a laptop; use docking or separate equipment.',
          'Report discomfort early and request adjustments.',
        ],
      },
    ],
    crewDiscussion: [
      'How comfortable are your current workstations and devices?',
      'What small changes could reduce strain or fatigue for you?',
    ],
    tags: ['HSE', 'DSE', 'Office', 'Ergonomics'],
  },
  {
    id: makeId('primary', 45),
    focus: FOCUS,
    shortTitle: 'Young workers and new apprentices',
    fullTitle: 'Young Workers and New Apprentices – HSE',
    purpose:
      'Protect young workers and apprentices by tailoring supervision, training, and task allocation.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Apprentice injured while copying unsafe shortcut',
      body:
        'A young apprentice saw experienced colleagues bypass a guard to speed up a task. Believing this was normal, they repeated the shortcut and were injured when the machine cycled unexpectedly.',
      lesson:
        'New and young workers copy what they see. Standards shown by experienced staff matter as much as formal training.',
    },
    keyFactsAndReferences: [
      'Young workers may lack experience, awareness of risks, and confidence to speak up.',
      'HSE expects specific consideration of young workers in risk assessments.',
      'Increased supervision and gradual exposure to higher-risk tasks are key.',
    ],
    sections: [
      {
        id: 'risks',
        title: 'Specific risks for young workers',
        bullets: [
          'Limited familiarity with hazards and controls.',
          'Potential pressure to “fit in” by copying shortcuts.',
          'Difficulty understanding complex instructions or warning signals.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Provide clear, practical instruction and demonstrations.',
          'Assign competent mentors and increase supervision levels.',
          'Keep higher-risk tasks off-limits until competence is proven.',
        ],
      },
    ],
    crewDiscussion: [
      'How do we make sure young workers learn safe habits from day one?',
      'Which tasks should always require close supervision for new starters here?',
    ],
    tags: ['HSE', 'Young workers', 'Apprentices', 'Supervision'],
  },
  {
    id: makeId('primary', 46),
    focus: FOCUS,
    shortTitle: 'Permit-to-work systems',
    fullTitle: 'Permit-to-Work Systems – HSE',
    purpose:
      'Ensure high-risk non-routine tasks are controlled through robust permit-to-work systems.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Confusion over permits leads to hot work in wrong area',
      body:
        'Hot work was carried out under a permit intended for a different area. Combustible materials nearby were not cleared, resulting in a fire.',
      lesson:
        'Permits must be specific, understood, and correctly coordinated. A permit is a control system, not just a piece of paper.',
    },
    keyFactsAndReferences: [
      'Permits are used for tasks like hot work, confined space entry, and work on live systems.',
      'They define scope, hazards, controls, and responsibilities.',
      'Poorly managed permits are a recurring factor in major incidents.',
    ],
    sections: [
      {
        id: 'principles',
        title: 'Good permit principles',
        bullets: [
          'Clear definition of the job and exact location.',
          'Identification of hazards and required controls.',
          'Competent authority to issue, accept, and close permits.',
        ],
      },
      {
        id: 'practice',
        title: 'In practice',
        bullets: [
          'Brief the work party on permit content before starting.',
          'Stop work if conditions change or the permit becomes invalid.',
          'Ensure permits are closed out and area handed back safely.',
        ],
      },
    ],
    crewDiscussion: [
      'Which tasks on our site require permits-to-work?',
      'Have you seen permits treated as “tick-box” rather than active controls?',
    ],
    tags: ['HSE', 'Permit to work', 'High-risk work'],
  },
  {
    id: makeId('primary', 47),
    focus: FOCUS,
    shortTitle: 'Planned shutdowns and turnarounds',
    fullTitle: 'Planned Shutdowns and Turnarounds – HSE',
    purpose:
      'Control risks during shutdowns and turnarounds when many contractors and non-routine tasks overlap.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Injury spike during compressed shutdown window',
      body:
        'During a plant turnaround, schedule pressure led to multiple jobs being run simultaneously in cramped areas. Several minor injuries and a serious near miss occurred.',
      lesson:
        'Turnarounds concentrate risk. Success depends on realistic planning, coordination, and firm control of changes.',
    },
    keyFactsAndReferences: [
      'Shutdowns often involve high-risk tasks and increased contractor presence.',
      'HSE stresses the importance of planning, leadership, and coordination.',
      'Shortcuts taken under time pressure can have lasting consequences.',
    ],
    sections: [
      {
        id: 'challenges',
        title: 'Shutdown challenges',
        bullets: [
          'Tight time windows with ambitious scopes of work.',
          'Many contractors unfamiliar with the site working together.',
          'Frequent changes in plans and simultaneous operations.',
        ],
      },
      {
        id: 'controls',
        title: 'Key controls',
        bullets: [
          'Robust planning with clear priorities and realistic durations.',
          'Central coordination of permits and simultaneous operations.',
          'Strong supervision and daily coordination meetings.',
        ],
      },
    ],
    crewDiscussion: [
      'What has gone well and badly in past shutdowns here?',
      'How can we protect safety when schedules come under pressure?',
    ],
    tags: ['HSE', 'Turnaround', 'Shutdown', 'Contractors'],
  },
  {
    id: makeId('primary', 48),
    focus: FOCUS,
    shortTitle: 'Emergency drills and testing',
    fullTitle: 'Emergency Drills and Testing – HSE',
    purpose:
      'Ensure emergency plans work in practice through realistic drills and regular testing.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Drill reveals confusion over assembly point',
      body:
        'A fire drill showed that many staff did not know their correct assembly point, causing delay and confusion.',
      lesson:
        'Plans that exist only on paper will fail under pressure. Regular practice identifies gaps before real emergencies.',
    },
    keyFactsAndReferences: [
      'HSE expects suitable and sufficient emergency arrangements.',
      'Drills test alarms, evacuation routes, communication, and roles.',
      'Learning from drills should drive improvements.',
    ],
    sections: [
      {
        id: 'components',
        title: 'Key components of a good drill',
        bullets: [
          'Clear objectives (e.g., evacuation time, accountability, communication).',
          'Realistic scenarios appropriate to the site risks.',
          'Observation and recording of what actually happens.',
        ],
      },
      {
        id: 'followup',
        title: 'After the drill',
        bullets: [
          'Hold a short debrief with participants and observers.',
          'Update procedures, signage, or training based on findings.',
          'Plan the next drill to test different scenarios or shifts.',
        ],
      },
    ],
    crewDiscussion: [
      'When was our last emergency drill and what did we learn?',
      'Do you feel confident about what to do in our main emergency scenarios?',
    ],
    tags: ['HSE', 'Emergency', 'Drills', 'Fire safety'],
  },
  {
    id: makeId('primary', 49),
    focus: FOCUS,
    shortTitle: 'Environmental spills and near misses',
    fullTitle: 'Environmental Spills and Near Misses – HSE',
    purpose:
      'Prevent environmental harm by improving control of spills, leaks, and releases.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Small drain spill leads to regulatory investigation',
      body:
        'A small chemical spill reached a surface water drain and contaminated a nearby stream, prompting regulatory action and reputational damage.',
      lesson:
        'Even modest spills can have disproportionate environmental impact. Containment, training, and prompt response are vital.',
    },
    keyFactsAndReferences: [
      'HSE and environmental regulators expect control of risks to the environment as well as people.',
      'Spill kits, drain protection, and secondary containment reduce impact.',
      'Near misses and minor spills should be recorded and learned from.',
    ],
    sections: [
      {
        id: 'risk_areas',
        title: 'Where spills occur',
        bullets: [
          'Bulk storage areas and transfer points.',
          'Vehicle loading, unloading, and fuelling areas.',
          'Waste and effluent handling systems.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Know which drains lead to surface water and how to protect them.',
          'Use appropriate containment and drip trays.',
          'Report and clean up spills promptly using correct materials.',
        ],
      },
    ],
    crewDiscussion: [
      'Where on our sites would a spill have the biggest impact?',
      'How confident are you in using our spill response equipment?',
    ],
    tags: ['HSE', 'Environment', 'Spills'],
  },
  {
    id: makeId('primary', 50),
    focus: FOCUS,
    shortTitle: 'Safety in small depots and remote sites',
    fullTitle: 'Safety in Small Depots and Remote Sites – HSE',
    purpose:
      'Address safety challenges where small teams or single workers operate away from main sites.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Injury at small depot with limited supervision',
      body:
        'At a remote depot, ad hoc storage and informal practices led to a serious manual handling injury when a worker lifted an awkward item alone.',
      lesson:
        'Small sites need the same standards as large ones. Informal arrangements can hide significant risks.',
    },
    keyFactsAndReferences: [
      'HSE guidance applies regardless of site size or headcount.',
      'Small depots may lack on-site specialists or daily supervision.',
      'Clear standards, periodic visits, and worker involvement are key.',
    ],
    sections: [
      {
        id: 'challenges',
        title: 'Small site challenges',
        bullets: [
          'Limited on-site management presence.',
          'Storage and layout evolving informally over time.',
          'Fewer people to share tasks like lifting or emergency response.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Apply the same risk assessment and inspection routines as main sites.',
          'Provide clear procedures, training, and easy access to support.',
          'Schedule periodic safety visits and audits.',
        ],
      },
    ],
    crewDiscussion: [
      'Which of our locations operate as small depots or remote sites?',
      'How do we make sure standards stay consistent across all locations?',
    ],
    tags: ['HSE', 'Remote sites', 'Depots'],
  },
  {
    id: makeId('primary', 51),
    focus: FOCUS,
    shortTitle: 'Behavioural safety and observations',
    fullTitle: 'Behavioural Safety and Observation Programmes – HSE',
    purpose:
      'Use behavioural observations constructively to support safe habits, not as blame tools.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Observation programme seen as spying',
      body:
        'A behavioural observation scheme was introduced without proper explanation. Workers felt watched and punished, and the programme was quickly resisted.',
      lesson:
        'Behavioural safety tools must be built on trust and learning. Without involvement and clear purpose, they can damage culture.',
    },
    keyFactsAndReferences: [
      'HSE emphasises that behaviour is influenced by work design, culture, and systems.',
      'Observation programmes should focus on understanding and supporting good practice.',
      'Data from observations should feed into improvements, not targets alone.',
    ],
    sections: [
      {
        id: 'principles',
        title: 'Better behavioural safety principles',
        bullets: [
          'Involve workers in designing and running observation processes.',
          'Look at context and reasons for behaviour, not just the behaviour itself.',
          'Use observations to identify system improvements.',
        ],
      },
      {
        id: 'practice',
        title: 'In practice',
        bullets: [
          'Give feedback respectfully and focus on learning.',
          'Share trends and actions from observation data with the workforce.',
          'Avoid quotas that incentivise meaningless observations.',
        ],
      },
    ],
    crewDiscussion: [
      'What would make a safety observation feel useful rather than intrusive?',
      'How can we better learn from what people actually do at work?',
    ],
    tags: ['HSE', 'Behavioural safety', 'Culture', 'Observations'],
  },
  {
    id: makeId('primary', 52),
    focus: FOCUS,
    shortTitle: 'Continuous improvement and safety systems',
    fullTitle: 'Continuous Improvement and Safety Management Systems – HSE',
    purpose:
      'Tie together key elements of the safety management system and how everyone contributes to continuous improvement.',
    openingStory: {
      heading: 'Real case file',
      caseTitle: 'Unreviewed procedures drift away from reality',
      body:
        'Over several years, work practices slowly diverged from written procedures. When an incident occurred, the investigation found that documents were out of date and rarely used.',
      lesson:
        'Safety systems must stay connected to real work. Continuous improvement means regularly reviewing and updating how things are done.',
    },
    keyFactsAndReferences: [
      'HSE describes effective management using the Plan–Do–Check–Act cycle.',
      'Policies, risk assessments, training, monitoring, and review are all parts of one system.',
      'Frontline experience is essential for making systems practical.',
    ],
    sections: [
      {
        id: 'elements',
        title: 'Key system elements',
        bullets: [
          'Clear policy and roles for health and safety.',
          'Suitable risk assessments and controls for significant hazards.',
          'Competence, training, and supervision processes.',
        ],
      },
      {
        id: 'improvement',
        title: 'Continuous improvement',
        bullets: [
          'Use inspections, audits, and incident data to identify gaps.',
          'Involve workforce representatives in reviews and changes.',
          'Track actions to completion and check effectiveness.',
        ],
      },
    ],
    crewDiscussion: [
      'How connected do our procedures feel to the way work is really done?',
      'Where could we improve our Plan–Do–Check–Act cycle in the next year?',
    ],
    tags: ['HSE', 'Management system', 'Continuous improvement'],
  },
];
