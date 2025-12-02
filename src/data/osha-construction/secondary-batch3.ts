import type { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const makeId = (
  focus: SafetyFocus,
  kind: 'primary' | 'secondary',
  index: number,
): string => {
  const num = String(index + 1).padStart(2, '0');
  return `${focus.toLowerCase()}_${kind}_${num}`;
};

export const OSHA_CONSTRUCTION_SECONDARY_BATCH3: TrainingTemplate[] = [
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 20),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Spotters and blind spots – quick drill',
    fullTitle:
      'Toolbox – Spotters, Blind Spots, and “If You Can’t See Me, Stop”',
    purpose:
      'Sharpen how crews use spotters and stay out of blind spots around trucks and loaders.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Laborer disappears in mirror blind spot',
      body:
        'A laborer walked behind a backing loader to shortcut across the yard. The operator checked his mirrors but could not see the laborer in the blind spot. A spotter saw it in time and yelled for both to stop, avoiding a serious struck-by.',
      lesson:
        'Mirrors and cameras do not show every angle. If the operator cannot see you and no spotter is in control, you are in danger.',
    },
    keyFactsAndReferences: [
      'Operators have blind spots at the rear and sides that mirrors and cameras do not fully cover.',
      'Dedicated spotters reduce close calls when traffic and people mix.',
    ],
    sections: [
      {
        id: 'today_focus',
        title: 'Today’s focus – simple rules',
        bullets: [
          'No walking directly behind or beside moving equipment.',
          'If you cannot see the operator’s eyes, assume they cannot see you.',
          'Use a spotter for tight backing or congested areas.',
        ],
      },
      {
        id: 'spotter_role',
        title: 'Spotter role',
        bullets: [
          'One spotter per piece of equipment – not three people yelling.',
          'Clear, agreed-upon hand signals or radio calls.',
          'Spotter has authority to stop the move any time.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our worst blind spots on this site?',
      'Who is acting as a real spotter today – and do they know it?',
    ],
    tags: ['Mobile equipment', 'Spotters', 'Struck-by'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 21),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Forklifts and pedestrians',
    fullTitle:
      'Toolbox – Forklifts, Telehandlers, and Pedestrian Awareness',
    purpose:
      'Tighten the rules where forklifts and people share the same space.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Pedestrian clipped by turning telehandler',
      body:
        'A telehandler turned sharply at the end of a laydown lane while carrying a long load. A worker cutting between pallets walked into the swing path and was clipped on the shoulder. The operator never saw him until impact.',
      lesson:
        'Shortcuts on foot plus long, swinging loads create surprise struck-by events.',
    },
    keyFactsAndReferences: [
      'Pedestrians should not assume lift operators see them.',
      'Turns with long loads increase swing and blind zones.',
    ],
    sections: [
      {
        id: 'no_go',
        title: 'No-go zones for feet',
        bullets: [
          'No walking under or directly beside raised forks or loads.',
          'Stay out of the inside of sharp turns.',
          'Use marked walk paths where provided – not “goat trails.”',
        ],
      },
      {
        id: 'operator_focus',
        title: 'Operator expectations',
        bullets: [
          'Slow down at corners and building entries.',
          'Horn or signal before entering blind intersections.',
          'Stop if any person is in the doubt zone around the machine.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do forklifts and people mix the most on this job?',
      'What one simple change would cut down your close calls?',
    ],
    tags: ['Forklifts', 'Telehandlers', 'Pedestrians'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 22),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Scissor lift pre-use check',
    fullTitle: 'Short Task – Scissor Lift Pre-Use Inspection Drill',
    purpose:
      'Build a quick, consistent pre-use inspection habit before anyone rides a scissor lift.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Lift wheel fails from unseen damage',
      body:
        'A scissor lift with a damaged wheel was used without inspection. When driven over a small bump at height, the wheel collapsed and the platform lurched, nearly throwing a worker into a wall.',
      lesson:
        'A 60-second walk-around inspection would have caught the damage before someone rode the lift.',
    },
    keyFactsAndReferences: [
      'Manufacturers require pre-use inspections of MEWPs (lifts) before operation.',
      'Tires, rails, controls, and fall protection all matter.',
    ],
    sections: [
      {
        id: 'walkaround',
        title: 'Walk-around points',
        bullets: [
          'Check wheels/tires, leaks, and obvious structural damage.',
          'Verify guardrails and midrails are in place and gates latch.',
          'Look for crushed controls, broken cords, or loose components.',
        ],
      },
      {
        id: 'function_test',
        title: 'Function test',
        bullets: [
          'Test up/down and drive at ground level first.',
          'Verify emergency stop and lowering functions.',
          'Stop and tag out if anything feels off.',
        ],
      },
    ],
    crewDiscussion: [
      'Who was the last person to truly inspect a lift before hopping on?',
      'What issues have you personally seen on lifts in the past?',
    ],
    tags: ['Aerial lifts', 'Scissor lifts', 'Inspection'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 23),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Cutting wheel change-out',
    fullTitle: 'Toolbox – Grinder and Saw Wheel Change-Out Safety',
    purpose:
      'Reduce wheel shatters and kickbacks by tightening how wheels are selected, stored, and mounted.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Overspeed wheel explodes on startup',
      body:
        'A worker installed a cutoff wheel rated for lower RPM on a high-speed grinder. At startup the wheel shattered, sending fragments into a nearby wall and a coworker’s leg.',
      lesson:
        'If the wheel rating does not match the tool, you are building a grenade, not a cutting setup.',
    },
    keyFactsAndReferences: [
      'Wheels must be rated for the RPM of the tool and be the correct type for the material.',
      'Damaged or dropped wheels should be discarded, not “tested.”',
    ],
    sections: [
      {
        id: 'selection',
        title: 'Wheel selection and inspection',
        bullets: [
          'Match RPM rating on wheel to the tool nameplate.',
          'Inspect for cracks, chips, or signs of abuse.',
          'Do not use unknown, unmarked, or worn-down wheels past label.',
        ],
      },
      {
        id: 'mounting',
        title: 'Mounting and first start',
        bullets: [
          'Use proper flanges and guards – no mismatched hardware.',
          'Tighten per instructions; never jam with makeshift tools.',
          'Stand out of the plane of the wheel for first few seconds of startup.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are grinders and cutoff saws in use today?',
      'Do we have any questionable wheels sitting in the gang box?',
    ],
    tags: ['Grinders', 'Cutting wheels', 'Tool safety'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 24),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Rebar cap sweep – 5 minute task',
    fullTitle: 'Quick Focus – Rebar Cap and Impalement Protection Sweep',
    purpose:
      'Prompt a short, focused sweep to cap or guard exposed rebar in walk paths and fall zones.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Missing caps near temp walkway',
      body:
        'A crew noticed several vertical rebar dowels near a temporary walkway without caps. They fixed them during lunch. Later, a worker tripped nearby and fell against the now-capped bars, avoiding a serious impalement.',
      lesson:
        'Five minutes of capping in the morning can be the difference between a bruise and a fatality.',
    },
    keyFactsAndReferences: [
      'OSHA requires guarding of protruding rebar to prevent impalement.',
      'Walk paths and edges are priority zones.',
    ],
    sections: [
      {
        id: 'sweep',
        title: 'How to do a quick rebar sweep',
        bullets: [
          'Walk main access routes and edges where people travel.',
          'Look for vertical or angled bars within fall reach.',
          'Install approved caps or timber guarding immediately.',
        ],
      },
      {
        id: 'ownership',
        title: 'Who owns it',
        bullets: [
          'Rebar crews cap as they go – not later.',
          'All trades speak up and fix obvious unguarded bars.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are today’s worst rebar hazards on this site?',
      'Do we have enough caps available at the point of work?',
    ],
    tags: ['Rebar', 'Impalement', 'Housekeeping'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 25),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Cord and GFCI check',
    fullTitle: 'Short Task – Extension Cord and GFCI Quick Check',
    purpose:
      'Catch damaged cords and missing GFCI protection before they cause shocks.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Minor tingle becomes warning sign',
      body:
        'A worker felt a “tingle” when picking up a corded tool. On inspection, the cord had a taped-over cut and no GFCI in use. The tool was removed from service before anyone was seriously shocked.',
      lesson:
        'Small warning shocks are early alarms. Ignoring them is asking for a serious incident.',
    },
    keyFactsAndReferences: [
      'Cords with damaged jackets, exposed conductors, or missing grounds must be removed from service.',
      'GFCIs add a layer of protection in damp or outdoor locations.',
    ],
    sections: [
      {
        id: 'inspection',
        title: 'Cord inspection points',
        bullets: [
          'Look for cuts, smashed areas, and taped splices.',
          'Check plugs for bent/missing prongs and loose housings.',
          'Remove bad cords from work, not just “mark them for later.”',
        ],
      },
      {
        id: 'gfci',
        title: 'GFCI use and testing',
        bullets: [
          'Use GFCIs on temporary power circuits feeding portable tools.',
          'Test GFCIs with the test/reset buttons before use.',
        ],
      },
    ],
    crewDiscussion: [
      'How many cords on this job would pass a real inspection?',
      'Where do we plug in today, and are GFCIs in place?',
    ],
    tags: ['Extension cords', 'GFCI', 'Electric shock'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 26),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Hot work fire watch drill',
    fullTitle: 'Toolbox – Hot Work Fire Watch and Hidden Sparks',
    purpose:
      'Reinforce how to do fire watch correctly during and after welding, cutting, or grinding.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Hidden ember found during fire watch',
      body:
        'After a short cutting job, a fire watch stayed on for the required period and noticed light smoke from behind a wall panel. An ember had fallen into hidden debris. The fire was put out quickly and the area opened and cleaned.',
      lesson:
        'Most hot work fires start after the work stops. A patient fire watch is cheap insurance.',
    },
    keyFactsAndReferences: [
      'Many hot work procedures require fire watch during and for a set time after work.',
      'Hidden combustibles can smolder before becoming visible flames.',
    ],
    sections: [
      {
        id: 'fire_watch_role',
        title: 'Fire watch responsibilities',
        bullets: [
          'Watch all directions where sparks or slag can travel.',
          'Have a charged extinguisher and clear access to it.',
          'Stay for the full required time after work ends.',
        ],
      },
      {
        id: 'setup',
        title: 'Before and after hot work',
        bullets: [
          'Move or shield combustibles in the hot work area.',
          'Check both sides of walls, floors, and ceilings when possible.',
          'Re-check area later in the shift for odors or smoke.',
        ],
      },
    ],
    crewDiscussion: [
      'Where is hot work planned today or this week?',
      'Who acts as fire watch, and do they know the expectations?',
    ],
    tags: ['Hot work', 'Fire watch', 'Welding'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 27),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Near-miss story share',
    fullTitle: 'Crew Huddle – Share One Near-Miss and One Fix',
    purpose:
      'Open up honest discussion about near-misses so the crew can fix hazards early.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Near-miss on ladder leads to policy change',
      body:
        'A worker reported nearly falling when a ladder shifted on a slick floor. The report led to a new rule: ladders must be tied off or footed on that project. Several later incidents were prevented because the rule already existed.',
      lesson:
        'One reported near-miss can change the system for everyone. Silence keeps the same hazard alive.',
    },
    keyFactsAndReferences: [
      'Near-miss reporting is a proactive safety tool, not a blame game.',
      'Simple fixes often come directly from the crew closest to the work.',
    ],
    sections: [
      {
        id: 'sharing',
        title: 'How to share near-misses in this huddle',
        bullets: [
          'Pick one recent near-miss you are comfortable sharing.',
          'Describe what happened in simple terms – no names needed.',
          'Suggest one change that would prevent it next time.',
        ],
      },
      {
        id: 'followup',
        title: 'Follow-up and fixing',
        bullets: [
          'Foreman captures ideas and turns them into concrete actions.',
          'Crew checks back next week on whether fixes happened.',
        ],
      },
    ],
    crewDiscussion: [
      'What near-miss did you see or hear about recently?',
      'What quick fix can we put in place today from that story?',
    ],
    tags: ['Near-miss', 'Reporting', 'Safety culture'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 28),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Caught-in hazard walk',
    fullTitle: 'Short Task – Caught-In / Caught-Between Hazard Walk',
    purpose:
      'Prompt a 5–10 minute walk focused only on pinch points and crush zones.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Hand pinned between load and wall',
      body:
        'While guiding a large panel, a worker placed his hand on the edge between the load and a column. As the crane slewed, his hand was pinched and broken.',
      lesson:
        'Hands and bodies do not belong in crush zones. Using handles, tag lines, or tools keeps distance.',
    },
    keyFactsAndReferences: [
      'Caught-in/between is a Focus Four hazard on construction sites.',
      'Even slow-moving loads can crush fingers and limbs.',
    ],
    sections: [
      {
        id: 'walk',
        title: 'How to do the hazard walk',
        bullets: [
          'Walk current work areas looking only for crush and pinch zones.',
          'Check between equipment and walls, materials and fixed objects.',
          'Mark or correct obvious hazards on the spot.',
        ],
      },
      {
        id: 'rules',
        title: 'Crew rules from the walk',
        bullets: [
          'No standing or reaching between a moving load and a fixed object.',
          'Use tag lines rather than hands on the load when possible.',
        ],
      },
    ],
    crewDiscussion: [
      'Where did you see the worst pinch points on the walk?',
      'What simple change removes a crush zone today?',
    ],
    tags: ['Caught-in/between', 'Pinch points'],
  },
  {
    id: makeId('OSHA_CONSTRUCTION', 'secondary', 29),
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Housekeeping at heights',
    fullTitle: 'Toolbox – Housekeeping at Heights and Falling Objects',
    purpose:
      'Reduce falling-object hazards from elevated work areas by tightening housekeeping.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Tape measure drops from upper deck',
      body:
        'A worker left a tape measure near the edge of an upper deck. Vibration from other work walked it off the edge and it fell, barely missing workers below.',
      lesson:
        'Small tools and scraps left near edges become flying hazards. Gravity will clean up what the crew does not.',
    },
    keyFactsAndReferences: [
      'Falling objects can injure workers below even from modest heights.',
      'Toe boards, screening, and tool lanyards are control options.',
    ],
    sections: [
      {
        id: 'controls',
        title: 'Controls on upper levels',
        bullets: [
          'Keep small tools and hardware away from edges.',
          'Use toe boards or debris netting where work is overhead.',
          'Tether tools where there is a serious drop zone below.',
        ],
      },
      {
        id: 'crew_habits',
        title: 'Crew habits',
        bullets: [
          'End-of-task sweep on elevated decks before moving on.',
          '“Heads up!” is not a control – prevention is.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are people working above others today?',
      'What tools or materials are most likely to fall from those areas?',
    ],
    tags: ['Housekeeping', 'Falling objects', 'Overhead work'],
  },
];
