import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'HSE';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const HSE_SECONDARY_BATCH5: TrainingTemplate[] = [
  {
    id: makeId('secondary', 41),
    focus: FOCUS,
    shortTitle: '2-minute stress check-in',
    fullTitle: 'Two-Minute Stress Check-In – HSE',
    purpose:
      'Encourage brief team check-ins on workload and stress before it becomes harmful.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Simple check-in leads to workload adjustment',
      body:
        'A short team check-in revealed one person was carrying most urgent tasks. Work was redistributed, preventing further strain.',
      lesson:
        'Short, regular conversations about pressure can prevent bigger problems.',
    },
    keyFactsAndReferences: [
      'Talking early about workload and demands supports resilience.',
      'Leaders set the tone for open discussion of stress.',
    ],
    sections: [
      {
        id: 'questions',
        title: 'Simple questions',
        bullets: [
          'How is your workload feeling this week?',
          'Anything getting in the way of doing your job safely?',
        ],
      },
      {
        id: 'actions',
        title: 'Immediate actions',
        bullets: [
          'Rebalance tasks where possible.',
          'Escalate persistent pressures rather than hiding them.',
        ],
      },
    ],
    crewDiscussion: [
      'What would make it easier to speak up early about stress here?',
      'How can we normalise brief stress check-ins in our meetings?',
    ],
    tags: ['HSE', 'Stress', 'Wellbeing'],
  },
  {
    id: makeId('secondary', 42),
    focus: FOCUS,
    shortTitle: 'De-escalation basics',
    fullTitle: 'De-Escalation Basics in Difficult Conversations – HSE',
    purpose:
      'Give workers a few key techniques for calming heated situations.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Tone change calms angry customer',
      body:
        'A staff member lowered their voice, acknowledged frustration, and calmly explained options. The customer calmed down and left without further issue.',
      lesson:
        'Staying calm, listening, and showing respect often reduces tension quickly.',
    },
    keyFactsAndReferences: [
      'Body language, tone, and word choice influence how situations develop.',
      'Safety always comes before “winning” an argument.',
    ],
    sections: [
      {
        id: 'techniques',
        title: 'Key techniques',
        bullets: [
          'Keep your voice calm and even.',
          'Acknowledge feelings without agreeing to unreasonable demands.',
          'Offer clear, simple options where possible.',
        ],
      },
      {
        id: 'limits',
        title: 'Know your limits',
        bullets: [
          'Step away and seek help if you feel unsafe.',
          'Follow procedures for calling security or emergency services.',
        ],
      },
    ],
    crewDiscussion: [
      'What phrases have helped you calm a tense situation?',
      'When should we stop trying to de-escalate and instead withdraw?',
    ],
    tags: ['HSE', 'Violence', 'Aggression', 'De-escalation'],
  },
  {
    id: makeId('secondary', 43),
    focus: FOCUS,
    shortTitle: 'Lone worker check-in routine',
    fullTitle: 'Lone Worker Check-In Routine – HSE',
    purpose:
      'Reinforce simple, reliable check-in habits for lone workers and supervisors.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Missed check-in triggers welfare check',
      body:
        'When a lone worker missed their scheduled check-in, a supervisor initiated the agreed escalation and found them with a minor injury needing assistance.',
      lesson:
        'A missed check-in is a trigger for action, not something to ignore.',
    },
    keyFactsAndReferences: [
      'Check-in systems must be simple, understood, and used without fail.',
      'Escalation steps should be clear and time-bound.',
    ],
    sections: [
      {
        id: 'routine',
        title: 'Check-in routine',
        bullets: [
          'Agree times and methods before work starts.',
          'Confirm both worker and supervisor know escalation steps.',
        ],
      },
      {
        id: 'discipline',
        title: 'Discipline',
        bullets: [
          'Treat every missed check-in seriously.',
          'Review and refine the system after any issues.',
        ],
      },
    ],
    crewDiscussion: [
      'Are our current check-in systems robust and simple enough?',
      'What improvements would make lone worker checks more reliable?',
    ],
    tags: ['HSE', 'Lone working', 'Check-in'],
  },
  {
    id: makeId('secondary', 44),
    focus: FOCUS,
    shortTitle: 'Micro-breaks for DSE users',
    fullTitle: 'Micro-Breaks for DSE Users – HSE',
    purpose:
      'Promote short, frequent breaks to reduce strain during screen work.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Timer reminder helps reduce eye strain',
      body:
        'A worker used a simple reminder to look away from the screen and stand up regularly. Eye strain and headaches reduced noticeably.',
      lesson:
        'Micro-breaks keep people comfortable and productive without long interruptions.',
    },
    keyFactsAndReferences: [
      'Frequent short breaks are better than occasional long ones.',
      'Breaks can be changes of activity, not just stopping work.',
    ],
    sections: [
      {
        id: 'habits',
        title: 'Healthy habits',
        bullets: [
          'Every 20–30 minutes, briefly look away and change posture.',
          'Stand, stretch, or walk a short distance when possible.',
        ],
      },
      {
        id: 'signals',
        title: 'Warning signs',
        bullets: [
          'Regular headaches, dry eyes, or stiffness.',
          'Difficulty focusing on the screen or printed text.',
        ],
      },
    ],
    crewDiscussion: [
      'What could help you take short breaks from the screen more often?',
      'Can team routines or reminders make this easier?',
    ],
    tags: ['HSE', 'DSE', 'Ergonomics', 'Micro-breaks'],
  },
  {
    id: makeId('secondary', 45),
    focus: FOCUS,
    shortTitle: 'Coaching young workers on shortcuts',
    fullTitle: 'Coaching Young Workers on Shortcuts – HSE',
    purpose:
      'Help experienced staff coach young workers away from unsafe shortcuts.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Positive correction prevents repeat shortcut',
      body:
        'An experienced worker noticed an apprentice copying an unsafe lift. They calmly explained why it was risky and demonstrated a safer method.',
      lesson:
        'Young workers learn both from what we say and what we do. Calm coaching builds safe habits.',
    },
    keyFactsAndReferences: [
      'Positive role models are critical for young worker safety.',
      'Correcting behaviour respectfully encourages questions.',
    ],
    sections: [
      {
        id: 'approach',
        title: 'Coaching approach',
        bullets: [
          'Ask what the young worker was trying to achieve.',
          'Explain the risk in simple, practical terms.',
          'Show or demonstrate the safer alternative.',
        ],
      },
      {
        id: 'culture',
        title: 'Culture',
        bullets: [
          'Never mock or belittle a young worker for not knowing.',
          'Encourage them to challenge unclear instructions.',
        ],
      },
    ],
    crewDiscussion: [
      'How do we react when young workers make mistakes?',
      'What coaching approach works best in our teams?',
    ],
    tags: ['HSE', 'Young workers', 'Coaching'],
  },
  {
    id: makeId('secondary', 46),
    focus: FOCUS,
    shortTitle: 'Permit hand-back and housekeeping',
    fullTitle: 'Permit Hand-Back and Housekeeping – HSE',
    purpose:
      'Emphasise the importance of safe hand-back and clean condition at the end of permitted work.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Residual risk left after permit job completed',
      body:
        'After a permitted maintenance job, temporary guards were left in place and waste not removed. A later shift encountered unexpected hazards.',
      lesson:
        'Closing a permit includes restoring the area to a safe, known condition.',
    },
    keyFactsAndReferences: [
      'Permit-to-work processes should define hand-back checks.',
      'Housekeeping and removal of temporary controls are part of safe completion.',
    ],
    sections: [
      {
        id: 'checks',
        title: 'Hand-back checks',
        bullets: [
          'Is the work complete and the plant restored to its intended state?',
          'Are temporary isolations, barriers, and signs removed or updated?',
        ],
      },
      {
        id: 'standards',
        title: 'Standards',
        bullets: [
          'Leave the work area tidy and safe for the next user.',
          'Document any outstanding issues clearly on the permit.',
        ],
      },
    ],
    crewDiscussion: [
      'What does a “good hand-back” look like on our site?',
      'Where have we seen problems due to poor hand-back?',
    ],
    tags: ['HSE', 'Permit to work', 'Housekeeping'],
  },
  {
    id: makeId('secondary', 47),
    focus: FOCUS,
    shortTitle: 'Daily turnaround coordination huddle',
    fullTitle: 'Daily Turnaround Coordination Huddle – HSE',
    purpose:
      'Promote short daily coordination meetings during shutdowns and turnarounds.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Huddle spots unsafe overlap of tasks',
      body:
        'A morning huddle highlighted that scaffolding removal was planned while heavy lifting was still scheduled underneath. Plans were adjusted.',
      lesson:
        'Regular, focused coordination meetings prevent dangerous overlaps.',
    },
    keyFactsAndReferences: [
      'Simultaneous operations are a major source of risk in turnarounds.',
      'Daily reviews help keep plans aligned with reality.',
    ],
    sections: [
      {
        id: 'agenda',
        title: 'Quick agenda',
        bullets: [
          'What jobs are underway today and where?',
          'What conflicts or SIMOPS need controlling?',
        ],
      },
      {
        id: 'followup',
        title: 'Follow-up',
        bullets: [
          'Record key decisions and changes.',
          'Confirm who is responsible for each action.',
        ],
      },
    ],
    crewDiscussion: [
      'How can we make our coordination huddles sharper and more useful?',
      'Who must always be represented at these meetings?',
    ],
    tags: ['HSE', 'Turnaround', 'Coordination'],
  },
  {
    id: makeId('secondary', 48),
    focus: FOCUS,
    shortTitle: 'Emergency contact pocket check',
    fullTitle: 'Emergency Contact Pocket Check – HSE',
    purpose:
      'Ensure everyone knows how to raise the alarm and who to contact in an emergency.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Worker saves time by calling correct number immediately',
      body:
        'When a colleague collapsed, a worker used the site emergency number printed on their card, speeding response.',
      lesson:
        'Clear, accessible emergency contact information saves critical time.',
    },
    keyFactsAndReferences: [
      'Different sites may use different internal emergency numbers.',
      'Relying on memory alone is risky under stress.',
    ],
    sections: [
      {
        id: 'check',
        title: 'Pocket check',
        bullets: [
          'Do you have the correct emergency number with you now?',
          'Do you know the quickest way to raise the alarm from your work area?',
        ],
      },
      {
        id: 'practice',
        title: 'Practice',
        bullets: [
          'Review what you would say when calling in an emergency.',
          'Participate in drills as realistic practice.',
        ],
      },
    ],
    crewDiscussion: [
      'How confident are you that you could raise the alarm quickly from your workstation?',
      'What would make this easier or clearer?',
    ],
    tags: ['HSE', 'Emergency', 'Communication'],
  },
  {
    id: makeId('secondary', 49),
    focus: FOCUS,
    shortTitle: 'Spill kit walk-around',
    fullTitle: 'Spill Kit Walk-Around – HSE',
    purpose:
      'Familiarise teams with spill kit locations and basic use.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Spill contained quickly thanks to kit familiarity',
      body:
        'A small oil spill was contained rapidly because workers knew exactly where the spill kit was and how to deploy it.',
      lesson:
        'Knowing kit locations and contents ahead of time shortens response.',
    },
    keyFactsAndReferences: [
      'Spill kits must be appropriate for the substances used.',
      'Training should cover when to use kits and when to evacuate or escalate.',
    ],
    sections: [
      {
        id: 'tour',
        title: 'Short tour',
        bullets: [
          'Identify all spill kit locations in your area.',
          'Open a kit and review its main components.',
        ],
      },
      {
        id: 'rules',
        title: 'Basic rules',
        bullets: [
          'Use appropriate PPE when dealing with spills.',
          'Report all spills, even if contained locally.',
        ],
      },
    ],
    crewDiscussion: [
      'Would you know which kit to use for a spill in your work area?',
      'Are there any gaps in kit locations or visibility?',
    ],
    tags: ['HSE', 'Environment', 'Spills', 'Spill kit'],
  },
  {
    id: makeId('secondary', 50),
    focus: FOCUS,
    shortTitle: 'Small site self-inspection',
    fullTitle: 'Small Site Self-Inspection – HSE',
    purpose:
      'Encourage small depots or remote sites to use a simple self-inspection checklist.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Self-check identifies blocked exit',
      body:
        'During a short self-inspection, a worker noted a blocked fire exit and arranged for immediate clearance.',
      lesson:
        'Simple self-checks by those who work there often spot issues early.',
    },
    keyFactsAndReferences: [
      'Self-inspections complement, not replace, formal audits.',
      'Checklists should be short and focused on key risks.',
    ],
    sections: [
      {
        id: 'focus',
        title: 'What to look at',
        bullets: [
          'Exits, walkways, and housekeeping.',
          'Condition of storage and racking.',
          'Condition of equipment and PPE.',
        ],
      },
      {
        id: 'frequency',
        title: 'Frequency',
        bullets: [
          'Carry out brief checks regularly, not once a year.',
          'Escalate issues that cannot be fixed locally.',
        ],
      },
    ],
    crewDiscussion: [
      'How could we build self-checks into the routine at smaller sites?',
      'What 5–10 questions should be on our small site checklist?',
    ],
    tags: ['HSE', 'Remote sites', 'Inspection'],
  },
  {
    id: makeId('secondary', 51),
    focus: FOCUS,
    shortTitle: 'Positive safety feedback',
    fullTitle: 'Positive Safety Feedback – HSE',
    purpose:
      'Encourage giving specific, positive feedback when people do the right thing.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Thank-you reinforces good catch',
      body:
        'A worker was thanked publicly for stopping a job due to concern about a lift. Others reported being more willing to speak up afterwards.',
      lesson:
        'Recognising good safety behaviours makes them more likely to be repeated.',
    },
    keyFactsAndReferences: [
      'Culture is shaped by what is noticed, discussed, and rewarded.',
      'Positive feedback should be specific, timely, and genuine.',
    ],
    sections: [
      {
        id: 'examples',
        title: 'Examples to notice',
        bullets: [
          'Stopping work to challenge a hazard.',
          'Using correct PPE and procedures under time pressure.',
          'Tidying an area without being asked.',
        ],
      },
      {
        id: 'how',
        title: 'How to give feedback',
        bullets: [
          'Describe exactly what you saw and why it mattered.',
          'Connect it to keeping people safe, not just “following rules.”',
        ],
      },
    ],
    crewDiscussion: [
      'Do we give enough positive feedback about safety behaviours?',
      'What recent example could we recognise today?',
    ],
    tags: ['HSE', 'Culture', 'Positive feedback'],
  },
  {
    id: makeId('secondary', 52),
    focus: FOCUS,
    shortTitle: 'One improvement idea per month',
    fullTitle: 'One Safety Improvement Idea per Month – HSE',
    purpose:
      'Promote a steady flow of small improvement ideas from the workforce.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Simple idea removes repeated trip hazard',
      body:
        'A worker suggested relocating a small step and adding a rail where trips were common. The change eliminated repeated near misses.',
      lesson:
        'Small, practical ideas from those doing the work often have big impact.',
    },
    keyFactsAndReferences: [
      'Continuous improvement comes from many small changes, not just big projects.',
      'Frontline engagement improves both ideas and buy-in.',
    ],
    sections: [
      {
        id: 'goal',
        title: 'Idea goal',
        bullets: [
          'Each team brings at least one safety improvement idea per month.',
          'Ideas can be simple, low-cost changes to layout, process, or information.',
        ],
      },
      {
        id: 'followup',
        title: 'Follow-up',
        bullets: [
          'Track ideas, decisions, and outcomes visibly.',
          'Celebrate implemented ideas and share learning.',
        ],
      },
    ],
    crewDiscussion: [
      'What simple safety improvement could we propose this month?',
      'How can we make it easy for anyone to submit ideas?',
    ],
    tags: ['HSE', 'Improvement', 'Engagement', 'Ideas'],
  },
];
