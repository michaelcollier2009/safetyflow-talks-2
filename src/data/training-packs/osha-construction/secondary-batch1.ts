import { TrainingTemplate } from '../../trainingTypes';

export const OSHA_CONSTRUCTION_SECONDARY_BATCH1: TrainingTemplate[] = [
  {
    id: 'osha_construction_secondary_01',
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Toolbox – housekeeping focus',
    fullTitle: 'Toolbox Talk – Housekeeping Focus – OSHA Construction',
    purpose:
      'Reinforce daily cleanup habits that keep walk paths, stairs, and decks free of debris and trip hazards.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Trip on loose banding in stair tower',
      body:
        'A laborer carrying a bucket of tools up a stair tower tripped on a loose metal band left across the landing. He stumbled into the handrail and twisted his knee. No one knew who left the banding or who owned that area.',
      lesson:
        'Small scraps in high-traffic areas cause real injuries. Everyone must own housekeeping where they work and where they walk.',
    },
    keyFactsAndReferences: [
      'Keep stair treads, landings, and main walk paths free of scraps, cords, and trash.',
      'Assign ownership for cleanup zones so “someone else” is not the default.',
      'Short, focused housekeeping checks prevent larger cleanup problems later.',
    ],
    sections: [
      {
        id: 'field_overview',
        title: 'Field overview – today’s trouble spots',
        bullets: [
          'Stairs, landings, and scaffold access points.',
          'Transitions between trades (doorways, unit entries, man-doors).',
          'Areas where packaging, pallets, and banding accumulate.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Stop and remove one obvious trip hazard every time you walk a route.',
          'Use scrap bins or designated containers for banding and wrap.',
          'End-of-shift sweep: each crew leaves its work area “ready for tomorrow.”',
        ],
      },
    ],
    crewDiscussion: [
      'What is the worst housekeeping spot on your walk to work right now?',
      'What single change would make it easier for your crew to stay ahead of debris?',
    ],
    tags: ['Housekeeping', 'Toolbox talk'],
  },
  {
    id: 'osha_construction_secondary_02',
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Ladder inspection drill',
    fullTitle: 'Short Task – Ladder Inspection Drill – OSHA Construction',
    purpose:
      'Build muscle memory for quick ladder inspections before use.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Bent rail missed on quick setup',
      body:
        'A worker grabbed a ladder “just to change a light” without looking it over. The side rail was previously bent by material impact. Midway up, the rail flexed and twisted, forcing him to jump off to avoid a fall.',
      lesson:
        'Ten seconds of inspection would have taken a broken ladder out of service before it caused a near-fall.',
    },
    keyFactsAndReferences: [
      'Inspect ladders before each use – rails, rungs, locks, feet.',
      'Tag and remove damaged ladders; do not “make do” with bent or cracked rails.',
    ],
    sections: [
      {
        id: 'field_overview',
        title: 'Field overview – what to look for',
        bullets: [
          'Cracked or split rails; bent or missing rungs.',
          'Loose or damaged feet, missing non-slip pads.',
          'Broken or sticky locks and spreaders on stepladders.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Perform a quick hands-on check before setting any ladder.',
          'If you find a defect, tag it and pull it from the work area immediately.',
        ],
      },
    ],
    crewDiscussion: [
      'Have you seen a ladder today that should be tagged out?',
      'Where do pulled-from-service ladders go on this project?',
    ],
    tags: ['Ladders', 'Inspection'],
  },
  {
    id: 'osha_construction_secondary_03',
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Harness fit and adjustment',
    fullTitle: 'Daily Focus – Harness Fit and Adjustment – OSHA Construction',
    purpose:
      'Ensure every worker using fall arrest wears a properly fitted and adjusted harness.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Loose harness leads to severe leg injuries',
      body:
        'A worker tied off with a harness that was several sizes too big. After a slip near an edge, he was caught by the lanyard but the loose leg straps rode up, causing severe groin and leg injuries.',
      lesson:
        'A poorly fitted harness can turn a “saved by the lanyard” moment into a serious medical emergency.',
    },
    keyFactsAndReferences: [
      'Harnesses must be sized, donned, and adjusted to the individual.',
      'Leg straps, chest strap, and D-ring position are critical for proper function.',
    ],
    sections: [
      {
        id: 'field_overview',
        title: 'Field overview – key fit points',
        bullets: [
          'D-ring positioned between the shoulder blades.',
          'Chest strap at mid-chest, not up near the throat.',
          'Leg straps snug – able to fit a flat hand, not a fist, between strap and leg.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Workers try on and adjust harnesses before starting at-height work.',
          'Supervisors visually check harness fit in pre-task meetings.',
        ],
      },
    ],
    crewDiscussion: [
      'Who checked your harness fit today – you or a second set of eyes?',
      'Do we have enough sizes and styles available for every body type on site?',
    ],
    tags: ['Fall protection', 'Harness fit'],
  },
  {
    id: 'osha_construction_secondary_04',
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Guardrails – quick field check',
    fullTitle: 'Quick Review – Guardrail Requirements – OSHA Construction',
    purpose:
      'Reinforce guardrail requirements and quick visual checks at edges and openings.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Missing midrail at stair opening',
      body:
        'A worker backing down a temp stair landing leaned against what he thought was a complete guardrail. The midrail was missing, and his leg slipped through the opening. He avoided a full fall but tore ligaments in his knee.',
      lesson:
        'Incomplete guardrails look “almost safe” but still allow serious falls and injuries.',
    },
    keyFactsAndReferences: [
      'Guardrails typically require top rail, midrail, and toe board (where there is falling-object risk).',
      'Open-sided floors, stairs, and platforms at 6 feet or more must be protected.',
    ],
    sections: [
      {
        id: 'field_overview',
        title: 'Field overview – where to check today',
        bullets: [
          'Leading edges, stair openings, and mezzanine edges.',
          'Temporary platforms and landings.',
          'Guardrails modified by trades to move materials.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'If any rail or toe board is missing or loose, treat it as an open edge.',
          'Stop and repair/replace before work continues near that edge.',
        ],
      },
    ],
    crewDiscussion: [
      'Have you seen “almost complete” guardrails on this project?',
      'Who owns the repair when a trade removes part of a guardrail for access?',
    ],
    tags: ['Guardrails', 'Fall protection'],
  },
  {
    id: 'osha_construction_secondary_05',
    focus: 'OSHA_CONSTRUCTION',
    shortTitle: 'Scaffold tags and access',
    fullTitle: 'Review – Scaffold Tags and Access – OSHA Construction',
    purpose:
      'Make sure workers understand scaffold tags, access rules, and when to stay off.',
    openingStory: {
      heading: 'Field vignette',
      caseTitle: 'Crew works on untagged scaffold after modification',
      body:
        'A crew climbed onto a scaffold bay that had been reconfigured the night before. No competent person had inspected or tagged it that morning. Mid-shift, a bay settled and a plank kicked up. No one was hurt, but the near-miss was never reported.',
      lesson:
        'If a scaffold is changed, storm-hit, or untagged, it is not ready for use until a competent person releases it.',
    },
    keyFactsAndReferences: [
      'Scaffold tags indicate inspection status and whether the bay is safe to use.',
      'Only a competent person should authorize use after erection or modification.',
    ],
    sections: [
      {
        id: 'field_overview',
        title: 'Field overview – tags and access points',
        bullets: [
          'Tag location at access ladders and stair towers.',
          'What “green / yellow / red” or local tag colors mean on this project.',
          'Who your competent person is and how to contact them.',
        ],
      },
      {
        id: 'controls_expectations',
        title: 'Controls and expectations',
        bullets: [
          'Do not use untagged, red-tagged, or obviously altered scaffolds.',
          'Report any missing or unclear tags to your foreman or competent person.',
        ],
      },
    ],
    crewDiscussion: [
      'Where are today’s active scaffold tags located on your routes?',
      'Have you ever climbed a scaffold and only later noticed there was no tag?',
    ],
    tags: ['Scaffolds', 'Tags', 'Access'],
  },
];
