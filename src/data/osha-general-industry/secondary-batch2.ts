import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OSHA_GENERAL_INDUSTRY';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const OSHA_GENERAL_INDUSTRY_SECONDARY_BATCH2: TrainingTemplate[] = [
  {
    id: makeId('secondary', 11),
    focus: FOCUS,
    shortTitle: 'Chemical storage shelf check',
    fullTitle: 'Chemical Storage Shelf Check – OSHA General Industry',
    purpose:
      'Take five minutes to scan chemical shelves for obvious storage problems.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Mixed cleaners on overcrowded shelf',
      body:
        'Different cleaning products were crammed together on one shelf, with some containers damaged and leaking.',
      lesson:
        'Crowded, mixed shelves hide leaks and incompatibilities.',
    },
    keyFactsAndReferences: [
      'Separate incompatible chemical families (e.g., acids vs bases).',
      'Keep containers closed, upright, and in good condition.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Shelf checklist',
        bullets: [
          'Look for damaged containers and dried residue.',
          'Check for obvious incompatibles stored side by side.',
        ],
      },
      {
        id: 'controls',
        title: 'Actions',
        bullets: [
          'Isolate leaking containers and clean up promptly.',
          'Reorganise shelves to group compatible products.',
        ],
      },
    ],
    crewDiscussion: [
      'Do our shelves look organised or random?',
      'What should we change about our chemical storage today?',
    ],
    tags: ['OSHA General Industry', 'Chemical storage'],
  },
  {
    id: makeId('secondary', 12),
    focus: FOCUS,
    shortTitle: 'Dust and housekeeping snapshot',
    fullTitle: 'Dust and Housekeeping Snapshot – OSHA General Industry',
    purpose:
      'Prompt a quick scan for dust build-up in key areas.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Thick dust on overhead surfaces',
      body:
        'An inspection revealed thick layers of dust on beams above a processing area, unknown to most workers below.',
      lesson:
        'If you never look up, you may miss the most dangerous dust.',
    },
    keyFactsAndReferences: [
      'Dust on high surfaces can fuel secondary explosions.',
      'Routine housekeeping prevents excessive build-up.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Where to look',
        bullets: [
          'Overhead beams, cable trays, and ductwork.',
          'Inside equipment rooms and mezzanines.',
        ],
      },
      {
        id: 'controls',
        title: 'Actions',
        bullets: [
          'Report heavy dust for planned, safe cleaning.',
          'Avoid dry sweeping that creates clouds where vacuuming is required.',
        ],
      },
    ],
    crewDiscussion: [
      'Where have we noticed dust accumulating?',
      'Do we have a regular schedule to tackle those areas?',
    ],
    tags: ['OSHA General Industry', 'Combustible dust', 'Housekeeping'],
  },
  {
    id: makeId('secondary', 13),
    focus: FOCUS,
    shortTitle: 'EWP pre-use check reminder',
    fullTitle: 'Elevated Work Platform Pre-Use Check Reminder – OSHA General Industry',
    purpose:
      'Reinforce quick inspections before using scissor and boom lifts.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Soft tire spotted before use',
      body:
        'A worker noticed a soft tire during a pre-use check and took the lift out of service. It likely prevented a tip hazard.',
      lesson:
        'Pre-use checks are not “paperwork”; they catch real problems.',
    },
    keyFactsAndReferences: [
      'Pre-use checks should follow the manufacturer checklist.',
      'Ground conditions and overhead clearance must be verified.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Key check items',
        bullets: [
          'Guardrails intact, controls functioning, no leaks.',
          'Tires or tracks in good condition; no obvious damage.',
        ],
      },
      {
        id: 'controls',
        title: 'Actions',
        bullets: [
          'Tag out and report any defects.',
          'Do not use lifts on surfaces they are not rated for.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we always complete checks before using lifts?',
      'What problems have we caught on pre-use inspections?',
    ],
    tags: ['OSHA General Industry', 'Elevated work platforms'],
  },
  {
    id: makeId('secondary', 14),
    focus: FOCUS,
    shortTitle: 'Warehouse corner etiquette',
    fullTitle: 'Warehouse Corner Etiquette – OSHA General Industry',
    purpose:
      'Set simple, clear rules for approaching blind corners.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Pedestrian listening to music in rack aisle',
      body:
        'A pedestrian wearing headphones stepped into a main aisle without noticing a forklift.',
      lesson:
        'Situational awareness matters as much as markings and mirrors.',
    },
    keyFactsAndReferences: [
      'Good etiquette reduces surprise encounters.',
      'Both drivers and pedestrians share responsibility.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Rules of the corner',
        bullets: [
          'Slow down, look, and sound the horn before entering.',
          'Pedestrians pause and look both ways, no distractions.',
        ],
      },
      {
        id: 'controls',
        title: 'Improvements',
        bullets: [
          'Consider adding mirrors and line-of-sight improvements.',
          'Discourage headphones or phone use in active warehouse aisles.',
        ],
      },
    ],
    crewDiscussion: [
      'What near-misses have we seen at corners?',
      'Should we adjust any aisle rules or markings?',
    ],
    tags: ['OSHA General Industry', 'Warehouse', 'Traffic'],
  },
  {
    id: makeId('secondary', 15),
    focus: FOCUS,
    shortTitle: 'Bloodborne kit location check',
    fullTitle: 'Bloodborne Kit Location Check – OSHA General Industry',
    purpose:
      'Make sure people know where bloodborne clean-up kits and PPE are located.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Kit existed but no one knew where',
      body:
        'During a minor injury, staff spent several minutes searching for a clean-up kit.',
      lesson:
        'In an emergency, no one should be hunting for basic PPE and supplies.',
    },
    keyFactsAndReferences: [
      'Kit location and contents should be known before an incident.',
      'Quick access reduces exposure risk.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Check points',
        bullets: [
          'Point out where kits and gloves are stored.',
          'Check expiry dates and missing items.',
        ],
      },
      {
        id: 'controls',
        title: 'Follow-up',
        bullets: [
          'Restock or relocate kits if access is poor.',
          'Review basic clean-up steps with the team.',
        ],
      },
    ],
    crewDiscussion: [
      'Who here could find a kit in under 30 seconds?',
      'Do our kit locations make sense for likely incidents?',
    ],
    tags: ['OSHA General Industry', 'Bloodborne pathogens'],
  },
  {
    id: makeId('secondary', 16),
    focus: FOCUS,
    shortTitle: 'Respirator storage quick talk',
    fullTitle: 'Respirator Storage Quick Talk – OSHA General Industry',
    purpose:
      'Ensure respirators are stored clean, dry, and ready for use.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Dusty respirator pulled from toolbox',
      body:
        'A worker grabbed a half-mask respirator from the bottom of a toolbox, covered in dust and grime.',
      lesson:
        'Poor storage can contaminate respirators and damage seals.',
    },
    keyFactsAndReferences: [
      'Respirators should be stored in clean, dry containers, not open toolboxes.',
      'Cartridges have shelf lives and should be dated when opened.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Storage basics',
        bullets: [
          'Keep respirators in sealed bags or boxes when not in use.',
          'Avoid exposure to dust, chemicals, and sunlight.',
        ],
      },
      {
        id: 'controls',
        title: 'Actions',
        bullets: [
          'Inspect storage spots and upgrade where needed.',
          'Replace any respirators that are visibly damaged or contaminated.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we currently store our respirators?',
      'Do we need better storage options in certain areas?',
    ],
    tags: ['OSHA General Industry', 'Respiratory protection'],
  },
  {
    id: makeId('secondary', 17),
    focus: FOCUS,
    shortTitle: 'Short ergonomic microbreaks',
    fullTitle: 'Short Ergonomic Microbreaks – OSHA General Industry',
    purpose:
      'Promote brief pauses and stretches to reduce fatigue on repetitive tasks.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Two-minute stretch improved comfort',
      body:
        'A workgroup started taking a two-minute stretch break every hour and reported less end-of-shift pain.',
      lesson:
        'Microbreaks can improve comfort without hurting productivity.',
    },
    keyFactsAndReferences: [
      'Small breaks and posture changes reduce muscle fatigue.',
      'Stretching should be simple and task-appropriate.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Ideas',
        bullets: [
          'Brief wrist, shoulder, and back stretches between cycles.',
          'Alternate tasks when possible to change posture.',
        ],
      },
      {
        id: 'controls',
        title: 'Implementation',
        bullets: [
          'Agree on a simple microbreak routine.',
          'Watch for signs that workers are rushing and skipping breaks.',
        ],
      },
    ],
    crewDiscussion: [
      'Would microbreaks help your job feel less tiring?',
      'How can we build them into our normal routine?',
    ],
    tags: ['OSHA General Industry', 'Ergonomics'],
  },
  {
    id: makeId('secondary', 18),
    focus: FOCUS,
    shortTitle: 'High-hazard procedure reminder',
    fullTitle: 'High-Hazard Procedure Reminder – OSHA General Industry',
    purpose:
      'Reinforce sticking to written procedures for high-hazard tasks.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: '“Shortcut” during startup nearly missed step',
      body:
        'A worker skipped part of a startup checklist to save time; a coworker caught the omission.',
      lesson:
        'Checklists exist to catch what memory may miss, especially under pressure.',
    },
    keyFactsAndReferences: [
      'High-hazard tasks should have clear, written steps.',
      'Deviations should be discussed, not improvised.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Key messages',
        bullets: [
          'Use checklists as written, especially for startup/shutdown.',
          'If something seems unnecessary, raise it rather than omit it.',
        ],
      },
      {
        id: 'controls',
        title: 'Team role',
        bullets: [
          'Back each other up on following critical steps.',
          'Report pressure that encourages shortcuts.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we rely on checklists today?',
      'Have we seen pressure to “skip ahead” on any procedures?',
    ],
    tags: ['OSHA General Industry', 'Process safety'],
  },
  {
    id: makeId('secondary', 19),
    focus: FOCUS,
    shortTitle: 'Simple near-miss card',
    fullTitle: 'Simple Near-Miss Card – OSHA General Industry',
    purpose:
      'Encourage capturing near-misses with a very simple reporting method.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'One-line report led to big fix',
      body:
        'A short handwritten note about a recurring near-miss led to redesigning a workstation.',
      lesson:
        'Near-miss reports do not have to be long to be valuable.',
    },
    keyFactsAndReferences: [
      'Lowering the barrier to reporting increases participation.',
      'The key is acting on the information, not the length of the form.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Keep it simple',
        bullets: [
          'What happened?',
          'What could have happened?',
          'Any ideas to prevent it?',
        ],
      },
      {
        id: 'controls',
        title: 'Follow-up',
        bullets: [
          'Review reports regularly with the team.',
          'Provide feedback on what was done with each one.',
        ],
      },
    ],
    crewDiscussion: [
      'Would a simple card or app make reporting easier?',
      'How can we make sure we close the loop with reporters?',
    ],
    tags: ['OSHA General Industry', 'Near-miss', 'Reporting'],
  },
  {
    id: makeId('secondary', 20),
    focus: FOCUS,
    shortTitle: 'Learning moment from last incident',
    fullTitle: 'Learning Moment from Last Incident – OSHA General Industry',
    purpose:
      'Take a few minutes to share one key lesson from the most recent incident or near-miss.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Lesson stayed in the report only',
      body:
        'An investigation identified useful improvements, but the findings never reached the people who needed them.',
      lesson:
        'If learning stays on paper, the risk stays on the floor.',
    },
    keyFactsAndReferences: [
      'Sharing one clear lesson is better than a thick unread report.',
      'Workers closest to the task should be involved in solutions.',
    ],
    sections: [
      {
        id: 'overview',
        title: 'Talk through',
        bullets: [
          'Briefly describe what happened, without blame.',
          'Highlight one or two practical improvements.',
        ],
      },
      {
        id: 'controls',
        title: 'Next steps',
        bullets: [
          'Confirm actions, owners, and timelines.',
          'Plan to revisit whether changes are working.',
        ],
      },
    ],
    crewDiscussion: [
      'What is one lesson from our last incident we should never forget?',
      'How do we ensure new people hear that lesson as well?',
    ],
    tags: ['OSHA General Industry', 'Incidents', 'Learning'],
  },
];
