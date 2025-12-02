import type { TrainingTemplate, SafetyFocus } from '../trainingTypes';

const FOCUS: SafetyFocus = 'MSHA';

const makeMshaSecondaryId = (n: number): string =>
  `msha_secondary_${String(n).padStart(2, '0')}`;

export const MSHA_SECONDARY_BATCH2: TrainingTemplate[] = [
  {
    id: makeMshaSecondaryId(11),
    focus: FOCUS,
    shortTitle: 'Trailing cable walkdown drill',
    fullTitle:
      'Quick Drill – Trailing Cable Walkdown – MSHA',
    purpose:
      'Build the habit of walking cable routes with a critical eye for damage and pinch points.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Flattened cable section found during walk',
      body:
        'During a routine walkdown, a miner found a section of trailing cable that had been repeatedly run over by equipment, leaving it flat and cracked.',
      lesson:
        'You cannot fix what you never go look at. Cables tell their story if you walk the full run.',
    },
    keyFactsAndReferences: [
      'Cable walkdowns reveal damage long before a failure.',
      'Documented findings help prioritize repairs and rerouting.',
    ],
    sections: [
      {
        id: 'focus',
        title: 'Today’s cable focus',
        bullets: [
          'Look for flat spots, cuts, or exposed conductors.',
          'Check hangers and supports where cables leave the ground.',
          'Note any locations where vehicles routinely cross cables.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Report damage immediately and flag high-risk areas.',
          'Suggest reroutes or protections where traffic is unavoidable.',
        ],
      },
    ],
    crewDiscussion: [
      'Where did you see the worst cable stress or damage on your last shift?',
    ],
    tags: ['MSHA', 'Trailing cables', 'Inspections'],
  },
  {
    id: makeMshaSecondaryId(12),
    focus: FOCUS,
    shortTitle: 'Lockout verification – “test and try”',
    fullTitle:
      'Short Focus – Lockout Verification (“Test and Try”) – MSHA',
    purpose:
      'Reinforce the final step in lockout: trying the start controls to confirm zero energy.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Equipment still powered after breaker pulled',
      body:
        'A miner opened a breaker and assumed a conveyor was de-energized. He did not test the controls. A separate feed kept the system live.',
      lesson:
        'Lockout is not complete until you prove nothing will move when you try to start it.',
    },
    keyFactsAndReferences: [
      'Multiple feeds or stored energy can keep equipment live.',
      'Testing controls validates that energy isolation is effective.',
    ],
    sections: [
      {
        id: 'steps',
        title: 'Verification steps',
        bullets: [
          'Apply locks and tags to all identified energy points.',
          'Attempt to start the equipment using normal controls.',
          'Verify no movement, noise, or indicators come on.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Never skip the test step, even for “quick” tasks.',
          'If anything behaves unexpectedly, stop and re-evaluate the lockout.',
        ],
      },
    ],
    crewDiscussion: [
      'Have you ever found equipment still live during a proper test-and-try?',
    ],
    tags: ['MSHA', 'Lockout/tagout', 'Verification'],
  },
  {
    id: makeMshaSecondaryId(13),
    focus: FOCUS,
    shortTitle: 'Portable grinder checks in shops',
    fullTitle:
      'Quick Check – Portable Grinders and Wheels – MSHA',
    purpose:
      'Prevent wheel failures and eye injuries by tightening inspections of portable grinders and wheels.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Wheel cracks discovered during ring test',
      body:
        'A mechanic performed a ring test on a new wheel and found it sounded dead, indicating a crack. The wheel was pulled before use.',
      lesson:
        'The few seconds spent checking a wheel can keep shrapnel out of someone’s face.',
    },
    keyFactsAndReferences: [
      'A cracked or damaged wheel can explode at speed.',
      'Proper guards and flanges are required for safe use.',
    ],
    sections: [
      {
        id: 'checks',
        title: 'Checks before grinding',
        bullets: [
          'Inspect wheel for chips, cracks, or irregularities.',
          'Perform a ring test on bonded wheels where applicable.',
          'Confirm guard and handle are in place and secure.',
        ],
      },
      {
        id: 'ppe',
        title: 'PPE expectations',
        bullets: [
          'Wear safety glasses and a face shield, not one or the other.',
          'Use gloves and hearing protection as needed.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we ever start a grinder without really looking at the wheel first?',
    ],
    tags: ['MSHA', 'Grinding', 'Shops', 'PPE'],
  },
  {
    id: makeMshaSecondaryId(14),
    focus: FOCUS,
    shortTitle: 'Housekeeping in crusher and screen towers',
    fullTitle:
      'Short Talk – Housekeeping in Crusher and Screen Towers – MSHA',
    purpose:
      'Reduce slip, trip, and fire hazards by tightening housekeeping standards around crushers and screens.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Slip on spillage in tower landing',
      body:
        'A worker slipped on loose rock fines on a narrow landing near a crusher, falling against the handrail.',
      lesson:
        'Fines and spillage build slowly, but the fall happens fast.',
    },
    keyFactsAndReferences: [
      'Spillage on stairs and landings is a common MSHA citation.',
      'Clean towers are easier to inspect and maintain.',
    ],
    sections: [
      {
        id: 'targets',
        title: 'Housekeeping targets today',
        bullets: [
          'Landings and stairs leading to crushers and screens.',
          'Areas under transfer points where fines accumulate.',
          'Corners where shovels, hoses, and tools tend to be dropped.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Do small cleanups each shift instead of waiting for a major effort.',
          'Keep egress paths fully clear, not “almost clear.”',
        ],
      },
    ],
    crewDiscussion: [
      'Which tower or access way needs the most housekeeping attention right now?',
    ],
    tags: ['MSHA', 'Housekeeping', 'Crushers', 'Screens'],
  },
  {
    id: makeMshaSecondaryId(15),
    focus: FOCUS,
    shortTitle: 'Simple shop lifting rule of thumb',
    fullTitle:
      'Quick Focus – Shop Lifting and Body Position – MSHA',
    purpose:
      'Reduce back and shoulder strains in shops by improving how miners plan and execute lifts.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Back strain from hurried solo lift',
      body:
        'A mechanic lifted a heavy coupling alone instead of using a hoist or asking for help. He felt a sharp pain and missed several weeks of work.',
      lesson:
        'Most back injuries are not from heroic lifts—they are from everyday “I can get this” moments.',
    },
    keyFactsAndReferences: [
      'Soft-tissue injuries are some of the most common and costly in mining.',
      'Planning the lift is as important as the lift itself.',
    ],
    sections: [
      {
        id: 'guides',
        title: 'Simple lifting guides',
        bullets: [
          'If it looks heavy, treat it like it is heavy.',
          'Test the load with a small lift before committing.',
          'Use hoists, jacks, and team lifts instead of ego.',
        ],
      },
      {
        id: 'position',
        title: 'Body position',
        bullets: [
          'Keep the load close to your body.',
          'Avoid twisting while lifting or carrying.',
        ],
      },
    ],
    crewDiscussion: [
      'What shop tasks routinely tempt you to “just muscle it” instead of using equipment?',
    ],
    tags: ['MSHA', 'Ergonomics', 'Shops', 'Lifting'],
  },
  {
    id: makeMshaSecondaryId(16),
    focus: FOCUS,
    shortTitle: 'Overhead crane daily check',
    fullTitle:
      'Short Drill – Overhead Crane and Hoist Daily Check – MSHA',
    purpose:
      'Catch obvious crane and hoist issues before lifting loads over people or equipment.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Hook latch missing during lift',
      body:
        'During a lift, a missing hook latch allowed the sling to slip free when the load shifted, dropping it unexpectedly.',
      lesson:
        'Small missing parts on a crane can become big incidents once the load is in the air.',
    },
    keyFactsAndReferences: [
      'Daily checks supplement periodic inspections by qualified personnel.',
      'Hooks, latches, limit switches, and controls are critical.',
    ],
    sections: [
      {
        id: 'checks',
        title: 'Key daily checks',
        bullets: [
          'Hook and latch present, aligned, and moving freely.',
          'Controls respond properly and stop buttons work.',
          'No obvious damage to wire rope, chain, or pendant.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'If something feels wrong, stop and call for inspection.',
          'Do not bypass limit switches or safety devices.',
        ],
      },
    ],
    crewDiscussion: [
      'When was the last time you found an issue during a pre-lift check?',
    ],
    tags: ['MSHA', 'Cranes', 'Hoists', 'Rigging'],
  },
  {
    id: makeMshaSecondaryId(17),
    focus: FOCUS,
    shortTitle: 'Contractor orientation “must know” list',
    fullTitle:
      'Quick Talk – Contractor Orientation “Must Know” Items – MSHA',
    purpose:
      'Highlight the top site rules every contractor must know before starting work.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'New crew confused on radio and haul rules',
      body:
        'A contractor crew arrived with little orientation. They were unsure which channels to use and where they could travel, creating close calls with mine traffic.',
      lesson:
        'If people do not know the rules before they start, they will find out by trial and error.',
    },
    keyFactsAndReferences: [
      'Orientation should cover the critical few life-saving rules first.',
      'Traffic, lockout, and emergency response are universal priorities.',
    ],
    sections: [
      {
        id: 'mustknow',
        title: 'Must-know topics',
        bullets: [
          'Where they can drive and where they cannot.',
          'Who to call and what channel to use on radios.',
          'How to lock out equipment they may work on or near.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Stop work if an oriented contractor seems confused about rules.',
          'Encourage questions instead of assumptions.',
        ],
      },
    ],
    crewDiscussion: [
      'What one rule would you emphasize first to a new contractor crew here?',
    ],
    tags: ['MSHA', 'Contractors', 'Orientation'],
  },
  {
    id: makeMshaSecondaryId(18),
    focus: FOCUS,
    shortTitle: 'Self-rescuer familiarization',
    fullTitle:
      'Short Focus – Self-Rescuer Familiarization – MSHA',
    purpose:
      'Ensure underground miners can quickly locate, don, and use self-rescuers in an emergency.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Confusion during self-rescuer practice',
      body:
        'During a drill, some miners struggled to open and don their self-rescuers correctly, losing valuable time.',
      lesson:
        'Emergency gear is only as good as your muscle memory when you need it.',
    },
    keyFactsAndReferences: [
      'Self-rescuers are critical for escape during smoke or toxic atmospheres.',
      'Training and hands-on practice are required and must be refreshed.',
    ],
    sections: [
      {
        id: 'familiar',
        title: 'Familiarization points',
        bullets: [
          'Where your assigned unit is carried or stored.',
          'How to open, activate, and don it.',
          'How long it is rated to provide protection.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Take practice drills seriously – no shortcuts.',
          'Report damaged or missing units immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Could you don your self-rescuer correctly in the dark or in smoke?',
    ],
    tags: ['MSHA', 'Self-rescuer', 'Emergency response', 'Underground'],
  },
  {
    id: makeMshaSecondaryId(19),
    focus: FOCUS,
    shortTitle: 'Radio discipline in busy pits',
    fullTitle:
      'Quick Talk – Radio Discipline in Busy Pits – MSHA',
    purpose:
      'Cut noise and confusion on the radio so critical messages get through quickly.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Important haul warning delayed by chatter',
      body:
        'During a near-miss in a pit, a spotter’s warning was delayed because the channel was tied up with unrelated talk.',
      lesson:
        'Every extra second of chatter can delay the one call that prevents an accident.',
    },
    keyFactsAndReferences: [
      'Clear radio channels are crucial where large equipment operates closely.',
      'Simple call formats and confirmations reduce confusion.',
    ],
    sections: [
      {
        id: 'rules',
        title: 'Simple radio rules',
        bullets: [
          'Think before you key the mic.',
          'Keep it short, clear, and related to the work.',
          'Acknowledge critical instructions with a repeat-back.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Save stories and jokes for off the air.',
          'Move to alternate channels for extended conversations.',
        ],
      },
    ],
    crewDiscussion: [
      'Is radio chatter on this site under control or too loose?',
    ],
    tags: ['MSHA', 'Radios', 'Communication'],
  },
  {
    id: makeMshaSecondaryId(20),
    focus: FOCUS,
    shortTitle: 'End-of-shift walkdown habit',
    fullTitle:
      'Short Focus – End-of-Shift Walkdown Habit – MSHA',
    purpose:
      'Encourage miners to finish each shift with a quick walkdown to spot hazards, leaks, and housekeeping issues for the next crew.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Leak discovered before causing major damage',
      body:
        'During a quick end-of-shift walk, a miner noticed a small hydraulic leak that could have led to a hose failure and fire the next day.',
      lesson:
        'The last five minutes of the shift can save hours of downtime and incident reports tomorrow.',
    },
    keyFactsAndReferences: [
      'Small leaks, cracks, and housekeeping issues often show up gradually.',
      'End-of-shift checks give the next crew a safer starting point.',
    ],
    sections: [
      {
        id: 'focus',
        title: 'Walkdown focus points',
        bullets: [
          'Leaks, smells, or unusual sounds near equipment.',
          'Loose rock, trash, or tripping hazards on routes.',
          'Missing guards, covers, or signage.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Take notes or photos so day shift knows exactly what you saw.',
          'Treat the next crew the way you want to be treated at the start of your shift.',
        ],
      },
    ],
    crewDiscussion: [
      'If everyone did a serious five-minute walkdown, what problems would disappear?',
    ],
    tags: ['MSHA', 'Inspections', 'Housekeeping', 'Hazard recognition'],
  },
];
