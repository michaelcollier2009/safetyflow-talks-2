import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OHS';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const OHS_SECONDARY_BATCH1: TrainingTemplate[] = [
  {
    id: makeId('secondary', 1),
    focus: FOCUS,
    shortTitle: 'Quick due diligence check',
    fullTitle: 'Quick Due Diligence Check – OHS',
    purpose:
      'Give supervisors and workers a simple lens to spot where due diligence might be weak.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: '“We always knew that was dodgy”',
      body:
        'After a minor incident, several workers admitted they had long considered a certain machine “dodgy” but had never formally reported it.',
      lesson:
        'If people are relying on luck instead of controls, due diligence is not in place, even if procedures exist on paper.',
    },
    keyFactsAndReferences: [
      'Due diligence is about knowing your risks and being able to show what you did about them.',
      'Unreported “obvious problems” are a warning sign.',
    ],
    sections: [
      {
        id: 'questions',
        title: 'Three quick questions',
        bullets: [
          'Do we know the main hazards in this area?',
          'Can we show what we’ve done to control them?',
          'Are there any “open secrets” we have not fixed yet?',
        ],
      },
      {
        id: 'next_steps',
        title: 'Next steps',
        bullets: [
          'Log issues, not just talk about them.',
          'Assign owners and due dates for fixes.',
        ],
      },
    ],
    crewDiscussion: [
      'What “open secrets” about safety do we have here?',
      'How can we make it easier to log and track fixes?',
    ],
    tags: ['OHS', 'Due diligence', 'Supervisors'],
  },
  {
    id: makeId('secondary', 2),
    focus: FOCUS,
    shortTitle: '3 worker rights in 3 minutes',
    fullTitle: 'Three Worker Rights in Three Minutes – OHS',
    purpose:
      'Reinforce workers’ core rights in a short reminder session.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'New hire surprised by right to refuse',
      body:
        'A new worker from another country was shocked to learn they had a legal right to refuse dangerous work without being fired.',
      lesson:
        'Never assume everyone understands their rights; many come from systems where speaking up was punished.',
    },
    keyFactsAndReferences: [
      'Right to know, right to participate, right to refuse unsafe work.',
      'Rights work best when paired with clear processes and respectful dialogue.',
    ],
    sections: [
      {
        id: 'recap',
        title: 'Rights recap',
        bullets: [
          'Know: you must be told about hazards and controls.',
          'Participate: you can be involved in decisions and committees.',
          'Refuse: you can say no to unsafe work through the proper process.',
        ],
      },
      {
        id: 'encourage',
        title: 'Encouraging use',
        bullets: [
          'Leaders respond calmly and investigate concerns.',
          'No retaliation for raising genuine safety issues.',
        ],
      },
    ],
    crewDiscussion: [
      'Did you know about all three rights before today?',
      'What would stop someone from using the refusal process here?',
    ],
    tags: ['OHS', 'Worker rights', 'Toolbox'],
  },
  {
    id: makeId('secondary', 3),
    focus: FOCUS,
    shortTitle: 'Hierarchy of control drill',
    fullTitle: 'Hierarchy of Control Drill – OHS',
    purpose:
      'Build habit of thinking top-down through the hierarchy of control.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Team jumps straight to PPE',
      body:
        'When asked how to make a noisy task safer, a crew immediately suggested better earplugs. No one mentioned enclosure, automation, or relocation until prompted.',
      lesson:
        'If our first instinct is always PPE, we need to retrain how we think about controls.',
    },
    keyFactsAndReferences: [
      'Higher-level controls reduce reliance on human behaviour.',
      'Use quick drills to keep the hierarchy front-of-mind.',
    ],
    sections: [
      {
        id: 'exercise',
        title: 'Quick exercise',
        bullets: [
          'Pick one real task and ask: how could we eliminate this hazard?',
          'If not, how could we substitute or engineer it down?',
          'Only then consider admin and PPE layers.',
        ],
      },
      {
        id: 'habits',
        title: 'New habits',
        bullets: [
          'Challenge each other when PPE is the only answer proposed.',
          'Capture higher-level ideas and feed them into improvement plans.',
        ],
      },
    ],
    crewDiscussion: [
      'Which everyday hazard here deserves a fresh look using the hierarchy?',
      'What higher-level control might we propose this month?',
    ],
    tags: ['OHS', 'Hierarchy of control', 'Drill'],
  },
  {
    id: makeId('secondary', 4),
    focus: FOCUS,
    shortTitle: 'HSR/committee – when to call them in',
    fullTitle: 'HSR and Committee – When to Call Them In – OHS',
    purpose:
      'Clarify situations where HSRs and committees should be actively involved.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Major change pushed through without consultation',
      body:
        'A new production line layout was installed with minimal input from workers or HSRs. Several new pinch points and traffic conflicts appeared.',
      lesson:
        'HSRs and committees are there to be used, especially during change.',
    },
    keyFactsAndReferences: [
      'Consultation is a legal requirement for many changes that affect health and safety.',
      'Early involvement avoids costly rework.',
    ],
    sections: [
      {
        id: 'trigger',
        title: 'When to involve HSRs/committee',
        bullets: [
          'New processes, layouts, or equipment.',
          'Recurring incidents or complaints in the same area.',
          'Changes in staffing models, shifts, or supervision.',
        ],
      },
      {
        id: 'practice',
        title: 'Good practice',
        bullets: [
          'Give time to review and comment before decisions are final.',
          'Report back on which suggestions were adopted and why.',
        ],
      },
    ],
    crewDiscussion: [
      'Are we involving HSRs early enough on changes today?',
      'What upcoming change should go through them now?',
    ],
    tags: ['OHS', 'HSR', 'Committee', 'Consultation'],
  },
  {
    id: makeId('secondary', 5),
    focus: FOCUS,
    shortTitle: 'Manual handling – 2-person lift check',
    fullTitle: 'Manual Handling – Two-Person Lift Check – OHS',
    purpose:
      'Encourage workers to pause and assess before heavy or awkward lifts.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Back strain from “just grabbing it myself”',
      body:
        'A worker decided to lift a bulky box alone rather than wait for help. They felt a sharp pain and later required time off.',
      lesson:
        'The decision to lift alone is often made in seconds. A quick mental check can prevent long-term injury.',
    },
    keyFactsAndReferences: [
      'Weight is only one factor; shape, grip, and posture matter too.',
      'Asking for help is part of working safely, not a sign of weakness.',
    ],
    sections: [
      {
        id: 'check',
        title: 'Two-person lift check',
        bullets: [
          'Is it heavy, bulky, or difficult to grip?',
          'Will you need to twist, reach, or use stairs?',
          'If yes, can you use a device or a second person?',
        ],
      },
      {
        id: 'habits',
        title: 'Building habits',
        bullets: [
          'Supervisors back up people who refuse unsafe lifts.',
          'Plan jobs so mechanical aids and help are available.',
        ],
      },
    ],
    crewDiscussion: [
      'What stops people from asking for help with lifts?',
      'Where could we place simple aids (trolleys, dollies) to make it easier?',
    ],
    tags: ['OHS', 'Manual handling', 'Toolbox'],
  },
  {
    id: makeId('secondary', 6),
    focus: FOCUS,
    shortTitle: 'Contractor pre-start huddle',
    fullTitle: 'Contractor Pre-Start Huddle – OHS',
    purpose:
      'Promote a quick, structured pre-start with contractors on shared sites.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Short huddle prevents conflicting tasks',
      body:
        'A five-minute huddle revealed that a contractor planned hot work beside a live fuel line. The work was rescheduled and additional controls put in place.',
      lesson:
        'Short joint huddles prevent dangerous surprises between contractors and hosts.',
    },
    keyFactsAndReferences: [
      'Consultation and coordination between duty holders is a legal requirement.',
      'Simple daily meetings often catch issues formal documents miss.',
    ],
    sections: [
      {
        id: 'agenda',
        title: 'Huddle agenda',
        bullets: [
          'What work is each party doing and where?',
          'What permits, isolations, or barriers are in place?',
          'Any conflicts, overlaps, or concerns?',
        ],
      },
      {
        id: 'outcomes',
        title: 'Good outcomes',
        bullets: [
          'Clear go/no-go decisions.',
          'Named contacts for each work area.',
        ],
      },
    ],
    crewDiscussion: [
      'Do our current contractor pre-starts feel rushed or useful?',
      'What one change would improve them?',
    ],
    tags: ['OHS', 'Contractors', 'Coordination'],
  },
  {
    id: makeId('secondary', 7),
    focus: FOCUS,
    shortTitle: 'Bullying/harassment “red flags”',
    fullTitle: 'Bullying and Harassment Red Flags – OHS',
    purpose:
      'Help teams spot early signs of bullying or harassment so they can be addressed quickly.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: '“Banter” crosses the line',
      body:
        'A group insisted repeated jokes and put-downs were “just banter.” One worker began dreading work and took stress leave.',
      lesson:
        'The impact on the person matters more than the intent. Early action prevents escalation.',
    },
    keyFactsAndReferences: [
      'Bullying is repeated unreasonable behaviour that creates risk to health and safety.',
      'Jokes and comments can be harmful even if some people laugh.',
    ],
    sections: [
      {
        id: 'signs',
        title: 'Red flags',
        bullets: [
          'Someone is regularly singled out or mocked.',
          'People start avoiding certain individuals or areas.',
          'Concerns are dismissed as “too sensitive” or “can’t take a joke.”',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Check in privately with those affected.',
          'Use formal reporting channels if behaviour continues.',
        ],
      },
    ],
    crewDiscussion: [
      'How do we draw the line between friendly joking and bullying?',
      'What can bystanders do when they see a red flag?',
    ],
    tags: ['OHS', 'Psychosocial', 'Bullying', 'Harassment'],
  },
  {
    id: makeId('secondary', 8),
    focus: FOCUS,
    shortTitle: 'Fit-for-duty self-check',
    fullTitle: 'Fit-for-Duty Self-Check – OHS',
    purpose:
      'Encourage workers to take a moment before shift to assess whether they are fit for duty.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Worker sends themselves home after honest check',
      body:
        'A worker arrived exhausted after caring for a sick child. After discussing with their supervisor, they agreed to swap to lighter duties and leave early.',
      lesson:
        'Creating space for honest conversations about fitness for work can prevent incidents and build trust.',
    },
    keyFactsAndReferences: [
      'Self-checks work best when supervisors respond constructively.',
      'Fatigue and medication can impair judgement as much as alcohol.',
    ],
    sections: [
      {
        id: 'questions',
        title: 'Self-check questions',
        bullets: [
          'Am I rested enough to work safely?',
          'Am I under the influence of anything that could affect my judgement?',
          'Am I distracted or unwell to the point it could affect safety?',
        ],
      },
      {
        id: 'support',
        title: 'If the answer is no',
        bullets: [
          'Talk to your supervisor early, not after something goes wrong.',
          'Use support services where available.',
        ],
      },
    ],
    crewDiscussion: [
      'Would you feel safe admitting you were not fit for duty here?',
      'What would a good supervisor response look like?',
    ],
    tags: ['OHS', 'Fit for duty', 'Fatigue'],
  },
  {
    id: makeId('secondary', 9),
    focus: FOCUS,
    shortTitle: 'Yard traffic “danger spots” walk',
    fullTitle: 'Yard Traffic Danger Spots Walk – OHS',
    purpose:
      'Identify local danger spots where people and vehicles mix.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Walk-through reveals blind corner hazard',
      body:
        'A short walk-through identified a blind corner where forklifts regularly appeared suddenly. Mirrors and markings were installed.',
      lesson:
        'Seeing the area through a “traffic lens” often reveals simple, high-impact fixes.',
    },
    keyFactsAndReferences: [
      'Visual checks complement formal traffic plans.',
      'Workers often know the real shortcuts and danger spots.',
    ],
    sections: [
      {
        id: 'walk',
        title: 'Short walk',
        bullets: [
          'Walk main pedestrian routes and note close calls or discomfort.',
          'Look for blind spots, pinch points, and distractions.',
        ],
      },
      {
        id: 'improvements',
        title: 'Quick improvements',
        bullets: [
          'Mark walkways and crossings.',
          'Add mirrors or signage at blind corners.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you feel least visible to drivers on site?',
      'What low-cost change would help most?',
    ],
    tags: ['OHS', 'Traffic management', 'Toolbox'],
  },
  {
    id: makeId('secondary', 10),
    focus: FOCUS,
    shortTitle: 'Near miss reporting nudge',
    fullTitle: 'Near Miss Reporting Nudge – OHS',
    purpose:
      'Encourage more near miss reporting so trends can be seen before injuries occur.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Near miss trend reveals hidden risk',
      body:
        'Multiple near misses involving slips in the same corridor led to discovery of a small leak and poor lighting. Fixing both prevented further incidents.',
      lesson:
        'Near misses are free lessons if we capture and act on them.',
    },
    keyFactsAndReferences: [
      'Near misses often outnumber injuries by 10:1 or more.',
      'Low reporting may mean fear, complexity, or lack of feedback.',
    ],
    sections: [
      {
        id: 'barriers',
        title: 'Common barriers',
        bullets: [
          'Forms too long or hard to find.',
          'Fear of blame or criticism.',
          'No visible action on past reports.',
        ],
      },
      {
        id: 'improvements',
        title: 'Improving reporting',
        bullets: [
          'Make it quick and simple to log a near miss.',
          'Thank people for reporting and share what changed.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we treat near misses as valuable information or as “noise”?',
      'What would make you more likely to report the next near miss you see?',
    ],
    tags: ['OHS', 'Near misses', 'Reporting'],
  },
];
