import { SafetyFocus, TrainingTemplate } from '../trainingTypes';

const FOCUS: SafetyFocus = 'OSHA_GENERAL_INDUSTRY';

const makeId = (kind: 'primary' | 'secondary', index: number): string =>
  `${FOCUS.toLowerCase()}_${kind}_${String(index).padStart(2, '0')}`;

export const OSHA_GENERAL_INDUSTRY_PRIMARY_BATCH2: TrainingTemplate[] = [
  {
    id: makeId('primary', 11),
    focus: FOCUS,
    shortTitle: 'Ergonomics and repetitive tasks',
    fullTitle: 'Ergonomics and Repetitive Tasks – OSHA General Industry',
    purpose:
      'Reduce strains and sprains from repetitive motions, force, and awkward postures in industrial work.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Packing line shoulder strain',
      body:
        'A worker developed shoulder pain after months on a packing line with no rotation or ergonomic review.',
      lesson:
        'If a job hurts a little every day, it will eventually hurt a lot.',
    },
    keyFactsAndReferences: [
      'Repetition, force, and awkward posture are core ergonomic risk factors.',
      'Small layout changes can often greatly reduce strain.',
    ],
    sections: [
      {
        id: 'risks',
        title: 'Common ergonomic risks',
        bullets: [
          'Reaching far from the body to perform fine work.',
          'Twisting while lifting or placing items.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Adjust work heights and bring frequently used items closer.',
          'Use job rotation and microbreaks for high-repetition tasks.',
        ],
      },
    ],
    crewDiscussion: [
      'Which tasks here leave your body most sore at the end of a shift?',
      'What small change would improve those tasks?',
    ],
    tags: ['OSHA General Industry', 'Ergonomics'],
  },
  {
    id: makeId('primary', 12),
    focus: FOCUS,
    shortTitle: 'Chemical storage and incompatibilities',
    fullTitle: 'Chemical Storage and Incompatibilities – OSHA General Industry',
    purpose:
      'Prevent reactions and fires by storing chemicals by compatibility and condition.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Acid and base stored together',
      body:
        'In a small store room, strong acid cleaner and a caustic product were stored side by side with some containers damaged.',
      lesson:
        'Incompatibles stored together can turn a small leak into a serious release.',
    },
    keyFactsAndReferences: [
      'Safety data sheets specify storage conditions and incompatibles.',
      'Flammables may need approved cabinets.',
    ],
    sections: [
      {
        id: 'risks',
        title: 'Storage risk cues',
        bullets: [
          'Mixed products crammed onto shelves without logic.',
          'Leaking or corroded containers with no secondary containment.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Store chemicals by compatibility group, not alphabetically.',
          'Inspect storage areas and repair or replace damaged containers promptly.',
        ],
      },
    ],
    crewDiscussion: [
      'Do our chemical shelves look organised or random?',
      'Where have we seen leaks or damaged containers?',
    ],
    tags: ['OSHA General Industry', 'Chemical storage'],
  },
  {
    id: makeId('primary', 13),
    focus: FOCUS,
    shortTitle: 'Combustible dust basics',
    fullTitle: 'Combustible Dust Basics – OSHA General Industry',
    purpose:
      'Reduce fire and explosion risk from combustible dust in processing areas.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Dust layer fed secondary blast',
      body:
        'A small equipment explosion lofted dust that had built up on beams, causing a larger secondary event.',
      lesson:
        'Dust on overhead surfaces is stored fuel waiting for a trigger.',
    },
    keyFactsAndReferences: [
      'Many organic and metal dusts are combustible under certain conditions.',
      'Housekeeping and ignition control are both crucial.',
    ],
    sections: [
      {
        id: 'risks',
        title: 'Dust risk indicators',
        bullets: [
          'Visible dust layers on horizontal surfaces.',
          'Frequent manual clean-up of dust piles.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use recommended cleaning methods; avoid dry sweeping where unsafe.',
          'Control ignition sources and perform routine inspections.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we see dust build up in this facility?',
      'How could we change housekeeping to reduce layers forming?',
    ],
    tags: ['OSHA General Industry', 'Combustible dust'],
  },
  {
    id: makeId('primary', 14),
    focus: FOCUS,
    shortTitle: 'Elevated work platforms in facilities',
    fullTitle: 'Elevated Work Platforms in Facilities – OSHA General Industry',
    purpose:
      'Control fall and crush hazards when using scissor and boom lifts indoors and in yards.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Lift driven with platform raised',
      body:
        'An operator drove a scissor lift while fully elevated and struck overhead bracing.',
      lesson:
        'Moving at height multiplies mistakes.',
    },
    keyFactsAndReferences: [
      'Manufacturer instructions define safe travel heights and slopes.',
      'Guardrails and harnesses are key fall controls.',
    ],
    sections: [
      {
        id: 'risks',
        title: 'Platform hazards',
        bullets: [
          'Overhead obstructions and crushing between rails and structure.',
          'Tip-over on slopes or weak surfaces.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Perform pre-use checks and know the limits of each lift.',
          'Use spotters in congested areas and avoid driving at full height where prohibited.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we use lifts most often in this facility?',
      'Do we need better markings or barriers for lift routes?',
    ],
    tags: ['OSHA General Industry', 'Elevated work platforms'],
  },
  {
    id: makeId('primary', 15),
    focus: FOCUS,
    shortTitle: 'Warehouse traffic management',
    fullTitle: 'Warehouse Traffic Management – OSHA General Industry',
    purpose:
      'Prevent collisions between forklifts, pallet jacks, and pedestrians in warehouse areas.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Near-miss at rack corner',
      body:
        'A pedestrian pushing a pallet jack nearly collided with a forklift at a blind corner.',
      lesson:
        'If you cannot see around a corner, someone else may be there.',
    },
    keyFactsAndReferences: [
      'Traffic plans should define vehicle and pedestrian routes.',
      'Mirrors and markings support but do not replace driver and pedestrian discipline.',
    ],
    sections: [
      {
        id: 'risks',
        title: 'Where conflicts happen',
        bullets: [
          'Intersection of rack aisles and main aisles.',
          'Dock areas with mixed forklifts and pedestrians.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Mark pedestrian walkways and keep them clear.',
          'Use horns, stop signs, and mirrors at blind corners.',
        ],
      },
    ],
    crewDiscussion: [
      'Which intersections feel the most dangerous here?',
      'What changes would most improve visibility and separation?',
    ],
    tags: ['OSHA General Industry', 'Warehouse', 'Traffic'],
  },
  {
    id: makeId('primary', 16),
    focus: FOCUS,
    shortTitle: 'Bloodborne pathogens basics',
    fullTitle: 'Bloodborne Pathogens Basics – OSHA General Industry',
    purpose:
      'Protect workers who may handle blood or certain body fluids in non-healthcare settings.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Clean-up with no gloves',
      body:
        'An employee cleaned dried blood from a machine guard using bare hands and rags.',
      lesson:
        'Even small amounts of blood require precautions.',
    },
    keyFactsAndReferences: [
      'Standard precautions treat all blood as potentially infectious.',
      'Training, PPE, and proper disposal are required where exposure may occur.',
    ],
    sections: [
      {
        id: 'risks',
        title: 'Possible exposure tasks',
        bullets: [
          'First aid and post-incident clean-up.',
          'Handling sharps or contaminated tools.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Use gloves, eye, and face protection where splashes may occur.',
          'Follow site procedures for clean-up and waste disposal.',
        ],
      },
    ],
    crewDiscussion: [
      'Who here may reasonably encounter blood at work?',
      'Do we know where our clean-up kits and PPE are stored?',
    ],
    tags: ['OSHA General Industry', 'Bloodborne pathogens'],
  },
  {
    id: makeId('primary', 17),
    focus: FOCUS,
    shortTitle: 'Respiratory protection programs',
    fullTitle: 'Respiratory Protection Programs – OSHA General Industry',
    purpose:
      'Connect everyday respirator use with the larger program requirements.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Dust exposure despite masks',
      body:
        'Workers wore dust masks that were not NIOSH-approved for the hazard and had never been fit tested.',
      lesson:
        'Respirators without a proper program can be false security.',
    },
    keyFactsAndReferences: [
      'OSHA 1910.134 sets requirements for respirator programs.',
      'Medical evaluations and fit testing are required for tight-fitting respirators.',
    ],
    sections: [
      {
        id: 'program',
        title: 'Program basics',
        bullets: [
          'Hazard evaluation and respirator selection.',
          'Medical evaluation, fit testing, and training.',
        ],
      },
      {
        id: 'user',
        title: 'User responsibilities',
        bullets: [
          'Perform seal checks each time the respirator is worn.',
          'Report any fit, comfort, or damage issues immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Where do we rely on respirators in this facility?',
      'Do users understand why fit testing and seal checks matter?',
    ],
    tags: ['OSHA General Industry', 'Respiratory protection'],
  },
  {
    id: makeId('primary', 18),
    focus: FOCUS,
    shortTitle: 'Confined spaces – permit details',
    fullTitle: 'Confined Spaces – Permit Details – OSHA General Industry',
    purpose:
      'Go deeper into permit-required confined space roles and documentation.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Attempted rescue without equipment',
      body:
        'A coworker entered a tank to attempt a rescue without PPE or backup, nearly becoming a second victim.',
      lesson:
        'Rescuer impulse is strong; procedures must stop impulsive entries.',
    },
    keyFactsAndReferences: [
      'Permits define hazards, controls, and responsibilities.',
      'Attendant, entrant, and supervisor roles must be clear.',
    ],
    sections: [
      {
        id: 'permit',
        title: 'Permit elements',
        bullets: [
          'Describe hazards and acceptable entry conditions.',
          'Specify testing frequency and ventilation needs.',
        ],
      },
      {
        id: 'roles',
        title: 'Roles and expectations',
        bullets: [
          'Entrants follow instructions and exit when ordered.',
          'Attendant stays at the entry and does not enter during emergencies.',
        ],
      },
    ],
    crewDiscussion: [
      'Have we reviewed our permits for realism and clarity?',
      'How do we ensure rescue plans are practical for our spaces?',
    ],
    tags: ['OSHA General Industry', 'Confined spaces', 'Permits'],
  },
  {
    id: makeId('primary', 19),
    focus: FOCUS,
    shortTitle: 'Process safety and high hazard operations',
    fullTitle: 'Process Safety and High Hazard Operations – OSHA General Industry',
    purpose:
      'Introduce process safety concepts where large amounts of hazardous chemicals are present.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Small deviation, big risk',
      body:
        'A minor change in a startup sequence bypassed several safeguards and nearly led to an overpressure event.',
      lesson:
        'In high-hazard systems, “minor” changes can have major consequences.',
    },
    keyFactsAndReferences: [
      'OSHA’s Process Safety Management standard applies to certain chemicals and quantities.',
      'Procedures, training, and mechanical integrity are key pillars.',
    ],
    sections: [
      {
        id: 'risks',
        title: 'High hazard characteristics',
        bullets: [
          'Large inventories of flammable or toxic materials.',
          'Complex systems with multiple automated safeguards.',
        ],
      },
      {
        id: 'controls',
        title: 'Controls and expectations',
        bullets: [
          'Follow written procedures, especially during startup and shutdown.',
          'Report deviations and near-misses promptly.',
        ],
      },
    ],
    crewDiscussion: [
      'Do we operate any systems that feel “high hazard”?',
      'How carefully do we follow procedures when the plant is under pressure to restart?',
    ],
    tags: ['OSHA General Industry', 'Process safety'],
  },
  {
    id: makeId('primary', 20),
    focus: FOCUS,
    shortTitle: 'Incident reporting and learning – facilities',
    fullTitle: 'Incident Reporting and Learning – Facilities – OSHA General Industry',
    purpose:
      'Build a culture where incidents and near-misses are reported and used to improve systems.',
    openingStory: {
      heading: 'Case file',
      caseTitle: 'Repeat incident at same machine',
      body:
        'A minor incident at a machine led to a simple fix that was never implemented. Months later, a more serious injury occurred at the same machine.',
      lesson:
        'If corrective actions never leave the paper, the risk stays on the floor.',
    },
    keyFactsAndReferences: [
      'Near-miss reporting gives early warning of system weaknesses.',
      'Frontline workers often know practical solutions.',
    ],
    sections: [
      {
        id: 'reporting',
        title: 'Reporting expectations',
        bullets: [
          'Report injuries, property damage, and near-misses promptly.',
          'Focus on “what failed” rather than “who failed.”',
        ],
      },
      {
        id: 'learning',
        title: 'Learning from events',
        bullets: [
          'Share short summaries and lessons with the teams doing the work.',
          'Track and review corrective actions until complete.',
        ],
      },
    ],
    crewDiscussion: [
      'Do people trust that reporting will lead to fixes rather than blame?',
      'How can we improve feedback to the people who raise issues?',
    ],
    tags: ['OSHA General Industry', 'Incidents', 'Near-miss', 'Learning'],
  },
];
