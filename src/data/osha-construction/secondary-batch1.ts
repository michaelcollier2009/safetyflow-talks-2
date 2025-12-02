import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OSHA_CONSTRUCTION';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const OSHA_CONSTRUCTION_SECONDARY_BATCH1: TrainingTemplate[] = [
  {
    id: makeId('secondary', 1),
    focus: FOCUS,
    shortTitle: 'Fatal Four – today’s top hazard',
    fullTitle: 'Fatal Four – Pick Today’s Top Hazard',
    purpose:
      'Use a quick huddle to decide which Fatal Four hazard is most likely to hurt someone on this shift and what control matters most.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Crew disagreed on biggest risk',
      body:
        'During a short talk, some workers said falls were the main worry and others said equipment strikes. That led to a better discussion about the day’s actual work.',
      lesson:
        'If people see different top risks, you probably need clearer plans and controls.',
    },
    keyFactsAndReferences: [
      'The Fatal Four are falls, struck-by, caught-in/between, and electrocution.',
      'You rarely have just one on a job – but one is usually the highest for today.',
    ],
    sections: [
      {
        id: 'discussion',
        title: 'Ask the crew',
        bullets: [
          'Which Fatal Four hazard worries you most for today’s tasks?',
          'What single control is non-negotiable for that hazard?',
        ],
      },
      {
        id: 'actions',
        title: 'Lock in one action',
        bullets: [
          'Agree on one improvement to put in place before starting.',
          'Assign someone to verify that control is live, not just promised.',
        ],
      },
    ],
    crewDiscussion: [
      'Which Fatal Four hazard is number one risk for us today?',
      'What are we going to do differently in the next hour because of this talk?',
    ],
    tags: ['OSHA Construction', 'Fatal Four', 'Planning'],
  },
  {
    id: makeId('secondary', 2),
    focus: FOCUS,
    shortTitle: 'Scaffold tag and access check',
    fullTitle: 'Scaffold Tag and Access Check',
    purpose:
      'Take two minutes to walk the scaffold you will use and confirm tag status, access, and guardrails.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Tag missing, crew climbed anyway',
      body:
        'A crew climbed a scaffold with no status tag, assuming it was fine. Later inspection showed missing pins in one bay.',
      lesson:
        'If no one owns the inspection, everyone is at risk. Tags and quick checks save lives.',
    },
    keyFactsAndReferences: [
      'Scaffolds should be inspected and tagged by a competent person.',
      'Workers still need to look for obvious changes since the last use.',
    ],
    sections: [
      {
        id: 'checklist',
        title: 'Quick scaffold checks',
        bullets: [
          'Is there a green or clearly “OK to use” tag in place?',
          'Are access ladders or stairs secure and clear?',
          'Are guardrails and midrails in place where required?',
        ],
      },
      {
        id: 'actions',
        title: 'If something is wrong',
        bullets: [
          'Do not climb – stop and call the supervisor or competent person.',
          'Tag or barricade the access until it is fixed.',
        ],
      },
    ],
    crewDiscussion: [
      'Have we ever used a scaffold we did not fully trust?',
      'Who is our competent person for scaffold inspections on this job?',
    ],
    tags: ['OSHA Construction', 'Scaffolds', 'Inspection'],
  },
  {
    id: makeId('secondary', 3),
    focus: FOCUS,
    shortTitle: 'Ladder angle and tie-off quick talk',
    fullTitle: 'Ladder Angle and Tie-Off Quick Talk',
    purpose:
      'Reinforce the 4:1 angle rule and securing ladders so they do not slide or kick out.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Ladder kicked out on smooth floor',
      body:
        'A worker leaned a ladder too steep on a slick surface. The base slid and they fell, even though the task was only a few seconds long.',
      lesson:
        'Ladders do not forgive sloppy setup, even for short “grab and go” tasks.',
    },
    keyFactsAndReferences: [
      '4:1 angle means one foot out for every four feet of vertical rise.',
      'Top should be tied off or held when practical.',
    ],
    sections: [
      {
        id: 'reminder',
        title: 'Angle and footing',
        bullets: [
          'Stand at the base: if you can grab a rung with arms straight out, angle is about right.',
          'Avoid setting ladders on loose gravel, mud, or slick plastic.',
        ],
      },
      {
        id: 'tieoff',
        title: 'Securing ladders',
        bullets: [
          'Tie the top where you can – rails or structure.',
          'If you cannot tie off, consider a different access method.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are our worst ladder footing surfaces?',
      'Do we need platforms or stairs instead of ladders for any tasks?',
    ],
    tags: ['OSHA Construction', 'Ladders'],
  },
  {
    id: makeId('secondary', 4),
    focus: FOCUS,
    shortTitle: 'Hole cover confirmation',
    fullTitle: 'Hole Cover Confirmation',
    purpose:
      'Confirm that every floor opening in the work area is covered, guarded, or eliminated before work ramps up.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Improvised plywood cover failed',
      body:
        'Someone dropped a scrap sheet over a hole without fasteners or markings. A cart rolled over it and the cover shifted, nearly causing a fall.',
      lesson:
        'A cover that looks solid but is not secured can be as bad as no cover.',
    },
    keyFactsAndReferences: [
      'Covers must support expected loads and be secured and marked.',
      'Openings are especially dangerous in busy traffic routes.',
    ],
    sections: [
      {
        id: 'walkdown',
        title: 'Short walkdown',
        bullets: [
          'Walk the area and find any holes, chases, or penetrations.',
          'Check each cover for thickness, fasteners, and markings.',
        ],
      },
      {
        id: 'fix',
        title: 'Fix on the spot',
        bullets: [
          'Upgrade weak covers or add screws and markings.',
          'Barricade any opening until proper protection is installed.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we have any “temporary” covers that have become long-term?',
      'Who is allowed to install or sign off on hole covers on this site?',
    ],
    tags: ['OSHA Construction', 'Floor openings', 'Covers'],
  },
  {
    id: makeId('secondary', 5),
    focus: FOCUS,
    shortTitle: 'Trench access and spoil check',
    fullTitle: 'Trench Access and Spoil Check',
    purpose:
      'Verify safe access and spoil placement for open excavations before workers enter.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'No ladder within reach',
      body:
        'Workers climbed in and out of a trench by scrambling up the wall because the ladder was placed too far away.',
      lesson:
        'Even with shoring, poor access invites shortcuts and falls.',
    },
    keyFactsAndReferences: [
      'Ladders must be within 25 feet of lateral travel for workers in trenches.',
      'Spoil piles should be at least 2 feet back from the edge.',
    ],
    sections: [
      {
        id: 'check',
        title: 'Look at each open trench',
        bullets: [
          'Is there a ladder or access point in the right location?',
          'Are spoil piles and equipment set back from the edge?',
        ],
      },
      {
        id: 'actions',
        title: 'If something is wrong',
        bullets: [
          'Stop entry until access and spoil issues are corrected.',
          'Call the competent person if conditions changed overnight.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we have any trench where access feels sketchy?',
      'How do we handle people “just jumping in” rather than using access?',
    ],
    tags: ['OSHA Construction', 'Trenches', 'Access'],
  },
  {
    id: makeId('secondary', 6),
    focus: FOCUS,
    shortTitle: 'Spotter rules refresher',
    fullTitle: 'Spotter Rules Refresher',
    purpose:
      'Clarify what spotters must do and what operators must do when moving equipment near people or structures.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Spotter looking at phone',
      body:
        'A spotter guiding a backing truck glanced at their phone and missed a worker stepping into the path.',
      lesson:
        'A distracted spotter is no spotter at all.',
    },
    keyFactsAndReferences: [
      'Spotters must stay in the driver’s sight and focus only on the task.',
      'Pre-agreed signals reduce confusion in tight spots.',
    ],
    sections: [
      {
        id: 'roles',
        title: 'Roles',
        bullets: [
          'Operator moves only on clear signals from the spotter.',
          'Spotter watches the path, not the driver, once communication is set.',
        ],
      },
      {
        id: 'rules',
        title: 'Rules',
        bullets: [
          'No phones, side conversations, or extra tasks while spotting.',
          'Stop the movement if signals are lost or conditions change.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we have clear hand or radio signals everyone understands?',
      'Have we ever had confusion between spotter and operator here?',
    ],
    tags: ['OSHA Construction', 'Spotters', 'Equipment'],
  },
  {
    id: makeId('secondary', 7),
    focus: FOCUS,
    shortTitle: 'Five-minute housekeeping blitz',
    fullTitle: 'Five-Minute Housekeeping Blitz',
    purpose:
      'Use a short timed clean-up to reset work areas before they drift into chaos.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Blitz found hidden trip hazard',
      body:
        'A quick blitz turned up a small offcut hidden under plastic near an edge that everyone had walked past all morning.',
      lesson:
        'Small items on the floor are easy to miss until they cause a fall.',
    },
    keyFactsAndReferences: [
      'Short, regular clean-ups work better than big, infrequent ones.',
      'Housekeeping is part of production, not extra work.',
    ],
    sections: [
      {
        id: 'blitz',
        title: 'How to run it',
        bullets: [
          'Set a timer for five minutes and assign small zones.',
          'Pick up trip hazards, trash, banding, and loose materials.',
        ],
      },
      {
        id: 'followup',
        title: 'Follow-up',
        bullets: [
          'Note any bigger housekeeping issues that need containers or layout changes.',
          'Schedule another blitz before major phase changes.',
        ],
      },
    ],
    crewDiscussion: [
      'What items keep reappearing as housekeeping problems?',
      'What would make it easier to keep this area clean all day?',
    ],
    tags: ['OSHA Construction', 'Housekeeping'],
  },
  {
    id: makeId('secondary', 8),
    focus: FOCUS,
    shortTitle: 'Rebar cap walk',
    fullTitle: 'Rebar Cap Walk',
    purpose:
      'Walk through active areas and confirm every exposed rebar or stake is either capped, bent, or removed.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'One bar missed in a cluster',
      body:
        'A crew capped most of the rebar in a mat but missed one near a walkway. That single missed bar became the focus of a serious near-miss.',
      lesson:
        'The one you miss is usually the one that matters.',
    },
    keyFactsAndReferences: [
      'Impalement protection is about 100 percent coverage in the exposure zone.',
      'Caps must be rated for impalement where fall potential exists.',
    ],
    sections: [
      {
        id: 'walk',
        title: 'Walk the work area',
        bullets: [
          'Look at edges, access points, and paths near vertical rebar.',
          'Check that caps are intact and not cracked or loose.',
        ],
      },
      {
        id: 'fix',
        title: 'Fix immediately',
        bullets: [
          'Cap or guard any exposed bars before other work proceeds.',
          'Remove bars that are no longer needed where possible.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we have any zones where rebar protection tends to lag behind the work?',
      'How do we keep caps from disappearing or being reused incorrectly?',
    ],
    tags: ['OSHA Construction', 'Rebar', 'Impalement'],
  },
  {
    id: makeId('secondary', 9),
    focus: FOCUS,
    shortTitle: 'Smart lift decisions',
    fullTitle: 'Smart Lift Decisions – Manual Handling',
    purpose:
      'Encourage workers to pause and choose a smarter way before lifting awkward construction materials.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: '“I’ll just grab it” back strain',
      body:
        'A worker grabbed a bundle alone to save time instead of waiting for help or a cart, leading to a back strain.',
      lesson:
        'Most strains start with a split-second decision to shortcut.',
    },
    keyFactsAndReferences: [
      'Angle, reach, and twist matter as much as weight.',
      'Asking for help or using a cart is not a sign of weakness – it is professionalism.',
    ],
    sections: [
      {
        id: 'questions',
        title: 'Ask before you lift',
        bullets: [
          'Is there a tool, hoist, or cart that would make this easier?',
          'Is the path clear and free of trip hazards?',
        ],
      },
      {
        id: 'controls',
        title: 'Controls',
        bullets: [
          'Team lift awkward or heavy items rather than forcing it alone.',
          'Stage materials close to point of use to limit long carries.',
        ],
      },
    ],
    crewDiscussion: [
      'What material on this job is the worst to lift or move?',
      'Can we change how we stage or deliver that material?',
    ],
    tags: ['OSHA Construction', 'Manual handling'],
  },
  {
    id: makeId('secondary', 10),
    focus: FOCUS,
    shortTitle: 'Mini JSA for the first task',
    fullTitle: 'Mini JSA for the First Task',
    purpose:
      'Take three minutes to walk the crew through hazards and controls for the very first task of the shift.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'First task set the tone',
      body:
        'A crew that started with a quick mini JSA caught an unbarricaded edge before anyone got close to it.',
      lesson:
        'The way you start the day sets the safety standard for the rest of the shift.',
    },
    keyFactsAndReferences: [
      'Short, focused JSAs work better than long documents no one reads.',
      'Front-loading controls before the first task pays off all day.',
    ],
    sections: [
      {
        id: 'steps',
        title: 'Mini JSA steps',
        bullets: [
          'What are we doing first, exactly?',
          'What can hurt us if we are not careful?',
          'What are the top two controls we commit to?',
        ],
      },
      {
        id: 'follow',
        title: 'Follow-through',
        bullets: [
          'Check that the controls you named are actually in place.',
          'Update the mini plan if conditions change before lunch.',
        ],
      },
    ],
    crewDiscussion: [
      'Does our first task today deserve a quick mini JSA right now?',
      'What did we miss on yesterday’s first task that we should catch today?',
    ],
    tags: ['OSHA Construction', 'JSA', 'Pre-task planning'],
  },
];
