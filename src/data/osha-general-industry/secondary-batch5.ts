import type { TrainingTemplate, SafetyFocus } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OSHA_GENERAL_INDUSTRY';

const makeGiSecondaryId = (n: number): string =>
  `osha_gi_secondary_${String(n).padStart(2, '0')}`;

export const OSHA_GENERAL_INDUSTRY_SECONDARY_BATCH5: TrainingTemplate[] = [
  {
    id: makeGiSecondaryId(41),
    focus: FOCUS,
    shortTitle: 'PSM awareness micro-quiz',
    fullTitle:
      'Micro-Quiz – Process Safety Awareness for Frontline Workers – OSHA General Industry',
    purpose:
      'Reinforce a few key ideas about high-hazard process safety using a short, talk-through quiz.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: '“Just a small deviation” from limits',
      body:
        'Operators slowly widened normal operating limits on a unit to keep production steady during equipment issues. Over time, they forgot why the original limits existed, increasing the risk of a major upset.',
      lesson:
        'If we quietly change how we run a process, we may also be quietly moving closer to its failure point.',
    },
    keyFactsAndReferences: [
      'Operating limits exist for a reason; drifting outside them increases risk.',
      'Frontline workers are often the first to notice abnormal conditions.',
    ],
    sections: [
      {
        id: 'quiz',
        title: 'Three quick questions to discuss',
        bullets: [
          'What do you do if you see a trend moving toward an operating limit?',
          'Who do you call if an alarm seems wrong or repeats frequently?',
          'When is it okay to bypass an alarm or interlock?',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations reinforced',
        bullets: [
          'Escalate abnormal situations early, before they become emergencies.',
          'Never bypass critical safety systems on your own.',
        ],
      },
    ],
    crewDiscussion: [
      'Which alarm or limit worries you most in your area and why?',
    ],
    tags: ['Process safety', 'PSM', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(42),
    focus: FOCUS,
    shortTitle: 'MEWP daily check card',
    fullTitle:
      'Daily Check – Mobile Elevating Work Platform Inspection Card – OSHA General Industry',
    purpose:
      'Build a quick, repeatable habit for inspecting scissor and boom lifts before use.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Soft tire and uneven floor cause shake',
      body:
        'A scissor lift with a low tire was used on a slightly uneven floor. At height, the platform shook unexpectedly, frightening the operator and leading to a near-miss.',
      lesson:
        'Small issues like low tire pressure or minor leaks show up as big problems when you are in the air.',
    },
    keyFactsAndReferences: [
      'Pre-use inspections catch many mechanical problems before they cause incidents.',
      'Visual and functional checks should be done before each shift of use.',
    ],
    sections: [
      {
        id: 'checklist',
        title: 'Simple daily MEWP check',
        bullets: [
          'Walk-around: tires, leaks, guardrails, gate, and platform condition.',
          'Controls: up/down, steering, emergency stop, and lowering work correctly.',
          'Environment: floor condition, slopes, overhead clearance on planned path.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Tag and remove from service any lift with serious defects.',
          'Do not “make do” with known problems at height.',
        ],
      },
    ],
    crewDiscussion: [
      'What issues have you seen during lift inspections in this facility?',
    ],
    tags: ['MEWP', 'Inspection', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(43),
    focus: FOCUS,
    shortTitle: 'Rack damage spotter drill',
    fullTitle:
      'Short Drill – Spotting Rack Damage on Your Route – OSHA General Industry',
    purpose:
      'Train eyes to notice and report visible racking damage during normal walks through the warehouse.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: '“Old” damage that everyone stopped seeing',
      body:
        'A pallet rack upright had been bent for months. Everyone was used to it and assumed it was “okay.” Eventually, the loaded bay failed.',
      lesson:
        'Once damage becomes part of the scenery, it stops triggering concern. We have to reset our eyes.',
    },
    keyFactsAndReferences: [
      'Early reporting of small damage prevents large structural failures.',
      'Impacts should trigger inspection and, when needed, unloading and repair.',
    ],
    sections: [
      {
        id: 'drill',
        title: 'Two-minute rack walk',
        bullets: [
          'Pick one aisle and walk it slowly, looking at uprights and lower beams.',
          'Look for bends, twists, missing locks, or obvious previous impacts.',
          'Note at least one area to report or monitor, if present.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Report rack damage immediately, even if it looks minor.',
          'Do not reload a damaged bay until it has been cleared by the right people.',
        ],
      },
    ],
    crewDiscussion: [
      'Did you see any rack issues on your last walk through the warehouse?',
    ],
    tags: ['Racking', 'Inspection', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(44),
    focus: FOCUS,
    shortTitle: 'Conveyor lockout reminder',
    fullTitle:
      'Micro-Reminder – Lockout Before Clearing Conveyor Jams – OSHA General Industry',
    purpose:
      'Lock in the habit of stopping and locking out conveyors before reaching into danger zones.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Quick reach becomes long recovery',
      body:
        'A worker reached into a moving conveyor to move a stuck package. The belt surged, and his fingers were caught between the belt and roller.',
      lesson:
        'If you feel rushed, you are more likely to reach into danger instead of stopping it. The equipment must be de-energized first.',
    },
    keyFactsAndReferences: [
      'Conveyors have many hidden pinch and nip points.',
      'Lockout, test, and try are required before placing hands inside guarded areas.',
    ],
    sections: [
      {
        id: 'steps',
        title: 'Three non-negotiable steps',
        bullets: [
          'Stop and isolate energy using the correct lockout point.',
          'Test the start control to verify zero motion.',
          'Only then reach in with hands or tools to address the issue.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Report any jam that cannot be safely cleared under procedures.',
          'Never defeat guards or interlocks to “clear a quick jam.”',
        ],
      },
    ],
    crewDiscussion: [
      'Where are you most tempted to clear conveyor jams quickly instead of locking out?',
    ],
    tags: ['Conveyors', 'Lockout/tagout', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(45),
    focus: FOCUS,
    shortTitle: 'Dock plate and trailer checks',
    fullTitle:
      'Quick Check – Dock Plate, Trailer, and Chock Status – OSHA General Industry',
    purpose:
      'Reinforce checks that prevent dock gaps, trailer movement, and falls when loading or unloading.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Dock plate slips off lip of trailer',
      body:
        'A dock plate was not seated correctly on a slightly higher trailer. Under load, it shifted and dropped, creating a gap under the forklift tires.',
      lesson:
        'Dock plates, restraints, and chocks are part of the floor as soon as you drive on them. If they are not right, the floor is not safe.',
    },
    keyFactsAndReferences: [
      'Improperly set dock plates and unrestrained trailers are major dock hazards.',
      'Visual and physical checks at the start of loading prevent surprises.',
    ],
    sections: [
      {
        id: 'checks',
        title: 'Fast dock approach check',
        bullets: [
          'Confirm trailer restraint, chocks, or agreement method is in place.',
          'Verify dock plate capacity and that its lip is fully seated.',
          'Look for gaps, height differences, or debris under plate edges.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Stop and re-seat or replace any plate that does not feel solid.',
          'Do not enter a trailer with unclear restraint status.',
        ],
      },
    ],
    crewDiscussion: [
      'Have you ever felt a dock plate shift or “bounce” under you?',
    ],
    tags: ['Loading docks', 'Forklifts', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(46),
    focus: FOCUS,
    shortTitle: 'Flammable cabinet door habit',
    fullTitle:
      'Micro-Habit – Closing Flammable Cabinet Doors – OSHA General Industry',
    purpose:
      'Develop the simple habit of closing flammable cabinet doors after each use.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Cabinet left open during small fire',
      body:
        'A small fire in a maintenance area spread more quickly because flammable cabinet doors had been left open, exposing additional containers.',
      lesson:
        'A cabinet works best when it is used as designed: with doors closed.',
    },
    keyFactsAndReferences: [
      'Flammable cabinets are designed to protect contents from external fires for a period of time.',
      'Open doors reduce the effectiveness of cabinets as a barrier.',
    ],
    sections: [
      {
        id: 'habit',
        title: 'The one-touch rule',
        bullets: [
          'Open the door, get what you need, and close it immediately.',
          'Check that doors latch fully and are not blocked by containers.',
          'Report damaged doors or latches; do not leave them “half-working.”',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Do not leave cabinets open “just for a minute” while working.',
          'Keep aisle space in front of cabinets clear for quick access and closure.',
        ],
      },
    ],
    crewDiscussion: [
      'Are cabinet doors usually open or closed when you walk by?',
    ],
    tags: ['Flammable liquids', 'Cabinets', 'Fire prevention', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(47),
    focus: FOCUS,
    shortTitle: 'Robot cell boundary rule',
    fullTitle:
      'Micro-Rule – Staying Behind the Line in Robot Cells – OSHA General Industry',
    purpose:
      'Reinforce a simple, visual boundary rule for staying out of robot reach zones unless the system is safely shut down.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Foot inside the painted line',
      body:
        'An operator leaned over a boundary line to adjust a part while a robot cycled nearby. A small programming change altered the robot path, bringing the arm closer than expected.',
      lesson:
        'Painted lines and guards are not suggestions. They mark where machines can reach, not where they currently reach.',
    },
    keyFactsAndReferences: [
      'Robot reach zones may change with reprogramming.',
      'Physical and visual boundaries keep people out of the line-of-fire.',
    ],
    sections: [
      {
        id: 'rule',
        title: 'Boundary rule',
        bullets: [
          'Stay fully behind painted lines and guarding when robots are in automatic mode.',
          'Only enter guarded areas after proper stop, lockout, and authorization.',
          'Report faded lines or unclear boundaries for repainting.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Never reach across the boundary to “just tweak” something.',
          'Treat minor deviations from the rule as serious and correct them.',
        ],
      },
    ],
    crewDiscussion: [
      'Are robot cell boundaries clear and respected in your area?',
    ],
    tags: ['Robotics', 'Guarding', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(48),
    focus: FOCUS,
    shortTitle: 'Combustible dust cleanup drill',
    fullTitle:
      'Short Drill – Safer Combustible Dust Cleanup – OSHA General Industry',
    purpose:
      'Reinforce safe methods for cleaning combustible dust without creating dangerous airborne clouds.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Air blow-off raises dust cloud',
      body:
        'An employee used compressed air to blow dust off equipment, creating a visible cloud. Nearby ignition sources could have turned it into a serious event.',
      lesson:
        'The way we clean dust can be as important as how much dust we have.',
    },
    keyFactsAndReferences: [
      'Dry sweeping and air blow-off can create explosive dust clouds.',
      'Approved vacuum systems are the preferred control in many operations.',
    ],
    sections: [
      {
        id: 'practice',
        title: 'Safer cleanup practice',
        bullets: [
          'Use approved industrial vacuums for dust wherever possible.',
          'Avoid aggressive sweeping that lifts large clouds of dust.',
          'Do not use compressed air for dust unless procedures specifically allow and controls are in place.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Report areas where dust accumulates faster than we can safely control it.',
          'Ask for guidance if unsure about the right cleanup method.',
        ],
      },
    ],
    crewDiscussion: [
      'How do you normally clean dust in your area, and is it the safest method?',
    ],
    tags: ['Combustible dust', 'Housekeeping', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(49),
    focus: FOCUS,
    shortTitle: 'Ammonia alarm and muster drill',
    fullTitle:
      'Drill – Ammonia Alarm Response and Muster Points – OSHA General Industry',
    purpose:
      'Make sure everyone near refrigeration systems knows what to do when an ammonia alarm activates.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Confusion during first alarm in years',
      body:
        'When an ammonia alarm sounded after years of quiet operation, some employees moved toward the equipment room out of curiosity, while others evacuated in different directions.',
      lesson:
        'If we do not practice, people will improvise. In emergencies, improvisation is rarely safe.',
    },
    keyFactsAndReferences: [
      'Alarm tones and messages must be understood before an event.',
      'Knowing where to go is as important as knowing where not to go.',
    ],
    sections: [
      {
        id: 'steps',
        title: 'Alarm response steps',
        bullets: [
          'Stop work and move away from the suspected leak area.',
          'Follow posted routes to your designated muster point.',
          'Do not re-enter until an all-clear is given by authorized personnel.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Do not attempt to “check out” the leak yourself.',
          'Keep muster areas orderly so headcounts can be done quickly.',
        ],
      },
    ],
    crewDiscussion: [
      'Where is your muster point if an ammonia alarm sounds right now?',
    ],
    tags: ['Ammonia', 'Emergency response', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(50),
    focus: FOCUS,
    shortTitle: 'Contractor pre-job quick check',
    fullTitle:
      'Quick Check – Contractor Pre-Job Brief Basics – OSHA General Industry',
    purpose:
      'Ensure basic safety topics are covered whenever contractors start work in your area.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Contractor starts work without telling operations',
      body:
        'A contractor began cutting into a line without notifying operations. The line was still in service, creating a serious near-miss when product flowed unexpectedly.',
      lesson:
        'If we do not talk before the work starts, people will make assumptions and fill in the blanks.',
    },
    keyFactsAndReferences: [
      'Pre-job briefs align host operations and contractor activities.',
      'Simple checklists keep communication consistent.',
    ],
    sections: [
      {
        id: 'checklist',
        title: 'Four fast pre-job questions',
        bullets: [
          'What exactly are you doing and where?',
          'What are the main hazards of our materials, equipment, and surroundings?',
          'What permits (hot work, confined space, lockout) are required?',
          'Who do you call before starting and when the job is complete?',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Do not allow high-risk work to begin without a clear brief and permits.',
          'Stop work if contractors appear unsure about hazards or procedures.',
        ],
      },
    ],
    crewDiscussion: [
      'Do contractor crews working near you seem clear on our site rules and hazards?',
    ],
    tags: ['Contractor safety', 'Pre-job brief', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(51),
    focus: FOCUS,
    shortTitle: 'Office micro-break and stretch',
    fullTitle:
      'Micro-Break – Office Stretch and Movement Habit – OSHA General Industry',
    purpose:
      'Encourage short movement and stretch breaks to reduce strain and fatigue for office and control-room staff.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Neck and shoulder pain from static posture',
      body:
        'A control-room operator sat in the same posture for long periods, rarely standing or stretching. Over time, he developed chronic neck and shoulder pain.',
      lesson:
        'Static work can be as hard on the body as heavy work, just in a different way.',
    },
    keyFactsAndReferences: [
      'Short movement breaks improve comfort and reduce musculoskeletal strain.',
      'Changing posture regularly is more effective than one big stretch at the end of the day.',
    ],
    sections: [
      {
        id: 'habit',
        title: 'Simple micro-break routine',
        bullets: [
          'Stand up at least once every 30–60 minutes, even for 30 seconds.',
          'Roll shoulders, gently stretch neck, and reset posture.',
          'Look away from screens briefly to reduce eye strain.',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Use natural pauses in work to take micro-breaks.',
          'Report persistent discomfort so workstation adjustments can be made.',
        ],
      },
    ],
    crewDiscussion: [
      'What makes it hard to take short movement breaks in your role?',
    ],
    tags: ['Ergonomics', 'Office safety', 'OSHA General Industry'],
  },
  {
    id: makeGiSecondaryId(52),
    focus: FOCUS,
    shortTitle: 'Entrance mats and wet-weather slips',
    fullTitle:
      'Micro-Check – Entrance Mats and Wet-Weather Slip Hazards – OSHA General Industry',
    purpose:
      'Reduce slip hazards at facility entrances during rain, snow, or cleaning by checking mats and floor conditions.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'First rainy day slip of the season',
      body:
        'On the first big rain of the season, water tracked in faster than normal. Mats were not extended far enough, and several people slipped at the lobby entrance.',
      lesson:
        'Weather changes quickly, and so do floor conditions. Mats and cleanup must keep pace.',
    },
    keyFactsAndReferences: [
      'Wet floors at entries are a leading cause of slips and falls.',
      'Well-placed, maintained mats and timely cleanup reduce risk.',
    ],
    sections: [
      {
        id: 'check',
        title: 'Entrance condition check',
        bullets: [
          'Are mats placed where people actually walk and are they long enough?',
          'Are mats saturated or bunched up, creating trip hazards?',
          'Is there visible water beyond the mats that needs prompt cleanup?',
        ],
      },
      {
        id: 'expectations',
        title: 'Expectations',
        bullets: [
          'Alert facilities or housekeeping when mats are saturated or out of place.',
          'Place wet-floor signs when conditions require it.',
        ],
      },
    ],
    crewDiscussion: [
      'Which entrances are most hazardous during bad weather here?',
    ],
    tags: ['Slips trips falls', 'Housekeeping', 'OSHA General Industry'],
  },
];
