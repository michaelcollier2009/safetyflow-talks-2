import type { TrainingTemplate, SafetyFocus } from '../trainingTypes';

const FOCUS: SafetyFocus = 'MSHA';

const makeMshaSecondaryId = (n: number): string =>
  `msha_secondary_${String(n).padStart(2, '0')}`;

export const MSHA_SECONDARY_BATCH4: TrainingTemplate[] = [
  {
    id: makeMshaSecondaryId(31),
    focus: FOCUS,
    shortTitle: 'Tailings patrol snapshot',
    fullTitle:
      'Tailings Patrol Snapshot – Quick Checks on Dams and Ponds – MSHA',
    purpose:
      'Reinforce a fast visual routine for catching early signs of tailings or pond problems.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Small wet spot catches big problem early',
      body:
        'A haul driver noticed a small, new wet area below an embankment and radioed it in. Investigation found a plugged drain line.',
      lesson:
        'You do not need to be an engineer to spot something that does not look right.',
    },
    keyFactsAndReferences: [
      'Early reporting triggers technical evaluation and repair.',
      'Everyone on site shares responsibility for noticing changes.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Look for today',
        bullets: [
          'New wet spots, seeps, or muddy patches below embankments.',
          'Fresh erosion lines or small gullies on slopes.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Radio in location and description immediately.',
          'Stay off areas that look soft, cracked, or recently disturbed.',
        ],
      },
    ],
    crewDiscussion: [
      'Have you seen any new wet areas or erosion on our dams this week?',
      'Do you feel comfortable calling in something even if you are not sure?',
    ],
    tags: ['MSHA', 'Tailings', 'Inspections'],
  },
  {
    id: makeMshaSecondaryId(32),
    focus: FOCUS,
    shortTitle: 'Highwall walk-by focus',
    fullTitle:
      'Highwall Walk-By Focus – Cracks, Water, and Loose Rock – MSHA',
    purpose:
      'Sharpen observational skills during routine travel near highwalls and slopes.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Truck driver spots new crack at crest',
      body:
        'A driver noticed a fresh crack near the crest while waiting to load and reported it. Work was moved back and the area was scaled.',
      lesson:
        'A few seconds of looking up can prevent a lifetime of looking back on what went wrong.',
    },
    keyFactsAndReferences: [
      'Highwalls can change between shifts and after weather events.',
      'Workers near the wall are often the first to see warning signs.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Look for',
        bullets: [
          'Fresh cracks, especially after rain or blasts.',
          'Rock pieces that look detached or newly exposed.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Stay out of areas with visible warning signs.',
          'Report all observations, even if work is already planned nearby.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you see the most change in walls or slopes over time?',
      'Do we routinely look up, or mostly at the ground and equipment?',
    ],
    tags: ['MSHA', 'Highwalls', 'Observation'],
  },
  {
    id: makeMshaSecondaryId(33),
    focus: FOCUS,
    shortTitle: 'Refuge chamber micro-drill',
    fullTitle:
      'Refuge Chamber Micro-Drill – Doors, Air, and Communications – MSHA',
    purpose:
      'Keep basic refuge chamber steps familiar through brief reminders.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Short practice session exposes knowledge gaps',
      body:
        'During a quick talk, several miners realized they did not know how to use the communication system inside the refuge.',
      lesson:
        'If you cannot explain it in a calm meeting, you will not master it in an emergency.',
    },
    keyFactsAndReferences: [
      'Refuge use must be practiced, not just described.',
      'Small refresher talks build confidence for real events.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Know today',
        bullets: [
          'Nearest refuge chamber from your current workplace.',
          'Basic steps: enter, close doors, communicate, manage air/food.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Mentally rehearse moving yourself and a co-worker to refuge.',
          'Ask if any step of refuge use is unclear before you need it.',
        ],
      },
    ],
    crewDiscussion: [
      'Who here has physically been inside our refuge chambers?',
      'Which step of using a refuge feels most confusing right now?',
    ],
    tags: ['MSHA', 'Refuge chambers', 'Emergency response'],
  },
  {
    id: makeMshaSecondaryId(34),
    focus: FOCUS,
    shortTitle: 'Diesel exhaust hot spots',
    fullTitle:
      'Diesel Exhaust Hot Spots – Quick Check – MSHA',
    purpose:
      'Prompt crews to identify places where diesel fumes build up and push for ventilation or work changes.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Ventilation curtain moved without adjustment',
      body:
        'A curtain was pulled back to let a second loader in, but airflow was not adjusted. Diesel fumes quickly built up until workers complained of headaches.',
      lesson:
        'Every shortcut in airflow has a cost in exposure.',
    },
    keyFactsAndReferences: [
      'Additional diesel units require additional air.',
      'Shortcutting curtains or doors changes air paths immediately.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Look for',
        bullets: [
          'Work areas where exhaust lingers or visibility is reduced.',
          'Situations where multiple units are added without changing ventilation.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Slow or stop work and request ventilation checks when fumes build.',
          'Avoid idling equipment in headings with poor airflow.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you notice diesel fumes the most on your shift?',
      'How quickly do we react when people report fumes or headaches?',
    ],
    tags: ['MSHA', 'Diesel', 'Ventilation'],
  },
  {
    id: makeMshaSecondaryId(35),
    focus: FOCUS,
    shortTitle: 'Ventilation controls walk-through',
    fullTitle:
      'Ventilation Controls Walk-Through – Curtains, Doors, and Stoppings – MSHA',
    purpose:
      'Encourage quick checks of key ventilation controls during routine travel.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Loose door found propped open',
      body:
        'A ventilation door intended to separate fresh and return airways was propped open with a rock for convenience.',
      lesson:
        'Convenience for one crew can mean contaminated air for everyone.',
    },
    keyFactsAndReferences: [
      'Doors, stoppings, and curtains define where fresh air goes.',
      'Small changes can redirect contaminants toward workers.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Look for',
        bullets: [
          'Doors wedged open or curtains tied back.',
          'Tears, gaps, or obvious leaks in stoppings and curtains.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Close or repair controls where you can do so safely.',
          'Report ventilation damage you cannot fix immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do you most often see ventilation controls “adjusted” for convenience?',
      'What is our expectation when someone finds a door propped open?',
    ],
    tags: ['MSHA', 'Ventilation', 'Housekeeping'],
  },
  {
    id: makeMshaSecondaryId(36),
    focus: FOCUS,
    shortTitle: 'Dust mask vs. respirator reality check',
    fullTitle:
      'Dust Mask vs. Respirator Reality Check – MSHA',
    purpose:
      'Clarify that not all face coverings provide the same protection against silica and respirable dust.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Cloth face covering used in heavy dust',
      body:
        'A miner assumed a simple cloth covering would protect him while jackleg drilling. Dust levels were far above limits.',
      lesson:
        'If the task is high-risk, the protection must be high-grade and properly fitted.',
    },
    keyFactsAndReferences: [
      'Only approved respirators provide rated protection factors.',
      'Fit, seal, and cartridge type determine effectiveness.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Look for',
        bullets: [
          'High-dust tasks where only basic masks or cloth coverings are used.',
          'Respirators worn with beards or gaps that prevent sealing.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Ask if a respirator is required for the task – not just “recommended.”',
          'Get fit-tested and trained on the specific respirator you will use.',
        ],
      },
    ],
    crewDiscussion: [
      'Which tasks on our site really demand respirators, not just masks?',
      'Do miners feel comfortable requesting better protection when dust is heavy?',
    ],
    tags: ['MSHA', 'Respirators', 'Dust'],
  },
  {
    id: makeMshaSecondaryId(37),
    focus: FOCUS,
    shortTitle: 'Contractor arrival huddle',
    fullTitle:
      'Contractor Arrival Huddle – Traffic and Radios – MSHA',
    purpose:
      'Standardize a brief “arrival huddle” with contractors to cover the two biggest risks: traffic and communication.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Short talk prevents wrong-way drive on haul road',
      body:
        'A quick briefing at the gate prevented a contractor from driving against the haul traffic flow.',
      lesson:
        'Sixty seconds of focused guidance can prevent a head-on collision.',
    },
    keyFactsAndReferences: [
      'Contractors often know their trade but not your traffic patterns.',
      'Simple, repeated messages stick better than long lectures.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Cover in the huddle',
        bullets: [
          'Which roads they may use and direction of travel.',
          'Radio channel, call signs, and basic phrases.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Have them repeat back key points to confirm understanding.',
          'Ensure they know who to call if they get lost or confused.',
        ],
      },
    ],
    crewDiscussion: [
      'What are the two or three points you would give a new driver at our gate?',
      'Who owns making sure this huddle happens every time?',
    ],
    tags: ['MSHA', 'Contractors', 'Traffic', 'Radios'],
  },
  {
    id: makeMshaSecondaryId(38),
    focus: FOCUS,
    shortTitle: 'Quick “try-start” lockout verification',
    fullTitle:
      'Quick “Try-Start” Lockout Verification – MSHA',
    purpose:
      'Drive home the need to verify zero energy with a controlled try-start before working on equipment.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Unexpected movement stopped by try-start check',
      body:
        'A mechanic attempted a try-start after applying locks and discovered a second hidden energy source that had not been isolated.',
      lesson:
        'The try-start is not optional – it is the last chance to catch mistakes before you are under the machine.',
    },
    keyFactsAndReferences: [
      'Locking without verifying still leaves room for human error.',
      'Try-starts must be done from a safe position.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Look for',
        bullets: [
          'Jobs where multiple disconnects or valves are involved.',
          'Assumptions that “this one switch kills everything.”',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Perform a controlled try-start after applying locks and tags.',
          'If anything moves or energizes, stop and reassess the lockout.',
        ],
      },
    ],
    crewDiscussion: [
      'On which equipment is it easiest to forget a second energy source?',
      'Do we always build time for try-starts into planned jobs?',
    ],
    tags: ['MSHA', 'Lockout/tagout', 'Verification'],
  },
  {
    id: makeMshaSecondaryId(39),
    focus: FOCUS,
    shortTitle: 'Sumps and water housekeeping',
    fullTitle:
      'Sumps and Water Housekeeping – Slips, Trips, and Drowning Hazards – MSHA',
    purpose:
      'Remind crews that messy sumps and water areas create multiple hazards beyond just “wet floors.”',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Slip into unguarded sump edge',
      body:
        'A worker slipped on algae near an unguarded sump edge and nearly fell into deep water.',
      lesson:
        'Standing water, slime, and unprotected edges are a bad combination.',
    },
    keyFactsAndReferences: [
      'Water control areas need regular cleaning and guarding.',
      'Slips and near-drowning risks often coexist in sumps and pump areas.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Look for',
        bullets: [
          'Algae, mud, or spilled product around water edges.',
          'Missing railings, chains, or barriers at deep water.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Schedule cleanup and apply traction where people must walk.',
          'Install or repair barriers and signage at deep or fast-moving water.',
        ],
      },
    ],
    crewDiscussion: [
      'Which sumps or water areas are the messiest on our site?',
      'Have we had slips or near-misses there that we can learn from?',
    ],
    tags: ['MSHA', 'Water', 'Housekeeping'],
  },
  {
    id: makeMshaSecondaryId(40),
    focus: FOCUS,
    shortTitle: 'Stop-work authority reminder',
    fullTitle:
      'Stop-Work Authority Reminder – Mining Operations – MSHA',
    purpose:
      'Reinforce that every miner has the right and responsibility to stop unsafe work.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Young miner calls stop on unstable setup',
      body:
        'A relatively new miner spoke up about a sketchy cribbing setup under a raised component. The job was re-rigged safely.',
      lesson:
        'The most valuable person on a crew is often the one willing to speak up first.',
    },
    keyFactsAndReferences: [
      'No job is worth overriding a legitimate safety concern.',
      'Leaders must back up stop-work decisions to preserve trust.',
    ],
    sections: [
      {
        id: 'look_for',
        title: 'Look for',
        bullets: [
          'Situations where people hesitate to speak up about obvious hazards.',
          'Comments like “we have always done it this way” when risk is high.',
        ],
      },
      {
        id: 'actions',
        title: 'Actions',
        bullets: [
          'Use stop-work authority when something looks wrong or unclear.',
          'Supervisors thank and support those who speak up, even if they were mistaken.',
        ],
      },
    ],
    crewDiscussion: [
      'When was the last time someone on our crew stopped a job?',
      'How did we respond – did our reaction encourage or discourage future stops?',
    ],
    tags: ['MSHA', 'Stop-work', 'Culture'],
  },
];
