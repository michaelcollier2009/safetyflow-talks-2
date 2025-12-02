import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'HSE';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const HSE_SECONDARY_BATCH3: TrainingTemplate[] = [
  {
    id: makeId('secondary', 21),
    focus: FOCUS,
    shortTitle: '5-minute DSE self check',
    fullTitle: '5-Minute Display Screen Equipment Self Check – HSE',
    purpose:
      'Prompt workers to quickly review their own workstation set up and posture.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Small changes reduce end of day aches',
      body:
        'A team spent five minutes adjusting screen height and chair positions. Several reported less neck and back ache within a week.',
      lesson:
        'Quick checks and small adjustments can make a real difference without major expense.',
    },
    keyFactsAndReferences: [
      'DSE assessments can be supported by simple self checklists.',
      'Encouraging early reporting of discomfort allows faster intervention.',
    ],
    sections: [
      {
        id: 'steps',
        title: 'Self check steps',
        bullets: [
          'Is your screen directly in front of you with the top near eye level?',
          'Are your shoulders relaxed with forearms supported?',
          'Are your feet supported by the floor or a footrest?',
        ],
      },
      {
        id: 'actions',
        title: 'If something feels wrong',
        bullets: [
          'Adjust your chair and screen to improve posture.',
          'If you still feel discomfort, speak to your supervisor for a formal review.',
        ],
      },
    ],
    crewDiscussion: [
      'What is the most uncomfortable part of your workstation today?',
      'Who would you contact if you needed further adjustments?',
    ],
    tags: ['HSE', 'DSE', 'Ergonomics'],
  },
  {
    id: makeId('secondary', 22),
    focus: FOCUS,
    shortTitle: 'Pedestrian safe routes reminder',
    fullTitle: 'Pedestrian Safe Routes Reminder – HSE',
    purpose:
      'Reinforce use of designated walkways and safe crossing points around vehicles.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Shortcut across yard nearly ends in collision',
      body:
        'A worker cut across a vehicle route instead of using the marked walkway and was almost struck by a reversing vehicle.',
      lesson:
        'Shortcuts often feel quicker until something goes wrong. Using the proper route protects everyone.',
    },
    keyFactsAndReferences: [
      'Pedestrians should be separated from vehicles where reasonably practicable.',
      'Clear markings and signage support consistent safe behaviour.',
    ],
    sections: [
      {
        id: 'routes',
        title: 'Today’s focus',
        bullets: [
          'Identify main pedestrian routes and crossing points.',
          'Note any areas where markings are unclear or damaged.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Use marked routes even if they are slightly longer.',
          'Report missing signs or markings so they can be fixed.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do people most often take unsafe shortcuts here?',
      'What improvement would make the safe route more attractive to use?',
    ],
    tags: ['HSE', 'Pedestrians', 'Workplace transport'],
  },
  {
    id: makeId('secondary', 23),
    focus: FOCUS,
    shortTitle: 'Trailer curtain opening check',
    fullTitle: 'Trailer Curtain Opening Check – HSE',
    purpose:
      'Focus on safe positioning and checks when opening curtains on loaded trailers.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Load shift discovered when curtain partly opened',
      body:
        'A driver opened a curtain only part way from a safe position and saw that a pallet had moved. They were able to re secure it before unloading.',
      lesson:
        'Controlled, cautious opening gives a chance to spot load shifts before they cause injury.',
    },
    keyFactsAndReferences: [
      'Loads can move during transit even when apparently well secured.',
      'Standing out of the potential fall line reduces risk if items are unstable.',
    ],
    sections: [
      {
        id: 'steps',
        title: 'Safer curtain opening steps',
        bullets: [
          'Stand clear of the potential path of any falling load.',
          'Open the curtain part way first and visually check load stability.',
          'Only fully open when you are satisfied the load is safe.',
        ],
      },
      {
        id: 'reporting',
        title: 'If a load has shifted',
        bullets: [
          'Stop and report significant load movement to your supervisor.',
          'Do not attempt to correct large or unstable loads alone.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we open curtains or doors and how do we position ourselves?',
      'Have you ever seen a load move more than expected in transit?',
    ],
    tags: ['HSE', 'Loading', 'Curtain siders', 'Load security'],
  },
  {
    id: makeId('secondary', 24),
    focus: FOCUS,
    shortTitle: 'Lone worker check in drill',
    fullTitle: 'Lone Worker Check In Drill – HSE',
    purpose:
      'Practice how lone workers check in and what happens if they miss a call or alert.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Missed check in reveals weak response plan',
      body:
        'A trial missed check in showed that no one was quite sure who should start follow up actions.',
      lesson:
        'Testing lone worker procedures in low risk conditions exposes gaps before a real emergency.',
    },
    keyFactsAndReferences: [
      'Lone worker procedures should clearly define who monitors and who responds.',
      'Escalation steps should be time bound and realistic.',
    ],
    sections: [
      {
        id: 'procedure',
        title: 'Today’s drill',
        bullets: [
          'Review who monitors lone worker check ins.',
          'Walk through what happens if a check is missed.',
        ],
      },
      {
        id: 'improvements',
        title: 'Improvements',
        bullets: [
          'Clarify responsibilities where there are overlaps.',
          'Consider backup options if the primary contact is unavailable.',
        ],
      },
    ],
    crewDiscussion: [
      'How confident are lone workers in our current check in system?',
      'What change would make you more comfortable working alone?',
    ],
    tags: ['HSE', 'Lone working', 'Check in'],
  },
  {
    id: makeId('secondary', 25),
    focus: FOCUS,
    shortTitle: 'Heat and hydration micro talk',
    fullTitle: 'Heat and Hydration Micro Talk – HSE',
    purpose:
      'Encourage simple habits to reduce heat stress and dehydration in warm conditions.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Worker dizzy after skipping water breaks',
      body:
        'A worker trying to “push through” a hot afternoon felt dizzy and needed first aid after not drinking enough water.',
      lesson:
        'Dehydration builds quietly. Regular small drinks and short breaks prevent many issues.',
    },
    keyFactsAndReferences: [
      'Hydration and pacing work are key controls against heat stress.',
      'Caffeine and very sugary drinks are less effective than water for hydration.',
    ],
    sections: [
      {
        id: 'signs',
        title: 'Signs to watch for',
        bullets: [
          'Headache, dizziness, and unusual fatigue.',
          'Dark urine or not needing to urinate for long periods.',
        ],
      },
      {
        id: 'habits',
        title: 'Good habits',
        bullets: [
          'Drink small amounts of water regularly rather than large amounts infrequently.',
          'Use shaded areas for breaks where possible.',
        ],
      },
    ],
    crewDiscussion: [
      'How easy is it to access drinking water in your work area?',
      'What changes could help encourage more regular hydration?',
    ],
    tags: ['HSE', 'Heat', 'Hydration'],
  },
  {
    id: makeId('secondary', 26),
    focus: FOCUS,
    shortTitle: 'RPE user seal check reminder',
    fullTitle: 'RPE User Seal Check Reminder – HSE',
    purpose:
      'Reinforce the need for a quick seal check every time a tight fitting mask is donned.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Mask leak found during simple seal check',
      body:
        'A worker discovered that a strap was twisted and the mask leaking when he performed a quick seal check before starting dusty work.',
      lesson:
        'User seal checks take seconds but can prevent full shift exposure.',
    },
    keyFactsAndReferences: [
      'Fit testing is periodic; seal checks are needed every time the mask is worn.',
      'Facial hair on the seal line prevents an effective seal.',
    ],
    sections: [
      {
        id: 'check',
        title: 'Basic seal check',
        bullets: [
          'Cover the filter inlets according to manufacturer instructions.',
          'Gently inhale or exhale and feel for leaks around the seal.',
          'If you feel leaks, adjust the mask and straps and retest.',
        ],
      },
      {
        id: 'rules',
        title: 'Simple rules',
        bullets: [
          'Do not wear tight fitting RPE over stubble or beards.',
          'Report damaged masks or straps and replace them.',
        ],
      },
    ],
    crewDiscussion: [
      'Do you always perform a seal check before using your mask?',
      'What gets in the way of doing it every single time?',
    ],
    tags: ['HSE', 'RPE', 'Seal check'],
  },
  {
    id: makeId('secondary', 27),
    focus: FOCUS,
    shortTitle: 'Permit to work quick review',
    fullTitle: 'Permit to Work Quick Review – HSE',
    purpose:
      'Give a short reminder of why permits exist and what to check before starting permitted work.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Worker nearly starts job on expired permit',
      body:
        'A contractor almost began work under a permit that had expired the previous day. A quick check of the date prevented it.',
      lesson:
        'Paperwork details matter. Dates, scope, and conditions must be checked before starting work.',
    },
    keyFactsAndReferences: [
      'Permits control non routine high risk tasks and must be current and accurate.',
      'Both issuer and receiver share responsibility for understanding the permit.',
    ],
    sections: [
      {
        id: 'checklist',
        title: 'Permit start checklist',
        bullets: [
          'Is the permit in date and clearly authorised?',
          'Does the described work match what you are about to do?',
          'Are all specified isolations, tests, and controls in place?',
        ],
      },
      {
        id: 'changes',
        title: 'If conditions change',
        bullets: [
          'Stop work and contact the permit issuer.',
          'Do not alter scope or method without review and re authorisation.',
        ],
      },
    ],
    crewDiscussion: [
      'Have you ever seen confusion about what a permit actually covered?',
      'What would make our permits clearer to the people doing the work?',
    ],
    tags: ['HSE', 'Permits to work', 'Contractors'],
  },
  {
    id: makeId('secondary', 28),
    focus: FOCUS,
    shortTitle: 'Assembly point and alarm refresher',
    fullTitle: 'Assembly Point and Alarm Refresher – HSE',
    purpose:
      'Ensure everyone knows alarm sounds and where to go in an evacuation.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'New starter unsure where to assemble',
      body:
        'During a drill, a new starter followed others to the wrong assembly point, delaying roll call.',
      lesson:
        'Assembly arrangements must be clear to everyone, including visitors and new staff.',
    },
    keyFactsAndReferences: [
      'Emergency plans must cover alarm types, routes, and assembly points.',
      'Confusion during drills usually means confusion in real events.',
    ],
    sections: [
      {
        id: 'info',
        title: 'Today’s information',
        bullets: [
          'Identify primary and backup assembly points.',
          'Clarify the route you would normally use from your work area.',
        ],
      },
      {
        id: 'roles',
        title: 'Roles',
        bullets: [
          'Know who your fire warden or marshal is.',
          'Understand that you must not re enter until authorised.',
        ],
      },
    ],
    crewDiscussion: [
      'If the alarm sounded now, where would you go?',
      'What might make evacuation difficult for you or your team?',
    ],
    tags: ['HSE', 'Emergency', 'Evacuation', 'Assembly point'],
  },
  {
    id: makeId('secondary', 29),
    focus: FOCUS,
    shortTitle: 'Housekeeping walk and one fix',
    fullTitle: 'Housekeeping Walk and One Fix – HSE',
    purpose:
      'Encourage each person to identify and correct at least one housekeeping issue on their route.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Trip hazard removed before it caused harm',
      body:
        'A trailing hose across a walkway was spotted and rerouted during a quick housekeeping walk.',
      lesson:
        'Small actions taken early prevent many minor injuries and some major ones.',
    },
    keyFactsAndReferences: [
      'Slips and trips are among the most common workplace accidents.',
      'Everyone can contribute to tidiness and clear routes.',
    ],
    sections: [
      {
        id: 'walk',
        title: 'The walk',
        bullets: [
          'On your next trip across site, look deliberately for one hazard.',
          'Correct it if you can do so safely, or report it if not.',
        ],
      },
      {
        id: 'habit',
        title: 'Building the habit',
        bullets: [
          'Aim to fix or report at least one issue every day.',
          'Share good finds to encourage others.',
        ],
      },
    ],
    crewDiscussion: [
      'What housekeeping hazards did you see on your way in this morning?',
      'How quickly are reported issues usually dealt with here?',
    ],
    tags: ['HSE', 'Housekeeping', 'Slips and trips'],
  },
  {
    id: makeId('secondary', 30),
    focus: FOCUS,
    shortTitle: 'Speaking up and near miss sharing',
    fullTitle: 'Speaking Up and Near Miss Sharing – HSE',
    purpose:
      'Normalise speaking up about hazards and sharing near misses without blame.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Anonymous near miss report prevents repeat incident',
      body:
        'An anonymous near miss report about an awkward manual handling task led to redesign before anyone was seriously injured.',
      lesson:
        'Near miss reporting is an early warning system. If people feel safe to report, risks can be fixed before harm occurs.',
    },
    keyFactsAndReferences: [
      'HSE encourages learning cultures where reporting is valued, not punished.',
      'Near misses often have the same root causes as serious accidents.',
    ],
    sections: [
      {
        id: 'principles',
        title: 'Principles',
        bullets: [
          'Focus on “what happened and why” not “who is to blame.”',
          'Treat reports as opportunities to improve systems.',
        ],
      },
      {
        id: 'practice',
        title: 'Practical steps',
        bullets: [
          'Use simple reporting channels that are easy to access.',
          'Feed back to teams about actions taken from their reports.',
        ],
      },
    ],
    crewDiscussion: [
      'How comfortable do you feel raising a near miss or concern here?',
      'What would make reporting easier and more worthwhile for you?',
    ],
    tags: ['HSE', 'Near misses', 'Speaking up', 'Culture'],
  },
];
