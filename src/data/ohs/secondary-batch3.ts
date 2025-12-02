import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OHS';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const OHS_SECONDARY_BATCH3: TrainingTemplate[] = [
  {
    id: makeId('secondary', 21),
    focus: FOCUS,
    shortTitle: 'Contractor sign-in and escort check',
    fullTitle: 'Contractor Sign-In and Escort Check – OHS',
    purpose:
      'Reinforce simple steps that keep contractors and visitors controlled from the moment they arrive.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Contractor skips induction due to “quick job”',
      body:
        'A contractor came for a short repair and was waved through without induction. They unknowingly parked in a no-go area.',
      lesson:
        'Short jobs are when induction shortcuts are most tempting – and most dangerous.',
    },
    keyFactsAndReferences: [
      'Everyone entering controlled areas must understand basic site rules.',
      'Sign-in and escort processes should be easy to follow, not bypassed.',
    ],
    sections: [
      {
        id: 'checks',
        title: 'Front-line checks',
        bullets: [
          'Confirm contractors and visitors have signed in and received instructions.',
          'Ensure escorts are assigned where required.',
        ],
      },
      {
        id: 'fix',
        title: 'If process is skipped',
        bullets: [
          'Pause work and complete the induction or escort setup.',
          'Report repeated bypasses to supervision for correction.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our sign-in and escort steps most likely to be skipped?',
      'What small change would make compliance easier?',
    ],
    tags: ['OHS', 'Contractors', 'Visitors'],
  },
  {
    id: makeId('secondary', 22),
    focus: FOCUS,
    shortTitle: 'Lock and tag verification drill',
    fullTitle: 'Lock and Tag Verification Drill – OHS',
    purpose:
      'Build discipline around checking isolations before starting intrusive work.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Assumed isolation that was not complete',
      body:
        'A worker accepted a verbal assurance that a line was “off” and began opening flanges, only to find residual pressure.',
      lesson:
        'The person exposed to the hazard should verify isolation, not just trust others.',
    },
    keyFactsAndReferences: [
      'Verification (try-start, test instruments) is a key isolation step.',
      'Locks and tags show intent but must be supported by checks.',
    ],
    sections: [
      {
        id: 'drill',
        title: 'Drill idea',
        bullets: [
          'Review a real isolation diagram or procedure as a group.',
          'Ask: how would you personally verify zero energy?',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Never start intrusive work without verifying isolation.',
          'Ask for clarification if diagrams or tags are confusing.',
        ],
      },
    ],
    crewDiscussion: [
      'Where is verification most critical in our tasks?',
      'Do we have any isolations that feel unclear or overly complex?',
    ],
    tags: ['OHS', 'Lockout/tagout', 'Isolation'],
  },
  {
    id: makeId('secondary', 23),
    focus: FOCUS,
    shortTitle: 'Guard and interlock walk-by',
    fullTitle: 'Guard and Interlock Walk-By – OHS',
    purpose:
      'Encourage short walk-through checks on key machines to confirm guards and interlocks are intact.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Loose guard spotted before shift start',
      body:
        'During a pre-start walk, a supervisor noticed a loose fastener on a guard and fixed it before it fell off.',
      lesson:
        'Small maintenance issues on guards can grow into full exposure if ignored.',
    },
    keyFactsAndReferences: [
      'Physical presence on the floor often reveals issues paperwork misses.',
      'Workers should feel authorised to stop equipment if guarding is suspect.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Look for',
        bullets: [
          'Missing fasteners or damaged panels.',
          'Evidence of interlocks being defeated or bypassed.',
        ],
      },
      {
        id: 'actions',
        title: 'If you find a problem',
        bullets: [
          'Stop the machine or keep people clear of the hazard.',
          'Report and tag out according to local procedure.',
        ],
      },
    ],
    crewDiscussion: [
      'Which machine should we prioritise for today’s walk-by?',
      'How quickly can guarding repairs be organised when needed?',
    ],
    tags: ['OHS', 'Machine guarding', 'Inspection'],
  },
  {
    id: makeId('secondary', 24),
    focus: FOCUS,
    shortTitle: 'Confined space boundary talk',
    fullTitle: 'Confined Space Boundary Talk – OHS',
    purpose:
      'Reinforce the rules for staying outside confined space boundaries unless formally authorised.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Helper steps inside “just to pass a tool”',
      body:
        'A helper stepped into a space briefly to pass a tool, believing the permit applied to them as well.',
      lesson:
        'Anyone who crosses the boundary must be covered by the permit and controls, not just “the main worker.”',
    },
    keyFactsAndReferences: [
      'Entry is defined by crossing the plane or breaking the boundary, not time spent inside.',
      'Standby/attendant roles are critical and must remain outside.',
    ],
    sections: [
      {
        id: 'rules',
        title: 'Boundary rules',
        bullets: [
          'No one enters without being named on the permit and briefed.',
          'Attendants do not enter for rescue or tool-passing.',
        ],
      },
      {
        id: 'clarify',
        title: 'Clarify roles',
        bullets: [
          'Review who acts as entrant, attendant, and supervisor.',
          'Confirm communication and emergency plans.',
        ],
      },
    ],
    crewDiscussion: [
      'Have we ever blurred the lines on who is “in” versus “out” of a confined space?',
      'How can attendants better enforce the boundary?',
    ],
    tags: ['OHS', 'Confined space', 'Permits'],
  },
  {
    id: makeId('secondary', 25),
    focus: FOCUS,
    shortTitle: 'Sharps disposal and spill kits',
    fullTitle: 'Sharps Disposal and Spill Kits – OHS',
    purpose:
      'Promote quick checks that sharps containers and biological spill kits are present and ready.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Overfilled sharps bin leads to needlestick',
      body:
        'A worker pushed an extra needle into an overfilled sharps bin and was stuck by a protruding needle.',
      lesson:
        'Sharps containers must be changed before they become overfilled; “one more” can be the one that injures someone.',
    },
    keyFactsAndReferences: [
      'Sharps containers should be within arm’s reach in high-use areas.',
      'Biological spill kits must be complete, accessible, and in-date.',
    ],
    sections: [
      {
        id: 'check',
        title: 'Check points',
        bullets: [
          'Locate sharps containers and confirm they are below the fill line.',
          'Confirm spill kits are present and sealed.',
        ],
      },
      {
        id: 'respond',
        title: 'If there is a problem',
        bullets: [
          'Request replacement containers or kit restocking.',
          'Do not use overfilled or improvised sharps containers.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are sharps containers missing or inconveniently located?',
      'Who is responsible for monitoring fill levels and kit status?',
    ],
    tags: ['OHS', 'Sharps', 'Biological hazards'],
  },
  {
    id: makeId('secondary', 26),
    focus: FOCUS,
    shortTitle: 'Early warning signs of aggression',
    fullTitle: 'Early Warning Signs of Aggression – OHS',
    purpose:
      'Help staff recognise early signals of escalating aggression and act before violence occurs.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Raised voice ignored until too late',
      body:
        'Staff noticed an upset customer pacing and raising their voice but kept serving others until the situation boiled over.',
      lesson:
        'Early cues give a chance to de-escalate or call for help; waiting makes options narrower.',
    },
    keyFactsAndReferences: [
      'Tone of voice, body language, and pacing can signal rising aggression.',
      'Simple, rehearsed responses work better under stress.',
    ],
    sections: [
      {
        id: 'signs',
        title: 'Signs to watch for',
        bullets: [
          'Clenched fists, pacing, invading personal space.',
          'Rapid speech, shouting, or repeated complaints.',
        ],
      },
      {
        id: 'actions',
        title: 'Early actions',
        bullets: [
          'Use calm, clear language and offer options.',
          'Signal to a colleague or use a duress system early.',
        ],
      },
    ],
    crewDiscussion: [
      'What early-warning signs do you notice most often?',
      'What phrase or action could you use as an early response?',
    ],
    tags: ['OHS', 'Violence', 'Aggression'],
  },
  {
    id: makeId('secondary', 27),
    focus: FOCUS,
    shortTitle: 'Vehicle pre-start for light vehicles',
    fullTitle: 'Vehicle Pre-Start for Light Vehicles – OHS',
    purpose:
      'Encourage short pre-start checks on fleet and pool vehicles before driving.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Tyre blowout from unnoticed damage',
      body:
        'A driver used a pool vehicle without checking tyres; an existing sidewall cut led to a blowout at highway speed.',
      lesson:
        'Two minutes of inspection before departure can prevent incidents on the road.',
    },
    keyFactsAndReferences: [
      'Tyres, lights, and brakes are critical for safe operation.',
      'Drivers share responsibility for vehicle condition with fleet management.',
    ],
    sections: [
      {
        id: 'checklist',
        title: 'Quick pre-start checklist',
        bullets: [
          'Walk-around to inspect tyres and body damage.',
          'Check lights, indicators, and wipers.',
          'Confirm fuel level and any warning lights on the dash.',
        ],
      },
      {
        id: 'reporting',
        title: 'Reporting defects',
        bullets: [
          'Do not take vehicles with serious defects on the road.',
          'Use the fleet defect reporting system and tag keys if needed.',
        ],
      },
    ],
    crewDiscussion: [
      'How often do we skip pre-start checks on light vehicles?',
      'What would make it easier to report and track defects?',
    ],
    tags: ['OHS', 'Driving', 'Fleet', 'Pre-start'],
  },
  {
    id: makeId('secondary', 28),
    focus: FOCUS,
    shortTitle: 'Hot surface touch test and marking',
    fullTitle: 'Hot Surface Touch Test and Marking – OHS',
    purpose:
      'Prompt teams to identify and clearly mark hot surfaces people might accidentally touch.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Maintenance tech burned on unmarked pipe',
      body:
        'A technician brushed against an unmarked hot pipe while accessing a valve and received a burn.',
      lesson:
        'If a surface can burn, it should be either guarded or obviously marked so no one contacts it inadvertently.',
    },
    keyFactsAndReferences: [
      'Guarding or insulation is preferred; marking is a minimum.',
      'People moving through tight spaces are most at risk.',
    ],
    sections: [
      {
        id: 'walk',
        title: 'Walk-through',
        bullets: [
          'Identify hot surfaces along normal access routes.',
          'Check for existing guards or warning labels.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Install or repair guards and insulation where practical.',
          'Apply clear, durable “HOT” markings where guarding is not feasible.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are unguarded hot surfaces near normal access paths?',
      'Who can approve quick fixes like labels or guards?',
    ],
    tags: ['OHS', 'Burns', 'Hot surfaces'],
  },
  {
    id: makeId('secondary', 29),
    focus: FOCUS,
    shortTitle: 'Micro break and stretch reminder',
    fullTitle: 'Micro Break and Stretch Reminder – OHS',
    purpose:
      'Encourage teams to use micro breaks and stretches to reduce fatigue and musculoskeletal strain.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Shoulder pain eased with small habit change',
      body:
        'A worker who added short stretch breaks every hour reported less pain and stiffness at the end of the shift.',
      lesson:
        'Small, regular movement breaks often beat occasional long breaks for comfort and injury prevention.',
    },
    keyFactsAndReferences: [
      'Static postures and repetitive tasks increase strain over time.',
      'Micro breaks can often be built into normal work rhythms.',
    ],
    sections: [
      {
        id: 'ideas',
        title: 'Micro break ideas',
        bullets: [
          'Stand and stretch during phone calls or between tasks.',
          'Alternate tasks that use different muscle groups.',
        ],
      },
      {
        id: 'team',
        title: 'Team commitments',
        bullets: [
          'Agree on a simple reminder (timer, app, or cue).',
          'Normalise taking 30–60 second movement breaks.',
        ],
      },
    ],
    crewDiscussion: [
      'What tasks leave you feeling stiff or sore?',
      'How can we remind each other to move without disrupting work?',
    ],
    tags: ['OHS', 'Ergonomics', 'Fatigue'],
  },
  {
    id: makeId('secondary', 30),
    focus: FOCUS,
    shortTitle: 'Small change risk screen',
    fullTitle: 'Small Change Risk Screen – OHS',
    purpose:
      'Remind teams to quickly assess safety impacts before making “small” changes to processes or layouts.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Equipment moved, hazard introduced',
      body:
        'A piece of equipment was moved slightly to “improve flow,” unintentionally blocking an emergency exit route.',
      lesson:
        'Even small layout changes can affect egress, traffic, or visibility.',
    },
    keyFactsAndReferences: [
      'Many incidents follow informal changes that were never risk-assessed.',
      'A short checklist can catch most obvious new hazards.',
    ],
    sections: [
      {
        id: 'questions',
        title: 'Quick screen questions',
        bullets: [
          'Will this change affect exits, traffic, or emergency access?',
          'Will it introduce new tasks, chemicals, or equipment?',
        ],
      },
      {
        id: 'follow_up',
        title: 'Follow-up',
        bullets: [
          'If “yes” to any question, involve supervision or HSE before proceeding.',
          'Document agreed changes so they can be reviewed later.',
        ],
      },
    ],
    crewDiscussion: [
      'What recent “small” changes have we made without formal review?',
      'Should we create a one-page checklist for such changes?',
    ],
    tags: ['OHS', 'Management of change', 'Risk assessment'],
  },
];
