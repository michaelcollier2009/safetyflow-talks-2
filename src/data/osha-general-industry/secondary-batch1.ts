import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OSHA_GENERAL_INDUSTRY';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const OSHA_GENERAL_INDUSTRY_SECONDARY_BATCH1: TrainingTemplate[] = [
  {
    id: makeId('secondary', 1),
    focus: FOCUS,
    shortTitle: 'Label check – HazCom quick review',
    fullTitle: 'Label Check – Hazard Communication Quick Review – OSHA General Industry',
    purpose:
      'Reinforce reading labels before using any chemical in the facility.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Grabbed the wrong bottle from the shelf',
      body:
        'A worker grabbed a similar-looking bottle from a shelf without reading the label, nearly mixing incompatible products.',
      lesson:
        'Bottles that look similar can hold very different chemicals. Labels must be checked every time.',
    },
    keyFactsAndReferences: [
      'GHS labels use pictograms and hazard statements to show key risks.',
      'Secondary containers must be labelled if not for immediate use.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Quick label checklist',
        bullets: [
          'Product name matches the chemical you intend to use.',
          'Check pictograms and hazard statements for main risks.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Stop and label any container you cannot clearly identify.',
          'Do not top off or mix chemicals in unlabelled bottles.',
        ],
      },
    ],
    crewDiscussion: [
      'Have you ever seen look-alike bottles on our shelves?',
      'Where could we simplify or improve our chemical labelling?',
    ],
    tags: ['OSHA General Industry', 'Hazard communication'],
  },
  {
    id: makeId('secondary', 2),
    focus: FOCUS,
    shortTitle: 'Slip hotspot walk',
    fullTitle: 'Slip Hotspot Walk – OSHA General Industry',
    purpose:
      'Identify and fix slip-prone areas in a short walk-through.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Wet entry mat not replaced',
      body:
        'On a rainy day, entry mats became saturated and water spread across the tile floor. No one replaced the mats until after a minor fall.',
      lesson:
        'Entry points and transition areas change with weather; they need active management.',
    },
    keyFactsAndReferences: [
      'Wet entry areas, ramps, and sloped floors are common slip sources.',
      'Good mats and housekeeping reduce risk dramatically.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Walk focus',
        bullets: [
          'Check entries, near coolers, and around machines for wet spots.',
          'Look for uneven transitions, loose tiles, or curled mats.',
        ],
      },
      {
        id: 'controls',
        title: 'Quick fixes',
        bullets: [
          'Replace saturated mats and put out wet floor signs as needed.',
          'Escalate any floor damage that needs repair.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we see water or oil on the floor most often?',
      'Who owns getting mats replaced or floors cleaned promptly?',
    ],
    tags: ['OSHA General Industry', 'Slips trips falls'],
  },
  {
    id: makeId('secondary', 3),
    focus: FOCUS,
    shortTitle: 'Mini LOTO check',
    fullTitle: 'Mini Lockout/Tagout Check – OSHA General Industry',
    purpose:
      'Refresh when to lock out and how to spot weak LOTO habits.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Guard popped off for quick clean',
      body:
        'A worker lifted a guard to wipe residue while the machine was still energised, thinking it would be safe “for just a second.”',
      lesson:
        'If hands enter the danger zone, LOTO should be the default, not the exception.',
    },
    keyFactsAndReferences: [
      'LOTO applies to servicing where unexpected movement could cause injury.',
      'Try-start or test is key to verifying zero energy.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Ask before you reach',
        bullets: [
          'Are you removing or opening a guard to access moving parts?',
          'Could someone else start the equipment while you are working?',
        ],
      },
      {
        id: 'controls',
        title: 'Expectations',
        bullets: [
          'If in doubt, lock it out and ask a supervisor.',
          'Report any tasks that feel “borderline” so procedures can be clarified.',
        ],
      },
    ],
    crewDiscussion: [
      'What tasks do we perform that feel like “maybe” they need LOTO?',
      'Can we clarify those tasks in our procedures?',
    ],
    tags: ['OSHA General Industry', 'Lockout/tagout'],
  },
  {
    id: makeId('secondary', 4),
    focus: FOCUS,
    shortTitle: 'Guard in place check',
    fullTitle: 'Guard In Place Check – OSHA General Industry',
    purpose:
      'Visually confirm that machine guards are in place and used correctly.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Guard tied open with string',
      body:
        'A light curtain was deliberately blocked so a machine could run faster. A near-miss alerted supervisors.',
      lesson:
        'Any deliberate bypass of guarding needs urgent correction and investigation.',
    },
    keyFactsAndReferences: [
      'Defeated guards often signal production pressure over safety.',
      'Frontline observations are critical to spotting bypasses.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Check points',
        bullets: [
          'Look for propped-open covers, taped sensors, or missing guards.',
          'Listen for workers mentioning “faster without the guard.”',
        ],
      },
      {
        id: 'controls',
        title: 'Actions',
        bullets: [
          'Stop and secure equipment if guarding is compromised.',
          'Escalate issues; do not re-start until corrected.',
        ],
      },
    ],
    crewDiscussion: [
      'Have we ever seen guards bypassed in our facility?',
      'What drove that behaviour and how can we prevent it?',
    ],
    tags: ['OSHA General Industry', 'Machine guarding'],
  },
  {
    id: makeId('secondary', 5),
    focus: FOCUS,
    shortTitle: 'Forklift horns and intersections',
    fullTitle: 'Forklift Horns and Intersections – OSHA General Industry',
    purpose:
      'Reinforce horn use and caution at blind intersections.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Silent turn at rack end',
      body:
        'A forklift turned out of a rack aisle without sounding the horn. A pedestrian stopped just in time.',
      lesson:
        'Habits around horn use determine whether people get a warning or a surprise.',
    },
    keyFactsAndReferences: [
      'Horn use at intersections is a basic forklift rule.',
      'Mirrors and markings help, but behaviours matter most.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Horn habits',
        bullets: [
          'Use the horn at all blind intersections and doorways.',
          'Slow to a speed that allows stopping within clear sight distance.',
        ],
      },
      {
        id: 'controls',
        title: 'Pedestrian expectations',
        bullets: [
          'Make eye contact with drivers before crossing aisles.',
          'Use marked walkways and avoid stepping out between racks.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we always hear horns at our busy intersections?',
      'Would additional mirrors or markings help at any locations?',
    ],
    tags: ['OSHA General Industry', 'Forklifts', 'Traffic'],
  },
  {
    id: makeId('secondary', 6),
    focus: FOCUS,
    shortTitle: 'Cord and plug spot check',
    fullTitle: 'Cord and Plug Spot Check – OSHA General Industry',
    purpose:
      'Encourage quick inspections of cords before plugging in equipment.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Tape over damaged cord',
      body:
        'A worker wrapped tape around a frayed cord instead of removing it from service.',
      lesson:
        'Tape hides damage; it does not restore electrical integrity.',
    },
    keyFactsAndReferences: [
      'Damaged cords should be tagged out and replaced, not taped.',
      'Ground pins must be present and intact.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'What to look for',
        bullets: [
          'Cracks, cuts, or exposed conductors.',
          'Missing ground pins or loose plugs.',
        ],
      },
      {
        id: 'controls',
        title: 'Actions',
        bullets: [
          'Tag any damaged cord and take it out of service.',
          'Report issues so replacements can be provided.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we have any cords today that should be removed?',
      'Who do you tell when you find a bad cord?',
    ],
    tags: ['OSHA General Industry', 'Electrical', 'Cords'],
  },
  {
    id: makeId('secondary', 7),
    focus: FOCUS,
    shortTitle: 'PPE fit and availability huddle',
    fullTitle: 'PPE Fit and Availability Huddle – OSHA General Industry',
    purpose:
      'Check that eye, face, and hand PPE fits and is easy to access.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Wrong glove for the job',
      body:
        'A worker used thin disposable gloves for handling sharp metal, leading to a hand cut.',
      lesson:
        'Wrong PPE can create false security and still allow injury.',
    },
    keyFactsAndReferences: [
      'Different tasks require different glove and eye protection.',
      'Comfort and fit affect whether PPE is worn consistently.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Questions to ask',
        bullets: [
          'Do we have the right PPE types at each workstation?',
          'Does PPE fit properly or need resizing/replacement?',
        ],
      },
      {
        id: 'controls',
        title: 'Follow-up',
        bullets: [
          'List PPE gaps and arrange replacements.',
          'Retire heavily scratched or damaged PPE.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we feel PPE is missing or not quite right?',
      'What would make it easier to grab the correct PPE every time?',
    ],
    tags: ['OSHA General Industry', 'PPE'],
  },
  {
    id: makeId('secondary', 8),
    focus: FOCUS,
    shortTitle: 'Noise awareness moment',
    fullTitle: 'Noise Awareness Moment – OSHA General Industry',
    purpose:
      'Make workers think about where and when hearing protection is needed.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Forgetting plugs for a “quick task”',
      body:
        'A worker entered a high-noise area for a quick check without earplugs, repeating this habit daily.',
      lesson:
        'Short exposures add up over time. Skipping hearing protection “for a minute” can still contribute to damage.',
    },
    keyFactsAndReferences: [
      'If you need to raise your voice to talk at arm’s length, noise may be hazardous.',
      'Consistent hearing protection use is critical in posted areas.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Where is it loud?',
        bullets: [
          'Identify tasks and zones where normal conversation is difficult.',
          'Verify signs and dispensers are in the right places.',
        ],
      },
      {
        id: 'controls',
        title: 'Habits',
        bullets: [
          'Keep spare earplugs on hand or in pockets.',
          'Put hearing protection on before entering noisy areas.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we notice our ears ringing after work?',
      'How can we make hearing protection easier to remember?',
    ],
    tags: ['OSHA General Industry', 'Noise'],
  },
  {
    id: makeId('secondary', 9),
    focus: FOCUS,
    shortTitle: 'Simple ergonomic tweak ideas',
    fullTitle: 'Simple Ergonomic Tweak Ideas – OSHA General Industry',
    purpose:
      'Encourage workers to suggest small changes that reduce strain.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Box height changed, pain reduced',
      body:
        'Raising a pallet stand by a few inches reduced back bending and eliminated frequent complaints.',
      lesson:
        'Small layout changes can have big effects on comfort and injury risk.',
    },
    keyFactsAndReferences: [
      'Workers often know where their bodies hurt the most.',
      'Low-cost tweaks can prevent expensive injuries.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Common tweaks',
        bullets: [
          'Raise or lower work surfaces to reduce bending.',
          'Bring frequently used items closer to reduce reaching.',
        ],
      },
      {
        id: 'controls',
        title: 'Action',
        bullets: [
          'Gather a short list of improvement ideas.',
          'Trial simple changes and monitor comfort and productivity.',
        ],
      },
    ],
    crewDiscussion: [
      'What parts of your job feel hardest on your body?',
      'Is there a simple change we could test this week?',
    ],
    tags: ['OSHA General Industry', 'Ergonomics'],
  },
  {
    id: makeId('secondary', 10),
    focus: FOCUS,
    shortTitle: 'Near-miss sharing – facilities',
    fullTitle: 'Near-Miss Sharing – Facilities – OSHA General Industry',
    purpose:
      'Use a recent near-miss to quickly discuss improvements.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Box fell from upper rack but missed worker',
      body:
        'A box fell from a high rack and landed close to a worker. The incident was reported, but storage practices had not been discussed with the team.',
      lesson:
        'Near-misses give early warnings about storage and handling practices.',
    },
    keyFactsAndReferences: [
      'Talking about near-misses normalises learning, not blame.',
      'Simple changes in storage, guarding, or process can remove the risk.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Discussion points',
        bullets: [
          'What led up to the near-miss?',
          'What worked well to prevent a worse outcome?',
        ],
      },
      {
        id: 'controls',
        title: 'Next steps',
        bullets: [
          'Agree on at least one improvement and assign an owner.',
          'Share the change with other shifts if relevant.',
        ],
      },
    ],
    crewDiscussion: [
      'Have we had similar “close calls” that did not get talked about?',
      'How can we make near-miss reporting simple and useful?',
    ],
    tags: ['OSHA General Industry', 'Near-miss', 'Learning'],
  },
];
